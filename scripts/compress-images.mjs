// Shrinks oversized photos in src/assets in place, keeping each file's name and format,
// so content files that reference them need no changes.
//
// A photo is processed when it is larger than MAX_EDGE pixels on its long side, larger than
// MAX_BYTES, or still carries camera metadata (EXIF, which can include GPS location).
// Processed photos are auto-rotated, resized to fit MAX_EDGE, re-encoded and stripped of metadata.
// Already-small photos are left untouched, so running this repeatedly changes nothing.
//
// Run locally with: npm run compress-images

import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = 'src/assets';
const MAX_EDGE = 1920;
const MAX_BYTES = 1024 * 1024;
const QUALITY = 80;

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (/\.(jpe?g|png|webp)$/i.test(entry.name)) yield full;
  }
}

const kb = bytes => `${Math.round(bytes / 1024)} KB`;
let changed = 0;

for await (const file of walk(ROOT)) {
  const input = await readFile(file);
  const { width = 0, height = 0, format, exif } = await sharp(input).metadata();
  const oversized = Math.max(width, height) > MAX_EDGE || input.length > MAX_BYTES;
  if (!oversized && !exif) continue;

  let image = sharp(input)
    .rotate() // apply the camera's orientation before metadata is dropped
    .resize({ width: MAX_EDGE, height: MAX_EDGE, fit: 'inside', withoutEnlargement: true });
  if (format === 'jpeg') image = image.jpeg({ quality: QUALITY, mozjpeg: true });
  else if (format === 'webp') image = image.webp({ quality: QUALITY });
  else if (format === 'png') image = image.png({ compressionLevel: 9 });
  else {
    console.warn(`Skipped ${file}: unsupported format "${format}" despite its extension.`);
    continue;
  }

  const output = await image.toBuffer();
  // Keep the smaller file unless metadata must be removed.
  if (output.length >= input.length && !exif) continue;

  await writeFile(file, output);
  const after = await sharp(output).metadata();
  console.log(`Compressed ${file}: ${width}x${height} ${kb(input.length)} → ${after.width}x${after.height} ${kb(output.length)}`);
  changed++;
}

console.log(changed ? `${changed} image(s) compressed.` : 'All images are already within limits.');
