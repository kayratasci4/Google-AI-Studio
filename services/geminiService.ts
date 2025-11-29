import { GoogleGenAI } from "@google/genai";
import { StockAnalysisResult, GroundingSource } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeStock = async (symbol: string): Promise<StockAnalysisResult> => {
  try {
    const prompt = `
      Sen uzman bir borsa analisti ve finans danışmanısın.
      Görev: "${symbol}" hisse senedi veya finansal varlığı için kapsamlı bir teknik ve temel analiz yap.
      
      Google Search aracını kullanarak şu anki fiyatı, son dakika haberlerini, uzman yorumlarını ve teknik analiz göstergelerini (RSI, MACD, Hareketli Ortalamalar vb.) bul.
      
      Analiz sonucunda şu formatta, net ve Türkçe bir yanıt oluştur:
      
      1. GENEL TAVSİYE: (Sadece tek kelime: AL, SAT veya TUT)
      2. ÖZET: Piyasada bu hisse ile ilgili genel hava nedir? Son haberler ne diyor? (En fazla 3 cümle)
      3. ALIM NOKTALARI (DESTEK): Hangi fiyat seviyeleri güvenli alım için uygundur? (Madde madde yaz)
      4. SATIM NOKTALARI (DİRENÇ/HEDEF): Kar realizasyonu için hangi fiyatlar hedeflenmeli? (Madde madde yaz)
      5. RİSKLER VE FIRSATLAR: Kısa vadeli riskler ve potansiyel fırsatlar nelerdir?
      
      Lütfen yanıtında Markdown formatı kullan. Başlıkları **kalın** yap.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        // Note: responseMimeType and responseSchema are NOT used with googleSearch as per guidelines
      },
    });

    const text = response.text || "Analiz tamamlanamadı.";
    
    // Extract grounding sources
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources: GroundingSource[] = groundingChunks
      .filter((chunk: any) => chunk.web?.uri && chunk.web?.title)
      .map((chunk: any) => ({
        title: chunk.web.title,
        uri: chunk.web.uri
      }));

    // Simple heuristic parsing to structure the unstructured text response for the UI
    // This is a "soft" parse since we can't enforce JSON with Search Grounding easily without losing quality.
    
    let recommendation: 'AL' | 'SAT' | 'TUT' | 'NÖTR' = 'NÖTR';
    if (text.includes('GENEL TAVSİYE: AL') || text.includes('GENEL TAVSİYE: **AL**')) recommendation = 'AL';
    else if (text.includes('GENEL TAVSİYE: SAT') || text.includes('GENEL TAVSİYE: **SAT**')) recommendation = 'SAT';
    else if (text.includes('GENEL TAVSİYE: TUT') || text.includes('GENEL TAVSİYE: **TUT**')) recommendation = 'TUT';

    // We will return the raw text to be rendered as Markdown, but pass the recommendation for the UI badge.
    return {
      symbol: symbol.toUpperCase(),
      recommendation,
      summary: "", // Will be part of rawText
      entryPoints: [], // Will be part of rawText
      exitPoints: [], // Will be part of rawText
      risks: [], // Will be part of rawText
      rawText: text,
      sources
    };

  } catch (error) {
    console.error("Gemini analysis failed:", error);
    throw error;
  }
};
