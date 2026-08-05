import "dotenv/config";
import { GoogleGenAI } from "@google/genai";
import buildResumeAnalysisPrompt from "../prompts/resumeAnalysisPrompt.js";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

async function analyzeResume(resumeText, jobDescription) {
    try {
        const prompt = buildResumeAnalysisPrompt(
            resumeText,
            jobDescription
        );

        const response = await ai.models.generateContent({
            model: process.env.GEMINI_MODEL,
            contents: prompt,
        });

        if (!response.text) {
            throw new Error("Gemini returned an empty response.");
        }

        const cleaned = response.text
            .replace(/```json/gi, "")
            .replace(/```/g, "")
            .trim();

        const analysis = JSON.parse(cleaned);

        return analysis;

    } catch (error) {
        console.error("Gemini Analysis Error:", error);

        throw new Error("Failed to analyze resume.");
    }
}

export { analyzeResume };