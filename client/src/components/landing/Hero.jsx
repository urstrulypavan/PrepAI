const Hero = ({ onTry }) => {
    return (
        <section className="mt-20 text-center">
            <h1 className="text-4xl font-bold tracking-tight text-lime-400">
                AI Resume Interview Coach
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
                Upload your resume and job description to receive ATS analysis,
                personalized improvement suggestions, and interview questions
                powered by AI.
            </p>

            <button onClick={onTry}>
                Try PrepAI
            </button>
        </section>
    );
};

export default Hero;