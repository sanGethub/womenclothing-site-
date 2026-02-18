
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getStylingAdvice = async (occasion: string, preference: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Suggest a high-end women's outfit for the following occasion: ${occasion}. The user prefers: ${preference}. Give a detailed description of the top, bottom/dress, shoes, and one accessory. Keep the tone professional and fashion-forward.`,
    });
    return response.text;
  } catch (error) {
    console.error("Error getting styling advice:", error);
    return "I'm having trouble connecting to the fashion server. Please try again later.";
  }
};

export const generateOutfitInspiration = async (prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: `A high-end, professional fashion photography shot of a woman wearing: ${prompt}. Minimalist background, high fashion editorial style, 8k resolution, elegant lighting.` }]
      },
      config: {
        imageConfig: {
          aspectRatio: "3:4"
        }
      }
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Error generating image:", error);
    return null;
  }
};
