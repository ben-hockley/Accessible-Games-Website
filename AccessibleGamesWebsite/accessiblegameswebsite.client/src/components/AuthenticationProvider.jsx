import { createContext, useContext, useState, useEffect } from "react";

const AuthenticationContext = createContext({
    token: null,
    user: null,
    login: () => {},
    logout: () => {},
    isLoggedIn: false
});

export function AuthenticationProvider({ children }) {
    const [token, setToken] = useState(localStorage.getItem("accessToken"));
    const [user, setUser] = useState(null);

    useEffect(() => {
        let cancelled = false;

        async function checkLogin() {
            const savedToken = localStorage.getItem("accessToken");
            if (!savedToken) return;

            try {
                const res = await fetch("http://localhost:5290/pingAuthentication", {
                    headers: { Authorization: `Bearer ${savedToken}` }
                });

                if (!cancelled) {
                    if (res.ok) {
                        const data = await res.json();
                        setToken(savedToken);
                        setUser({ username: data.username }); // store username here
                    } else {
                        localStorage.removeItem("accessToken");
                        setToken(null);
                        setUser(null);
                    }
                }
            } catch {
                if (!cancelled) {
                    localStorage.removeItem("accessToken");
                    setToken(null);
                    setUser(null);
                }
            }
        }

        checkLogin();
        return () => (cancelled = true);
    }, []);

    const login = async (accessToken, userObj) => {
        localStorage.setItem("accessToken", accessToken);
        setToken(accessToken);
        if (userObj) {
            setUser(userObj);
            return;
        }

        // If no user object provided, fetch user info from server
        try {
            const res = await fetch("http://localhost:5290/pingAuthentication", {
                headers: { Authorization: `Bearer ${accessToken}` }
            });
            if (res.ok) {
                const data = await res.json();
                setUser({ username: data.username });
            }
        } catch {
            // ignore errors here; user will remain null until next check
        }
    };

    const logout = () => {
        localStorage.removeItem("accessToken");
        setToken(null);
        setUser(null);
    };

    return (
        <AuthenticationContext.Provider
            value={{
                token,
                user,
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
