# 🎄 public static void christmas()

A small Christmas game for developers. The tree is dark. Solve **24 tiny code puzzles**
(predict the output, or write a one-liner) to hang decorations, switch on the lights and,
finally, light the star.

**Play:** https://marvec.github.io/java-xmas-tree/ · pick a language in the dropdown

| Language | Link | Flavour |
|---|---|---|
| ☕ Java | [`?lang=java`](https://marvec.github.io/java-xmas-tree/?lang=java) | Integer cache, `finally`, `Set.of`, Maven-style finale |
| 🦀 Rust | [`?lang=rust`](https://marvec.github.io/java-xmas-tree/?lang=rust) | moves, borrows, `wrapping_add`, `as` casts, Cargo-style finale |

- 23 decorations plus the star, per language; each language keeps its own progress
- Funny feedback, hints after a wrong answer, and an "Ask the elves" escape hatch
- Deep links: `#7` opens puzzle 7 (for "try #7, it's evil" in the team chat)
- A Maven-style (Java) or Cargo-style (Rust) finale with a result you can copy and share
- Background music (**off** by default, toggle top right): melody-only chiptune versions of public-domain carols
  (Jingle Bells, We Wish You a Merry Christmas, Deck the Halls, Silent Night, Joy to the World,
  God Rest Ye Merry Gentlemen), synthesized live with Web Audio. No audio files.
- Progress is saved in `localStorage`. No backend, no tracking.

## Develop

```bash
bun install
bun run dev        # dev server with hot reload
bun test           # checks the answer validators and the carol notation
bun run build      # → dist/index.html, one self-contained file
```

Puzzles live in language packs under [`src/packs/`](src/packs/). Each puzzle is either a multiple
choice or a free input with a tolerant validator (whitespace and the trailing `;` are ignored).

### Adding a language

1. Copy `src/packs/rust.ts` to `src/packs/<lang>.ts` and write 24 puzzles (the last one has `decoration: "star"`).
   Give it its own headline, keywords for highlighting, jokes and finale log.
2. Register it in `src/packs/index.ts`. It shows up in the dropdown and at `?lang=<id>`.
3. Add a few accepted and rejected answers to `src/puzzles.test.ts`, then run `bun test`.

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`: type-check, test, build with Bun, and
publish `dist/` to GitHub Pages.

Merry Christmas and a bug-free New Year! 🎅
