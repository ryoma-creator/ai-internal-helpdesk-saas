import type { Dictionary } from "../types";

const id: Dictionary = {
  common: { appName: "AI Helpdesk", upload: "Unggah", ask: "Tanya" },
  home: {
    heroDescription: "Unggah dokumen internal dan ajukan pertanyaan dalam bahasa alami. Dapatkan jawaban akurat dengan kutipan sumber, didukung oleh RAG dan GPT-4.1.",
    uploadPdf: "Unggah PDF", askQuestions: "Ajukan Pertanyaan", howItWorks: "Cara Kerja",
    step1Title: "1. Unggah PDF", step1Desc: "Unggah dokumen internal. Teks diekstrak, dipecah menjadi bagian, dan di-embed menggunakan OpenAI.",
    step2Title: "2. Ajukan Pertanyaan", step2Desc: "Ketik pertanyaan dalam bahasa alami. Sistem menemukan bagian paling relevan melalui pencarian kesamaan vektor.",
    step3Title: "3. Dapatkan Jawaban", step3Desc: "GPT-4.1 menghasilkan jawaban berdasarkan dokumen Anda, dengan kutipan sumber yang dapat diverifikasi.",
  },
  uploadPage: { title: "Unggah Dokumen", description: "File PDF diekstrak, dipecah, dan di-embed untuk pencarian AI." },
  uploadForm: {
    cardTitle: "Unggah Dokumen", cardDesc: "Unggah file PDF untuk mengekstrak, memecah, dan meng-embed konten untuk pencarian AI.",
    pdfLabel: "File PDF", onlyPdf: "Hanya file PDF yang diterima.", selectFirst: "Silakan pilih file PDF terlebih dahulu.",
    uploading: "Mengunggah dan memproses PDF…", failed: "Gagal mengunggah.", successChunks: "bagian dibuat.",
    networkError: "Gagal mengunggah", processing: "Memproses…", uploadAndProcess: "Unggah & Proses",
    successTitle: "Berhasil diunggah", documentId: "ID Dokumen:", chunksCreated: "Bagian dibuat:",
  },
  askPage: { title: "Ajukan Pertanyaan", description: "Dapatkan jawaban AI dari dokumen yang diunggah." },
  askForm: {
    enterQuestion: "Silakan masukkan pertanyaan.", somethingWrong: "Terjadi kesalahan.",
    errorRetry: "Terjadi kesalahan. Silakan coba lagi.", networkError: "Kesalahan jaringan. Periksa koneksi Anda.",
    emptyState: "Ajukan pertanyaan tentang dokumen yang diunggah.", emptyHint: "Shift+Enter baris baru · Enter kirim",
    thinking: "Berpikir…", sources: "Sumber:", placeholder: "Tanya tentang dokumen Anda…", send: "Kirim",
    sourcesFound: "sumber ditemukan", source: "Sumber", match: "kecocokan",
  },
};

export default id;
