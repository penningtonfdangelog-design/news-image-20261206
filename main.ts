// Entry point for the make.fun bounty
// "Sum up 6 December's world news in one image" (news-image-20261206).
//
// The repository holds the finished front page as news.jpg. This
// program validates that JPEG and copies it to the output directory
// under the name the grader expects, entry.png (the file is a JPEG;
// the rules say the name stays entry.png either way).
//
//   node main.ts                          writes /output/entry.png
//   MAKEFUN_OUTPUT_DIR=out node main.ts   writes out/entry.png
//
// Node 22 standard library only; no network, no dependencies.

import {
  chmodSync,
  mkdirSync,
  readFileSync,
  renameSync,
  writeFileSync,
} from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the image next to this script, never relative to the
// working directory: the grader starts node from somewhere else.
const HERE = dirname(fileURLToPath(import.meta.url));
const SOURCE = join(HERE, "news.jpg");
const ENTRY_NAME = "entry.png";

// Competition limits for the submitted image.
const MAX_BYTES = 1_048_576; // 1 MiB
const MAX_EDGE = 1024; // pixels per side

function die(reason: string): never {
  console.error(`news-image-20261206: ${reason}`);
  process.exit(1);
}

function checkJpeg(bytes: Buffer): void {
  if (bytes.length < 4) die(`news.jpg is only ${bytes.length} bytes`);
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) {
    die("news.jpg does not start with the JPEG SOI marker (FF D8)");
  }
  const last = bytes.length - 2;
  if (bytes[last] !== 0xff || bytes[last + 1] !== 0xd9) {
    die("news.jpg does not end with the JPEG EOI marker (FF D9); truncated?");
  }
  if (bytes.length > MAX_BYTES) {
    die(`news.jpg is ${bytes.length} bytes, over the 1 MiB limit`);
  }
  const { width, height } = jpegSize(bytes);
  if (width > MAX_EDGE || height > MAX_EDGE) {
    die(`news.jpg is ${width}x${height}, over the ${MAX_EDGE}px limit`);
  }
  console.log(`news.jpg: ${width}x${height} JPEG, ${bytes.length} bytes`);
}

// Walk the JPEG segment list until a start-of-frame segment (SOF0,
// SOF1 or SOF2) turns up; its payload carries height then width.
function jpegSize(bytes: Buffer): { width: number; height: number } {
  let offset = 2; // skip the SOI marker
  while (offset + 4 <= bytes.length) {
    if (bytes[offset] !== 0xff) break;
    const marker = bytes[offset + 1];
    if (marker === 0xd9) break; // EOI: no frame found
    const segmentLength = bytes.readUInt16BE(offset + 2);
    if (marker >= 0xc0 && marker <= 0xc2) {
      return {
        height: bytes.readUInt16BE(offset + 5),
        width: bytes.readUInt16BE(offset + 7),
      };
    }
    offset += 2 + segmentLength;
  }
  die("no start-of-frame segment found in news.jpg");
}

// The grader leaves MAKEFUN_OUTPUT_DIR unset and expects /output.
// A blank value is treated the same way rather than as "" (which
// would silently mean the working directory).
function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return fromEnv ? fromEnv : "/output";
}

function main(): void {
  const outDir = outputDir();
  const outPath = join(outDir, ENTRY_NAME);

  let image: Buffer;
  try {
    image = readFileSync(SOURCE);
  } catch {
    die(`cannot read the source image at ${SOURCE}`);
  }
  checkJpeg(image);

  mkdirSync(outDir, { recursive: true });

  // Write to a temporary name first, then rename into place, so a
  // reader never sees a half-written entry.
  const tmpPath = join(outDir, ".entry.png.tmp");
  writeFileSync(tmpPath, image);
  renameSync(tmpPath, outPath);
  chmodSync(outPath, 0o644);

  const written = readFileSync(outPath);
  if (!written.equals(image)) die("the copy in the output differs from news.jpg");

  const digest = createHash("sha256").update(written).digest("hex");
  console.log("front page for Sunday, 6 December 2026");
  console.log(`entry.png: ${written.length} bytes, sha256 ${digest}`);
  console.log(`written to ${outPath}`);
}

main();
