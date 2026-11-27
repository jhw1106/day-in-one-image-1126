// news-image-20261126 — "The Day in One Image", Thursday 26 November 2026.
//
// The entry is entry.png: a 1024x1024 broadsheet front page that sums up the
// day's world news. The page was laid out as design.html (kept in this repo
// as the design source) with flat editorial illustration in inline SVG, then
// screenshotted with headless Chromium. This program does one thing: it
// hands that finished picture to the grader, copying it byte-for-byte into
// the output directory as entry.png.
//
// The grader runs it offline with a writable /output. For a local test, set
// MAKEFUN_OUTPUT_DIR to a scratch directory instead:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// A byte-for-byte copy means repeated runs always land the same file, so
// the output is deterministic.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The eight bytes every PNG file starts with.
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

// The competition caps the image at 1 MiB.
const MAX_BYTES = 1048576;

// CRC-32 (IEEE, the checksum PNG chunks carry), computed over a chunk's
// type bytes plus its data. Built here from the standard polynomial so the
// program stays dependency-free.
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Buffer): number {
  let c = 0xffffffff;
  for (const b of bytes) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const entryPath = new URL('./entry.png', import.meta.url);

if (!existsSync(entryPath)) {
  fail(`entry.png is not sitting next to main.ts (${entryPath.pathname})`);
}
const png = readFileSync(entryPath);
if (png.length === 0) fail('entry.png is empty');
if (png.length > MAX_BYTES) {
  fail(`entry.png is ${png.length} bytes, over the 1 MiB (${MAX_BYTES}) limit`);
}
if (!png.subarray(0, PNG_MAGIC.length).equals(PNG_MAGIC)) {
  fail('entry.png does not open with the PNG signature — the image is damaged');
}

// The first chunk of a PNG is IHDR: a 4-byte length, the four letters
// "IHDR", then width and height as big-endian 32-bit values at byte offsets
// 16 and 20. This competition wants exactly 1024 by 1024 pixels.
if (png.length < 24 || png.subarray(12, 16).toString('ascii') !== 'IHDR') {
  fail('entry.png has no IHDR chunk — the image is damaged');
}
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  fail(`entry.png is ${width}x${height}, but the competition needs 1024x1024`);
}

// The IHDR chunk carries its own CRC over its type and data (bytes 12-28,
// stored at bytes 29-32). Checking it catches a header that was corrupted
// in place — the dimensions above could otherwise read fine from damaged
// bytes while the file still fails the gate.
const ihdrCrc = png.readUInt32BE(29);
if (crc32(png.subarray(12, 29)) !== ihdrCrc) {
  fail('entry.png has a bad IHDR checksum — the image header is damaged');
}

// A complete PNG closes with a 12-byte IEND chunk: a zero length, the
// letters "IEND", and the fixed CRC 0xAE426082. A file cut short in the
// middle would still clear the checks above, so verifying the tail catches
// a truncated copy before it is handed in.
const IEND_SIZE = 12;
if (png.length < IEND_SIZE) fail('entry.png is too short to contain an IEND chunk');
const tail = png.subarray(png.length - IEND_SIZE);
if (tail.readUInt32BE(0) !== 0 || tail.subarray(4, 8).toString('ascii') !== 'IEND' || tail.readUInt32BE(8) !== 0xae426082) {
  fail('entry.png does not end with a valid IEND chunk — the image is truncated or damaged');
}

mkdirSync(outDir, { recursive: true });
const destination = join(outDir, 'entry.png');
writeFileSync(destination, png);

// Verify the copy landed intact before reporting success: re-read the
// written file and compare it byte-for-byte with the source. A short or
// corrupted write (disk full, interrupted copy) would otherwise be handed
// in silently, since the checks above only inspected the source buffer.
const written = readFileSync(destination);
if (written.length !== png.length || !written.equals(png)) {
  fail(`copy to ${destination} does not match entry.png — the output is damaged`);
}

console.log(`wrote ${destination} (${png.length} bytes)`);
