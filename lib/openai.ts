import OpenAI from "openai";

// ── Lazy singleton ──────────────────────────────

let _client: OpenAI | null = null;

function getOpenAI(): OpenAI {
  if (_client) return _client;

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error("Missing env: OPENAI_API_KEY");

  _client = new OpenAI({ apiKey });
  return _client;
}

/**
 * Singleton OpenAI client — server-side only.
 * Lazy-initialised so the module can be imported at build time.
 */
export const openai = new Proxy({} as OpenAI, {
  get(_target, prop, receiver) {
    return Reflect.get(getOpenAI(), prop, receiver);
  },
});

// ── Constants ────────────────────────────────

/** Model used for chat completions (RAG answers). */
export const CHAT_MODEL = "gpt-4.1" as const;

/** Model used to generate embeddings. */
export const EMBEDDING_MODEL = "text-embedding-3-small" as const;

/** Embedding dimension for text-embedding-3-small. */
export const EMBEDDING_DIMENSION = 1536 as const;

/** Temperature for chat completions — low for factual answers. */
export const CHAT_TEMPERATURE = 0.2 as const;

/** Number of top chunks to retrieve. */
export const TOP_K = 5 as const;

/** System prompt that constrains the model to the provided context. */
export const SYSTEM_PROMPT = `You are a helpful internal helpdesk assistant.
Answer ONLY from the provided context. If the answer is not found in the context, say "I don't have enough information to answer that question."
Always cite which document and section your answer comes from.` as const;

// ── Helpers ──────────────────────────────────

/** Maximum texts per single embeddings API call. */
const EMBEDDING_BATCH_SIZE = 100;

/**
 * Generate embeddings for an array of texts.
 * Automatically batches if > EMBEDDING_BATCH_SIZE texts.
 *
 * @param texts - Array of strings to embed
 * @returns Array of embedding vectors (same order as input)
 */
export async function createEmbeddings(texts: string[]): Promise<number[][]> {
  if (texts.length === 0) return [];

  const client = getOpenAI();
  const allEmbeddings: number[][] = [];

  for (let i = 0; i < texts.length; i += EMBEDDING_BATCH_SIZE) {
    const batch = texts.slice(i, i + EMBEDDING_BATCH_SIZE);

    const response = await client.embeddings.create({
      model: EMBEDDING_MODEL,
      input: batch,
    });

    // Sort by index to guarantee order matches input
    const sorted = response.data.sort((a, b) => a.index - b.index);
    for (const item of sorted) {
      allEmbeddings.push(item.embedding);
    }
  }

  return allEmbeddings;
}
