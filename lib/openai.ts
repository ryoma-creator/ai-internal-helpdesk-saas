import OpenAI from "openai";

const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
  throw new Error("Missing env: OPENAI_API_KEY");
}

/** Singleton OpenAI client — server-side only. */
export const openai = new OpenAI({ apiKey });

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
