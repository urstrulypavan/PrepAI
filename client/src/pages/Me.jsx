import axios from "axios"
import { useState, useEffect } from "react";

const Me = () => {

    const [user, setUser] = useState(null);

    useEffect(() => {
        const fetchUser = async () => {
            const token = localStorage.getItem("token");
            const response = await axios.get("http://localhost:5000/api/auth/me",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
            setUser(response.data.user.username);
        };
        fetchUser();
    }, [])


    return (
        <div>{user}</div>
    )
}

export default Me