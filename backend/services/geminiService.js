import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
dotenv.config();

let ai = null;
if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your_gemini_api_key') {
    ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
}

export const generateGeminiContent = async (prompt) => {
    if (!ai) {
        console.warn("Gemini API key not configured. Using fallback.");
        return getFallbackResponse(prompt);
    }

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Gemini API Error, using fallback:", error.message);
        return getFallbackResponse(prompt);
    }
};

const getFallbackResponse = (prompt) => {
    if (prompt.includes("Symptom Checker")) {
        return JSON.stringify({
            possibleConditions: ["Viral Infection (Fallback)", "Common Cold (Fallback)"],
            riskLevel: "Low",
            suggestedTests: ["CBC", "Rest"]
        });
    }
    if (prompt.includes("Prescription Explanation")) {
        return "This is a generic explanation from the system fallback. Please take medications as prescribed and rest well. If symptoms persist, contact the clinic.";
    }
    if (prompt.includes("Risk Flagging")) {
        return "No significant risk patterns detected (Fallback).";
    }
    if (prompt.includes("Predictive Analytics")) {
        return JSON.stringify({
            forecast: "Average to Low patient volume expected.",
            commonDisease: "General Checkups"
        });
    }
    return "AI Service is currently down. Fallback triggered.";
};
