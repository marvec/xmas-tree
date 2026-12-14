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

const cases: Record<string, [number, string, boolean][]> = {
  java: [
    [4, ' "Ho".repeat( 3 ); ', true],
    [4, '"HoHoHo"', false],
    [8, "record Elf(String name, int age) { }", true],
    [8, "public record Elf(String n,int a){}", true],
    [8, "class Elf {}", false],
    [9, "nullClaus", true],
    [9, "NullPointerException", false],
    [13, "s -> s.isEmpty()", true],
    [13, "(x) -> x.length() == 0", true],
    [13, "s -> t.isEmpty()", false],
    [18, ".orElse", true],
    [19, " -56 ", true],
    [22, "for (var g : gifts) {", true],
    [22, "for (final String g: gifts)", true],
    [22, "for (int i = 0; i < gifts.size(); i++)", false],
    [24, "System.out.println(“Merry Christmas!”);", true],
    [24, 'IO.println("Merry Christmas")', true],
    [24, 'System.out.println("Happy Easter")', false],
  ],
  rust: [
    [4, '"Ho".repeat(3)', true],
    [7, "10", true],
    [7, "0", false],
    [8, "struct Elf { name: String, age: u32 }", true],
    [8, "pub struct Elf { pub name: String, pub age: u32, }", true],
    [8, "struct Elf(String, u32);", false],
    [9, "-3", true],
    [9, "-4", false],
    [10, "coal", true],
    [11, "parse", true],
    [11, ".parse::<u32>()", true],
    [11, "into", false],
    [13, "filter", true],
    [13, "map", false],
    [18, "vec![1, 2, 3]", true],
    [18, "vec! [ 1,2,3 ]", true],
    [18, "Vec::from([1, 2, 3])", false],
    [19, "44", true],
    [22, "for gift in &gifts {", true],
    [22, "for g in gifts.iter()", true],
    [22, "for gift in gifts", true],
    [22, "gifts.iter().for_each(|g| {})", false],
    [24, 'println!("Merry Christmas");', true],
    [24, 'println!("Merry Christmas!")', true],
    [24, 'println("Merry Christmas")', false],
  ],
};

for (const [packId, list] of Object.entries(cases)) {
  const pack = PACKS.find((p) => p.id === packId)!;
  describe(`${packId}: tolerant answers`, () => {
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
