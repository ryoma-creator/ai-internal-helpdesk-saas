import type { Dictionary } from "../types";

const pt: Dictionary = {
  common: { appName: "AI Helpdesk", upload: "Enviar", ask: "Perguntar" },
  home: {
    heroDescription: "Envie seus documentos internos e faça perguntas em linguagem natural. Receba respostas precisas com citações de fontes, impulsionadas por RAG e GPT-4.1.",
    uploadPdf: "Enviar PDF", askQuestions: "Fazer perguntas", howItWorks: "Como funciona",
    step1Title: "1. Envie PDFs", step1Desc: "Envie seus documentos internos. O texto é extraído, dividido em fragmentos e incorporado usando OpenAI.",
    step2Title: "2. Faça perguntas", step2Desc: "Digite uma pergunta em linguagem natural. O sistema encontra os fragmentos mais relevantes por busca de similaridade vetorial.",
    step3Title: "3. Receba respostas", step3Desc: "GPT-4.1 gera uma resposta baseada em seus documentos, com citações de fontes verificáveis.",
  },
  uploadPage: { title: "Enviar um documento", description: "Arquivos PDF são extraídos, fragmentados e incorporados para busca com IA." },
  uploadForm: {
    cardTitle: "Enviar documento", cardDesc: "Envie um arquivo PDF para extrair, fragmentar e incorporar seu conteúdo para busca com IA.",
    pdfLabel: "Arquivo PDF", onlyPdf: "Apenas arquivos PDF são aceitos.", selectFirst: "Selecione um arquivo PDF primeiro.",
    uploading: "Enviando e processando PDF…", failed: "Falha no envio.", successChunks: "fragmentos criados.",
    networkError: "Falha no envio", processing: "Processando…", uploadAndProcess: "Enviar e processar",
    successTitle: "Envio bem-sucedido", documentId: "ID do documento:", chunksCreated: "Fragmentos criados:",
  },
  askPage: { title: "Fazer uma pergunta", description: "Obtenha respostas com IA dos seus documentos enviados." },
  askForm: {
    enterQuestion: "Digite uma pergunta.", somethingWrong: "Algo deu errado.",
    errorRetry: "Ocorreu um erro. Tente novamente.", networkError: "Erro de rede. Verifique sua conexão.",
    emptyState: "Faça uma pergunta sobre seus documentos enviados.", emptyHint: "Shift+Enter nova linha · Enter enviar",
    thinking: "Pensando…", sources: "Fontes:", placeholder: "Pergunte sobre seus documentos…", send: "Enviar",
    sourcesFound: "fonte(s) encontrada(s)", source: "Fonte", match: "correspondência",
  },
};

export default pt;
