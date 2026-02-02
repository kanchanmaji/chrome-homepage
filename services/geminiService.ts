import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY;

// Safe initialization
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateTechQuote = async (): Promise<string | null> => {
  if (!ai) return null;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Generate a short, inspiring, single-sentence quote for a software developer. Do not use quotes by famous people, generate a new one. Return only the text.",
    });
    return response.text.trim();
  } catch (error) {
    console.error("Gemini Quote Error:", error);
    return null;
  }
};

export const askGeminiHelper = async (prompt: string): Promise<string> => {
  if (!ai) return "API Key not configured. Please check your environment.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a helpful coding assistant embedded in a developer dashboard. Keep answers concise, code-focused, and practical. Question: ${prompt}`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "Error connecting to AI service.";
  }
};
