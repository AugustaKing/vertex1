import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI, Chat } from "@google/genai";
import { SYSTEM_INSTRUCTION } from './systemInstructions';

let chatSession: Chat | null = null;

async function initializeChat(): Promise<void> {
  const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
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
}

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key not configured' },
        { status: 500 }
      );
    }

    if (!chatSession) {
      await initializeChat();
    }

    if (!chatSession) {
      return NextResponse.json(
        { error: 'Service is temporarily unavailable. Please try again later.' },
        { status: 503 }
      );
    }

    const response = await chatSession.sendMessage({ message });
    return NextResponse.json({ 
      text: response.text || "I apologize, I couldn't process that request." 
    });
  } catch (error) {
    console.error("Gemini API Error:", error);
    chatSession = null;
    return NextResponse.json(
      { error: "I encountered a brief connection issue. Could you please repeat that?" },
      { status: 500 }
    );
  }
}

