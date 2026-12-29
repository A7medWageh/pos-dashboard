#!/usr/bin/env node
/**
 * Pre-deploy check: OG image file exists and meta helpers point to it.
 * Run: node scripts/verify-seo.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const ogPng = path.join(root, "public/assets/images/og-image.png");
const logoPng = path.join(root, "public/assets/images/logo.png");
const siteSeo = fs.readFileSync(
  path.join(root, "src/lib/site-seo.ts"),
  "utf8",
);

const errors = [];

if (!fs.existsSync(ogPng)) {
  errors.push("Missing public/assets/images/og-image.png");
} else {
  const size = fs.statSync(ogPng).size;
  if (size > 300_000) {
    errors.push(`og-image.png too large for WhatsApp (${size} bytes, max ~300KB)`);
  }
  console.log(`OK og-image.png (${(size / 1024).toFixed(1)} KB)`);
}

if (!fs.existsSync(logoPng)) {
  errors.push("Missing public/assets/images/logo.png");
} else {
  console.log(`OK logo.png (${(fs.statSync(logoPng).size / 1024).toFixed(1)} KB)`);
}

if (!siteSeo.includes('SITE_OG_IMAGE_PATH = "/assets/images/og-image.png"')) {
  errors.push("site-seo.ts must point SITE_OG_IMAGE_PATH to og-image.png");
}

if (!siteSeo.includes('type: "image/jpeg"')) {
  errors.push("site-seo.ts OG type must be image/jpeg");
}

if (errors.length) {
  console.error("\nSEO verify FAILED:");
  errors.forEach((e) => console.error(" -", e));
  process.exit(1);
}

console.log("\nSEO verify passed.");
