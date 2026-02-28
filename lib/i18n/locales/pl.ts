import type { Dictionary } from "../types";

const pl: Dictionary = {
  common: { appName: "AI Helpdesk", upload: "Prześlij", ask: "Zapytaj" },
  home: {
    heroDescription: "Prześlij wewnętrzne dokumenty i zadawaj pytania w języku naturalnym. Otrzymuj precyzyjne odpowiedzi z cytatami źródeł, wspierane przez RAG i GPT-4.1.",
    uploadPdf: "Prześlij PDF", askQuestions: "Zadaj pytania", howItWorks: "Jak to działa",
    step1Title: "1. Prześlij PDF", step1Desc: "Prześlij wewnętrzne dokumenty. Tekst jest wyodrębniany, dzielony na fragmenty i osadzany za pomocą OpenAI.",
    step2Title: "2. Zadaj pytania", step2Desc: "Wpisz pytanie w języku naturalnym. System znajduje najbardziej trafne fragmenty przez wyszukiwanie podobieństwa wektorowego.",
    step3Title: "3. Otrzymaj odpowiedzi", step3Desc: "GPT-4.1 generuje odpowiedź opartą na dokumentach, z weryfikowalnymi cytatami źródeł.",
  },
  uploadPage: { title: "Prześlij dokument", description: "Pliki PDF są wyodrębniane, dzielone i osadzane do wyszukiwania AI." },
  uploadForm: {
    cardTitle: "Prześlij dokument", cardDesc: "Prześlij plik PDF, aby wyodrębnić, podzielić i osadzić zawartość do wyszukiwania AI.",
    pdfLabel: "Plik PDF", onlyPdf: "Akceptowane są tylko pliki PDF.", selectFirst: "Najpierw wybierz plik PDF.",
    uploading: "Przesyłanie i przetwarzanie PDF…", failed: "Przesyłanie nie powiodło się.", successChunks: "fragmentów utworzonych.",
    networkError: "Przesyłanie nie powiodło się", processing: "Przetwarzanie…", uploadAndProcess: "Prześlij i przetwórz",
    successTitle: "Przesłano pomyślnie", documentId: "ID dokumentu:", chunksCreated: "Utworzone fragmenty:",
  },
  askPage: { title: "Zadaj pytanie", description: "Otrzymuj odpowiedzi AI z przesłanych dokumentów." },
  askForm: {
    enterQuestion: "Wprowadź pytanie.", somethingWrong: "Coś poszło nie tak.",
    errorRetry: "Wystąpił błąd. Spróbuj ponownie.", networkError: "Błąd sieci. Sprawdź połączenie.",
    emptyState: "Zadaj pytanie o przesłane dokumenty.", emptyHint: "Shift+Enter nowa linia · Enter wyślij",
    thinking: "Myślę…", sources: "Źródła:", placeholder: "Zapytaj o swoje dokumenty…", send: "Wyślij",
    sourcesFound: "źródło(a) znalezione", source: "Źródło", match: "dopasowanie",
  },
};

export default pl;
