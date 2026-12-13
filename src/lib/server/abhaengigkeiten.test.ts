import { afterEach, describe, expect, it, vi } from "vitest";
import { basisUrlAus, fanVorgaengeGesperrt } from "./abhaengigkeiten";

describe("Sperre der Fan-Vorgänge in Seite und Server Actions", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("sperrt auf Vercel-Produktion, auch ohne APP_UMGEBUNG", () => {
    vi.stubEnv("APP_UMGEBUNG", "");
    vi.stubEnv("VERCEL_ENV", "production");
    expect(fanVorgaengeGesperrt()).toBe(true);
  });

  it("sperrt mit APP_UMGEBUNG=produktion und lässt lokal und test zu", () => {
    vi.stubEnv("VERCEL_ENV", "");
    vi.stubEnv("APP_UMGEBUNG", "produktion");
    expect(fanVorgaengeGesperrt()).toBe(true);
    vi.stubEnv("APP_UMGEBUNG", "test");
    expect(fanVorgaengeGesperrt()).toBe(false);
    vi.stubEnv("APP_UMGEBUNG", "lokal");
    expect(fanVorgaengeGesperrt()).toBe(false);
  });
});

describe("Herkunft der Seite (basisUrlAus)", () => {
  const fest = "https://fest.example.invalid";
  const branch = "hometurf-git-zweig-beispiel.vercel.app";

  it("nimmt auf einer Preview mit APP_UMGEBUNG=test die Branch-Adresse von Vercel", () => {
    expect(
      basisUrlAus({ VERCEL_ENV: "preview", APP_UMGEBUNG: "test", APP_BASIS_URL: fest, VERCEL_BRANCH_URL: branch }),
    ).toBe(`https://${branch}`);
  });

  it("nimmt in Produktion immer APP_BASIS_URL, auch wenn APP_UMGEBUNG falsch test sagt", () => {
    expect(
      basisUrlAus({ VERCEL_ENV: "production", APP_UMGEBUNG: "test", APP_BASIS_URL: fest, VERCEL_BRANCH_URL: branch }),
    ).toBe(fest);
  });

  it("nimmt auf einer Preview ohne APP_UMGEBUNG=test APP_BASIS_URL", () => {
    expect(
      basisUrlAus({ VERCEL_ENV: "preview", APP_UMGEBUNG: "produktion", APP_BASIS_URL: fest, VERCEL_BRANCH_URL: branch }),
    ).toBe(fest);
  });

  it("nimmt lokal APP_BASIS_URL und übergeht VERCEL_BRANCH_URL", () => {
    expect(basisUrlAus({ APP_BASIS_URL: "http://localhost:3000", VERCEL_BRANCH_URL: branch })).toBe(
      "http://localhost:3000",
    );
  });

  it("bricht auf der Preview ab, wenn VERCEL_BRANCH_URL fehlt, statt auf etwas anderes auszuweichen", () => {
    expect(() => basisUrlAus({ VERCEL_ENV: "preview", APP_UMGEBUNG: "test", APP_BASIS_URL: fest })).toThrow(
      "VERCEL_BRANCH_URL",
    );
  });

  it("lehnt eine Branch-Adresse mit Pfad ab", () => {
    expect(() =>
      basisUrlAus({ VERCEL_ENV: "preview", APP_UMGEBUNG: "test", VERCEL_BRANCH_URL: `${branch}/pfad` }),
    ).toThrow("VERCEL_BRANCH_URL");
  });

  it("nimmt auf einer Preview ohne APP_UMGEBUNG (also lokal) APP_BASIS_URL", () => {
    expect(basisUrlAus({ VERCEL_ENV: "preview", APP_BASIS_URL: fest, VERCEL_BRANCH_URL: branch })).toBe(fest);
  });

  it("bricht außerhalb der Preview ab, wenn APP_BASIS_URL fehlt", () => {
    expect(() => basisUrlAus({ VERCEL_ENV: "production", VERCEL_BRANCH_URL: branch })).toThrow("APP_BASIS_URL");
  });
});
