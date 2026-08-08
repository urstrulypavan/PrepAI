import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

import buildResumeAnalysisPrompt from "../prompts/resumeAnalysisPrompt.js";
import buildMoreQuestionsPrompt from "../prompts/buildMoreQuestionsPrompt.js";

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
            throw new Error("AI returned an empty response.");
        }

        const cleaned = response.text
            .replace(/```json/gi, "")
            .replace(/```/g, "")
            .trim();

        const analysis = JSON.parse(cleaned);

        return analysis;

    } catch (error) {
        console.error("AI Analysis Error:", error);

        throw new Error("Failed to analyze resume.");
    }
}


async function generateMoreQuestions(
    resumeText,
    jobDescription,
    previousQuestions
) {
    try {
        const prompt = buildMoreQuestionsPrompt(
            resumeText,
            jobDescription,
            previousQuestions
        );

        const response = await ai.models.generateContent({
            model: process.env.GEMINI_MODEL,
            contents: prompt,
        });

        if (!response.text) {
            throw new Error("AI returned an empty response.");
        }

        const cleaned = response.text
            .replace(/```json/gi, "")
            .replace(/```/g, "")
            .trim();

        const questions = JSON.parse(cleaned);

        if (!Array.isArray(questions) || questions.length !== 10) {
            throw new Error("AI did not return exactly 10 questions.");
        }

        return questions;

    } catch (error) {
        console.error("AI Question Generation Error:", error);

        throw new Error("Failed to generate more questions.");
    }
}


export {
    analyzeResume,
    generateMoreQuestions
};