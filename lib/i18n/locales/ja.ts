import type { Dictionary } from "../types";

const ja: Dictionary = {
  common: {
    appName: "AI ヘルプデスク",
    upload: "アップロード",
    ask: "質問する",
  },
  home: {
    heroDescription: "社内ドキュメントをアップロードし、自然な言葉で質問。RAGとGPT-4.1による正確な回答をソース付きで取得できます。",
    uploadPdf: "PDFをアップロード",
    askQuestions: "質問する",
    howItWorks: "使い方",
    step1Title: "1. PDFをアップロード",
    step1Desc: "社内ドキュメントをアップロード。テキストが抽出・分割・OpenAIで埋め込みされます。",
    step2Title: "2. 質問する",
    step2Desc: "自然な言葉で質問を入力。ベクトル類似度検索で最も関連性の高いチャンクを検索します。",
    step3Title: "3. 回答を取得",
    step3Desc: "GPT-4.1がドキュメントに基づいた回答を生成。ソース引用付きで確認できます。",
  },
  uploadPage: {
    title: "ドキュメントをアップロード",
    description: "PDFファイルはAI検索のために抽出・分割・埋め込みされます。",
  },
  uploadForm: {
    cardTitle: "ドキュメントをアップロード",
    cardDesc: "PDFファイルをアップロードして、AI検索用にテキストを抽出・分割・埋め込みします。",
    pdfLabel: "PDFファイル",
    onlyPdf: "PDFファイルのみ対応しています。",
    selectFirst: "まずPDFファイルを選択してください。",
    uploading: "PDFをアップロード・処理中…",
    failed: "アップロードに失敗しました。",
    successChunks: "チャンクが作成されました。",
    networkError: "アップロードに失敗しました",
    processing: "処理中…",
    uploadAndProcess: "アップロード＆処理",
    successTitle: "アップロード成功",
    documentId: "ドキュメントID：",
    chunksCreated: "作成チャンク数：",
  },
  askPage: {
    title: "質問する",
    description: "アップロードしたドキュメントからAIが回答します。",
  },
  askForm: {
    enterQuestion: "質問を入力してください。",
    somethingWrong: "エラーが発生しました。",
    errorRetry: "エラーが発生しました。もう一度お試しください。",
    networkError: "ネットワークエラーが発生しました。接続を確認してください。",
    emptyState: "アップロードしたドキュメントについて質問してください。",
    emptyHint: "Shift+Enterで改行 · Enterで送信",
    thinking: "考え中…",
    sources: "ソース数：",
    placeholder: "ドキュメントについて質問…",
    send: "送信",
    sourcesFound: "件のソースが見つかりました",
    source: "ソース",
    match: "一致",
  },
};

export default ja;
