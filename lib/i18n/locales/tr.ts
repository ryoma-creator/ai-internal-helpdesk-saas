import type { Dictionary } from "../types";

const tr: Dictionary = {
  common: { appName: "AI Yardım Masası", upload: "Yükle", ask: "Sor" },
  home: {
    heroDescription: "Dahili belgelerinizi yükleyin ve doğal dilde sorular sorun. RAG ve GPT-4.1 ile desteklenen kaynak alıntılı doğru cevaplar alın.",
    uploadPdf: "PDF Yükle", askQuestions: "Soru Sor", howItWorks: "Nasıl Çalışır",
    step1Title: "1. PDF Yükle", step1Desc: "Dahili belgelerinizi yükleyin. Metin çıkarılır, parçalara ayrılır ve OpenAI ile gömülür.",
    step2Title: "2. Soru Sor", step2Desc: "Doğal dilde bir soru yazın. Sistem vektör benzerlik aramasıyla en ilgili parçaları bulur.",
    step3Title: "3. Cevap Al", step3Desc: "GPT-4.1 belgelerinize dayalı bir cevap üretir, doğrulanabilir kaynak alıntılarıyla.",
  },
  uploadPage: { title: "Belge Yükle", description: "PDF dosyaları AI araması için çıkarılır, parçalanır ve gömülür." },
  uploadForm: {
    cardTitle: "Belge Yükle", cardDesc: "AI araması için içeriği çıkarmak, parçalamak ve gömmek üzere bir PDF dosyası yükleyin.",
    pdfLabel: "PDF Dosyası", onlyPdf: "Yalnızca PDF dosyaları kabul edilir.", selectFirst: "Lütfen önce bir PDF dosyası seçin.",
    uploading: "PDF yükleniyor ve işleniyor…", failed: "Yükleme başarısız.", successChunks: "parça oluşturuldu.",
    networkError: "Yükleme başarısız", processing: "İşleniyor…", uploadAndProcess: "Yükle ve İşle",
    successTitle: "Yükleme başarılı", documentId: "Belge ID:", chunksCreated: "Oluşturulan parçalar:",
  },
  askPage: { title: "Soru Sor", description: "Yüklenen belgelerinizden AI cevapları alın." },
  askForm: {
    enterQuestion: "Lütfen bir soru girin.", somethingWrong: "Bir şeyler ters gitti.",
    errorRetry: "Bir hata oluştu. Lütfen tekrar deneyin.", networkError: "Ağ hatası. Bağlantınızı kontrol edin.",
    emptyState: "Yüklenen belgeleriniz hakkında soru sorun.", emptyHint: "Shift+Enter yeni satır · Enter gönder",
    thinking: "Düşünüyor…", sources: "Kaynaklar:", placeholder: "Belgeleriniz hakkında sorun…", send: "Gönder",
    sourcesFound: "kaynak bulundu", source: "Kaynak", match: "eşleşme",
  },
};

export default tr;
