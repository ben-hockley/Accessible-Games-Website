// javascript
import React, { useState, useEffect } from "react";

export default function SettingsPanel({ isOpen, onClose, onSaveUser }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    useEffect(() => {
        if (isOpen) {
            setUsername("");
            setPassword("");
        }
    }, [isOpen]);

    // No backend submission — just close the panel locally
    const handleSave = () => {
        console.log("Local save (no backend) — username:", username);
        onClose();
    };

    return (
        <>
            <div
                className={`
                    fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 z-40
                    ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
                `}
                onClick={onClose}
                aria-hidden={!isOpen}
            />
            <div
                className={`
                    fixed top-0 right-0 h-full w-100 bg-white dark:bg-black shadow-2xl
                    transform transition-transform duration-300 z-50
                    ${isOpen ? "translate-x-0" : "translate-x-full"}
                `}
                role="dialog"
                aria-modal="true"
                aria-labelledby="settings-title"
            >
                <div className="flex flex-col gap-2 p-4 border-b border-gray-300 dark:border-gray-700">
                    <div className="flex items-start justify-between">
                        <h2
                            id="settings-title"
                            className="text-xl font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2"
                        >
                            Settings
                        </h2>
                        <button
                            onClick={onClose}
                            aria-label="Close settings panel"
                            className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white text-2xl leading-none"
                        >
                            ×
                        </button>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        Customize your accessibility preferences
                    </p>
                </div>
                
            </div>
        </>
    );
}
