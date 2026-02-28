import type { Dictionary } from "../types";

const en: Dictionary = {
  common: {
    appName: "AI Helpdesk",
    upload: "Upload",
    ask: "Ask",
  },
  home: {
    heroDescription: "Upload your internal documents and ask questions in plain language. Get accurate, source-cited answers powered by RAG and GPT-4.1.",
    uploadPdf: "Upload PDF",
    askQuestions: "Ask Questions",
    howItWorks: "How It Works",
    step1Title: "1. Upload PDFs",
    step1Desc: "Upload your internal documents. Text is extracted, split into chunks, and embedded using OpenAI.",
    step2Title: "2. Ask Questions",
    step2Desc: "Type a question in natural language. The system finds the most relevant chunks via vector similarity search.",
    step3Title: "3. Get Answers",
    step3Desc: "GPT-4.1 generates an answer grounded in your documents, with source citations you can verify.",
  },
  uploadPage: {
    title: "Upload a Document",
    description: "PDF files are extracted, chunked, and embedded for AI-powered search.",
  },
  uploadForm: {
    cardTitle: "Upload Document",
    cardDesc: "Upload a PDF file to extract, chunk, and embed its contents for AI-powered search.",
    pdfLabel: "PDF File",
    onlyPdf: "Only PDF files are accepted.",
    selectFirst: "Please select a PDF file first.",
    uploading: "Uploading and processing PDF…",
    failed: "Upload failed.",
    successChunks: "chunks created.",
    networkError: "Upload failed",
    processing: "Processing…",
    uploadAndProcess: "Upload & Process",
    successTitle: "Upload successful",
    documentId: "Document ID:",
    chunksCreated: "Chunks created:",
  },
  askPage: {
    title: "Ask a Question",
    description: "Get AI-powered answers from your uploaded documents.",
  },
  askForm: {
    enterQuestion: "Please enter a question.",
    somethingWrong: "Something went wrong.",
    errorRetry: "An error occurred. Please try again.",
    networkError: "A network error occurred. Please check your connection.",
    emptyState: "Ask a question about your uploaded documents.",
    emptyHint: "Shift+Enter for newline · Enter to send",
    thinking: "Thinking…",
    sources: "Sources:",
    placeholder: "Ask a question about your documents…",
    send: "Send",
    sourcesFound: "source(s) found",
    source: "Source",
    match: "match",
  },
};

export default en;
