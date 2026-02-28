/** Shape of every locale dictionary. All keys are required. */
export interface Dictionary {
  common: {
    appName: string;
    upload: string;
    ask: string;
  };
  home: {
    heroDescription: string;
    uploadPdf: string;
    askQuestions: string;
    howItWorks: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
  };
  uploadPage: {
    title: string;
    description: string;
  };
  uploadForm: {
    cardTitle: string;
    cardDesc: string;
    pdfLabel: string;
    onlyPdf: string;
    selectFirst: string;
    uploading: string;
    failed: string;
    successChunks: string;
    networkError: string;
    processing: string;
    uploadAndProcess: string;
    successTitle: string;
    documentId: string;
    chunksCreated: string;
  };
  askPage: {
    title: string;
    description: string;
  };
  askForm: {
    enterQuestion: string;
    somethingWrong: string;
    errorRetry: string;
    networkError: string;
    emptyState: string;
    emptyHint: string;
    thinking: string;
    sources: string;
    placeholder: string;
    send: string;
    sourcesFound: string;
    source: string;
    match: string;
  };
}

/** Supported locale codes */
export type Locale =
  | "en" | "ja" | "zh" | "ko"
  | "es" | "fr" | "de" | "pt" | "it"
  | "ru" | "ar" | "hi" | "th" | "vi"
  | "id" | "tr" | "nl" | "pl" | "sv";
