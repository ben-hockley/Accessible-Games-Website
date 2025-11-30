import AuthCard from './ui/AuthCard';
import {useState} from "react";

function Login() {

    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const [error, setError] = useState("");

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

            // Store Tokens
            localStorage.setItem("accessToken", data.accessToken);
            localStorage.setItem("refreshToken", data.refreshToken);
            setForm({ email: "", password: "" });

            const accessToken = data?.accessToken;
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
                window.location.href = "/admin";
                        //safeNavigate("/admin");
            } else {

                window.location.href = "/";
                        //safeNavigate("/");
            }

        } catch (err) {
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

// Use a safe navigation helper so tests running under jsdom don't attempt
// a full navigation (jsdom does not implement navigation/fetch and will
// throw "Not implemented: navigation"). Tests or the app router can still
// respond to history changes when appropriate.
function safeNavigate(path) {
    try {
        if (typeof window !== 'undefined' && window.history && typeof window.history.pushState === 'function') {
            window.history.pushState({}, '', path);
            // Some apps rely on popstate listeners
            try { window.dispatchEvent(new PopStateEvent('popstate')); } catch (e) { /* ignore */ }
            return;
        }
        if (typeof window !== 'undefined' && window.location) {
            window.location.href = path;
            return;
        }
    } catch (err) {
        // In test environments (jsdom) assigning location.href may throw.
        // Fail silently — tests should assert behavior without requiring real navigation.
    }
}

export default Login;
