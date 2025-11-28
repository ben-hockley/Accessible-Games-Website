import React from "react";

export default function ReviewSubmittedModal({ show, onClose, dark, message = "Review submitted successfully" }) {
    if (!show) return null;

    const modalBg = dark ? "bg-[#2A364B]" : "bg-white";
    const textColor = dark ? "text-white" : "text-black";
    const borderColor = dark ? "border-gray-600" : "border-gray-300";

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className={`rounded-xl p-6 w-[90%] max-w-sm shadow-lg border ${modalBg} ${borderColor}`}>
                <div className="flex flex-col items-center gap-4">
                    <h3 className={`text-lg font-semibold ${textColor}`}>{message}</h3>
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-blue-600 text-white rounded-md"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}
