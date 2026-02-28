import type { Dictionary } from "../types";

const de: Dictionary = {
  common: { appName: "AI Helpdesk", upload: "Hochladen", ask: "Fragen" },
  home: {
    heroDescription: "Laden Sie interne Dokumente hoch und stellen Sie Fragen in natürlicher Sprache. Erhalten Sie genaue Antworten mit Quellenangaben, unterstützt durch RAG und GPT-4.1.",
    uploadPdf: "PDF hochladen", askQuestions: "Fragen stellen", howItWorks: "So funktioniert es",
    step1Title: "1. PDFs hochladen", step1Desc: "Laden Sie interne Dokumente hoch. Text wird extrahiert, in Abschnitte aufgeteilt und mit OpenAI eingebettet.",
    step2Title: "2. Fragen stellen", step2Desc: "Geben Sie eine Frage in natürlicher Sprache ein. Das System findet die relevantesten Abschnitte per Vektorähnlichkeitssuche.",
    step3Title: "3. Antworten erhalten", step3Desc: "GPT-4.1 generiert eine auf Ihren Dokumenten basierende Antwort mit überprüfbaren Quellenangaben.",
  },
  uploadPage: { title: "Dokument hochladen", description: "PDF-Dateien werden für die KI-Suche extrahiert, aufgeteilt und eingebettet." },
  uploadForm: {
    cardTitle: "Dokument hochladen", cardDesc: "Laden Sie eine PDF-Datei hoch, um Inhalte für die KI-Suche zu extrahieren, aufzuteilen und einzubetten.",
    pdfLabel: "PDF-Datei", onlyPdf: "Nur PDF-Dateien werden akzeptiert.", selectFirst: "Bitte wählen Sie zuerst eine PDF-Datei aus.",
    uploading: "PDF wird hochgeladen und verarbeitet…", failed: "Hochladen fehlgeschlagen.", successChunks: "Abschnitte erstellt.",
    networkError: "Hochladen fehlgeschlagen", processing: "Verarbeitung…", uploadAndProcess: "Hochladen & Verarbeiten",
    successTitle: "Erfolgreich hochgeladen", documentId: "Dokument-ID:", chunksCreated: "Erstellte Abschnitte:",
  },
  askPage: { title: "Eine Frage stellen", description: "Erhalten Sie KI-gestützte Antworten aus Ihren hochgeladenen Dokumenten." },
  askForm: {
    enterQuestion: "Bitte geben Sie eine Frage ein.", somethingWrong: "Etwas ist schiefgelaufen.",
    errorRetry: "Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.", networkError: "Netzwerkfehler. Überprüfen Sie Ihre Verbindung.",
    emptyState: "Stellen Sie eine Frage zu Ihren hochgeladenen Dokumenten.", emptyHint: "Shift+Enter Zeilenumbruch · Enter senden",
    thinking: "Denke nach…", sources: "Quellen:", placeholder: "Frage zu Ihren Dokumenten…", send: "Senden",
    sourcesFound: "Quelle(n) gefunden", source: "Quelle", match: "Übereinstimmung",
  },
};

export default de;
