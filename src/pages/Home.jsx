import { Link } from "react-router-dom";

export default function Home() {
    return (
        <>
            <section>
                <div className="text-center space-y-4">
                    <h1 className="text-4xl font-bold text-blue-400">Let's Vote</h1>
                    <p>Participate in your elections easily and securely</p>
                    <div className="flex gap-4 justify-center">
                        <Link to="/registration" className="bg-blue-500 hover:bg-blue-600 px-6 py-2 rounded">
                            Register
                        </Link>
                        <Link to="/login" className="bg-gray-700 hover:bg-gray-800 px-6 py-2 rounded">
                            Login
                        </Link>
                    </div>
                </div>
            </section>

        </>
    );

}

