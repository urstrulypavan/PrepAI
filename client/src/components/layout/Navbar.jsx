import logo from "../../assets/Golden_Sun.png";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ onLogout }) => {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        onLogout();
        navigate("/");
    };

    return (
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

            {/* Brand */}
            <Link
                to="/"
                className="flex items-center gap-3"
            >
                <img
                    className="h-10 w-10"
                    src={logo}
                    alt="PrepAI logo"
                />

                <h1 className="text-2xl font-bold text-amber-400">
                    PrepAI
                </h1>
            </Link>

            {/* Buttons */}
            <div className="flex items-center gap-2">

                {!token ? (
                    <>
                        <Link
                            to="/login"
                            className="rounded-full px-4 py-2 text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
                        >
                            Login
                        </Link>

                        <Link
                            to="/signup"
                            className="rounded-full bg-lime-600 px-5 py-2 font-medium text-black transition hover:bg-lime-500"
                        >
                            Sign Up
                        </Link>
                    </>
                ) : (
                    <button
                        onClick={handleLogout}
                        className="rounded-full px-5 py-2 text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
                    >
                        Logout
                    </button>
                )}

            </div>
        </nav>
    );
};

export default Navbar;