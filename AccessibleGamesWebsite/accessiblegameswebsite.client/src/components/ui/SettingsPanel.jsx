import React from "react";
import { LuMoon, LuPalette } from "react-icons/lu";

export default function SettingsPanel({ isOpen, onClose }) {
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
                <div className="p-4 space-y-6 text-gray-800 dark:text-gray-200">
                    <div className="flex items-center justify-between">
                        <label
                            htmlFor="dark-mode-toggle"
                            className="font-medium flex items-center gap-2"
                        >
                            <LuMoon aria-hidden="true" className="text-indigo-600 dark:text-indigo-400" />
                            Dark Mode
                        </label>
                        <input
                            id="dark-mode-toggle"
                            type="checkbox"
                            className="w-5 h-5"
                            disabled={false}
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label
                            htmlFor="colourblind-mode"
                            className="font-medium flex items-center gap-2"
                        >
                            <LuPalette aria-hidden="true" className="text-pink-600 dark:text-pink-400" />
                            Colourblind Mode
                        </label>
                        <select
                            id="colourblind-mode"
                            className="border border-gray-300 dark:border-gray-700 rounded px-2 py-1 bg-white dark:bg-neutral-900"
                            defaultValue="none"
                        >
                            <option value="none">None</option>
                            <option value="protanopia">Protanopia</option>
                            <option value="deuteranopia">Deuteranopia</option>
                            <option value="tritanopia">Tritanopia</option>
                        </select>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                            Selection does not apply yet.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
