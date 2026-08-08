import { Link } from "react-router-dom";

const Hero = () => {
    return (
        <section className="mt-20 flex flex-col items-center text-center">

            {/* Small product label */}
            <div className="mb-7 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm text-zinc-600">
                Resume intelligence for your next opportunity
            </div>

            {/* Main heading */}
            <h1 className="max-w-4xl text-5xl font-semibold tracking-[-0.04em] text-zinc-950 sm:text-6xl lg:text-7xl">
                Know exactly how your resume
                <span className="block text-lime-600">
                    matches the job.
                </span>
            </h1>

            {/* Description */}
            <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-500">
                PrepAI analyzes your resume against a job description,
                finds skill gaps, and prepares you for the interview.
            </p>

            {/* CTA */}
            <Link
                to="/signup"
                className="
                    mt-10
                    rounded-full
                    bg-zinc-950
                    px-7
                    py-3.5
                    text-sm
                    font-medium
                    text-white
                    shadow-sm
                    transition
                    hover:bg-zinc-800
                    hover:shadow-md
                "
            >
                Try PrepAI
                <span className="ml-2">→</span>
            </Link>

            {/* Supporting text */}
            <p className="mt-4 text-xs text-zinc-400">
                Upload a PDF • Paste a job description • Get your analysis
            </p>

        </section>
    );
};

export default Hero;