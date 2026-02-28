import type { Dictionary } from "../types";

const fr: Dictionary = {
  common: { appName: "AI Helpdesk", upload: "Téléverser", ask: "Demander" },
  home: {
    heroDescription: "Téléversez vos documents internes et posez des questions en langage naturel. Obtenez des réponses précises avec citations de sources, propulsées par RAG et GPT-4.1.",
    uploadPdf: "Téléverser PDF", askQuestions: "Poser des questions", howItWorks: "Comment ça marche",
    step1Title: "1. Téléverser des PDFs", step1Desc: "Téléversez vos documents internes. Le texte est extrait, découpé en fragments et encodé avec OpenAI.",
    step2Title: "2. Poser des questions", step2Desc: "Tapez une question en langage naturel. Le système trouve les fragments les plus pertinents par recherche de similarité vectorielle.",
    step3Title: "3. Obtenir des réponses", step3Desc: "GPT-4.1 génère une réponse fondée sur vos documents, avec des citations de sources vérifiables.",
  },
  uploadPage: { title: "Téléverser un document", description: "Les fichiers PDF sont extraits, découpés et encodés pour la recherche IA." },
  uploadForm: {
    cardTitle: "Téléverser un document", cardDesc: "Téléversez un fichier PDF pour extraire, découper et encoder son contenu pour la recherche IA.",
    pdfLabel: "Fichier PDF", onlyPdf: "Seuls les fichiers PDF sont acceptés.", selectFirst: "Veuillez d'abord sélectionner un fichier PDF.",
    uploading: "Téléversement et traitement du PDF…", failed: "Échec du téléversement.", successChunks: "fragments créés.",
    networkError: "Échec du téléversement", processing: "Traitement…", uploadAndProcess: "Téléverser et traiter",
    successTitle: "Téléversement réussi", documentId: "ID du document :", chunksCreated: "Fragments créés :",
  },
  askPage: { title: "Poser une question", description: "Obtenez des réponses IA à partir de vos documents téléversés." },
  askForm: {
    enterQuestion: "Veuillez entrer une question.", somethingWrong: "Une erreur s'est produite.",
    errorRetry: "Une erreur s'est produite. Veuillez réessayer.", networkError: "Erreur réseau. Vérifiez votre connexion.",
    emptyState: "Posez une question sur vos documents téléversés.", emptyHint: "Shift+Entrée nouvelle ligne · Entrée envoyer",
    thinking: "Réflexion…", sources: "Sources :", placeholder: "Posez une question sur vos documents…", send: "Envoyer",
    sourcesFound: "source(s) trouvée(s)", source: "Source", match: "correspondance",
  },
};

export default fr;
