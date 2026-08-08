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

        if (!file) {
            alert("Please select a PDF first.");
            return;
        }

        if (!jobDescription.trim()) {
            alert("Please add a Job Description.");
            return;
        }

        const formData = new FormData();
        formData.append("resume", file);
        formData.append("jobDescription", jobDescription);

        const token = localStorage.getItem("token");

        onAnalyzing(true);

        try {
            const response = await axios.post(
                "http://localhost:5000/api/upload/",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            console.log(response.data);

            onAnalysis(response.data);
            onAnalyzing(false);

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <section className="mt-14">
            <form
                onSubmit={handleSubmit}
                className="mx-auto max-w-3xl rounded-3xl border border-zinc-800 bg-zinc-900 p-6"
            >
                {/* Resume Attachment */}
                <label
                    htmlFor="resume"
                    className="flex cursor-pointer items-center justify-between rounded-2xl border border-zinc-700 px-5 py-4 transition hover:border-blue-500 hover:bg-zinc-800"
                >
                    <div className="flex items-center gap-3">

                        {file ? (
                            <FileText size={20} className="text-blue-400" />
                        ) : (
                            <Paperclip size={20} className="text-zinc-400" />
                        )}

                        <div>
                            <p className="font-medium text-white">
                                {file ? file.name : "Attach Resume"}
                            </p>

                            <p className="text-sm text-zinc-400">
                                {file ? "Ready to analyze" : "PDF only • Maximum 5 MB"}
                            </p>
                        </div>

                    </div>

                    <span className="text-sm text-blue-400">
                        {file ? "Change" : ""}
                    </span>

                    <input
                        id="resume"
                        type="file"
                        accept="application/pdf"
                        className="hidden"
                        onChange={handleFileChange}
                    />
                </label>

                <hr className="my-6 border-zinc-800" />

                {/* AI Workspace */}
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
                        border-zinc-700
                        bg-zinc-950
                        p-5
                        pb-20
                        text-white
                        placeholder:text-zinc-500
                        outline-none
                        transition
                        focus:border-blue-500
                    "
                    />

                    <button
                        type="submit"
                        className="
                        absolute
                        bottom-4
                        right-4
                        rounded-xl
                        bg-blue-600
                        px-5
                        py-2.5
                        font-medium
                        text-white
                        transition
                        hover:bg-blue-500
                    "
                    >
                        Analyze Resume
                    </button>
                </div>
            </form>
        </section>
    );
};

export default UploadBox;