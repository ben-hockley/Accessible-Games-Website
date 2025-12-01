import { createContext, useContext, useState, useEffect } from "react";

const AuthenticationContext = createContext({
    token: null,
    user: null,
    login: () => {},
    logout: () => {},
    isLoggedIn: false,
    isAdmin: false
});

export function AuthenticationProvider({ children }) {
    const [token, setToken] = useState(localStorage.getItem("accessToken"));
    const [user, setUser] = useState(null);
    const [isAdmin, setIsAdmin] = useState(false);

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
                        setUser({ username: data.username });

                        // Check admin role by calling protected admin endpoint
                        try {
                            const adminRes = await fetch("http://localhost:5290/admin", {
                                headers: { Authorization: `Bearer ${savedToken}` }
                            });
                            setIsAdmin(adminRes.ok);
                        } catch {
                            setIsAdmin(false);
                        }
                    } else {
                        localStorage.removeItem("accessToken");
                        setToken(null);
                        setUser(null);
                        setIsAdmin(false);
                    }
                }
            } catch {
                if (!cancelled) {
                    localStorage.removeItem("accessToken");
                    setToken(null);
                    setUser(null);
                    setIsAdmin(false);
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
            // if userObj indicates admin you can set isAdmin here, otherwise probe endpoint
            if (userObj.isAdmin) {
                setIsAdmin(true);
                return;
            }
        }

        // If no user object provided, fetch user info from server
        try {
            const res = await fetch("http://localhost:5290/pingAuthentication", {
                headers: { Authorization: `Bearer ${accessToken}` }
            });
            if (res.ok) {
                const data = await res.json();
                setUser({ username: data.username });

                // probe admin endpoint
                try {
                    const adminRes = await fetch("http://localhost:5290/admin", {
                        headers: { Authorization: `Bearer ${accessToken}` }
                    });
                    setIsAdmin(adminRes.ok);
                } catch {
                    setIsAdmin(false);
                }
            } else {
                setIsAdmin(false);
            }
        } catch {
            setIsAdmin(false);
        }
    };

    const logout = () => {
        localStorage.removeItem("accessToken");
        setToken(null);
        setUser(null);
        setIsAdmin(false);
    };

    return (
        <AuthenticationContext.Provider
            value={{
                token,
                user,
                login,
                logout,
                isLoggedIn: !!token,
                isAdmin
            }}
        >
            {children}
        </AuthenticationContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthenticationContext);
}