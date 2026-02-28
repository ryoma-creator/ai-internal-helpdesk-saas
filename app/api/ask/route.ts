import { NextRequest, NextResponse } from "next/server";
import {
  isMockMode,
  hasOpenAIKey,
  isSupabaseConfigured,
  getMockResponse,
  generateMockAnswer,
} from "@/lib/demo";
import type { AskPayload, AskResponse, MatchedChunk } from "@/lib/types";

export const runtime = "nodejs";

export async function POST(
  request: NextRequest,
): Promise<NextResponse<AskResponse>> {
  try {
    // ── 1. Parse & validate request body ──────────
    let body: AskPayload;
    try {
      body = (await request.json()) as AskPayload;
    } catch {
      return NextResponse.json(
        { answer: "", sources: [], mode: "mock" as const, error: "Invalid JSON body." },
        { status: 400 },
      );
    }

    const question = body.question?.trim();
    if (!question) {
      return NextResponse.json(
        { answer: "", sources: [], mode: "mock" as const, error: "Missing or empty 'question' field." },
        { status: 400 },
      );
    }

    if (question.length > 2000) {
      return NextResponse.json(
        { answer: "", sources: [], mode: "mock" as const, error: "Question is too long (max 2000 characters)." },
        { status: 400 },
      );
    }

    const mock = isMockMode();
    const canEmbed = hasOpenAIKey();
    const canSearch = isSupabaseConfigured();

    // ── 2. Determine topK ────────────────────────
    const defaultTopK = 5;
    const topK =
      typeof body.topK === "number" && body.topK > 0 && body.topK <= 20
        ? body.topK
        : defaultTopK;

    // ── 3. Vector search (if possible) ───────────
    let sources: MatchedChunk[] = [];

    if (canEmbed && canSearch) {
      const { supabase } = await import("@/lib/supabase");
      const { createEmbeddings } = await import("@/lib/openai");

      // 3a. Embed the question
      let queryEmbedding: number[];
      try {
        const embeddings = await createEmbeddings([question]);
        queryEmbedding = embeddings[0];
      } catch (err) {
        const message = err instanceof Error ? err.message : "Unknown embedding error";
        // In mock mode we can fall back; in live mode this is fatal
        if (!mock) {
          return NextResponse.json(
            { answer: "", sources: [], mode: "live", error: `Failed to embed question: ${message}` },
            { status: 502 },
          );
        }
        // Fall through — sources stays empty, mock answer will be used
        console.warn("[api/ask] Embedding failed in mock mode, using keyword matcher:", message);
      }

      // 3b. RPC vector search
      if (queryEmbedding!) {
        const { data: chunks, error: rpcError } = await supabase.rpc(
          "helpdesk_match_chunks",
          {
            query_embedding: JSON.stringify(queryEmbedding),
            match_count: topK,
          },
        );

        if (rpcError) {
          if (!mock) {
            return NextResponse.json(
              { answer: "", sources: [], mode: "live", error: `Vector search failed: ${rpcError.message}` },
              { status: 500 },
            );
          }
          console.warn("[api/ask] RPC failed in mock mode:", rpcError.message);
        } else {
          sources = (chunks ?? []) as MatchedChunk[];
        }
      }
    }

    // ── 4. MOCK path — deterministic answer ──────
    if (mock) {
      // Simulate slight latency for realism
      await new Promise((r) => setTimeout(r, 300 + Math.random() * 700));

      // If vector search returned real sources, build answer from them;
      // otherwise fall back to keyword-matched mock responses.
      let answer: string;
      if (sources.length > 0) {
        answer = generateMockAnswer(question, sources);
      } else {
        const mockRes = getMockResponse(question);
        answer = mockRes.answer;
        sources = mockRes.sources; // mock sources for UI
      }

      return NextResponse.json({ answer, sources, mode: "mock" });
    }

    // ── 5. LIVE path — OpenAI chat completion ────
    const {
      openai,
      CHAT_MODEL,
      CHAT_TEMPERATURE,
      SYSTEM_PROMPT,
    } = await import("@/lib/openai");

    if (sources.length === 0) {
      return NextResponse.json({
        answer:
          "No relevant documents found. Please upload documents first, then try again.",
        sources: [],
        mode: "live",
      });
    }

    // Build context from retrieved chunks
    const context = sources
      .map(
        (chunk, i) =>
          `[Source ${i + 1} | similarity: ${chunk.similarity.toFixed(3)}]\n${chunk.content}`,
      )
      .join("\n\n---\n\n");

    let answer: string;
    try {
      const completion = await openai.chat.completions.create({
        model: CHAT_MODEL,
        temperature: CHAT_TEMPERATURE,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          {
            role: "user",
            content: `Context:\n\n${context}\n\n---\n\nQuestion: ${question}`,
          },
        ],
      });

      answer =
        completion.choices[0]?.message?.content?.trim() ??
        "The model returned an empty response.";
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown chat error";
      return NextResponse.json(
        { answer: "", sources: [], mode: "live", error: `Chat completion failed: ${message}` },
        { status: 502 },
      );
    }

    return NextResponse.json({ answer, sources, mode: "live" });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Internal server error";
    console.error("[POST /api/ask] Unhandled error:", err);

    return NextResponse.json(
      { answer: "", sources: [], mode: "mock", error: message },
      { status: 500 },
    );
  }
}
