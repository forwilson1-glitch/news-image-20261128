import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry for make.fun "Sum up 28 November's world news in one image":
// the image is drawn once and shipped in the repo; this program only
// copies it to /output/entry.png, so both runs write identical bytes.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const data = readFileSync(join(here, "entry.png"));
if (data.length < 8 || data[0] !== 0x89 || data[1] !== 0x50) {
  throw new Error("entry.png is not a PNG file");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.png"), data);
