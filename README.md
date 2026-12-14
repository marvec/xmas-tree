# 🎄 public static void christmas()

A small Christmas game for Java developers. The JVM tree is dark. Solve **24 tiny Java puzzles**
(predict the output, or write a one-liner) to hang decorations, switch on the lights and,
finally, light the star.

**Play:** https://marvec.github.io/java-xmas-tree/

- 23 decorations plus the star: integer caches, `finally` surprises, surrogate pairs, `Set.of` duplicates and more
- Funny feedback, hints after a wrong answer, and an "Ask the elves" escape hatch
- Deep links: `#7` opens puzzle 7 (for "try #7, it's evil" in the team chat)
- A Maven-style `BUILD SUCCESSFUL` finale with a result you can copy and share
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

Puzzles live in [`src/puzzles.ts`](src/puzzles.ts). Each one is either a multiple choice or a free
input with a tolerant validator (whitespace and the trailing `;` are ignored).

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`: type-check, test, build with Bun, and
publish `dist/` to GitHub Pages.

Merry Christmas and a bug-free New Year! 🎅
