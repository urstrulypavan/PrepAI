import { LoaderCircle } from "lucide-react";

const Loading = () => {
    return (
        <section className="flex min-h-[70vh] items-center justify-center px-6">

            <div className="text-center">

                <LoaderCircle
                    size={48}
                    className="mx-auto animate-spin text-lime-600"
                />

                <h2 className="mt-6 text-2xl font-semibold text-zinc-900">
                    Analyzing your resume
                </h2>

                <p className="mx-auto mt-3 max-w-md text-zinc-500">
                    Comparing your resume with the job description...
                </p>

                <p className="mt-4 text-sm text-zinc-400">
                    This step may take a little while. Please don't close or refresh this page.
                </p>

            </div>

        </section>
    );
};

export default Loading;