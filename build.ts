// Builds one self-contained dist/index.html (JS + CSS inlined), so it works
// from any GitHub Pages sub-path without fiddling with publicPath.
import { rmSync } from "node:fs";

rmSync("dist", { recursive: true, force: true });

const result = await Bun.build({
  entrypoints: ["./src/index.html"],
  compile: true,
  target: "browser",
  outdir: "./dist",
  minify: true,
});

if (!result.success) {
  console.error("🎄 Build failed:");
  for (const log of result.logs) console.error(log);
  process.exit(1);
}

await Bun.write("dist/.nojekyll", "");
for (const out of result.outputs) console.log("🎁 Built:", out.path);
