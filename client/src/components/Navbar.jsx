
import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <nav className="h-16 px-8 flex justify-between items-center">

            <Link to="/">
                PrepAI
            </Link>

            <div className='flex gap-4'>
                <Link to="/login">
                    Login
                </Link>

                <Link to="/signup">
                    Signup
                </Link>
            </div>
        </nav>
    )
}

export default Navbar