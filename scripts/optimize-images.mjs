// Converts PNG/JPG images to WebP next to the originals.
// Usage: node scripts/optimize-images.mjs [dir=public] [--max=2000] [--quality=80]
import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const args = process.argv.slice(2);
const dir = args.find(a => !a.startsWith("--")) ?? "public";
const opt = name => Number(args.find(a => a.startsWith(`--${name}=`))?.split("=")[1]);
const maxSize = opt("max") || 2000;
const quality = opt("quality") || 80;

// Kept as PNG on purpose: used as favicon/icon.
const skip = new Set(["logo.png"]);

const kb = bytes => `${Math.round(bytes / 1024)} KB`;

for (const file of await readdir(dir)) {
  if (!/\.(png|jpe?g)$/i.test(file) || skip.has(file)) continue;
  const input = path.join(dir, file);
  const output = input.replace(/\.(png|jpe?g)$/i, ".webp");
  await sharp(input)
    .resize({ width: maxSize, height: maxSize, fit: "inside", withoutEnlargement: true })
    .webp({ quality })
    .toFile(output);
  const [before, after] = await Promise.all([stat(input), stat(output)]);
  console.log(`${file} ${kb(before.size)} -> ${path.basename(output)} ${kb(after.size)}`);
}
