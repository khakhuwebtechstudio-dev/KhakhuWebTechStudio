import { cp, mkdir, readdir, rm } from "node:fs/promises";
import { build } from "esbuild";

const OUT = "dist";

// Project files that are not part of the website. Everything else in the
// project root (pages, images, folders) is published as it is.
const NOT_PUBLISHED = new Set([
  OUT,
  "node_modules",
  "src",
  "netlify",
  "build.js",
  "netlify.toml",
  "package.json",
  "package-lock.json",
]);

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT);

for (const name of await readdir(".")) {
  if (NOT_PUBLISHED.has(name) || (name.startsWith(".") && name !== ".well-known")) continue;
  await cp(name, `${OUT}/${name}`, { recursive: true });
}

// Bundle only the Firebase code that src/firebase.js imports.
await build({
  entryPoints: ["src/firebase.js"],
  outfile: `${OUT}/firebase.js`,
  bundle: true,
  minify: true,
  format: "esm",
  target: "es2020",
  logLevel: "info",
});
