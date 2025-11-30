import AuthCard from './ui/AuthCard';
import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthenticationProvider.jsx';

function Login() {

    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const [error, setError] = useState("");

    const navigate = useNavigate();
    const { login } = useAuth();

    function updateField(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    }

    async function handleLogin(e) {
        e.preventDefault();
        setError("");

        try {
            const result = await fetch("http://localhost:5290/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            if (!result.ok) {
                const data = await result.json().catch(() => ({}));
                setError(
                    data?.title ||
                    data?.error ||
                    "Login Failed. Please check your credentials."
                );
                return;
            }

            const data = await result.json();

            // Store Tokens and update auth context
            const accessToken = data.accessToken;
            localStorage.setItem("accessToken", accessToken);
            if (data.refreshToken) localStorage.setItem("refreshToken", data.refreshToken);
            setForm({ email: "", password: "" });

            // Ensure the AuthenticationProvider is updated so the navbar shows the user
            try {
                if (typeof login === 'function') {
                    // If server returned username, pass it; otherwise let provider fetch user info
                    await login(accessToken, data?.username ? { username: data.username } : undefined);
                }
            } catch {
                // ignore login errors; navigation can still proceed
            }

            // reuse accessToken variable from above (if present)
            let adminRes;
            try {
                adminRes = await fetch("http://localhost:5290/admin", {
                    method: "GET",
                    headers: accessToken ? { "Authorization": `Bearer ${accessToken}` } : {},
                    credentials: "include"
                });
            } catch (err) {
 
                console.error("Admin check failed:", err);
            }

            if (adminRes && adminRes.ok) {
                navigate('/admin');
            } else {
                navigate('/');
            }

        } catch {
            setError("Unable to connect to the server.");
        }
    }

    return (
        <AuthCard active="login">
            <form onSubmit={handleLogin} className="space-y-4">

                {error && (
                    <p className="text-red-500 bg-white p-2 rounded">{error}</p>
                )}

                <div>
                    <label htmlFor="email" className="block text-sm font-medium bg-white text-black">
                        Email
                    </label>
                    <input
                        id="email"
                        name="email"
                        type="text"
                        placeholder="Enter your email"
                        value={form.email}
                        onChange={updateField}
                        className="mt-1 block w-full rounded-md border p-2 bg-white text-black" />
                </div>

                <div>
                    <label htmlFor="password" className="block text-sm font-medium bg-white text-black">
                        Password
                    </label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        placeholder="Enter your password"
                        value={form.password}
                        onChange={updateField}
                        className="mt-1 block w-full rounded-md border p-2 bg-white text-black" />
                </div>

                <div>
                    <button type="submit" aria-label="Login" className="w-full text-white px-4 py-2 flex items-center justify-center rounded-lg bg-blue-900 hover:bg-blue-700 transition-all duration-200">Login</button>
                </div>
            </form>
        </AuthCard>
    );
}

export default Login;
