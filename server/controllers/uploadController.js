import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";
import { analyzeResume } from "../services/geminiService.js";

const uploadResume = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "No file uploaded.",
            });
        }

        if(!req.body.jobDescription || req.body.jobDescription.trim() === "") {
            return res.status(400).json({
                success: false,
                message: "No Job Description is added"
            })
        }

        
        const jobDescription = req.body.jobDescription;

        const loadingTask = pdfjsLib.getDocument({
            data: new Uint8Array(req.file.buffer),
        });

        const pdf = await loadingTask.promise;

        let resumeText = "";

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
            const page = await pdf.getPage(pageNum);

            const content = await page.getTextContent();

            const text = content.items
                .map((item) => item.str)
                .join(" ");

            resumeText += text + "\n";
        }

        const analysis = await analyzeResume(resumeText, jobDescription);

        return res.json({
            success: true,
            text: analysis,
            resumeText,
            jobDescription,
        });

    } catch (error) {
        next(error);
    }
};

export { uploadResume };