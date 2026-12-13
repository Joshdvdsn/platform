import postgres, { type Sql } from "postgres";
import type { Abhaengigkeiten } from "@/lib/anmeldung/anmelden";
import { pruefeBasisUrl } from "@/lib/mail/bestaetigungsmail";
import { mailVersandFuer, type MailVersand } from "@/lib/mail/versand";
import { leseSchluessel } from "@/lib/sicherheit/schluessel";
import { istGesperrt } from "@/lib/anmeldung/sperre";
import { wirksameUmgebung } from "@/lib/umgebung";
import { KonfigurationsFehler } from "@/lib/konfiguration";

// Nur auf dem Server. Liest die Einstellungen aus der Umgebung (.env.local lokal, Vercel sonst).

let verbindung: Sql | undefined;

function datenbank(url: string): Sql {
  // prepare: false für den Transaktions-Pooler von Supabase. Angemeldet wird als
  // hometurf_server, nie als postgres oder service_role.
  verbindung ??= postgres(url, { prepare: false, max: 5, onnotice: () => {} });
  return verbindung;
}

/**
 * Nur die Verbindung zur Datenbank, ohne Schlüssel und Mailversand, oder null ohne DATABASE_URL.
 * Für /api/fristen, das von keinem Schlüssel abhängen darf (Plan 4a, Abschnitt 9).
 */
export function serverDatenbank(): Sql | null {
  const url = process.env.DATABASE_URL;
  return url ? datenbank(url) : null;
}

/**
 * Ob Fan-Vorgänge in dieser Umgebung gesperrt sind. Wird vor allem anderen geprüft, damit
 * die Sperre auch greift, wenn sonst noch etwas fehlt (etwa ein Mailversand in Produktion).
 */
export function fanVorgaengeGesperrt(): boolean {
  return istGesperrt(wirksameUmgebung(process.env));
}

/**
 * Herkunft der Seite für die Herkunftsprüfung und für Links in Mails.
 * Auf einer Vercel-Preview mit APP_UMGEBUNG=test kommt sie aus VERCEL_BRANCH_URL, die Vercel
 * selbst je Branch setzt. So passt sie auf jeder Preview, ohne Zusatzwert je Branch.
 * Überall sonst, vor allem in Produktion, gilt nur das feste APP_BASIS_URL.
 */
export function basisUrlAus(env: Record<string, string | undefined>): string {
  if (env.VERCEL_ENV === "preview" && wirksameUmgebung(env) === "test") {
    const host = env.VERCEL_BRANCH_URL ?? "";
    if (host === "") throw new KonfigurationsFehler("VERCEL_BRANCH_URL fehlt auf der Preview.");
    try {
      return pruefeBasisUrl(`https://${host}`);
    } catch {
      throw new KonfigurationsFehler("VERCEL_BRANCH_URL ist keine gültige Adresse ohne Pfad.");
    }
  }
  return pruefeBasisUrl(env.APP_BASIS_URL ?? "");
}

export interface ServerAbhaengigkeiten extends Abhaengigkeiten {
  versand: MailVersand;
}

/**
 * Abhängigkeiten der Fan-Vorgänge, oder null, wenn die Datenbank noch nicht eingerichtet ist.
 * Dann zeigen die Seiten einen Hinweis statt eines Fehlers.
 */
export function serverAbhaengigkeiten(): ServerAbhaengigkeiten | null {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  const umgebung = wirksameUmgebung(process.env);
  return {
    sql: datenbank(url),
    schluessel: leseSchluessel(process.env, umgebung),
    umgebung,
    basisUrl: basisUrlAus(process.env),
    versand: mailVersandFuer(process.env, umgebung),
  };
}
