import { NextRequest, NextResponse } from "next/server";
import { extractText } from "@/lib/pdf";
import { chunkText } from "@/lib/chunk";
import { isMockMode } from "@/lib/demo";
import type { UploadResponse, HelpdeskDocument } from "@/lib/types";

export const runtime = "nodejs";

/** Maximum PDF file size: 20 MB */
const MAX_FILE_SIZE = 20 * 1024 * 1024;

export async function POST(
  request: NextRequest,
): Promise<NextResponse<UploadResponse>> {
  try {
    // ── 1. Parse multipart form data ──────────────
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { success: false, error: "Missing or invalid 'file' field. Send a PDF file." },
        { status: 400 },
      );
    }

    if (!file.name.toLowerCase().endsWith(".pdf")) {
      return NextResponse.json(
        { success: false, error: "Only PDF files are accepted." },
        { status: 400 },
      );
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { success: false, error: `File too large. Maximum size is ${MAX_FILE_SIZE / 1024 / 1024} MB.` },
        { status: 400 },
      );
    }

    if (file.size === 0) {
      return NextResponse.json(
        { success: false, error: "File is empty." },
        { status: 400 },
      );
    }

    // ── DEMO MODE ─────────────────────────────────
    if (isMockMode()) {
      // Still extract text to validate the PDF is parseable
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      try {
        const text = await extractText(buffer);
        const chunks = chunkText(text, 1200, 150);

        // Simulate processing delay
        await new Promise((r) => setTimeout(r, 800 + Math.random() * 1200));

        return NextResponse.json(
          {
            success: true,
            documentId: crypto.randomUUID(),
            chunksCreated: chunks.length,
          },
          { status: 201 },
        );
      } catch (err) {
        const message = err instanceof Error ? err.message : "Unknown PDF parsing error";
        return NextResponse.json(
          { success: false, error: `Failed to extract text from PDF: ${message}` },
          { status: 422 },
        );
      }
    }

    // ── PRODUCTION MODE (OpenAI + Supabase) ───────
    const { supabase } = await import("@/lib/supabase");
    const { createEmbeddings } = await import("@/lib/openai");

    // ── 2. Extract text from PDF ──────────────────
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    let text: string;
    try {
      text = await extractText(buffer);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown PDF parsing error";
      return NextResponse.json(
        { success: false, error: `Failed to extract text from PDF: ${message}` },
        { status: 422 },
      );
    }

    // ── 3. Chunk the extracted text ───────────────
    const chunks = chunkText(text, 1200, 150);

    if (chunks.length === 0) {
      return NextResponse.json(
        { success: false, error: "No text chunks could be created from the PDF." },
        { status: 422 },
      );
    }

    // ── 4. Generate embeddings for all chunks ─────
    let embeddings: number[][];
    try {
      embeddings = await createEmbeddings(chunks.map((c) => c.content));
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown embedding error";
      return NextResponse.json(
        { success: false, error: `Failed to generate embeddings: ${message}` },
        { status: 502 },
      );
    }

    // ── 5. Insert document row ────────────────────
    const { data: doc, error: docError } = await supabase
      .from("helpdesk_documents")
      .insert({ title: file.name })
      .select("id")
      .single<Pick<HelpdeskDocument, "id">>();

    if (docError || !doc) {
      return NextResponse.json(
        { success: false, error: `Failed to create document record: ${docError?.message ?? "unknown"}` },
        { status: 500 },
      );
    }

    // ── 6. Insert chunks with embeddings ──────────
    const chunkRows = chunks.map((chunk, i) => ({
      document_id: doc.id,
      chunk_index: chunk.index,
      content: chunk.content,
      embedding: JSON.stringify(embeddings[i]),
    }));

    const { error: chunkError } = await supabase
      .from("helpdesk_chunks")
      .insert(chunkRows);

    if (chunkError) {
      // Clean up the document row if chunk insert fails
      await supabase.from("helpdesk_documents").delete().eq("id", doc.id);

      return NextResponse.json(
        { success: false, error: `Failed to insert chunks: ${chunkError.message}` },
        { status: 500 },
      );
    }

    // ── 7. Success ────────────────────────────────
    return NextResponse.json(
      {
        success: true,
        documentId: doc.id,
        chunksCreated: chunks.length,
      },
      { status: 201 },
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Internal server error";
    console.error("[POST /api/upload] Unhandled error:", err);

    return NextResponse.json(
      { success: false, error: message },
      { status: 500 },
    );
  }
}
