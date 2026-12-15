import { describe, expect, test } from "bun:test";
import { check, normalize, type InputPuzzle } from "./puzzles";
import { PACKS } from "./packs";
import { CAROLS, parse } from "./music";

for (const pack of PACKS) {
  describe(`${pack.id} pack`, () => {
    test("has exactly 24 puzzles, numbered 1..24, star last", () => {
      expect(pack.puzzles.map((p) => p.id)).toEqual(Array.from({ length: 24 }, (_, i) => i + 1));
      expect(pack.puzzles[23]!.decoration).toBe("star");
      expect(pack.puzzles.filter((p) => p.decoration === "star")).toHaveLength(1);
    });

    test("every input puzzle accepts its own solution", () => {
      for (const p of pack.puzzles) if (p.kind === "input") expect(check(p, p.solution)).toBe(true);
    });

    test("every choice puzzle has a valid, unique set of choices", () => {
      for (const p of pack.puzzles)
        if (p.kind === "choice") {
          expect(p.correct).toBeLessThan(p.choices.length);
          expect(new Set(p.choices).size).toBe(p.choices.length);
        }
    });

    test("has jokes and a finale", () => {
      expect(pack.wrong.length).toBeGreaterThan(3);
      expect(pack.right.length).toBeGreaterThan(3);
      const log = pack.finale({ wrong: 2, assists: 1, time: "5:00 min", year: 2026 });
      expect(log).toContain("5:00 min");
    });
  });
}

test("pack ids are unique", () => {
  expect(new Set(PACKS.map((p) => p.id)).size).toBe(PACKS.length);
});

describe("normalize", () => {
  test("collapses whitespace around punctuation and drops trailing semicolons", () => {
    expect(normalize("  for ( String g : gifts ) {  ")).toBe("for(String g:gifts){");
    expect(normalize('"Ho" . repeat( 3 ) ;')).toBe('"Ho".repeat(3)');
  });
});

const cases: Record<string, [number, string, boolean][]> = Object.fromEntries(
  await Promise.all(PACKS.map(async (p) => [p.id, (await import(`./packs/${p.id}.cases.ts`)).cases])),
);

for (const [packId, list] of Object.entries(cases)) {
  const pack = PACKS.find((p) => p.id === packId)!;
  describe(`${packId}: tolerant answers`, () => {
    test("has cases", () => expect(list.length).toBeGreaterThan(5));
    for (const [id, answer, ok] of list)
      test(`#${id}: ${JSON.stringify(answer)} → ${ok}`, () =>
        expect(check(pack.puzzles.find((p) => p.id === id)! as InputPuzzle, answer)).toBe(ok));
  });
}

describe("carols", () => {
  test("every carol parses into valid notes", () => {
    for (const c of CAROLS) {
      const notes = parse(c.notes);
      expect(notes.length).toBeGreaterThan(10);
      for (const n of notes) {
        expect(n.beats).toBeGreaterThan(0);
        if (n.freq !== null) expect(n.freq).toBeGreaterThan(100);
      }
    }
  });
});
