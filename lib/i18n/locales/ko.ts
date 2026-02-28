import type { Dictionary } from "../types";

const ko: Dictionary = {
  common: {
    appName: "AI 헬프데스크",
    upload: "업로드",
    ask: "질문하기",
  },
  home: {
    heroDescription: "내부 문서를 업로드하고 자연어로 질문하세요. RAG와 GPT-4.1로 출처가 포함된 정확한 답변을 받을 수 있습니다.",
    uploadPdf: "PDF 업로드",
    askQuestions: "질문하기",
    howItWorks: "사용 방법",
    step1Title: "1. PDF 업로드",
    step1Desc: "내부 문서를 업로드합니다. 텍스트가 추출, 분할되고 OpenAI로 임베딩됩니다.",
    step2Title: "2. 질문하기",
    step2Desc: "자연어로 질문을 입력합니다. 시스템이 벡터 유사도 검색으로 가장 관련 있는 청크를 찾습니다.",
    step3Title: "3. 답변 받기",
    step3Desc: "GPT-4.1이 문서에 기반한 답변을 생성합니다. 확인 가능한 출처 인용이 포함됩니다.",
  },
  uploadPage: {
    title: "문서 업로드",
    description: "PDF 파일이 AI 검색을 위해 추출, 분할, 임베딩됩니다.",
  },
  uploadForm: {
    cardTitle: "문서 업로드",
    cardDesc: "PDF 파일을 업로드하여 AI 검색을 위한 텍스트 추출, 분할, 임베딩을 수행합니다.",
    pdfLabel: "PDF 파일",
    onlyPdf: "PDF 파일만 지원됩니다.",
    selectFirst: "먼저 PDF 파일을 선택해주세요.",
    uploading: "PDF 업로드 및 처리 중…",
    failed: "업로드에 실패했습니다.",
    successChunks: "개의 청크가 생성되었습니다.",
    networkError: "업로드 실패",
    processing: "처리 중…",
    uploadAndProcess: "업로드 및 처리",
    successTitle: "업로드 성공",
    documentId: "문서 ID:",
    chunksCreated: "생성된 청크:",
  },
  askPage: {
    title: "질문하기",
    description: "업로드한 문서에서 AI 답변을 받으세요.",
  },
  askForm: {
    enterQuestion: "질문을 입력해주세요.",
    somethingWrong: "문제가 발생했습니다.",
    errorRetry: "오류가 발생했습니다. 다시 시도해주세요.",
    networkError: "네트워크 오류가 발생했습니다. 연결을 확인해주세요.",
    emptyState: "업로드한 문서에 대해 질문해보세요.",
    emptyHint: "Shift+Enter: 줄바꿈 · Enter: 전송",
    thinking: "생각 중…",
    sources: "소스:",
    placeholder: "문서에 대해 질문하세요…",
    send: "전송",
    sourcesFound: "개의 소스 발견",
    source: "소스",
    match: "일치",
  },
};

export default ko;
