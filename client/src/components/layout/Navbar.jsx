import logo from "../../assets/Golden_Sun.png";
import { Link } from "react-router-dom";

const Navbar = ({ onLogout, onHome }) => {
    const token = localStorage.getItem("token");

    const handleHome = () => {
        if (onHome) {
            onHome();
        }
    };

    return (
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">

            {/* Brand */}
            <Link
                to="/"
                onClick={handleHome}
                className="flex items-center gap-3"
            >
                <img
                    className="h-10 w-10"
                    src={logo}
                    alt="PrepAI logo"
                />

                <h1 className="text-3xl font-bold text-amber-500">
                    PrepAI
                </h1>
            </Link>

            {/* Buttons */}
            <div className="flex items-center gap-2">

                {!token ? (
                    <>
                        <Link
                            to="/login"
                            className="
                                relative
                                top-4
                                rounded-full
                                bg-zinc-950
                                px-7
                                py-3
                                text-sm
                                font-medium
                                text-white
                                shadow-sm
                                transition
                                hover:bg-zinc-800
                            "
                        >
                            Login
                        </Link>

                        <Link
                            to="/signup"
                            className="
                                rounded-full
                                bg-lime-600
                                px-5
                                py-2.5
                                font-medium
                                text-black
                                transition
                                hover:bg-lime-500
                            "
                        >
                            Sign Up
                        </Link>
                    </>
                ) : (
                    <button
                        onClick={onLogout}
                        className="
                            rounded-full
                            bg-zinc-950
                            px-7
                            py-3
                            text-sm
                            font-medium
                            text-white
                            shadow-sm
                            transition
                            hover:bg-zinc-800
                        "
                    >
                        Logout
                    </button>
                )}

            </div>
        </nav>
    );
};

export default Navbar;