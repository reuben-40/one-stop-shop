import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import logo from "@/assets/logo.png";
import { Calendar } from "lucide-react"

const API = import.meta.env.VITE_API_URL;



interface SignUpProps {
    setIsLoggedIn: (val: boolean) => void;
}

const SignUp = ({ setIsLoggedIn }: SignUpProps) => {
    const navigate  = useNavigate();

    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [firstName, setFirstName] = useState("");
    const [secondName, setSecondName] = useState("");
    const [contactNumber, setContactNumber] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem("token");
            if (!token) {
                setLoading(false);
                return;
            }

            // Use AbortController to timeout the request after 5 seconds
            // so the page doesn't get stuck in loading if the server is unreachable
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 5000);

            try {
                const response = await fetch(`${API}/api/me`, {
                    method: "GET",
                    headers: { "Authorization": `Bearer ${token}` },
                    signal: controller.signal,
                });

                if (response.ok) {
                    navigate("/cart");
                } else {
                    // Token is invalid/expired — remove it so the form shows
                    localStorage.removeItem("token");
                    setLoading(false);
                }
            } catch {
                // Network error or timeout — clear bad token and show form
                console.log("Auth check failed, showing login form.");
                localStorage.removeItem("token");
                setLoading(false);
            } finally {
                clearTimeout(timeoutId);
            }
        };

        checkAuth();
    }, [navigate]);



    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await fetch(`${API}/api/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();
            setMessage(data.status || data.message);

            if (response.ok) {
                localStorage.setItem("token", data.access_token);
                setIsLoggedIn(true);
                setTimeout(() => navigate("/cart"), 500);
            }
        } catch {
            setMessage("Error connecting to server.");
        }
    };

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await fetch(`${API}/api/sign-up`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ firstName, secondName, email, password, contactNumber }),
            });

            const data = await response.json();
            setMessage(data.status || data.message);

            if (response.ok) {
                localStorage.setItem("token", data.access_token);
                setIsLoggedIn(true);
                setTimeout(() => navigate("/cart"), 500);
            }
        } catch {
            setMessage("Error connecting to server.");
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <p>Loading...</p>
            </div>
        );
    }


    return (
        <div>
            <section className="container mx-auto px-4 pt-10 pb-12 text-center">
                <img
                    src={logo}
                    alt="Shopify Express Logo"
                    className="mx-auto h-32 w-32 rounded-full object-cover mb-6"
                />

                <div className="max-w-md mx-auto bg-white shadow-xl rounded-xl p-8">
                    <div className="flex justify-center mb-4">
                        <Calendar className="w-8 h-8 text-blue-500" />
                    </div>

                    <div className="flex mb-6">
                        <button
                            type="button"
                            onClick={() => { setIsLogin(true); setMessage(""); }}
                            className={`w-1/2 py-2 rounded-l-lg ${isLogin ? "bg-blue-500 text-white" : "bg-gray-200 text-black"}`}
                        >
                            Login
                        </button>
                        <button
                            type="button"
                            onClick={() => { setIsLogin(false); setMessage(""); }}
                            className={`w-1/2 py-2 rounded-r-lg ${!isLogin ? "bg-green-500 text-white" : "bg-gray-200 text-black"}`}
                        >
                            Sign Up
                        </button>
                    </div>

                    {isLogin ? (
                        <form onSubmit={handleLogin}>
                            <input type="email" placeholder="Email" className="w-full border p-2 rounded mb-4 text-black"
                                value={email} onChange={(e) => setEmail(e.target.value)} required />
                            <input type="password" placeholder="Password" className="w-full border p-2 rounded mb-4 text-black"
                                value={password} onChange={(e) => setPassword(e.target.value)} required />
                            <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded">Login</button>
                        </form>
                    ) : (
                        <form onSubmit={handleSignup}>
                            <input type="text" placeholder="First Name" className="w-full border p-2 rounded mb-3 text-black"
                                value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
                            <input type="text" placeholder="Second Name" className="w-full border p-2 rounded mb-3 text-black"
                                value={secondName} onChange={(e) => setSecondName(e.target.value)} required />
                            <input type="email" placeholder="Email" className="w-full border p-2 rounded mb-3 text-black"
                                value={email} onChange={(e) => setEmail(e.target.value)} required />
                            <input type="password" placeholder="Password" className="w-full border p-2 rounded mb-3 text-black"
                                value={password} onChange={(e) => setPassword(e.target.value)} required />
                            <input type="text" placeholder="Contact Number" className="w-full border p-2 rounded mb-4 text-black"
                                value={contactNumber} onChange={(e) => setContactNumber(e.target.value)} required />
                            <button type="submit" className="w-full bg-green-500 text-white py-2 rounded">Sign Up</button>
                        </form>
                    )}

                    {message && <p className="mt-4 text-sm text-green-500">{message}</p>}
                </div>
            </section>
        </div>
    );
};

export default SignUp;