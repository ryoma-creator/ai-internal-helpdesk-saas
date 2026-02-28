import type { Dictionary } from "../types";

const it: Dictionary = {
  common: { appName: "AI Helpdesk", upload: "Carica", ask: "Chiedi" },
  home: {
    heroDescription: "Carica i tuoi documenti interni e fai domande in linguaggio naturale. Ottieni risposte accurate con citazioni delle fonti, alimentate da RAG e GPT-4.1.",
    uploadPdf: "Carica PDF", askQuestions: "Fai domande", howItWorks: "Come funziona",
    step1Title: "1. Carica PDF", step1Desc: "Carica i tuoi documenti interni. Il testo viene estratto, suddiviso in frammenti e incorporato con OpenAI.",
    step2Title: "2. Fai domande", step2Desc: "Digita una domanda in linguaggio naturale. Il sistema trova i frammenti più rilevanti tramite ricerca di similarità vettoriale.",
    step3Title: "3. Ottieni risposte", step3Desc: "GPT-4.1 genera una risposta basata sui tuoi documenti, con citazioni delle fonti verificabili.",
  },
  uploadPage: { title: "Carica un documento", description: "I file PDF vengono estratti, suddivisi e incorporati per la ricerca IA." },
  uploadForm: {
    cardTitle: "Carica documento", cardDesc: "Carica un file PDF per estrarre, suddividere e incorporare i contenuti per la ricerca IA.",
    pdfLabel: "File PDF", onlyPdf: "Solo file PDF accettati.", selectFirst: "Seleziona prima un file PDF.",
    uploading: "Caricamento e elaborazione PDF…", failed: "Caricamento fallito.", successChunks: "frammenti creati.",
    networkError: "Caricamento fallito", processing: "Elaborazione…", uploadAndProcess: "Carica ed elabora",
    successTitle: "Caricamento riuscito", documentId: "ID documento:", chunksCreated: "Frammenti creati:",
  },
  askPage: { title: "Fai una domanda", description: "Ottieni risposte IA dai tuoi documenti caricati." },
  askForm: {
    enterQuestion: "Inserisci una domanda.", somethingWrong: "Qualcosa è andato storto.",
    errorRetry: "Si è verificato un errore. Riprova.", networkError: "Errore di rete. Controlla la connessione.",
    emptyState: "Fai una domanda sui tuoi documenti caricati.", emptyHint: "Shift+Invio nuova riga · Invio invia",
    thinking: "Pensando…", sources: "Fonti:", placeholder: "Chiedi dei tuoi documenti…", send: "Invia",
    sourcesFound: "fonte/i trovata/e", source: "Fonte", match: "corrispondenza",
  },
};

export default it;
