-- ============================================================
-- AI Internal Helpdesk — Initial Migration
-- ============================================================
-- Extensions: pgvector for embeddings, pgcrypto for gen_random_uuid()
-- Tables:     helpdesk_documents, helpdesk_chunks
-- Index:      ivfflat on helpdesk_chunks.embedding
-- RPC:        helpdesk_match_chunks (vector similarity search)
-- ============================================================

-- Extensions
create extension if not exists vector;
create extension if not exists pgcrypto;

-- Helpdesk: documents
create table if not exists public.helpdesk_documents (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  storage_path text,
  created_at timestamptz not null default now()
);

-- Helpdesk: chunks
create table if not exists public.helpdesk_chunks (
  id uuid primary key default gen_random_uuid(),
  document_id uuid not null references public.helpdesk_documents(id) on delete cascade,
  chunk_index int not null,
  content text not null,
  embedding vector(1536),
  created_at timestamptz not null default now()
);

-- Vector index
create index if not exists helpdesk_chunks_embedding_ivfflat
on public.helpdesk_chunks
using ivfflat (embedding vector_cosine_ops)
with (lists = 100);

-- RPC for helpdesk vector search
create or replace function public.helpdesk_match_chunks(
  query_embedding vector(1536),
  match_count int default 5
)
returns table (
  id uuid,
  document_id uuid,
  content text,
  similarity float
)
language sql stable
as $$
  select
    c.id,
    c.document_id,
    c.content,
    1 - (c.embedding <=> query_embedding) as similarity
  from public.helpdesk_chunks c
  where c.embedding is not null
  order by c.embedding <=> query_embedding
  limit match_count;
$$;
