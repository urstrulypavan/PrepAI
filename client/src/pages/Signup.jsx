import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Signup = () => {

    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleChange = (e) => {

        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: value,
        }))

        setError("")
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (form.password !== form.confirmPassword) {
            setError("Passwords must match");
            return;
        }

        try {
            setLoading(true);
            const { username, email, password } = form;
            const response = await axios.post("http://localhost:5000/api/auth/signup",
                {
                    username, email, password
                }
            );

            if (response.data.success) {
                localStorage.setItem("token", response.data.token);
                localStorage.setItem("user", JSON.stringify(response.data.user));

                setForm({
                    username: "",
                    email: "",
                    password: "",
                    confirmPassword: "",
                });

                setError("");

                navigate("/");
            }
        }
        catch (error) {
            console.log(error);
            setError(
                error.response?.data?.message || "Something went wrong"
            );
        }
        finally {
            setLoading(false);
        }
    }


    return (
        <div className='min-h-screen relative flex flex-col justify-center items-center bg-slate-950 text-white'>
            <Link to="/">
                <h1 className="text-3xl font-bold py-5">
                    PrepAI
                </h1>
            </Link>
            <div>
                <form className='flex flex-col gap-4 w-80'
                    onSubmit={handleSubmit}>
                    <input type="text" name="username" placeholder='Username' autoComplete="username" required
                        value={form.username}
                        onChange={handleChange} />

                    <input type="email" name="email" placeholder='E-mail address' autoComplete="email" required
                        value={form.email}
                        onChange={handleChange} />

                    <input type="password" name="password" placeholder='Password' autoComplete="current-password" required
                        value={form.password}
                        onChange={handleChange} />

                    <input type="password" name="confirmPassword" placeholder='Confirm password' autoComplete="current-password" required
                        value={form.confirmPassword}
                        onChange={handleChange} />

                    {error && (
                        <p className="text-red-500">{error}</p>
                    )}

                    <button disabled={loading}>{loading ? "Creating account..." : "Sign Up"}</button>
                </form>

            </div>
            <div className='flex py-3'>
                <p className='px-2'>Already have an account?</p>
                <Link to="/login">
                    Login
                </Link>
            </div>
        </div>
    )
}

export default Signup