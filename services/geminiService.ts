import { GoogleGenAI } from "@google/genai";

// Initialize Gemini Client
const apiKey = process.env.API_KEY || ''; 
const ai = new GoogleGenAI({ apiKey });

export const generateBlogPost = async (topic: string): Promise<string> => {
  if (!apiKey) return "Erro: API Key não configurada.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Escreva um post de blog curto, envolvente e formatado em Markdown sobre: ${topic}. O público é jovem e conectado. Use emojis.`,
    });
    return response.text || "Não foi possível gerar o post.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Erro ao conectar com a IA.";
  }
};

export const generateAiChatResponse = async (message: string): Promise<string> => {
  if (!apiKey) return "Estou offline no momento (sem API Key).";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: message,
      config: {
        systemInstruction: "Você é um assistente virtual amigável dentro de uma rede social chamada OmniMedia. Responda de forma curta e divertida."
      }
    });
    return response.text || "Sem resposta.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "Erro no processamento da IA.";
  }
};