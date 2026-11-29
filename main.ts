// The Sunday Ledger — 29 November 2026 (news-image-20261129-va).
//
// Copies entry.png into $MAKEFUN_OUTPUT_DIR after checking it is a
// complete 1024x1024 PNG. Node 22, standard library only.
//
// Run from this directory with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";

const repoDir = dirname(new URL(import.meta.url).pathname);
const SOURCE = join(repoDir, "entry.png");
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const IEND_TRAILER = Buffer.from([
  0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82,
]);

function fail(message) {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

function sha256Hex(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) fail("MAKEFUN_OUTPUT_DIR is not set");
if (!existsSync(SOURCE)) fail(`${SOURCE} is missing`);

const bytes = readFileSync(SOURCE);
const sourceSize = statSync(SOURCE).size;
if (sourceSize !== bytes.length) fail(`${SOURCE} changed size while reading`);
if (bytes.length < 33) fail(`${SOURCE} is too small to be a PNG (${bytes.length} bytes)`);
if (!bytes.subarray(0, 8).equals(PNG_SIGNATURE)) fail(`${SOURCE} does not start with the PNG signature`);

const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
  fail(`${SOURCE} is ${width}x${height}, expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}`);
}

if (!bytes.subarray(bytes.length - 12).equals(IEND_TRAILER)) {
  fail(`${SOURCE} does not end with a whole-file IEND trailer`);
}

const sourceHash = sha256Hex(bytes);
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.png");
copyFileSync(SOURCE, target);

const copied = readFileSync(target);
if (copied.length !== bytes.length) {
  fail(`copy of ${SOURCE} is ${copied.length} bytes, expected ${bytes.length}`);
}
if (sha256Hex(copied) !== sourceHash) {
  fail(`copy of ${SOURCE} does not match the source checksum`);
}
if (!copied.subarray(0, 8).equals(PNG_SIGNATURE)) {
  fail(`copy at ${target} does not start with the PNG signature`);
}
if (!copied.subarray(copied.length - 12).equals(IEND_TRAILER)) {
  fail(`copy at ${target} does not end with a whole-file IEND trailer`);
}

console.log(`main.ts: entry.png ${width}x${height}, ${bytes.length} bytes, sha256 ${sourceHash}`);
console.log(`main.ts: copied to ${target}`);
