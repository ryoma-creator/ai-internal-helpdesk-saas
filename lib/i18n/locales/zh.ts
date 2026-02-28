import type { Dictionary } from "../types";

const zh: Dictionary = {
  common: {
    appName: "AI 帮助台",
    upload: "上传",
    ask: "提问",
  },
  home: {
    heroDescription: "上传内部文档，用自然语言提问。通过RAG和GPT-4.1获取带来源引用的准确回答。",
    uploadPdf: "上传PDF",
    askQuestions: "提问",
    howItWorks: "使用方法",
    step1Title: "1. 上传PDF",
    step1Desc: "上传内部文档。文本将被提取、分块，并通过OpenAI生成嵌入。",
    step2Title: "2. 提出问题",
    step2Desc: "用自然语言输入问题。系统通过向量相似度搜索找到最相关的内容块。",
    step3Title: "3. 获取回答",
    step3Desc: "GPT-4.1基于文档生成回答，并附带可验证的来源引用。",
  },
  uploadPage: {
    title: "上传文档",
    description: "PDF文件将被提取、分块和嵌入，用于AI搜索。",
  },
  uploadForm: {
    cardTitle: "上传文档",
    cardDesc: "上传PDF文件以提取、分块和嵌入内容，实现AI搜索。",
    pdfLabel: "PDF文件",
    onlyPdf: "仅支持PDF文件。",
    selectFirst: "请先选择一个PDF文件。",
    uploading: "正在上传和处理PDF…",
    failed: "上传失败。",
    successChunks: "个块已创建。",
    networkError: "上传失败",
    processing: "处理中…",
    uploadAndProcess: "上传并处理",
    successTitle: "上传成功",
    documentId: "文档ID：",
    chunksCreated: "已创建块数：",
  },
  askPage: {
    title: "提出问题",
    description: "从已上传的文档中获取AI回答。",
  },
  askForm: {
    enterQuestion: "请输入问题。",
    somethingWrong: "出了点问题。",
    errorRetry: "发生错误，请重试。",
    networkError: "网络错误，请检查连接。",
    emptyState: "对已上传的文档提出问题。",
    emptyHint: "Shift+Enter换行 · Enter发送",
    thinking: "思考中…",
    sources: "来源数：",
    placeholder: "对文档提问…",
    send: "发送",
    sourcesFound: "个来源",
    source: "来源",
    match: "匹配",
  },
};

export default zh;
