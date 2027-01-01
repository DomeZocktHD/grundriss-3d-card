import { build } from "esbuild";
import { readFileSync } from "node:fs";
const { version } = JSON.parse(readFileSync("package.json", "utf8"));
await build({ entryPoints: ["src/card.js"], bundle: true, format: "esm", minify: true, loader: { ".css": "text" }, legalComments: "eof", define: { __VERSION__: JSON.stringify(version) }, outfile: "dist/grundriss-3d-card.js", logLevel: "info" });
