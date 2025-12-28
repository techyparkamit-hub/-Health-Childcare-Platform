
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getCareAdvice = async (userPrompt: string, context: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Context: ${context}\n\nUser Question: ${userPrompt}`,
      config: {
        systemInstruction: `You are CareLink AI, a specialized assistant bridging Medical Home Health and Childcare. 
        Your goal is to provide empathetic, clinically accurate, yet accessible advice for both elderly patients and parents of young children.
        Always emphasize safety and remind users that you are an AI assistant and they should consult primary physicians or specialists for critical decisions.
        Use professional yet warm typography-friendly formatting (Markdown).
        If asking for health data, use a structured but gentle tone.`,
        temperature: 0.7,
        topP: 0.95,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I'm having trouble connecting to my knowledge base. Please try again or contact your care coordinator.";
  }
};

export const analyzeHealthTrends = async (vitals: any[]) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze these vital metrics and provide a brief summary of wellness for a household with both medical and childcare needs: ${JSON.stringify(vitals)}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            recommendation: { type: Type.STRING },
            alertLevel: { type: Type.STRING, description: "Normal, Elevated, or Urgent" }
          },
          required: ["summary", "recommendation", "alertLevel"]
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    return { summary: "Analysis unavailable.", recommendation: "Monitor vitals manually.", alertLevel: "Normal" };
  }
};
