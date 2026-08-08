import Hero from "../components/landing/Hero";
import Navbar from "../components/layout/Navbar";
import Results from "../components/results/Results";
import UploadBox from "../components/workspace/UploadBox";
import LoadingScreen from "../components/workspace/LoadingScreen";
import { useState } from "react";

export default function Landing() {
    const [showWorkspace, setShowWorkspace] = useState(
        !!localStorage.getItem("token")
    );

    const [analysis, setAnalysis] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const handleHome = () => {
        setAnalysis(null);
        setIsAnalyzing(false);

        const token = localStorage.getItem("token");

        setShowWorkspace(!!token);
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setAnalysis(null);
        setIsAnalyzing(false);
        setShowWorkspace(false);
    };

    const handleTry = () => {
        setShowWorkspace(true);
    };

    const handleNewAnalysis = () => {
        setAnalysis(null);
        setIsAnalyzing(false);
        setShowWorkspace(true);
    };

    /*
     * LOGGED OUT
     */
    if (!showWorkspace) {
        return (
            <div className="min-h-screen bg-white text-zinc-900">

                <Navbar
                    onLogout={handleLogout}
                    onHome={handleHome}
                />

                <main className="mx-auto max-w-6xl px-6">
                    <Hero onTry={handleTry} />
                </main>

            </div>
        );
    }

    /*
     * AI ANALYZING
     */
    if (isAnalyzing) {
        return (
            <div className="min-h-screen bg-white text-zinc-900">

                <Navbar
                    onLogout={handleLogout}
                    onHome={handleHome}
                />

                <LoadingScreen />

            </div>
        );
    }

    /*
     * RESULTS
     */
    if (analysis) {
        return (
            <div className="min-h-screen bg-white text-zinc-900">

                <Navbar
                    onLogout={handleLogout}
                    onHome={handleHome}
                />

                <main className="mx-auto max-w-6xl px-6">

                    <Results
                        analysis={analysis}
                        onNewAnalysis={handleNewAnalysis}
                    />

                </main>

            </div>
        );
    }

    /*
     * WORKSPACE
     */
    return (
        <div className="min-h-screen bg-white text-zinc-900">

            <Navbar
                onLogout={handleLogout}
                onHome={handleHome}
            />

            <main className="mx-auto max-w-6xl px-6">

                <UploadBox
                    onAnalysis={setAnalysis}
                    onAnalyzing={setIsAnalyzing}
                />

            </main>

        </div>
    );
}