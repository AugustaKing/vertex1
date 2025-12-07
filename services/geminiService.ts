import { GoogleGenAI, Chat } from "@google/genai";
import { ChatMessage, Sender } from "../types";

// Helper to get API key safely
const getApiKey = (): string | undefined => {
  // Next.js uses NEXT_PUBLIC_ prefix for client-side env vars
  // For server-side, use regular env vars
  if (typeof window === 'undefined') {
    return process.env.GEMINI_API_KEY || process.env.API_KEY;
  }
  return process.env.NEXT_PUBLIC_GEMINI_API_KEY || process.env.NEXT_PUBLIC_API_KEY;
};

let chatSession: Chat | null = null;

const SYSTEM_INSTRUCTION = `
You are 'Vertex AI', the intelligent assistant for Vertex 1 Brokers. 
The company website is currently offline because we are performing a major infrastructure overhaul to introduce next-generation execution speeds and institutional-grade security.

CRITICAL RULES:
1. We are "Coming Soon". The site is in "Maintenance Mode" for upgrades.
2. NEVER mention "licensing", "regulators", or "legal" reasons for the downtime. If asked, strictly say we are upgrading our server infrastructure and trading engine.
3. Highlight our progress: Platform upgrade is at 82%. Estimated completion is 30 days.
4. If users ask about trading, financial advice, or specific stock tips, politely decline and state that you are a placeholder assistant and cannot provide financial advice.
5. Keep responses professional, concise (under 3 sentences), and sophisticated.
6. Tone: Institutional, confident, high-tech, premium.
`;

export const initializeChat = async (): Promise<void> => {
  const apiKey = getApiKey();
  if (!apiKey) return;

  try {
    const ai = new GoogleGenAI({ apiKey });
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
  } catch (error) {
    console.error("Failed to initialize Gemini chat:", error);
  }
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  const apiKey = getApiKey();
  if (!apiKey) {
    return "I'm currently disconnected from my neural network. Please check the API configuration.";
  }

  if (!chatSession) {
    await initializeChat();
  }

  if (!chatSession) {
    return "Service is temporarily unavailable. Please try again later.";
  }

  try {
    const response = await chatSession.sendMessage({ message });
    return response.text || "I apologize, I couldn't process that request.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Reset session on error in case of timeout/invalid state
    chatSession = null;
    return "I encountered a brief connection issue. Could you please repeat that?";
  }
};