import type { Dictionary } from "../types";

const sv: Dictionary = {
  common: { appName: "AI Helpdesk", upload: "Ladda upp", ask: "Fråga" },
  home: {
    heroDescription: "Ladda upp dina interna dokument och ställ frågor på naturligt språk. Få korrekta svar med källhänvisningar, drivna av RAG och GPT-4.1.",
    uploadPdf: "Ladda upp PDF", askQuestions: "Ställ frågor", howItWorks: "Så fungerar det",
    step1Title: "1. Ladda upp PDF", step1Desc: "Ladda upp dina interna dokument. Text extraheras, delas upp i delar och bäddas in med OpenAI.",
    step2Title: "2. Ställ frågor", step2Desc: "Skriv en fråga på naturligt språk. Systemet hittar de mest relevanta delarna via vektorlikhetssökning.",
    step3Title: "3. Få svar", step3Desc: "GPT-4.1 genererar ett svar baserat på dina dokument, med verifierbara källhänvisningar.",
  },
  uploadPage: { title: "Ladda upp dokument", description: "PDF-filer extraheras, delas upp och bäddas in för AI-sökning." },
  uploadForm: {
    cardTitle: "Ladda upp dokument", cardDesc: "Ladda upp en PDF-fil för att extrahera, dela upp och bädda in innehåll för AI-sökning.",
    pdfLabel: "PDF-fil", onlyPdf: "Endast PDF-filer accepteras.", selectFirst: "Välj en PDF-fil först.",
    uploading: "Laddar upp och bearbetar PDF…", failed: "Uppladdning misslyckades.", successChunks: "delar skapade.",
    networkError: "Uppladdning misslyckades", processing: "Bearbetar…", uploadAndProcess: "Ladda upp & Bearbeta",
    successTitle: "Uppladdning lyckades", documentId: "Dokument-ID:", chunksCreated: "Skapade delar:",
  },
  askPage: { title: "Ställ en fråga", description: "Få AI-svar från dina uppladdade dokument." },
  askForm: {
    enterQuestion: "Ange en fråga.", somethingWrong: "Något gick fel.",
    errorRetry: "Ett fel uppstod. Försök igen.", networkError: "Nätverksfel. Kontrollera din anslutning.",
    emptyState: "Ställ en fråga om dina uppladdade dokument.", emptyHint: "Shift+Enter ny rad · Enter skicka",
    thinking: "Tänker…", sources: "Källor:", placeholder: "Fråga om dina dokument…", send: "Skicka",
    sourcesFound: "källa(or) hittade", source: "Källa", match: "matchning",
  },
};

export default sv;
