
import { Link } from "react-router-dom";

export default function Landing() {
    return (
        <>
            <div className="min-h-screen relative bg-slate-950 text-white">

                <div className='absolute top-6 right-8 flex gap-4'>
                    <Link
                        to="/login"
                        className="px-5 py-2 rounded-full font-medium text-slate-800 dark:text-slate-200 bg-white/40 dark:bg-black/30 backdrop-blur-md border border-t-white/60 border-l-white/40 border-b-white/10 border-r-white/10 shadow-[0_4px_12px_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,0.2)] hover:bg-white/60 hover:shadow-[0_6px_16px_rgba(0,0,0,0.12)] transition-all duration-300"
                    >
                        Login
                    </Link>

                    <Link
                        to="/signup"
                        className="px-5 py-2 rounded-full font-medium text-white bg-gradient-to-br from-blue-400 to-blue-600 shadow-[0_4px_12px_rgba(59,130,246,0.3),inset_0_1px_2px_rgba(255,255,255,0.4),inset_0_-2px_4px_rgba(0,0,0,0.2)] hover:from-blue-500 hover:to-blue-700 hover:shadow-[0_6px_16px_rgba(59,130,246,0.4)] transition-all duration-300"
                    >
                        Signup
                    </Link>
                </div>

                <div className="flex flex-col h-screen items-center justify-center">
                    <h1 className="text-6xl font-bold">
                        PrepAI
                    </h1>
                    <br />
                    <p>Ace Every Interview</p>
                    <Link to="/Upload">Try Now</Link>
                </div>

            </div>
        </>
    );
}