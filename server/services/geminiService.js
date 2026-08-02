import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

async function analyzeResume(resumeText, jobDescription) {
    const prompt = `Analyze the following resume against the given job description.

Return ONLY valid JSON.

{
  "atsScore": 0,
  "summary": "",
  "matchedSkills": [],
  "missingSkills": [],
  "strengths": [],
  "weaknesses": [],
  "recommendations": [],
  "interviewQuestions": []
}

Resume: ${resumeText},

Job Description: ${jobDescription},
...
                `;
    
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
    });
const text = response.text;

const cleaned = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

const analysis = JSON.parse(cleaned);

    return analysis;
}

export { analyzeResume }