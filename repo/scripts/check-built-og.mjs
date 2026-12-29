import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const out = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "out");
const pages = [
  "index.html",
  "about/index.html",
  "subscribe/index.html",
  "login/index.html",
];

let failed = false;
for (const rel of pages) {
  const file = path.join(out, rel);
  const html = fs.readFileSync(file, "utf8");
  const image = html.match(/property="og:image" content="([^"]+)"/)?.[1];
  const width = html.match(/property="og:image:width" content="([^"]+)"/)?.[1];
  const type = html.match(/property="og:image:type" content="([^"]+)"/)?.[1];
  const ok = image?.includes("og-image.png") && width === "200" && type === "image/png";
  console.log(`${rel}: ${ok ? "OK" : "FAIL"} | ${image ?? "no og:image"}`);
  if (!ok) failed = true;
}

process.exit(failed ? 1 : 0);
