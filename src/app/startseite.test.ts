import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { STARTSEITE_ZIELE } from "./startseite-ziele";

// Jeder Link der Startseite führt auf eine Seite, die es gibt.
describe("Startseite", () => {
  it.each(Object.entries(STARTSEITE_ZIELE))("verlinkt %s auf eine vorhandene Seite", (_name, ziel) => {
    expect(existsSync(join(process.cwd(), "src/app", ziel, "page.tsx")), ziel).toBe(true);
  });
});
