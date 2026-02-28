import type { Dictionary } from "../types";

const ar: Dictionary = {
  common: { appName: "مكتب المساعدة الذكي", upload: "رفع", ask: "اسأل" },
  home: {
    heroDescription: "ارفع مستنداتك الداخلية واطرح أسئلة بلغة طبيعية. احصل على إجابات دقيقة مع اقتباسات المصادر مدعومة بـ RAG و GPT-4.1.",
    uploadPdf: "رفع PDF", askQuestions: "طرح أسئلة", howItWorks: "كيف يعمل",
    step1Title: "1. ارفع PDF", step1Desc: "ارفع مستنداتك الداخلية. يتم استخراج النص وتقسيمه إلى أجزاء وتضمينه باستخدام OpenAI.",
    step2Title: "2. اطرح أسئلة", step2Desc: "اكتب سؤالاً بلغة طبيعية. يجد النظام الأجزاء الأكثر صلة عبر البحث بالتشابه المتجهي.",
    step3Title: "3. احصل على إجابات", step3Desc: "يولد GPT-4.1 إجابة مستندة إلى مستنداتك مع اقتباسات مصادر قابلة للتحقق.",
  },
  uploadPage: { title: "رفع مستند", description: "يتم استخراج ملفات PDF وتقسيمها وتضمينها للبحث بالذكاء الاصطناعي." },
  uploadForm: {
    cardTitle: "رفع مستند", cardDesc: "ارفع ملف PDF لاستخراج وتقسيم وتضمين محتواه للبحث بالذكاء الاصطناعي.",
    pdfLabel: "ملف PDF", onlyPdf: "يُقبل فقط ملفات PDF.", selectFirst: "يرجى اختيار ملف PDF أولاً.",
    uploading: "جارٍ الرفع والمعالجة…", failed: "فشل الرفع.", successChunks: "أجزاء تم إنشاؤها.",
    networkError: "فشل الرفع", processing: "جارٍ المعالجة…", uploadAndProcess: "رفع ومعالجة",
    successTitle: "تم الرفع بنجاح", documentId: "معرف المستند:", chunksCreated: "الأجزاء المنشأة:",
  },
  askPage: { title: "اطرح سؤالاً", description: "احصل على إجابات ذكية من مستنداتك المرفوعة." },
  askForm: {
    enterQuestion: "يرجى إدخال سؤال.", somethingWrong: "حدث خطأ ما.",
    errorRetry: "حدث خطأ. يرجى المحاولة مرة أخرى.", networkError: "خطأ في الشبكة. تحقق من اتصالك.",
    emptyState: "اطرح سؤالاً حول مستنداتك المرفوعة.", emptyHint: "Shift+Enter سطر جديد · Enter إرسال",
    thinking: "جارٍ التفكير…", sources: "المصادر:", placeholder: "اسأل عن مستنداتك…", send: "إرسال",
    sourcesFound: "مصدر(مصادر) تم العثور عليها", source: "مصدر", match: "تطابق",
  },
};

export default ar;
