import { useState } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "../api/apiClient";

const LoginPage = () => {
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (!isLogin && password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        try {
            if (isLogin) {
                // Handle login
                const res = await apiClient.post("/auth/login", {
                    email,
                    password,
                });
                localStorage.setItem("token", res.data.token);
                localStorage.setItem("userId", res.data._id);
                navigate("/");
            } else {
                // Handle register
                const res = await apiClient.post("/auth/register", {
                    name,
                    email,
                    password,
                });
                // Auto login after registration
                localStorage.setItem("token", res.data.token);
                localStorage.setItem("userId", res.data._id);
                navigate("/");
            }
        } catch (err: any) {
            setError(err.response?.data?.message || "An error occurred");
        }
    };

    const toggleForm = () => {
        setIsLogin(!isLogin);
        setError("");
        // Clear form fields when toggling
        if (!isLogin) {
            setName("");
            setConfirmPassword("");
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-800 px-4 text-white">
            <form
                onSubmit={handleSubmit}
                className="bg-gray-700 p-6 rounded-md shadow-md w-full max-w-md"
            >
                <h1 className="text-2xl font-bold mb-4">
                    {isLogin ? "Login" : "Create Account"}
                </h1>
                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                        {error}
                    </div>
                )}
                {!isLogin && (
                    <input
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full mb-3 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required={!isLogin}
                    />
                )}
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full mb-3 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full mb-3 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                    minLength={6}
                />
                {!isLogin && (
                    <input
                        type="password"
                        placeholder="Confirm Password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full mb-3 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required={!isLogin}
                        minLength={6}
                    />
                )}
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition mb-3"
                >
                    {isLogin ? "Login" : "Register"}
                </button>
                <div className="text-center mt-4">
                    <span className="text-gray-600">
                        {isLogin
                            ? "Don't have an account? "
                            : "Already have an account? "}
                    </span>
                    <button
                        type="button"
                        onClick={toggleForm}
                        className="text-blue-600 hover:underline focus:outline-none"
                    >
                        {isLogin ? "Register" : "Login"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default LoginPage;
