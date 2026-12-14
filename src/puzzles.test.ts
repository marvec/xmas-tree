import { describe, expect, test } from "bun:test";
import { PUZZLES, check, normalize, type InputPuzzle } from "./puzzles";

const byId = (id: number) => PUZZLES.find((p) => p.id === id)! as InputPuzzle;

describe("puzzles", () => {
  test("there are exactly 24, numbered 1..24, star last", () => {
    expect(PUZZLES.map((p) => p.id)).toEqual(Array.from({ length: 24 }, (_, i) => i + 1));
    expect(PUZZLES[23]!.decoration).toBe("star");
  });

  test("every input puzzle accepts its own solution", () => {
    for (const p of PUZZLES) if (p.kind === "input") expect(check(p, p.solution)).toBe(true);
  });

  test("every choice puzzle has a valid correct index", () => {
    for (const p of PUZZLES)
      if (p.kind === "choice") expect(p.correct).toBeLessThan(p.choices.length);
  });
});

describe("normalize", () => {
  test("collapses whitespace around punctuation and drops trailing semicolons", () => {
    expect(normalize("  for ( String g : gifts ) {  ")).toBe("for(String g:gifts){");
    expect(normalize('"Ho" . repeat( 3 ) ;')).toBe('"Ho".repeat(3)');
  });
});

describe("tolerant answers", () => {
  const cases: [number, string, boolean][] = [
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
  ];
  for (const [id, answer, ok] of cases)
    test(`#${id}: ${JSON.stringify(answer)} → ${ok}`, () => expect(check(byId(id), answer)).toBe(ok));
});

import { CAROLS, parse } from "./music";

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
