import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { GroundingChunk } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Helper to check if API key is present
export const hasApiKey = (): boolean => !!apiKey;

export const generateBaseballContent = async (
  prompt: string, 
  useMaps: boolean = false
): Promise<{ text: string; groundingChunks: GroundingChunk[] }> => {
  if (!apiKey) {
    return { 
      text: "Por favor configura tu API Key de Gemini para ver este contenido.", 
      groundingChunks: [] 
    };
  }

  try {
    const config: any = {
      temperature: 0.7,
    };

    if (useMaps) {
      config.tools = [{ googleMaps: {} }];
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: config
    });

    const text = response.text || "No se pudo generar la información.";
    
    // Extract grounding chunks if available
    const groundingChunks: GroundingChunk[] = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    return { text, groundingChunks };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return { text: "Hubo un error al conectar con el dugout (API). Intenta más tarde.", groundingChunks: [] };
  }
};