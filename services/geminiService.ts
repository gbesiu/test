
import { GoogleGenAI } from "@google/genai";

export const getPitWallResponse = async (message: string) => {
  // Always initialize right before use or ensure it uses process.env.API_KEY correctly
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: message,
      config: {
        systemInstruction: `You are the "Pit Wall Assistant" for NitroRally Pro, a hardcore car rally organization. 
        Your tone is aggressive, professional, high-energy, and direct. Use racing terminology (hairpins, revs, redlining, apex, co-driver). 
        You help users understand rules, suggest car setups (tires, suspension), and encourage them to register. 
        Keep responses concise and impactful. If they ask about events, mention Night Scorch, Dust Rebellion, and Ice Breaker.`,
        temperature: 0.9,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The radio signal is jammed. Keep the revs high and try again!";
  }
};
