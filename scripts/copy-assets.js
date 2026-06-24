/**
 * Run this ONCE before `npm run build` or `npm run dev` to copy your photos into public/.
 * Usage: node scripts/copy-assets.js
 */

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copyImages(srcFolder, destFolder, prefix) {
  const src = path.join(ROOT, srcFolder);
  const dest = path.join(ROOT, "public", "images", destFolder);
  ensureDir(dest);

  if (!fs.existsSync(src)) {
    console.warn(`  ⚠️  Source folder not found: ${src}`);
    return;
  }

  const files = fs
    .readdirSync(src)
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
    .sort();

  files.forEach((file, i) => {
    const from = path.join(src, file);
    const to = path.join(dest, `${prefix}_${i + 1}.jpeg`);
    fs.copyFileSync(from, to);
    console.log(`  ✓ ${path.relative(ROOT, from)}  →  ${path.relative(ROOT, to)}`);
  });
}

function copyVideo(srcFolder, filename, destName) {
  const src = path.join(ROOT, srcFolder);
  if (!fs.existsSync(src)) return;

  const files = fs.readdirSync(src).filter((f) => /\.mp4$/i.test(f));
  if (files.length === 0) return;

  const dest = path.join(ROOT, "public", "videos");
  ensureDir(dest);

  const from = path.join(src, files[0]);
  const to = path.join(dest, destName);
  fs.copyFileSync(from, to);
  console.log(`  ✓ video: ${path.relative(ROOT, from)}  →  ${path.relative(ROOT, to)}`);
}

console.log("\n📂 Copying assets into public/...\n");

// Images
copyImages("her", "her", "her");
copyImages("april 18", "april18", "april18");
copyImages("april 19", "april19", "april19");
copyImages("jan 18", "jan18", "jan18");
copyImages("23 july", "july23", "july23");
copyImages("decmeber 25", "december25", "dec25");

// Eye image
const eyeSrc = path.join(ROOT, "WhatsApp Image 2026-06-23 at 23.38.50.jpeg");
const eyeDest = path.join(ROOT, "public", "images", "eye.jpeg");
ensureDir(path.join(ROOT, "public", "images"));
if (fs.existsSync(eyeSrc)) {
  fs.copyFileSync(eyeSrc, eyeDest);
  console.log(`  ✓ eye.jpeg copied`);
} else {
  console.warn(`  ⚠️  Eye image not found at root`);
}

// Videos
copyVideo("april 19", "*.mp4", "april19.mp4");
copyVideo("23 july", "*.mp4", "july23.mp4");
copyVideo("her", "*.mp4", "her.mp4");

console.log("\n✅ Done! Now run: npm run dev\n");
