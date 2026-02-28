import type { Dictionary } from "../types";

const nl: Dictionary = {
  common: { appName: "AI Helpdesk", upload: "Uploaden", ask: "Vraag" },
  home: {
    heroDescription: "Upload je interne documenten en stel vragen in natuurlijke taal. Krijg nauwkeurige antwoorden met bronverwijzingen, aangedreven door RAG en GPT-4.1.",
    uploadPdf: "PDF uploaden", askQuestions: "Stel vragen", howItWorks: "Hoe het werkt",
    step1Title: "1. Upload PDFs", step1Desc: "Upload je interne documenten. Tekst wordt geëxtraheerd, opgesplitst in fragmenten en ingebed met OpenAI.",
    step2Title: "2. Stel vragen", step2Desc: "Typ een vraag in natuurlijke taal. Het systeem vindt de meest relevante fragmenten via vectorgelijkeniszoeking.",
    step3Title: "3. Krijg antwoorden", step3Desc: "GPT-4.1 genereert een antwoord op basis van je documenten, met verifieerbare bronverwijzingen.",
  },
  uploadPage: { title: "Document uploaden", description: "PDF-bestanden worden geëxtraheerd, opgesplitst en ingebed voor AI-zoekopdrachten." },
  uploadForm: {
    cardTitle: "Document uploaden", cardDesc: "Upload een PDF-bestand om inhoud te extraheren, op te splitsen en in te bedden voor AI-zoekopdrachten.",
    pdfLabel: "PDF-bestand", onlyPdf: "Alleen PDF-bestanden worden geaccepteerd.", selectFirst: "Selecteer eerst een PDF-bestand.",
    uploading: "PDF uploaden en verwerken…", failed: "Upload mislukt.", successChunks: "fragmenten aangemaakt.",
    networkError: "Upload mislukt", processing: "Verwerken…", uploadAndProcess: "Uploaden en verwerken",
    successTitle: "Upload geslaagd", documentId: "Document-ID:", chunksCreated: "Aangemaakte fragmenten:",
  },
  askPage: { title: "Stel een vraag", description: "Krijg AI-antwoorden uit je geüploade documenten." },
  askForm: {
    enterQuestion: "Voer een vraag in.", somethingWrong: "Er ging iets mis.",
    errorRetry: "Er is een fout opgetreden. Probeer het opnieuw.", networkError: "Netwerkfout. Controleer je verbinding.",
    emptyState: "Stel een vraag over je geüploade documenten.", emptyHint: "Shift+Enter nieuwe regel · Enter verzenden",
    thinking: "Nadenken…", sources: "Bronnen:", placeholder: "Vraag over je documenten…", send: "Verzenden",
    sourcesFound: "bron(nen) gevonden", source: "Bron", match: "overeenkomst",
  },
};

export default nl;
