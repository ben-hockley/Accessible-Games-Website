import React, { useState } from "react";
import { LuPalette, LuMoon } from "react-icons/lu";
import { CiMicrophoneOn, CiMicrophoneOff } from "react-icons/ci";


export default function SettingsPanel({ isOpen, onClose, dark, setDark, micEnabled, setMicEnabled }) {
    const [colorBlind, setColorBlind] = useState("none");

    // compute classes from the dark prop
    const panelBg = dark ? "bg-black text-white" : "bg-white text-gray-900";
    const borderClass = dark ? "border-gray-700" : "border-gray-300";
    const smallText = dark ? "text-gray-400" : "text-gray-600";
    const headingText = dark ? "text-gray-100" : "text-gray-900";
    const iconText = dark ? "text-gray-300" : "text-gray-700";
    const selectBg = dark ? "bg-gray-900" : "bg-white";
    const selectBorder = dark ? "border-gray-700" : "border-gray-300";

    return (
        <>
            {/* BACKDROP */}
            <div
                className={`fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 z-40 ${
                    isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                }`}
                onClick={onClose}
                aria-hidden={!isOpen}
            />

            {/* PANEL */}
            <div
                className={`fixed top-0 right-0 h-full max-w-sm w-full shadow-2xl transform transition-transform duration-300 z-50 
                ${isOpen ? "translate-x-0" : "translate-x-full"} 
                ${panelBg}`}
                role="dialog"
                aria-modal="true"
                aria-labelledby="settings-title"
            >
                {/* HEADER */}
                <div className={`flex flex-col gap-2 p-4 border-b ${borderClass}`}>
                    <div className="relative flex items-center justify-center">
                        <h2 id="settings-title" className={`text-xl font-semibold ${headingText} text-center`}>
                            Settings
                        </h2>
                        <button
                            onClick={onClose}
                            aria-label="Close settings panel"
                            className={`absolute right-0 top-0 ${iconText} hover:text-black dark:hover:text-white text-2xl leading-none`}
                        > 
                            × 
                        </button>
                        
                    </div>
                    <p className={`${smallText} text-sm text-center`}>
                        Customize your accessibility preferences 
                    </p>
                </div>

                {/* CONTENT */}
                <div className="p-4 space-y-4">
                    {/* DARK MODE */}
                    <div className={`flex justify-between items-start p-3 rounded-md border ${borderClass}`}>
                        <div className="min-w-0">
                            <div className="flex items-center">
                                <LuMoon className={`mr-2 ${iconText}`} size={20} />
                                <span className={`text-sm font-medium ${headingText}`}>
                                Dark Mode 
                                </span>
                            </div>
                            <p className={`mt-1 text-xs ${smallText}`}>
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
                            } focus:outline-none focus:ring-2 focus:ring-indigo-500`}>
                          <span
                              className={`absolute top-1 left-1 h-4 w-4 rounded-full bg-white shadow transition-transform ${
                                  dark ? "translate-x-5" : "translate-x-0"
                              }`}
                          /> 
                        </button>
                    </div>

                    {/* COLOURBLIND */}
                    <div className={`p-3 rounded-md border ${borderClass} ${panelBg}`}>
                        <div className="flex items-center">
                            <LuPalette className={`mr-2 ${iconText}`} size={20} />
                            <span className={`text-sm font-medium ${headingText}`}>
                            Colourblind Mode 
                            </span>
                        </div>

                        <p className={`mt-1 text-xs ${smallText}`}>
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
                                className={`w-full ${selectBg} border ${selectBorder} text-sm p-2 rounded focus:outline-none 
                                focus:ring-2 focus:ring-indigo-500`}>
                                
                                <option value="none">Default</option>
                                <option value="protanopia">Protanopia</option>
                                <option value="deuteranopia">Deuteranopia</option>
                                <option value="tritanopia">Tritanopia</option>
                                <option value="grayscale">Grayscale</option>
                            </select>
                        </div>

                        <div className={`mt-3 text-xs ${smallText}`}>
                            Selected: {colorBlind}
                        </div>
                    </div>


                    {/* VOICE ASSISTANT */}

                    <div className={`flex justify-between items-start p-3 rounded-md border ${borderClass}`}>
                        <div className="min-w-0">
                            <div className="flex items-center">
                                {micEnabled ? (
                                <CiMicrophoneOn className={`mr-2 ${iconText}`} size={20} />
                                ) : (
                                <CiMicrophoneOff className={`mr-2 ${iconText}`} size={20} />
                                )}

                                <span className={`text-sm font-medium ${headingText}`}>
                                    Microphone Access
                                </span>
                            </div>
                            <p className ={`mt-1 text-xs ${smallText}`}>
                                Enable or disable microphone access for voice commands
                            </p>
                        </div>

                        <button type="button"
                            onClick={() => setMicEnabled(v => !v)}
                            aria-pressed={micEnabled}
                            aria-label="Toggle microphone access"
                            className={`relative inline-flex h-6 w-11 rounded-full transition-colors ${
                                micEnabled ? "bg-indigo-600" : "bg-gray-300"
                            } focus:outline-none focus:ring-2 focus:ring-indigo-500`}>
                          <span
                              className={`absolute top-1 left-1 h-4 w-4 rounded-full bg-white shadow transition-transform ${
                                  micEnabled ? "translate-x-5" : "translate-x-0"
                              }`}
                          /> 
                        </button>
                    </div>



                </div>
            </div>
        </>
    );
}
