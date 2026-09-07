import axios from "axios";
import { useState } from "react";
import { Paperclip, FileText } from "lucide-react";

const UploadBox = ({ onAnalysis, onAnalyzing }) => {
    const [file, setFile] = useState(null);
    const [jobDescription, setJobDescription] = useState("");

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];

        if (selectedFile && selectedFile.size > 5 * 1024 * 1024) {
            alert("File size must be less than 5 MB for the free version.");

            setFile(null);
            e.target.value = "";

            return;
        }

        setFile(selectedFile);
    };

    const handleJDChange = (e) => {
        setJobDescription(e.target.value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // -----------------------------
        // Validate resume
        // -----------------------------
        if (!file) {
            alert("Please select a PDF first.");
            return;
        }

        // -----------------------------
        // Validate job description
        // -----------------------------
        if (!jobDescription.trim()) {
            alert("Please add a Job Description.");
            return;
        }

        // -----------------------------
        // Check authentication
        // -----------------------------
        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login to analyze your resume.");
            return;
        }

        // -----------------------------
        // Prepare form data
        // -----------------------------
        const formData = new FormData();

        formData.append("resume", file);
        formData.append("jobDescription", jobDescription);

        // -----------------------------
        // Start loading
        // -----------------------------
        onAnalyzing(true);

        try {
            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/api/upload/`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            console.log("Analysis response:", response.data);

            // Send result to Landing.jsx
            onAnalysis(response.data);

        } catch (error) {
            console.error("Analysis error:", error);

            alert(
                error.response?.data?.message ||
                "Something went wrong while analyzing your resume."
            );

        } finally {
            // IMPORTANT:
            // This runs whether the request succeeds or fails.
            onAnalyzing(false);
        }
    };

    return (
        <section className="mx-auto mt-10 max-w-4xl px-6 pb-12">

            <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold tracking-tight text-zinc-900">
                    Analyze Your Resume
                </h2>

                <p className="mt-2 text-zinc-500">
                    Upload your resume and paste the job description to get your AI analysis.
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="
                    mx-auto
                    max-w-3xl
                    rounded-3xl
                    border
                    border-zinc-200
                    bg-white
                    p-6
                    shadow-sm
                "
            >

                {/* --------------------------------
                    Resume Attachment
                -------------------------------- */}
                <label
                    htmlFor="resume"
                    className="
                        flex
                        cursor-pointer
                        items-center
                        justify-between
                        rounded-2xl
                        border
                        border-zinc-200
                        bg-zinc-50
                        px-5
                        py-4
                        transition
                        hover:border-lime-500
                        hover:bg-lime-50
                    "
                >
                    <div className="flex items-center gap-3">

                        {file ? (
                            <FileText
                                size={20}
                                className="text-lime-600"
                            />
                        ) : (
                            <Paperclip
                                size={20}
                                className="text-zinc-500"
                            />
                        )}

                        <div>
                            <p className="font-medium text-zinc-900">
                                {file
                                    ? file.name
                                    : "Attach Resume"}
                            </p>

                            <p className="text-sm text-zinc-500">
                                {file
                                    ? "Ready to analyze"
                                    : "PDF only • Maximum 5 MB"}
                            </p>
                        </div>

                    </div>

                    <span className="text-sm font-medium text-lime-700">
                        {file ? "Change" : "Choose file"}
                    </span>

                    <input
                        id="resume"
                        type="file"
                        accept="application/pdf"
                        className="hidden"
                        onChange={handleFileChange}
                    />
                </label>

                {/* --------------------------------
                    Divider
                -------------------------------- */}
                <hr className="my-6 border-zinc-200" />

                {/* --------------------------------
                    Job Description
                -------------------------------- */}
                <div>
                    <label
                        htmlFor="jobDescription"
                        className="
                            mb-2
                            block
                            text-sm
                            font-semibold
                            text-zinc-800
                        "
                    >
                        Job Description
                    </label>

                    <div className="relative">

                        <textarea
                            id="jobDescription"
                            rows={10}
                            value={jobDescription}
                            onChange={handleJDChange}
                            placeholder="Paste the complete job description here..."
                            className="
                                w-full
                                resize-none
                                rounded-2xl
                                border
                                border-zinc-200
                                bg-zinc-50
                                p-5
                                pb-20
                                text-zinc-900
                                placeholder:text-zinc-400
                                outline-none
                                transition
                                focus:border-lime-500
                                focus:bg-white
                                focus:ring-2
                                focus:ring-lime-100
                            "
                        />

                        {/* --------------------------------
                            Analyze Button
                        -------------------------------- */}
                        <button
                            type="submit"
                            className="
                                absolute
                                bottom-4
                                right-4
                                rounded-xl
                                bg-zinc-900
                                px-5
                                py-2.5
                                font-medium
                                text-white
                                shadow-sm
                                transition
                                hover:bg-zinc-800
                                disabled:cursor-not-allowed
                                disabled:opacity-50
                            "
                        >
                            Analyze Resume →
                        </button>

                    </div>
                </div>

            </form>
        </section>
    );
};

export default UploadBox;