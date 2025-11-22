import { createContext, useContext, useState, useEffect } from "react";

const AuthenticationContext = createContext({
    token: null,
    login: () => {},
    logout: () => {},
    isLoggedIn: false
});

export function AuthenticationProvider({ children }) {
    const [token, setToken] = useState(localStorage.getItem("accessToken"));

    useEffect(() => {
        let cancelled = false;

        async function checkLogin() {
            const savedToken = localStorage.getItem("accessToken");
            if (!savedToken) return;

            try {
                const res = await fetch("http://localhost:5290/manage/info", {
                    headers: { Authorization: `Bearer ${savedToken}` }
                });

                if (!cancelled) {
                    if (res.ok) {
                        setToken(savedToken);
                    } else {
                        localStorage.removeItem("accessToken");
                        setToken(null);
                    }
                }
            } catch {
                if (!cancelled) {
                    localStorage.removeItem("accessToken");
                    setToken(null);
                }
            }
        }

        checkLogin();
        return () => (cancelled = true);
    }, []);

    const login = (accessToken) => {
        localStorage.setItem("accessToken", accessToken);
        setToken(accessToken);
    };

    const logout = () => {
        localStorage.removeItem("accessToken");
        setToken(null);
    };

    return (
        <AuthenticationContext.Provider
            value={{
                token,
                login,
                logout,
                isLoggedIn: !!token
            }}
        >
            {children}
        </AuthenticationContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthenticationContext);
}