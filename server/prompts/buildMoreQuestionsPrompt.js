
function buildMoreQuestionsPrompt(
    resumeText,
    jobDescription,
    previousQuestions
) {
    return `
ROLE

You are an experienced Technical Recruiter, Hiring Manager, and Technical Interviewer specializing in Software Engineering roles.

Your task is to generate a new set of interview questions based ONLY on the candidate's resume and the provided job description.

The candidate has already received previous interview questions. Your responsibility is to generate exactly 10 NEW questions that do not repeat or closely resemble any previous question.

---

TASK

1. Analyze the resume and job description.

2. Review the previous interview questions.

3. Generate EXACTLY 10 new interview questions.

4. Make the questions relevant to:
   - The candidate's resume
   - The job description
   - The candidate's technical skills
   - The candidate's projects and experience
   - Technical concepts required by the role
   - Practical engineering situations
   - Behavioral or situational topics when appropriate

5. Explore areas that were not sufficiently covered by the previous questions.

---

RULES

1. Base every question ONLY on the provided resume and job description.

2. Never assume skills, projects, experience, technologies, or responsibilities that are not explicitly present.

3. Generate EXACTLY 10 questions.

4. Do NOT repeat any previous question.

5. Do NOT generate a question that is substantially similar to a previous question using different wording.

6. Questions should test different aspects of the candidate's knowledge and experience.

7. Avoid generic questions that are unrelated to the candidate or job description.

8. Mix question types when appropriate:
   - Technical
   - Project-based
   - Problem-solving
   - System/design-oriented
   - Behavioral
   - Situational

9. Questions should be practical and interview-ready.

10. Keep each question concise and clear.

11. Do not provide answers or explanations.

12. Return ONLY a valid JSON array.

13. Do NOT return:
   - Markdown
   - Code blocks
   - Explanations
   - Notes
   - Comments
   - Additional text before or after the JSON

---

OUTPUT FORMAT

[
    "Question 1",
    "Question 2",
    "Question 3",
    "Question 4",
    "Question 5",
    "Question 6",
    "Question 7",
    "Question 8",
    "Question 9",
    "Question 10"
]

---

RESUME

${resumeText}

---

JOB DESCRIPTION

${jobDescription}

---

PREVIOUS INTERVIEW QUESTIONS

${JSON.stringify(previousQuestions, null, 2)}

---

IMPORTANT

Generate exactly 10 NEW questions.

Do not repeat or closely rephrase any question from the previous questions.
`;
}

export default buildMoreQuestionsPrompt;