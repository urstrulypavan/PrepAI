import Nav from '../components/Navbar'

export default function Home() {
    return (
        <>
            <Nav />
            <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
                <h1 className="text-5xl font-bold text-blue-500">
                    PrepAI
                </h1>
            </div>
        </>
    );
}