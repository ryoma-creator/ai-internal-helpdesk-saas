/** A single text chunk with its index in the sequence. */
export interface TextChunk {
  content: string;
  index: number;
}

/**
 * Split text into overlapping chunks for embedding.
 *
 * Strategy:
 * - Splits on sentence boundaries (period/newline) when possible
 * - Falls back to word boundaries
 * - Each chunk overlaps the previous by `overlap` characters
 *
 * @param text    - Full document text
 * @param size    - Target chunk size in characters (default 1200)
 * @param overlap - Character overlap between consecutive chunks (default 150)
 * @returns Array of TextChunk objects
 */
export function chunkText(
  text: string,
  size: number = 1200,
  overlap: number = 150,
): TextChunk[] {
  if (!text || text.trim().length === 0) {
    return [];
  }

  // Normalize whitespace: collapse runs of whitespace into single spaces
  const normalized = text.replace(/\s+/g, " ").trim();

  if (normalized.length <= size) {
    return [{ content: normalized, index: 0 }];
  }

  const chunks: TextChunk[] = [];
  let start = 0;
  let chunkIndex = 0;

  while (start < normalized.length) {
    let end = Math.min(start + size, normalized.length);

    // If we're not at the end of the text, try to break at a sentence boundary
    if (end < normalized.length) {
      const segment = normalized.slice(start, end);

      // Look for the last sentence-ending punctuation followed by a space
      const sentenceBreak = findLastBreak(segment, /[.!?]\s/g);

      if (sentenceBreak !== -1 && sentenceBreak > size * 0.3) {
        // Break after the punctuation + space
        end = start + sentenceBreak + 2;
      } else {
        // Fall back to last space
        const spaceBreak = segment.lastIndexOf(" ");
        if (spaceBreak > size * 0.3) {
          end = start + spaceBreak + 1;
        }
        // Otherwise just use the hard cut at `size`
      }
    }

    const content = normalized.slice(start, end).trim();
    if (content.length > 0) {
      chunks.push({ content, index: chunkIndex });
      chunkIndex++;
    }

    // If we've reached the end of the text, stop
    if (end >= normalized.length) {
      break;
    }

    // Move start forward, accounting for overlap
    const advance = end - start - overlap;
    start += Math.max(advance, 1); // Always advance at least 1 char
  }

  return chunks;
}

/**
 * Find the last match position of a regex in a string.
 * Returns the index of the last match, or -1 if none found.
 */
function findLastBreak(text: string, pattern: RegExp): number {
  let lastIndex = -1;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    lastIndex = match.index;
  }

  return lastIndex;
}
