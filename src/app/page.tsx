import Link from "next/link";
import { Hauptknopf } from "@/app/_bausteine/knoepfe";
import { STARTSEITE_ZIELE } from "./startseite-ziele";

// Startseite „/“. Wer hier landet, kennt meist nur die Adresse: Fans kommen über den Link ihres
// Vereins direkt auf die Aktionsseite, Vereine über ihre Einladung, Sponsoren über ihren Link.
// Die Seite erklärt kurz, was Hometurf ist, und schickt jede Gruppe an die richtige Stelle.
// Statisch, ohne Daten. Gestaltet nach docs/design.md (C·c), nur mit Klassen hier, weil
// globals.css und das Wurzel-Layout zur Fassung der Aktionsseite zählen.

const LINK = "font-semibold text-schwarz underline underline-offset-2";
const PANEL = "rounded-xl bg-creme p-5 lg:p-6";

export default function Startseite() {
  return (
    <div className="flex flex-1 flex-col bg-grund text-[15px] leading-[1.45] text-schwarz">
      <header className="auf-dunkel bg-schwarz text-creme">
        <div className="mx-auto flex min-h-14 w-full max-w-[1280px] items-center gap-2.5 px-4 py-1.5 lg:px-6">
          <span aria-hidden="true" className="grid size-[30px] place-items-center rounded-[9px] bg-orange text-schwarz">
            <svg width="20" height="20" viewBox="0 0 20 20">
              <path d="M3 15l7-8 7 8" fill="none" stroke="currentColor" strokeWidth="3" />
            </svg>
          </span>
          <span className="schrift-titel text-[14px] tracking-[-0.01em] text-creme">Hometurf</span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 pt-6 pb-10 lg:px-6 lg:pt-10">
        <h1 className="schrift-titel m-0 text-[clamp(20px,6vw,24px)] leading-tight lg:text-[30px]">
          Sponsoring für Sportvereine
        </h1>
        <p className="mt-3 max-w-[60ch]">
          Mit Hometurf unterstützen regionale Sponsoren Sportvereine. Fans machen bei einer Aktion für ihren Verein mit,
          und jede bestätigte Teilnahme bringt dem Verein einen festen Betrag, bis zu einer Obergrenze.
        </p>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          <section aria-labelledby="fuer-vereine" className={PANEL}>
            <h2 id="fuer-vereine" className="m-0 text-[16px] font-semibold">
              Für Vereine
            </h2>
            <p className="mt-2">
              Dein Verein ist zu einer Aktion eingeladen? Mit der E-Mail-Adresse aus der Einladung bekommst du einen
              Link zum Anmelden.
            </p>
            <div className="mt-4">
              <Hauptknopf href={STARTSEITE_ZIELE.vereinAnmelden}>Als Verein anmelden</Hauptknopf>
            </div>
          </section>

          <section aria-labelledby="fuer-fans" className={PANEL}>
            <h2 id="fuer-fans" className="m-0 text-[16px] font-semibold">
              Für Fans
            </h2>
            <p className="mt-2">
              Mitmachen geht über den Link, den dein Verein teilt. Abmelden und Löschen gehen über die Links in deiner
              Bestätigungsmail.
            </p>
            <p className="mt-1">
              <Link
                href={STARTSEITE_ZIELE.auskunft}
                prefetch={false}
                className={`inline-flex min-h-11 items-center ${LINK}`}
              >
                Auskunft über deine Daten anfordern
              </Link>
            </p>
          </section>

          <section aria-labelledby="fuer-sponsoren" className={PANEL}>
            <h2 id="fuer-sponsoren" className="m-0 text-[16px] font-semibold">
              Für Sponsoren
            </h2>
            <p className="mt-2">
              Den Stand eurer Aktion seht ihr über euren persönlichen Link. Ihr bekommt Zahlen und einen
              Abschlussbericht, keine Kontaktdaten.
            </p>
            <p className="mt-2">
              Interesse an einer Aktion? Die Kontaktdaten stehen im{" "}
              <Link href={STARTSEITE_ZIELE.impressum} prefetch={false} className={LINK}>
                Impressum
              </Link>
              .
            </p>
          </section>
        </div>

        <p className="mt-8 text-[13px] text-grau">
          <Link
            href={STARTSEITE_ZIELE.betrieb}
            prefetch={false}
            className="inline-flex min-h-11 items-center text-grau underline underline-offset-2"
          >
            Anmelden für Betreiber
          </Link>
        </p>
      </main>
    </div>
  );
}
