import Hero from "../components/landing/Hero";
import Navbar from "../components/layout/Navbar";
import Results from "../components/results/Results";
import UploadBox from "../components/workspace/UploadBox";
import { useState } from "react";

export default function Landing() {
    const [showWorkspace, setShowWorkspace] = useState(
        !!localStorage.getItem("token")
    );

    const [analysis, setAnalysis] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    if (!showWorkspace) {
        return (
            <>
                <Navbar onLogout={() => setShowWorkspace(false)} />
                <Hero onTry={() => setShowWorkspace(true)} />
            </>
        );
    }

    if (!analysis && !isAnalyzing) {
        return (
            <>
                <Navbar onLogout={() => setShowWorkspace(false)} />
                <UploadBox
                    onAnalysis={setAnalysis}
                    onAnalyzing={setIsAnalyzing}
                />
            </>
        );
    }

    if (isAnalyzing) {
        return (
            <>
                <Navbar onLogout={() => setShowWorkspace(false)} />
                <div className="flex min-h-[70vh] items-center justify-center">
                    <p className="text-xl text-zinc-400">
                        Analyzing your resume...
                    </p>
                </div>
            </>
        );
    }

    return (
        <>
            <Navbar onLogout={() => setShowWorkspace(false)} />
            <Results analysis={analysis} />
        </>
    );
}