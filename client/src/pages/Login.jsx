import axios from "axios";
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom";


const Login = () => {

    const [form, setForm] = useState({
        email: "",
        password: "",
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

        setError("");
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const { email, password } = form
            const response = await axios.post("http://localhost:5000/api/auth/login",
                {
                    email, password
                }
            )
            if (response.data.success) {
                localStorage.setItem("token", response.data.token);
                localStorage.setItem("user", JSON.stringify(response.data.user));

                setForm({
                    email: "",
                    password: "",
                });

                setError("");

                navigate("/upload");
            }
        } catch (error) {
            console.log(error)
            setError(
                error.response?.data?.message || "Something went wrong"
            )
        }
        finally {
            setLoading(false)
        }
    }


    return (
        <div className='min-h-screen relative flex flex-col justify-center items-center bg-slate-950 text-white'>
            <div>
                <Link to="/">
                    <h1 className="text-3xl font-bold py-5">
                        PrepAI
                    </h1>
                </Link>
            </div>
            <div>
                <form className='flex flex-col gap-4 w-80'
                    onSubmit={handleSubmit}
                >
                    <input type="email" placeholder="E-mail address" name="email" value={form.email} autoComplete="email" required
                        onChange={handleChange} />
                    <input type="password" placeholder="Password" name="password" value={form.password} autoComplete="current-password" required
                        onChange={handleChange} />

                    {error && (
                        <p className="text-red-500">{error}</p>
                    )}

                    <button disabled={loading}>{loading ? "Logging In..." : "Log In"}</button>
                </form>
                <div className='flex py-3'>
                    <p className='px-2'>Don't have an account?</p>
                    <Link to="/signup">Sign Up</Link>
                </div>
            </div>
        </div>
    )
}

export default Login