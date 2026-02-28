/**
 * Extract all text from a PDF buffer.
 * Uses pdf-parse v1 — stable, Node.js native, no DOM dependencies.
 *
 * require() is used instead of import to avoid Turbopack's broken
 * external-module resolution in Next.js 16.
 *
 * @param buffer - Raw PDF file contents
 * @returns The extracted plain text (all pages concatenated)
 */
export async function extractText(buffer: Buffer): Promise<string> {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const pdfParse = require("pdf-parse") as (
    buf: Buffer,
  ) => Promise<{ text: string }>;

  const result = await pdfParse(buffer);
  const text = result.text.trim();

  if (!text) {
    throw new Error("PDF contained no extractable text");
  }

  return text;
}
