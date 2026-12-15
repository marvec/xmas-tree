# 🎄 public static void christmas()

A small Christmas game for developers. The tree is dark. Solve **24 tiny code puzzles**
(predict the output, or write a one-liner) to hang decorations, switch on the lights and,
finally, light the star.

**Play:** https://marvec.github.io/xmas-tree/ · pick a language in the dropdown

| Language | Link | Flavour |
|---|---|---|
| ☕ Java | [`?lang=java`](https://marvec.github.io/xmas-tree/?lang=java) | Integer cache, `finally`, `Set.of`, Maven-style finale |
| 🟣 Kotlin | [`?lang=kotlin`](https://marvec.github.io/xmas-tree/?lang=kotlin) | null safety, data classes, `when`, ranges, Gradle-style finale |
| 🟨 JavaScript | [`?lang=javascript`](https://marvec.github.io/xmas-tree/?lang=javascript) | coercion, `typeof null`, `map(parseInt)`, event loop, npm-style finale |
| 🔷 TypeScript | [`?lang=typescript`](https://marvec.github.io/xmas-tree/?lang=typescript) | narrowing, `never`, `satisfies`, `as const`, tsc-style finale |
| 🐍 Python | [`?lang=python`](https://marvec.github.io/xmas-tree/?lang=python) | mutable defaults, `round(2.5)`, late-binding lambdas, pytest-style finale |
| 🦀 Rust | [`?lang=rust`](https://marvec.github.io/xmas-tree/?lang=rust) | moves, borrows, `wrapping_add`, `as` casts, Cargo-style finale |
| 🔧 C | [`?lang=c`](https://marvec.github.io/xmas-tree/?lang=c) | array decay, unsigned comparisons, undefined behaviour, make-style finale |
| ➕ C++ | [`?lang=cpp`](https://marvec.github.io/xmas-tree/?lang=cpp) | most vexing parse, moves, RAII, `vector<bool>`, CMake-style finale |
| 🎯 Dart | [`?lang=dart`](https://marvec.github.io/xmas-tree/?lang=dart) | `~/`, const canonicalisation, cascades, records, Flutter-style finale |
| 🐘 PHP | [`?lang=php`](https://marvec.github.io/xmas-tree/?lang=php) | PHP 8 comparisons, `match`, foreach by reference, Composer-style finale |

- 23 decorations plus the star, per language; each language keeps its own progress
- Funny feedback, hints after a wrong answer, and an "Ask the elves" escape hatch
- Deep links: `#7` opens puzzle 7 (for "try #7, it's evil" in the team chat)
- A build-log finale in each language's own style (Maven, Cargo, npm, make, …) with a result you can copy and share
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
   Give it its own headline, keywords for highlighting (and `comment` if line comments aren't `//`), jokes and finale log.
2. Register it in `src/packs/index.ts`. It shows up in the dropdown and at `?lang=<id>`.
3. Add accepted and rejected answers to `src/packs/<lang>.cases.ts` (the tests require it), then run `bun test`.

### Link preview

Shared links show `public/og.jpg` (1200×630), referenced by the Open Graph and Twitter tags in
`src/index.html`. The image is rendered from `og/card.html`:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars \
  --window-size=1200,630 --screenshot=og.png "file://$PWD/og/card.html"
sips -s format jpeg -s formatOptions 85 og.png --out public/og.jpg && rm og.png
```

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`: type-check, test, build with Bun, and
publish `dist/` to GitHub Pages.

Merry Christmas and a bug-free New Year! 🎅
