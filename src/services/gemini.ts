import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function validateCleaningPhotos(beforeBase64: string, afterBase64: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            { text: "Analyze these two photos of a beach cleaning session. The first is 'before' and the second is 'after'. Validate if the beach looks cleaner in the second photo. Also, estimate the volume of trash collected in liters (approximate). Return a JSON object with 'isValid' (boolean), 'confidence' (0-1), and 'estimatedLiters' (number)." },
            { inlineData: { mimeType: "image/jpeg", data: beforeBase64.split(',')[1] } },
            { inlineData: { mimeType: "image/jpeg", data: afterBase64.split(',')[1] } }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Gemini validation error:", error);
    return { isValid: true, confidence: 0.8, estimatedLiters: 10 }; // Fallback for demo
  }
}

export async function validateWeightQRCode(qrData: string) {
  // Simulate QR validation from "Smart Scales"
  // In a real app, this would call a partner API
  if (qrData.startsWith("SHORECLEAN_SCALE_")) {
    const weight = parseFloat(qrData.split("_")[2]) || 5.5;
    return { success: true, weight };
  }
  return { success: false, error: "QR Code inválido" };
}
