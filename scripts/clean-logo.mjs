/**
 * Prepare a sponsor logo for the site: removes a flat white background
 * ("colour to alpha", so anti-aliased edges stay clean), then trims the
 * empty margin. Logos that are badges with their own background
 * (e.g. Nautilus) should NOT be processed — use --trim-only.
 *
 *   node scripts/clean-logo.mjs <in> <out.png> [--trim-only]
 */
import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const [input, output, flag] = process.argv.slice(2);
if (!input || !output) {
  console.error('usage: node scripts/clean-logo.mjs <in> <out.png> [--trim-only]');
  process.exit(1);
}

let img = sharp(input).ensureAlpha();
if (flag !== '--trim-only') {
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b, a0] = [data[i], data[i + 1], data[i + 2], data[i + 3] / 255];
    // Unmix white: smallest alpha that reproduces the pixel over white.
    const a = Math.max(255 - r, 255 - g, 255 - b) / 255;
    if (a < 0.02) {
      data[i + 3] = 0;
      continue;
    }
    data[i] = Math.round((r - 255 * (1 - a)) / a);
    data[i + 1] = Math.round((g - 255 * (1 - a)) / a);
    data[i + 2] = Math.round((b - 255 * (1 - a)) / a);
    data[i + 3] = Math.round(a * a0 * 255);
  }
  img = sharp(data, { raw: info });
}
// Buffer first so input and output may be the same file.
const { data: png, info: out } = await img.trim({ threshold: 1 }).png({ compressionLevel: 9 }).toBuffer({ resolveWithObject: true });
await writeFile(output, png);
console.log(`${output}: ${out.width}×${out.height}`);
