import { generateMoreQuestions } from "../services/geminiService.js";


const moreQuestions = async (req, res, next) => {
    try {
        const {
            resumeText,
            jobDescription,
            previousQuestions
        } = req.body;

        if (!resumeText || !resumeText.trim()) {
            return res.status(400).json({
                success: false,
                message: "Resume text is required."
            });
        }

        if (!jobDescription || !jobDescription.trim()) {
            return res.status(400).json({
                success: false,
                message: "Job description is required."
            });
        }

        if (
            !Array.isArray(previousQuestions) ||
            previousQuestions.length === 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Previous questions are required."
            });
        }

        const questions = await generateMoreQuestions(
            resumeText,
            jobDescription,
            previousQuestions
        );

        return res.json({
            success: true,
            questions
        });

    } catch (error) {
        next(error);
    }
};


export { moreQuestions };