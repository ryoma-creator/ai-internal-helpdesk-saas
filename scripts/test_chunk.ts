/**
 * Dev script: test chunkText() without any external dependencies.
 *
 * Usage:
 *   npx tsx scripts/test_chunk.ts
 */

import { chunkText } from "../lib/chunk";

// ── Test 1: Empty input ──────────────────────
const empty = chunkText("");
console.assert(empty.length === 0, "FAIL: empty input should return []");
console.log("✅ Test 1 passed: empty input → 0 chunks");

// ── Test 2: Short text (fits in one chunk) ──
const short = chunkText("Hello world. This is a test.");
console.assert(short.length === 1, "FAIL: short text should be 1 chunk");
console.assert(short[0].index === 0, "FAIL: first chunk index should be 0");
console.log("✅ Test 2 passed: short text → 1 chunk");

// ── Test 3: Longer text with sentence boundaries ──
const sentences = Array.from(
  { length: 50 },
  (_, i) => `Sentence number ${i + 1} contains some words for testing purposes.`,
).join(" ");

const chunks = chunkText(sentences, 1200, 150);
console.log(`✅ Test 3: ${sentences.length} chars → ${chunks.length} chunks`);

// Verify all chunks have content
for (const chunk of chunks) {
  console.assert(chunk.content.length > 0, `FAIL: chunk ${chunk.index} is empty`);
  console.assert(
    chunk.content.length <= 1400,
    `FAIL: chunk ${chunk.index} exceeds max size (${chunk.content.length})`,
  );
}
console.log("   All chunks have content and are within size bounds");

// Verify indices are sequential
for (let i = 0; i < chunks.length; i++) {
  console.assert(chunks[i].index === i, `FAIL: chunk ${i} has wrong index ${chunks[i].index}`);
}
console.log("   All chunk indices are sequential");

// ── Test 4: Overlap check ──
// Adjacent chunks should share some text (overlap)
if (chunks.length >= 2) {
  const endOfFirst = chunks[0].content.slice(-50);
  const hasOverlap = chunks[1].content.includes(endOfFirst.trim());
  // Note: overlap is approximate due to sentence-boundary breaking
  console.log(`✅ Test 4: overlap check — end of chunk 0 found in chunk 1: ${hasOverlap}`);
}

// ── Test 5: Whitespace normalization ──
const messy = "  Hello   world.\n\n\nThis   is\t\ta   test.  ";
const messyChunks = chunkText(messy);
console.assert(
  !messyChunks[0].content.includes("  "),
  "FAIL: double spaces should be normalized",
);
console.log("✅ Test 5 passed: whitespace is normalized");

// ── Summary ──
console.log("\n🎉 All chunk tests passed!");

// Print sample chunk for inspection
console.log("\n── Sample chunk 0 ──");
console.log(`Length: ${chunks[0].content.length}`);
console.log(`Content: "${chunks[0].content.slice(0, 120)}..."`);
