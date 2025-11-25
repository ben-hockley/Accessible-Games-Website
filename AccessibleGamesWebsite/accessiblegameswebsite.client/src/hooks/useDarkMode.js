import { useState, useEffect } from "react";

export default function useDarkMode() {
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    // Check localStorage first; if not set, use system preference
    const [dark, setDark] = useState(() => {
        const stored = localStorage.getItem("dark");
        if (stored !== null) return stored === "true";
        return null; // null means "follow system preference"
    });

    useEffect(() => {
        const root = window.document.documentElement;

        // Decide whether dark mode is active
        const isDark = dark === null ? systemPrefersDark : dark;

        // Apply dark class
        if (isDark) root.classList.add("dark");
        else root.classList.remove("dark");
    }, [dark, systemPrefersDark]);

    // Save user preference only if they explicitly toggle
    const toggleDark = () => {
        const next = dark === null ? !systemPrefersDark : !dark;
        setDark(next);
        localStorage.setItem("dark", next);
    };
    return [dark === null ? systemPrefersDark : dark, toggleDark];
}
