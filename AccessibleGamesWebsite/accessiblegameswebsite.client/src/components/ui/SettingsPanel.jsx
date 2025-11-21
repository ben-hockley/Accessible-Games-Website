import React, { useState } from "react";
import { LuPalette, LuMoon } from "react-icons/lu";

export default function SettingsPanel({ isOpen, onClose }) {
    const [dark, setDark] = useState(false);
    const [colorBlind, setColorBlind] = useState("none");

    return (
        <>
            <div
                className={`fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 z-40 ${
                    isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                }`}
                onClick={onClose}
                aria-hidden={!isOpen}
            />
            <div
                className={`fixed top-0 right-0 h-full w-100 max-w-sm bg-white dark:bg-black shadow-2xl transform transition-transform duration-300 z-50 ${
                    isOpen ? "translate-x-0" : "translate-x-full"
                }`}
                role="dialog"
                aria-modal="true"
                aria-labelledby="settings-title"
            >
                <div className="flex flex-col gap-2 p-4 border-b border-gray-300 dark:border-gray-700">
                    <div className="relative flex items-center justify-center">
                        <h2
                            id="settings-title"
                            className="text-xl font-semibold text-gray-900 dark:text-gray-100 text-center"
                        >
                            Settings
                        </h2>
                        <button
                            onClick={onClose}
                            aria-label="Close settings panel"
                            className="absolute right-0 top-0 text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white text-2xl leading-none"
                        >
                            ×
                        </button>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
                        Customize your accessibility preferences
                    </p>
                </div>

                <div className="p-4 space-y-4">
                    {/* Dark Mode */}
                    <div className="flex justify-between items-start p-3 rounded-md border border-gray-200 dark:border-gray-700">
                        <div className="min-w-0">
                            <div className="flex items-center">
                                <LuMoon className="mr-2 text-gray-700 dark:text-gray-300" size={20} />
                                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    Dark Mode
                  </span>
                            </div>
                            <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
                                Switch between light and dark themes
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => setDark(v => !v)}
                            aria-pressed={dark}
                            aria-label="Toggle dark mode"
                            className={`relative inline-flex h-6 w-11 rounded-full transition-colors ${
                                dark ? "bg-indigo-600" : "bg-gray-300"
                            } focus:outline-none focus:ring-2 focus:ring-indigo-500`}
                        >
                <span
                    className={`absolute top-1 left-1 h-4 w-4 rounded-full bg-white shadow transition-transform ${
                        dark ? "translate-x-5" : "translate-x-0"
                    }`}
                />
                        </button>
                    </div>

                    {/* Colourblind Mode */}
                    <div className="p-3 rounded-md border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center">
                            <LuPalette className="mr-2 text-gray-700 dark:text-gray-300" size={20} />
                            <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  Colourblind Mode
                </span>
                        </div>
                        <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
                            Adjust colours for different types of colour vision deficiency
                        </p>
                        <div className="mt-3">
                            <label className="sr-only" htmlFor="colourblind-select">
                                Colourblind mode
                            </label>
                            <select
                                id="colourblind-select"
                                value={colorBlind}
                                onChange={(e) => setColorBlind(e.target.value)}
                                className="w-full bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 text-sm p-2 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                <option value="none">Default</option>
                                <option value="protanopia">Protanopia</option>
                                <option value="deuteranopia">Deuteranopia</option>
                                <option value="tritanopia">Tritanopia</option>
                                <option value="grayscale">Grayscale</option>
                            </select>
                        </div>
                        <div className="mt-3 text-xs text-gray-600 dark:text-gray-400">
                            Selected: {colorBlind}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
