# AI Internal Helpdesk

A production-ready, RAG-powered internal helpdesk built with Next.js, Supabase (Postgres + pgvector), and OpenAI. Upload PDF documents, ask questions in plain English, and get accurate answers with source citations — all grounded in your own data.

## Features

- [x] **PDF Upload** — drag-and-drop PDF ingestion with text extraction
- [x] **Smart Chunking** — sentence-boundary aware splitting with configurable overlap
- [x] **Vector Embeddings** — OpenAI `text-embedding-3-small` (1536 dimensions)
- [x] **Semantic Search** — pgvector cosine similarity via Supabase RPC
- [x] **RAG Chat** — GPT-4.1 answers constrained to uploaded context only
- [x] **Source Citations** — expandable source chunks with similarity scores
- [x] **Chat UI** — real-time chat interface with message history
- [x] **TopK Control** — adjustable number of source chunks (3 / 5 / 8)

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js (App Router, Server Components, Route Handlers) |
| Language | TypeScript (strict mode, zero `any`) |
| Database | Supabase Postgres + pgvector |
| AI / LLM | OpenAI GPT-4.1 (chat) + text-embedding-3-small (embeddings) |
| UI | Tailwind CSS + shadcn/ui |
| Deployment | Vercel (recommended) |

## Architecture

```
PDF → extractText (pdf-parse) → chunkText (1200 chars, 150 overlap)
    → createEmbeddings (OpenAI) → INSERT helpdesk_documents + helpdesk_chunks

Question → embed question → helpdesk_match_chunks RPC (cosine similarity)
         → top-K chunks as context → GPT-4.1 completion → answer + sources
```

## Setup

### 1. Clone & Install

```bash
git clone git@github.com:ryoma-creator/ai-internal-helpdesk-saas.git
cd ai-internal-helpdesk-saas
npm install
```

### 2. Environment Variables

```bash
cp .env.local.example .env.local
```

| Variable | Where to find it |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Settings → API → Project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Settings → API → **service_role** (secret) |
| `OPENAI_API_KEY` | [OpenAI API Keys](https://platform.openai.com/api-keys) |
| `MOCK_AI` | Set to `true` to skip OpenAI chat completions (optional, default `false`) |

> **Security**: The `SUPABASE_SERVICE_ROLE_KEY` is **never** exposed to the client. It is used only in Route Handlers (`app/api/`) which run server-side.

### 3. Database Migration

1. Go to your Supabase project → **SQL Editor**
2. Paste and run the contents of `supabase/migrations/00001_init.sql`

This creates:

| Object | Type |
|---|---|
| `helpdesk_documents` | Table — uploaded PDF metadata |
| `helpdesk_chunks` | Table — text chunks with `vector(1536)` embeddings |
| `helpdesk_chunks_embedding_ivfflat` | Index — IVFFlat cosine similarity |
| `helpdesk_match_chunks` | Function — vector similarity search RPC |

### 4. Supabase Storage

1. Go to Supabase → **Storage**
2. Create a **private** bucket named `documents`

### 5. Run Dev Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Mock Mode

You can run the app without incurring OpenAI chat-completion costs by enabling mock mode.

### How it works

| `MOCK_AI` | `OPENAI_API_KEY` | Behaviour |
|---|---|---|
| `false` (default) | ✅ set | **Live** — full RAG pipeline with GPT-4.1 |
| `true` | ✅ set | **Mock chat, real search** — embeddings + vector search work, but chat completion returns a deterministic mock answer |
| `true` | ❌ missing | **Full mock** — keyword-matched mock answer with fake sources |
| `false` | ❌ missing | **Fallback mock** — same as full mock |

### Enable mock mode

```bash
# In .env.local
MOCK_AI=true
```

Every assistant response includes a `mode` field (`"mock"` or `"live"`) and the UI shows a **MOCK** / **LIVE** badge on each answer.

### Disable mock mode

```bash
MOCK_AI=false   # or remove the line
```

## How to Use

1. **Upload** — Go to `/upload`, select a PDF, click "Upload & Process". The system extracts text, chunks it, generates embeddings, and stores everything.

2. **Ask** — Go to `/ask`, type a question, press Enter. The system embeds your question, finds the most similar chunks, and sends them as context to GPT-4.1.

3. **Review Sources** — Each answer includes expandable source citations showing the original text chunks and their similarity scores.

## API Reference

### `POST /api/upload`

Upload a PDF for ingestion.

```bash
curl -X POST http://localhost:3000/api/upload \
  -F "file=@./my-document.pdf"
```

**Response** (`201`):

```json
{
  "success": true,
  "documentId": "550e8400-e29b-41d4-a716-446655440000",
  "chunksCreated": 12
}
```

**Errors**: `400` (invalid file), `422` (no text / no chunks), `502` (OpenAI error), `500` (DB error)

### `POST /api/ask`

Ask a question against uploaded documents.

```bash
curl -X POST http://localhost:3000/api/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "What is the refund policy?", "topK": 5}'
```

**Response** (`200`):

```json
{
  "answer": "According to the documentation, the refund policy allows...",
  "sources": [
    {
      "id": "chunk-uuid",
      "document_id": "doc-uuid",
      "content": "...relevant chunk text...",
      "similarity": 0.872
    }
  ],
  "mode": "live"
}
```

**Errors**: `400` (missing/empty question), `502` (OpenAI error), `500` (DB error)

## Project Structure

```
ai-helpdesk/
├── app/
│   ├── api/
│   │   ├── ask/route.ts          # RAG query pipeline
│   │   └── upload/route.ts       # PDF ingestion pipeline
│   ├── ask/page.tsx              # Ask page (server component)
│   ├── upload/page.tsx           # Upload page (server component)
│   ├── page.tsx                  # Landing page
│   ├── layout.tsx                # App shell (header, nav, toaster)
│   └── globals.css               # Tailwind + shadcn CSS variables
├── components/
│   ├── ui/                       # shadcn/ui components
│   ├── AskForm.tsx               # Chat-style Q&A (client component)
│   └── UploadForm.tsx            # File upload form (client component)
├── lib/
│   ├── chunk.ts                  # Text chunking with overlap
│   ├── openai.ts                 # OpenAI client + embedding helpers
│   ├── pdf.ts                    # PDF text extraction
│   ├── supabase.ts               # Supabase server client (service role)
│   ├── types.ts                  # Shared TypeScript types
│   └── utils.ts                  # cn() helper
├── supabase/
│   └── migrations/
│       └── 00001_init.sql        # Full DB migration
├── scripts/
│   ├── test_chunk.ts             # Chunking unit test
│   └── test_pdf.ts               # PDF extraction test
└── .env.local.example            # Environment variable template
```

## Deployment (Vercel)

### 1. Push to GitHub

```bash
git push origin main
```

### 2. Import in Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your GitHub repository
3. Framework: **Next.js** (auto-detected)

### 3. Environment Variables

Add these in Vercel → Settings → Environment Variables:

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Your Supabase service role key |
| `OPENAI_API_KEY` | Your OpenAI API key |
| `MOCK_AI` | `true` to demo without OpenAI costs (optional) |

### 4. Deploy

Click **Deploy**. Vercel will build and deploy automatically.

> **Runtime**: All API routes use Node.js runtime (not Edge), which is required for `pdf-parse` and the OpenAI SDK.

## Production Notes

- **Service Role Key**: Never exposed to the browser. Only used in `app/api/` Route Handlers which execute server-side.
- **No Auth**: This MVP does not include authentication. For production, add Supabase Auth or NextAuth to protect the upload and ask endpoints.
- **Rate Limiting**: Consider adding rate limiting (e.g., Vercel KV + `@upstash/ratelimit`) before exposing to users.
- **File Size**: PDF uploads are limited to 20 MB. Adjust `MAX_FILE_SIZE` in `app/api/upload/route.ts`.
- **IVFFlat Index**: The index uses `lists = 100`. For datasets > 100K chunks, increase this value and rebuild the index.

## Screenshots

> _Screenshots coming soon — upload page, chat interface, source citations._

## License

MIT
