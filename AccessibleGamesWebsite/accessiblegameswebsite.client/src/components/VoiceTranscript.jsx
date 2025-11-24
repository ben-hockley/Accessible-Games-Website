import React from "react";

export default function VoiceTranscript({ text }) {

    if(!text) return null;
    const Style = {
        position: "fixed",
        bottom: "90px",
        right: "25px",
        zIndex: 10000,
        PointerEvents: "none",
        padding: "10px 16px",
        borderRadius: "10px",
        backgroundColor: "#111",
        color: "white",
        fontSize: "14px",
        maxWidth: "260px",
        wordWrap: "break-word",
        opacity: 0.92,
        boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
    };

    return (
        <div style={Style}>
            <strong>Heard:</strong> {text}
        </div>
    );
}