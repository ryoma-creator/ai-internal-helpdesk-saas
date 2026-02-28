/**
 * Dev script: test PDF extraction + chunking end-to-end.
 *
 * Usage:
 *   npx tsx scripts/test_pdf.ts <path-to-pdf>
 *
 * Example:
 *   npx tsx scripts/test_pdf.ts ~/Downloads/sample.pdf
 */

import { readFileSync } from "fs";
import { resolve } from "path";
import { extractText } from "../lib/pdf";
import { chunkText } from "../lib/chunk";

async function main(): Promise<void> {
  const filePath = process.argv[2];

  if (!filePath) {
    console.error("Usage: npx tsx scripts/test_pdf.ts <path-to-pdf>");
    process.exit(1);
  }

  const absolutePath = resolve(filePath);
  console.log(`📄 Reading: ${absolutePath}`);

  const buffer = readFileSync(absolutePath);
  console.log(`   File size: ${(buffer.length / 1024).toFixed(1)} KB`);

  console.log("\n🔍 Extracting text...");
  const text = await extractText(buffer);
  console.log(`   Extracted ${text.length} characters`);
  console.log(`   First 200 chars: "${text.slice(0, 200)}..."`);

  console.log("\n✂️  Chunking...");
  const chunks = chunkText(text, 1200, 150);
  console.log(`   Created ${chunks.length} chunks`);

  for (const chunk of chunks) {
    console.log(
      `   [${chunk.index}] ${chunk.content.length} chars: "${chunk.content.slice(0, 80)}..."`,
    );
  }

  console.log("\n🎉 PDF extraction + chunking test complete!");
}

main().catch((err: unknown) => {
  console.error("❌ Error:", err);
  process.exit(1);
});
