import React, { useEffect, useState } from "react";

export default function AdminPage() {
    const [status, setStatus] = useState("Checking admin access...");

    useEffect(() => {
        let mounted = true;
        async function checkAdmin() {
            try {
                const token = localStorage.getItem("accessToken");
                const headers = token ? { "Authorization": `Bearer ${token}` } : {};
                const res = await fetch("/admin", {
                    method: "GET",
                    headers,
                    credentials: token ? undefined : "include",
                });

                if (!mounted) return;

                if (res.ok) {
                    const json = await res.json().catch(() => ({}));
                    setStatus(json?.message || json?.Message || "Welcome, Admin");
                } else if (res.status === 401 || res.status === 403) {
                    setStatus("Not authorized as admin. Please log in with an admin account.");
                } else {
                    setStatus(`Admin endpoint returned ${res.status}`);
                }
            } catch (err) {
                if (mounted) setStatus(`Error: ${err.message || err}`);
            }
        }

        checkAdmin();
        return () => { mounted = false; };
    }, []);

    return (
        <div style={{ padding: 16 }}>
            <h2>Admin Area</h2>
            <div style={{ marginTop: 8 }}>{status}</div>
            {/* Add admin UI here */}
        </div>
    );
}
