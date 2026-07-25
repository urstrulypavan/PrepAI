import axios from "axios";
import { useState } from "react";

const Upload = () => {
    const [file, setFile] = useState(null);

    const handleChange = (e) => {
        setFile(e.target.files[0]);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!file) {
            alert("Please select a PDF first.");
            return;
        }

        const formData = new FormData();
        formData.append("resume", file);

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
                <input onChange={handleChange} type="file" />
                <button type="submit">submit</button>
            </form>
        </div>
    )
}

export default Upload