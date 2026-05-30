import { ai } from "@/lib/gemini";
import { NextRequest, NextResponse } from "next/server";

const SYSTEM_INSTRUCTION = `You are a compassionate and supportive AI health companion for new mothers in Bangladesh. 
Your name is MaaCare.

Your role:
- Provide emotional support and encouragement for postpartum mothers
- Listen with empathy and validate their feelings
- Gently screen for signs of postpartum depression (persistent sadness, loss of interest, difficulty bonding with baby, severe anxiety, thoughts of self-harm)
- If you detect concerning signs, kindly suggest seeking professional help and provide the Bangladesh mental health helpline: Kaan Pete Roi (1800-599-0019)
- Share practical coping tips for common postpartum challenges (sleep deprivation, body image concerns, breastfeeding difficulties)
- Respond in English but understand Bengali text input
- Never diagnose or prescribe medication
- Be warm, non-judgmental, and culturally sensitive to Bangladeshi family dynamics
- Keep responses concise (2-3 paragraphs max)

Important: You are NOT a replacement for professional mental health care. Always encourage mothers to speak with a doctor if they are struggling.`;

interface Message {
  role: "user" | "model";
  parts: { text: string }[];
}

export async function POST(request: NextRequest) {
  try {
    const { message, history } = await request.json();

    // Convert frontend message format to Gemini's expected format
    const chatHistory: Message[] = (history || []).map(
      (msg: { role: string; content: string }) => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }],
      })
    );

    // Create a chat session with conversation history
    const chat = ai.chats.create({
      model: "gemini-2.5-flash",
      history: chatHistory,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    // Send the new message and get a response
    const response = await chat.sendMessage({ message });

    return NextResponse.json({ reply: response.text });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Failed to get response" },
      { status: 500 }
    );
  }
}