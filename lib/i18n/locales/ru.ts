import type { Dictionary } from "../types";

const ru: Dictionary = {
  common: { appName: "AI Helpdesk", upload: "Загрузить", ask: "Спросить" },
  home: {
    heroDescription: "Загружайте внутренние документы и задавайте вопросы на естественном языке. Получайте точные ответы с указанием источников на основе RAG и GPT-4.1.",
    uploadPdf: "Загрузить PDF", askQuestions: "Задать вопросы", howItWorks: "Как это работает",
    step1Title: "1. Загрузите PDF", step1Desc: "Загрузите внутренние документы. Текст извлекается, разбивается на фрагменты и встраивается с помощью OpenAI.",
    step2Title: "2. Задайте вопросы", step2Desc: "Введите вопрос на естественном языке. Система находит наиболее релевантные фрагменты с помощью векторного поиска.",
    step3Title: "3. Получите ответы", step3Desc: "GPT-4.1 генерирует ответ на основе ваших документов с проверяемыми ссылками на источники.",
  },
  uploadPage: { title: "Загрузить документ", description: "PDF-файлы извлекаются, разбиваются и встраиваются для AI-поиска." },
  uploadForm: {
    cardTitle: "Загрузить документ", cardDesc: "Загрузите PDF-файл для извлечения, разбиения и встраивания содержимого для AI-поиска.",
    pdfLabel: "PDF-файл", onlyPdf: "Принимаются только PDF-файлы.", selectFirst: "Сначала выберите PDF-файл.",
    uploading: "Загрузка и обработка PDF…", failed: "Ошибка загрузки.", successChunks: "фрагментов создано.",
    networkError: "Ошибка загрузки", processing: "Обработка…", uploadAndProcess: "Загрузить и обработать",
    successTitle: "Загрузка успешна", documentId: "ID документа:", chunksCreated: "Создано фрагментов:",
  },
  askPage: { title: "Задать вопрос", description: "Получайте AI-ответы из загруженных документов." },
  askForm: {
    enterQuestion: "Введите вопрос.", somethingWrong: "Что-то пошло не так.",
    errorRetry: "Произошла ошибка. Попробуйте снова.", networkError: "Ошибка сети. Проверьте подключение.",
    emptyState: "Задайте вопрос о загруженных документах.", emptyHint: "Shift+Enter новая строка · Enter отправить",
    thinking: "Думаю…", sources: "Источники:", placeholder: "Задайте вопрос о документах…", send: "Отправить",
    sourcesFound: "источник(ов) найдено", source: "Источник", match: "совпадение",
  },
};

export default ru;
