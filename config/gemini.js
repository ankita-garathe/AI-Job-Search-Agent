
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
    throw new Error("Gemini API key not found. Check your .env file");
}

export const ai = new GoogleGenAI({
    apiKey: apiKey
});
