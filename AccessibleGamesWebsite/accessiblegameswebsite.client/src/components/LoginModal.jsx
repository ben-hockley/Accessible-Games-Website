import React from "react";
import { BiUser } from "react-icons/bi";

export default function LoginModal({ show, onClose, dark }) {
    if (!show) return null;

    // Theme logic
    const modalBg = dark ? "bg-[#2A364B]" : "bg-white";
    const textColor = dark ? "text-white" : "text-black";
    const borderColor = dark ? "border-gray-600" : "border-gray-300";

    return (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/70 backdrop-blur-sm animate-fadeIn">

            <div
                className={`relative w-80 rounded-xl p-6 shadow-xl animate-scaleIn border ${modalBg} ${borderColor}`}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    aria-label="Close login modal"
                    className={`absolute right-0 top-0 ${modalBg} text-2xl leading-none`}
                >
                    ×
                </button>

                {/* Title */}
                <p className={`text-lg font-semibold mb-4 text-center ${textColor}`}>
                    You must be logged in to favourite games.
                </p>

                {/* Button Row */}
                <div className="flex justify-center gap-3 mt-4">

                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className={`px-4 py-2 rounded-lg border ${borderColor} transition
                        ${dark ? "bg-black text-white" : "bg-white text-black"} 
                        hover:border-white`}
                    >
                        Close
                    </button>

                    {/* Login Button — opposite border, hover shows border instead of bg */}
                    <a
                        href="/login"
                        className={`flex items-center justify-center gap-2 h-12 min-w-12 px-3 rounded-lg transition duration-200
                        ${dark
                            ? "bg-white text-black border-black hover:border-gray-300"
                            : "bg-black text-white border-white hover:border-gray-700"
                        }`}
                    >
                        <BiUser className={`text-xl md:text-lg ${dark ? "text-black" : "text-white"}`} />
                        <span className={dark ? "text-black" : "text-white"}>Login</span>
                    </a>
                </div>

            </div>
        </div>
    );
}
