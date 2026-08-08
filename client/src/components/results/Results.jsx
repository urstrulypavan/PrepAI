const Results = ({ analysis }) => {
    const result = analysis.text;

    return (
        <section className="mx-auto max-w-4xl px-6 py-12">

            {/* Header */}
            <div className="mb-10">
                <p className="text-sm font-medium text-lime-600">
                    Resume Analysis
                </p>

                <h1 className="mt-2 text-4xl font-semibold tracking-tight text-zinc-950">
                    Your resume results
                </h1>

                <p className="mt-3 text-zinc-500">
                    Here's how your resume matches the job description.
                </p>
            </div>

            {/* Scores */}
            <div className="grid gap-4 sm:grid-cols-3">

                <div className="rounded-2xl border border-zinc-200 bg-white p-6">
                    <p className="text-sm text-zinc-500">
                        Job Match
                    </p>

                    <p className="mt-2 text-4xl font-semibold text-zinc-950">
                        {result.matchScore}
                    </p>
                    <p className="text-sm text-zinc-500">
                        Role compatibility
                    </p>
                </div>

                <div className="rounded-2xl border border-zinc-200 bg-white p-6">
                    <p className="text-sm text-zinc-500">
                        ATS Score
                    </p>

                    <p className="mt-2 text-4xl font-semibold text-zinc-950">
                        {result.atsScore}
                    </p>

                    <p className="mt-1 text-sm text-zinc-500">
                        Resume compatibility
                    </p>
                </div>

                <div className="rounded-2xl border border-zinc-200 bg-white p-6">
                    <p className="text-sm text-zinc-500">
                        Match Level
                    </p>

                    <p className="mt-2 text-2xl font-semibold text-zinc-950">
                        {result.matchLevel}
                    </p>
                </div>

            </div>

            {/* ATS Explanation */}
            <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6">
                <h2 className="text-lg font-semibold text-zinc-950">
                    ATS Analysis
                </h2>

                <p className="mt-3 leading-7 text-zinc-600">
                    {result.atsExplanation}
                </p>
            </div>

            {/* Summary */}
            <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6">
                <h2 className="text-lg font-semibold text-zinc-950">
                    Summary
                </h2>

                <p className="mt-3 leading-7 text-zinc-600">
                    {result.summary}
                </p>
            </div>

            {/* Strengths */}
            <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6">
                <h2 className="text-lg font-semibold text-zinc-950">
                    Strengths
                </h2>

                <ul className="mt-4 space-y-3">
                    {result.strengths.map((strength, index) => (
                        <li
                            key={index}
                            className="rounded-xl bg-zinc-50 p-4 text-zinc-600"
                        >
                            {strength}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Missing Skills */}
            <div className="mt-6 grid gap-6 md:grid-cols-2">

                <div className="rounded-2xl border border-zinc-200 bg-white p-6">
                    <h2 className="text-lg font-semibold text-zinc-950">
                        Missing Technical Skills
                    </h2>

                    <ul className="mt-4 space-y-3">
                        {result.missingTechnicalSkills.map((skill, index) => (
                            <li
                                key={index}
                                className="rounded-xl bg-zinc-50 p-3 text-sm text-zinc-600"
                            >
                                {skill}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="rounded-2xl border border-zinc-200 bg-white p-6">
                    <h2 className="text-lg font-semibold text-zinc-950">
                        Missing Soft Skills
                    </h2>

                    <ul className="mt-4 space-y-3">
                        {result.missingSoftSkills.map((skill, index) => (
                            <li
                                key={index}
                                className="rounded-xl bg-zinc-50 p-3 text-sm text-zinc-600"
                            >
                                {skill}
                            </li>
                        ))}
                    </ul>
                </div>

            </div>

            {/* Improvements */}
            <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6">
                <h2 className="text-lg font-semibold text-zinc-950">
                    Recommended Improvements
                </h2>

                <div className="mt-4 space-y-4">
                    {result.improvements.map((item, index) => (
                        <div
                            key={index}
                            className="rounded-xl bg-zinc-50 p-4"
                        >
                            <div className="flex items-center justify-between gap-4">
                                <h3 className="font-medium text-zinc-950">
                                    {item.suggestion}
                                </h3>

                                <span className="text-xs font-medium text-lime-600">
                                    {item.priority}
                                </span>
                            </div>

                            <p className="mt-2 text-sm leading-6 text-zinc-500">
                                {item.reason}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Interview Questions */}
            <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6">
                <h2 className="text-lg font-semibold text-zinc-950">
                    Interview Questions
                </h2>

                <p className="mt-2 text-sm text-zinc-500">
                    Questions tailored to your resume and the job description.
                </p>

                <div className="mt-5 space-y-4">
                    {result.interviewQuestions.map((question, index) => (
                        <div
                            key={index}
                            className="rounded-xl bg-zinc-50 p-4"
                        >
                            <p className="text-sm font-medium text-zinc-950">
                                {index + 1}. {question}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Follow-up */}
                <div className="mt-8 border-t border-zinc-200 pt-6 text-center">
                    <p className="text-sm text-zinc-500">
                        Want to practice more questions?
                    </p>

                    <button
                        className="
                        mt-3
                        rounded-full
                        bg-zinc-950
                        px-6
                        py-3
                        text-sm
                        font-medium
                        text-white
                        transition
                        hover:bg-zinc-800
                    "
                    >
                        Generate More Questions
                    </button>
                </div>
            </div>

            {/* Final Recommendation */}
            <div className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-950 p-6 text-white">
                <h2 className="text-lg font-semibold">
                    Final Recommendation
                </h2>

                <p className="mt-3 leading-7 text-zinc-300">
                    {result.finalRecommendation}
                </p>
            </div>

        </section>
    );
};

export default Results;