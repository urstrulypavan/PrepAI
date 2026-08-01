import axios from "axios";
import { useState } from "react";

const Upload = () => {
    const [file, setFile] = useState(null);
    const [jobDescription, setJobDescription] = useState("");

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];

        if (selectedFile && selectedFile.size > 5 * 1024 * 1024) {
            alert("File size must be less than 5mb for free version")
            setFile(null)
            return
        }

        setFile(selectedFile);
    }
    const handleJDChange = (e) => {
        setJobDescription(e.target.value);
    }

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

        try {

            const response = await axios.post("http://localhost:5000/api/upload/",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )
            console.log(response.data)
        } catch (error) {
            console.log(error)
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input onChange={handleFileChange}
                    type="file"
                    accept="application/pdf"
                    required
                />
                <textarea
                    value={jobDescription}
                    onChange={handleJDChange}
                    placeholder="Paste the job description..."
                    required
                />
                <button type="submit">submit</button>
            </form>
        </div>
    )
}

export default Upload