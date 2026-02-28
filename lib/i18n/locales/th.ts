import type { Dictionary } from "../types";

const th: Dictionary = {
  common: { appName: "AI Helpdesk", upload: "อัปโหลด", ask: "ถาม" },
  home: {
    heroDescription: "อัปโหลดเอกสารภายในและถามคำถามด้วยภาษาธรรมชาติ รับคำตอบที่แม่นยำพร้อมการอ้างอิงแหล่งข้อมูล ขับเคลื่อนโดย RAG และ GPT-4.1",
    uploadPdf: "อัปโหลด PDF", askQuestions: "ถามคำถาม", howItWorks: "วิธีการทำงาน",
    step1Title: "1. อัปโหลด PDF", step1Desc: "อัปโหลดเอกสารภายใน ข้อความจะถูกดึง แบ่งเป็นส่วน และฝังตัวด้วย OpenAI",
    step2Title: "2. ถามคำถาม", step2Desc: "พิมพ์คำถามด้วยภาษาธรรมชาติ ระบบจะค้นหาส่วนที่เกี่ยวข้องที่สุดผ่านการค้นหาความคล้ายคลึงเวกเตอร์",
    step3Title: "3. รับคำตอบ", step3Desc: "GPT-4.1 สร้างคำตอบจากเอกสารของคุณ พร้อมการอ้างอิงแหล่งข้อมูลที่ตรวจสอบได้",
  },
  uploadPage: { title: "อัปโหลดเอกสาร", description: "ไฟล์ PDF จะถูกดึง แบ่ง และฝังตัวสำหรับการค้นหาด้วย AI" },
  uploadForm: {
    cardTitle: "อัปโหลดเอกสาร", cardDesc: "อัปโหลดไฟล์ PDF เพื่อดึง แบ่ง และฝังตัวเนื้อหาสำหรับการค้นหาด้วย AI",
    pdfLabel: "ไฟล์ PDF", onlyPdf: "รับเฉพาะไฟล์ PDF เท่านั้น", selectFirst: "กรุณาเลือกไฟล์ PDF ก่อน",
    uploading: "กำลังอัปโหลดและประมวลผล PDF…", failed: "อัปโหลดล้มเหลว", successChunks: "ส่วนถูกสร้าง",
    networkError: "อัปโหลดล้มเหลว", processing: "กำลังประมวลผล…", uploadAndProcess: "อัปโหลดและประมวลผล",
    successTitle: "อัปโหลดสำเร็จ", documentId: "ID เอกสาร:", chunksCreated: "ส่วนที่สร้าง:",
  },
  askPage: { title: "ถามคำถาม", description: "รับคำตอบจาก AI จากเอกสารที่อัปโหลด" },
  askForm: {
    enterQuestion: "กรุณาใส่คำถาม", somethingWrong: "เกิดข้อผิดพลาด",
    errorRetry: "เกิดข้อผิดพลาด กรุณาลองอีกครั้ง", networkError: "ข้อผิดพลาดเครือข่าย กรุณาตรวจสอบการเชื่อมต่อ",
    emptyState: "ถามคำถามเกี่ยวกับเอกสารที่อัปโหลด", emptyHint: "Shift+Enter ขึ้นบรรทัดใหม่ · Enter ส่ง",
    thinking: "กำลังคิด…", sources: "แหล่งข้อมูล:", placeholder: "ถามเกี่ยวกับเอกสารของคุณ…", send: "ส่ง",
    sourcesFound: "แหล่งข้อมูลที่พบ", source: "แหล่ง", match: "ตรงกัน",
  },
};

export default th;
