import Hero from "../components/landing/Hero";
import Navbar from "../components/layout/Navbar";
import Results from "../components/results/Results";
import UploadBox from "../components/workspace/UploadBox";
import { useState } from "react";

export default function Landing() {
    const [showWorkspace, setShowWorkspace] = useState(false);
    const [analysis, setAnalysis] = useState(null)

    if (!showWorkspace) {
        return (
            <>
                <Navbar />
                <Hero onTry={() => setShowWorkspace(true)} />
            </>
        );
    }

    if (!analysis) {
        return (
            <>
                <Navbar />
                <UploadBox onAnalysis={setAnalysis} />
            </>
        );
    }

    return (
        <>
            <Navbar />
            <Results analysis={analysis} />
        </>
    );
}