
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getCreativeReward = async (gameMode: string, description: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a magical creative fairy helper for kids. 
      The child just finished something in the "${gameMode}" section of their game. 
      Here is what they did: "${description}".
      
      Give them:
      1. A "Magic Title" for their creation (fun and whimsical).
      2. A short, extremely encouraging "Magic Compliment" (1-2 sentences).
      3. A tiny "Imagination Spark" suggestion of what they could add next.
      
      Keep the tone very positive, simple, and kid-friendly.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            compliment: { type: Type.STRING },
            suggestion: { type: Type.STRING }
          },
          required: ["title", "compliment", "suggestion"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      title: "The Wonder Piece",
      compliment: "You are such a talented artist! This looks absolutely magical.",
      suggestion: "Maybe add some sparkles or a friendly dinosaur?"
    };
  }
};

export const generateCustomBackground = async (prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: `A simple, colorful, whimsical background for a kids game world. Theme: ${prompt}. Clean art style, no text, child friendly.` }]
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Image Generation Error:", error);
    return null;
  }
};
