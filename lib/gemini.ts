import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini AI client with the server-side API key
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export { ai };
