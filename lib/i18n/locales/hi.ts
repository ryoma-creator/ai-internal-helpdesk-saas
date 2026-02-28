import type { Dictionary } from "../types";

const hi: Dictionary = {
  common: { appName: "AI हेल्पडेस्क", upload: "अपलोड", ask: "पूछें" },
  home: {
    heroDescription: "अपने आंतरिक दस्तावेज़ अपलोड करें और प्राकृतिक भाषा में प्रश्न पूछें। RAG और GPT-4.1 द्वारा संचालित स्रोत-उद्धृत सटीक उत्तर प्राप्त करें।",
    uploadPdf: "PDF अपलोड करें", askQuestions: "प्रश्न पूछें", howItWorks: "यह कैसे काम करता है",
    step1Title: "1. PDF अपलोड करें", step1Desc: "अपने आंतरिक दस्तावेज़ अपलोड करें। टेक्स्ट निकाला जाता है, खंडों में विभाजित किया जाता है और OpenAI से एम्बेड किया जाता है।",
    step2Title: "2. प्रश्न पूछें", step2Desc: "प्राकृतिक भाषा में प्रश्न टाइप करें। सिस्टम वेक्टर समानता खोज से सबसे प्रासंगिक खंड ढूंढता है।",
    step3Title: "3. उत्तर प्राप्त करें", step3Desc: "GPT-4.1 आपके दस्तावेज़ों पर आधारित उत्तर उत्पन्न करता है, सत्यापन योग्य स्रोत उद्धरणों के साथ।",
  },
  uploadPage: { title: "दस्तावेज़ अपलोड करें", description: "PDF फ़ाइलें AI खोज के लिए निकाली, विभाजित और एम्बेड की जाती हैं।" },
  uploadForm: {
    cardTitle: "दस्तावेज़ अपलोड करें", cardDesc: "AI खोज के लिए सामग्री निकालने, विभाजित करने और एम्बेड करने हेतु PDF फ़ाइल अपलोड करें।",
    pdfLabel: "PDF फ़ाइल", onlyPdf: "केवल PDF फ़ाइलें स्वीकार्य हैं।", selectFirst: "कृपया पहले एक PDF फ़ाइल चुनें।",
    uploading: "PDF अपलोड और प्रोसेस हो रहा है…", failed: "अपलोड विफल।", successChunks: "खंड बनाए गए।",
    networkError: "अपलोड विफल", processing: "प्रोसेसिंग…", uploadAndProcess: "अपलोड और प्रोसेस",
    successTitle: "अपलोड सफल", documentId: "दस्तावेज़ ID:", chunksCreated: "बनाए गए खंड:",
  },
  askPage: { title: "प्रश्न पूछें", description: "अपने अपलोड किए गए दस्तावेज़ों से AI उत्तर प्राप्त करें।" },
  askForm: {
    enterQuestion: "कृपया प्रश्न दर्ज करें।", somethingWrong: "कुछ गलत हो गया।",
    errorRetry: "त्रुटि हुई। कृपया पुनः प्रयास करें।", networkError: "नेटवर्क त्रुटि। कनेक्शन जांचें।",
    emptyState: "अपने अपलोड किए गए दस्तावेज़ों के बारे में पूछें।", emptyHint: "Shift+Enter नई पंक्ति · Enter भेजें",
    thinking: "सोच रहा हूँ…", sources: "स्रोत:", placeholder: "दस्तावेज़ों के बारे में पूछें…", send: "भेजें",
    sourcesFound: "स्रोत मिले", source: "स्रोत", match: "मिलान",
  },
};

export default hi;
