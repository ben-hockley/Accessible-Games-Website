import React from "react";
import { MdHearing, MdHearingDisabled } from "react-icons/md";

export default function VoiceStatus({ isAwake }) {
    
    const Style = {
        position: "fixed",
        bottom: "25px",
        right: "25px",
        zIndex: 10000,
        padding: "12px 18px",
        borderRadius: "50px",
        backgroundColor: isAwake ? "#2563eb" : "#6b7280",
        color: "white",
        fontSize: "16px",
        fontWeight: "600",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        cursor: "default",
        userSelect: "none",
        boxShadow: "0 6px 16px rgba(0,0,0,0.25)",
        transition: "background-color 0.3s ease, transform 0.3s ease",
    };

    const IconStyle = {
        display:"flex",
        alignItems:"center",
    };

    const Icon = isAwake ? MdHearing : MdHearingDisabled;
    
    return (
        <div style={Style}>
            <span style={IconStyle}>
                <Icon size={24} />
            </span>
            {isAwake ? "Listening" : "Sleeping"}
        </div>
    );
}