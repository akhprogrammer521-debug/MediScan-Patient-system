// src/lib/ocr.ts
import Tesseract from "tesseract.js";

export async function extractTextFromImage(file: File): Promise<string> {
  const imageUrl = URL.createObjectURL(file);

  try {
    const result = await Tesseract.recognize(imageUrl, "eng+ara", {
      logger: () => {
        // بإمكانك لاحقاً استعمال الـ logger لإظهار نسبة التقدم
      },
    });

    URL.revokeObjectURL(imageUrl);

    return result.data.text || "";
  } catch (error) {
    URL.revokeObjectURL(imageUrl);
    console.error("OCR error:", error);
    throw new Error("حدث خطأ أثناء قراءة الصورة. حاول مرة أخرى.");
  }
}
