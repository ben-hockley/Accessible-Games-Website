import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";


export default function RequireAdmin({ children }) {
    const [status, setStatus] = useState("checking");
    useEffect(() => {
        let mounted = true;
        (async () => {
            try {
                const token = localStorage.getItem("accessToken");
                const headers = token ? { "Authorization": `Bearer ${token}` } : {};
                const res = await fetch("http://localhost:5290/admin", {
                    method: "GET",
                    headers,
                    credentials: token ? undefined : "include",
                });
                if (!mounted) return;
                if (res.ok) setStatus("ok"); else setStatus("unauth");
            } catch {
                if (mounted) setStatus("unauth");
            }
        })();
        return () => { mounted = false; };
    }, []);

    if (status === "checking") return null; // or a loading spinner
    if (status === "unauth") return <Navigate to="/login" replace />;
    return children;
}
