// ──────────────────────────────────────────────
// Shared TypeScript types for the AI Helpdesk
// ──────────────────────────────────────────────

/** Row in the `documents` table */
export interface Document {
  id: string;
  name: string;
  storage_path: string;
  created_at: string;
}

/** Row in the `document_chunks` table */
export interface DocumentChunk {
  id: string;
  document_id: string;
  content: string;
  embedding: number[];
  chunk_index: number;
  created_at: string;
}

/** Shape returned by the `match_chunks` RPC */
export interface MatchedChunk {
  id: string;
  document_id: string;
  content: string;
  chunk_index: number;
  similarity: number;
  document_name: string;
}

/** Payload sent to POST /api/upload */
export interface UploadPayload {
  file: File;
}

/** Response from POST /api/upload */
export interface UploadResponse {
  success: boolean;
  documentId?: string;
  chunksCreated?: number;
  error?: string;
}

/** Payload sent to POST /api/ask */
export interface AskPayload {
  question: string;
}

/** Response from POST /api/ask */
export interface AskResponse {
  answer: string;
  sources: Source[];
  error?: string;
}

/** A citation source shown in the UI */
export interface Source {
  documentName: string;
  chunkIndex: number;
  content: string;
  similarity: number;
}
