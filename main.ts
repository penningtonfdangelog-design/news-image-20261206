// Entry point for the 6 December 2026 world-news front page.
//
// The artwork itself ships next to this file as news.jpg. Running this
// script checks that the picture really is the expected 1024x1024 JPEG
// and then publishes a byte-for-byte copy as entry.png in the output
// directory (the make.fun runner collects /output/entry.png; set
// MAKEFUN_OUTPUT_DIR to send it somewhere else while testing locally).
//
// Node 22, standard library only. Type annotations are erasable, so
// `node main.ts` runs it directly with no build step.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;
// A detailed 1024x1024 front page lands somewhere in the hundreds of
// kilobytes. Anything far outside this window is not our picture.
const MIN_BYTES = 20_000;
const MAX_BYTES = 8_000_000;

// Start-of-frame markers carry the pixel dimensions. The 0xC0..0xCF
// range also holds a few table/conditioning segments (0xC4, 0xC8,
// 0xCC) that are not frames and must be skipped over.
const FRAME_MARKERS = new Set([
  0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce,
  0xcf,
]);

function bail(reason: string): never {
  console.error(`entry check failed: ${reason}`);
  process.exit(1);
}

interface FrameSize {
  width: number;
  height: number;
}

// Walk the JPEG segment list until a start-of-frame segment turns up
// and read the dimensions out of it. Returns null when the walk runs
// off the end of the data or hits the compressed scan first, which
// means the file is truncated or not really a JPEG at all.
function measureFrame(data: Buffer): FrameSize | null {
  let offset = 2; // first segment starts right after the SOI marker
  while (offset + 4 <= data.length) {
    if (data[offset] !== 0xff) return null;
    const marker = data[offset + 1];
    // 0xFFD8 is SOI again, 0xFFDA starts the entropy-coded scan:
    // either way there is no frame header left to find.
    if (marker === 0xd8 || marker === 0xda) return null;
    const segmentLength = data.readUInt16BE(offset + 2);
    if (segmentLength < 2) return null;
    if (FRAME_MARKERS.has(marker)) {
      // Layout after the length field: precision (1 byte), height
      // (2 bytes), width (2 bytes), component count (1 byte).
      if (offset + 2 + segmentLength > data.length) return null;
      return {
        height: data.readUInt16BE(offset + 5),
        width: data.readUInt16BE(offset + 7),
      };
    }
    offset += 2 + segmentLength;
  }
  return null;
}

function inspectPicture(data: Buffer): void {
  if (data.length < MIN_BYTES || data.length > MAX_BYTES) {
    bail(
      `news.jpg is ${data.length} bytes, outside the plausible ` +
        `${MIN_BYTES}..${MAX_BYTES} range for this front page`,
    );
  }
  const startsRight = data[0] === 0xff && data[1] === 0xd8;
  const endsRight =
    data[data.length - 2] === 0xff && data[data.length - 1] === 0xd9;
  if (!startsRight) bail("news.jpg does not begin with a JPEG SOI marker");
  if (!endsRight) bail("news.jpg does not end with a JPEG EOI marker");

  const size = measureFrame(data);
  if (size === null) {
    bail("could not find a JPEG start-of-frame segment in news.jpg");
  }
  if (size.width !== EXPECTED_WIDTH || size.height !== EXPECTED_HEIGHT) {
    bail(
      `news.jpg is ${size.width}x${size.height}, ` +
        `expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}`,
    );
  }
}

function main(): void {
  // Resolve the picture relative to this script, never the caller's
  // working directory, so the runner can invoke us from anywhere.
  const here = dirname(fileURLToPath(import.meta.url));
  const picturePath = join(here, "news.jpg");

  let picture: Buffer;
  try {
    picture = readFileSync(picturePath);
  } catch (error) {
    bail(`cannot read ${picturePath}: ${(error as Error).message}`);
  }
  inspectPicture(picture);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR
    ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
    : "/output";
  const destination = join(outputDir, "entry.png");

  // The runner normally provides /output, but a fresh local checkout
  // (or a MAKEFUN_OUTPUT_DIR pointing somewhere new) may not have the
  // directory yet; creating it is cheaper than failing the entry.
  try {
    mkdirSync(outputDir, { recursive: true });
  } catch (error) {
    bail(
      `cannot create output directory ${outputDir}: ` +
        `${(error as Error).message}`,
    );
  }

  try {
    writeFileSync(destination, picture);
    chmodSync(destination, 0o644);
  } catch (error) {
    bail(`cannot write ${destination}: ${(error as Error).message}`);
  }

  // Read the copy back and compare it against the source so a short
  // or corrupted write can never slip through as a valid entry.
  const written = readFileSync(destination);
  if (!written.equals(picture)) {
    bail(
      `written copy differs from news.jpg ` +
        `(${written.length} bytes written, ${picture.length} expected)`,
    );
  }

  console.log(
    `entry.png ready: ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT} JPEG, ` +
      `${picture.length} bytes, copied to ${destination}`,
  );
}

main();
