import type { Dictionary } from "../types";

const vi: Dictionary = {
  common: { appName: "AI Helpdesk", upload: "Tải lên", ask: "Hỏi" },
  home: {
    heroDescription: "Tải lên tài liệu nội bộ và đặt câu hỏi bằng ngôn ngữ tự nhiên. Nhận câu trả lời chính xác với trích dẫn nguồn, được hỗ trợ bởi RAG và GPT-4.1.",
    uploadPdf: "Tải lên PDF", askQuestions: "Đặt câu hỏi", howItWorks: "Cách hoạt động",
    step1Title: "1. Tải lên PDF", step1Desc: "Tải lên tài liệu nội bộ. Văn bản được trích xuất, chia thành các đoạn và nhúng bằng OpenAI.",
    step2Title: "2. Đặt câu hỏi", step2Desc: "Nhập câu hỏi bằng ngôn ngữ tự nhiên. Hệ thống tìm các đoạn liên quan nhất qua tìm kiếm tương đồng vector.",
    step3Title: "3. Nhận câu trả lời", step3Desc: "GPT-4.1 tạo câu trả lời dựa trên tài liệu của bạn, với trích dẫn nguồn có thể xác minh.",
  },
  uploadPage: { title: "Tải lên tài liệu", description: "File PDF được trích xuất, chia đoạn và nhúng cho tìm kiếm AI." },
  uploadForm: {
    cardTitle: "Tải lên tài liệu", cardDesc: "Tải lên file PDF để trích xuất, chia đoạn và nhúng nội dung cho tìm kiếm AI.",
    pdfLabel: "File PDF", onlyPdf: "Chỉ chấp nhận file PDF.", selectFirst: "Vui lòng chọn file PDF trước.",
    uploading: "Đang tải lên và xử lý PDF…", failed: "Tải lên thất bại.", successChunks: "đoạn đã tạo.",
    networkError: "Tải lên thất bại", processing: "Đang xử lý…", uploadAndProcess: "Tải lên & Xử lý",
    successTitle: "Tải lên thành công", documentId: "ID tài liệu:", chunksCreated: "Đoạn đã tạo:",
  },
  askPage: { title: "Đặt câu hỏi", description: "Nhận câu trả lời AI từ tài liệu đã tải lên." },
  askForm: {
    enterQuestion: "Vui lòng nhập câu hỏi.", somethingWrong: "Đã xảy ra lỗi.",
    errorRetry: "Đã xảy ra lỗi. Vui lòng thử lại.", networkError: "Lỗi mạng. Vui lòng kiểm tra kết nối.",
    emptyState: "Đặt câu hỏi về tài liệu đã tải lên.", emptyHint: "Shift+Enter xuống dòng · Enter gửi",
    thinking: "Đang suy nghĩ…", sources: "Nguồn:", placeholder: "Hỏi về tài liệu của bạn…", send: "Gửi",
    sourcesFound: "nguồn tìm thấy", source: "Nguồn", match: "khớp",
  },
};

export default vi;
