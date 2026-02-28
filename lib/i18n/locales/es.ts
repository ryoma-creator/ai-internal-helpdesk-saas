import type { Dictionary } from "../types";

const es: Dictionary = {
  common: { appName: "AI Helpdesk", upload: "Subir", ask: "Preguntar" },
  home: {
    heroDescription: "Sube tus documentos internos y haz preguntas en lenguaje natural. Obtén respuestas precisas con citas de fuentes, impulsadas por RAG y GPT-4.1.",
    uploadPdf: "Subir PDF", askQuestions: "Hacer preguntas", howItWorks: "Cómo funciona",
    step1Title: "1. Sube PDFs", step1Desc: "Sube tus documentos internos. El texto se extrae, divide en fragmentos y se genera un embedding con OpenAI.",
    step2Title: "2. Haz preguntas", step2Desc: "Escribe una pregunta en lenguaje natural. El sistema encuentra los fragmentos más relevantes mediante búsqueda de similitud vectorial.",
    step3Title: "3. Obtén respuestas", step3Desc: "GPT-4.1 genera una respuesta basada en tus documentos, con citas de fuentes verificables.",
  },
  uploadPage: { title: "Subir un documento", description: "Los archivos PDF se extraen, fragmentan y generan embeddings para búsqueda con IA." },
  uploadForm: {
    cardTitle: "Subir documento", cardDesc: "Sube un archivo PDF para extraer, fragmentar y generar embeddings para búsqueda con IA.",
    pdfLabel: "Archivo PDF", onlyPdf: "Solo se aceptan archivos PDF.", selectFirst: "Por favor, selecciona primero un archivo PDF.",
    uploading: "Subiendo y procesando PDF…", failed: "Error al subir.", successChunks: "fragmentos creados.",
    networkError: "Error al subir", processing: "Procesando…", uploadAndProcess: "Subir y procesar",
    successTitle: "Subida exitosa", documentId: "ID del documento:", chunksCreated: "Fragmentos creados:",
  },
  askPage: { title: "Hacer una pregunta", description: "Obtén respuestas con IA de tus documentos subidos." },
  askForm: {
    enterQuestion: "Por favor, introduce una pregunta.", somethingWrong: "Algo salió mal.",
    errorRetry: "Ocurrió un error. Por favor, inténtalo de nuevo.", networkError: "Error de red. Verifica tu conexión.",
    emptyState: "Haz una pregunta sobre tus documentos subidos.", emptyHint: "Shift+Enter nueva línea · Enter enviar",
    thinking: "Pensando…", sources: "Fuentes:", placeholder: "Pregunta sobre tus documentos…", send: "Enviar",
    sourcesFound: "fuente(s) encontrada(s)", source: "Fuente", match: "coincidencia",
  },
};

export default es;
