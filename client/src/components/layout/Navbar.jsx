import logo from "../../assets/Golden_Sun.png";

const Navbar = () => {
    return (
        <nav className="border-b border-zinc-800">

            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

                {/*Brand*/}
                <div className="flex items-center gap-3">

                    <img className="h-10 w-10" src={logo} alt="PrepAI logo" />

                    <h1 className="text-2xl font-bold text-amber-400">
                        PrepAI
                    </h1>

                </div>

                {/*Buttons*/}
                <div className="flex">
                    <button className="
                        rounded-4xl
                        px-4
                        py-2
                        text-zinc-300
                        transition
                        hover:bg-zinc-800
                        hover:text-white">
                        Login
                    </button>
                    <button className="
                        rounded-4xl
                        bg-lime-600
                        px-5
                        py-2
                        font-medium
                        text-black
                        transition
                        hover:bg-lime-500">
                        Sign Up
                    </button>
                </div>
            </div>

        </nav>
    )
}

export default Navbar