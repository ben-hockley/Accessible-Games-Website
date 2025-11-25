import React, { useState } from "react";
import { FiHelpCircle } from "react-icons/fi";
import VoiceHelp from "../VoiceHelp.jsx";

export default function VoiceHelpButton() {
  const [open, setOpen] = useState(false);

  const buttonStyle = {
    position: "fixed",
    bottom: "155px",
    right: "25px",
    width: "48px",
    height: "48px",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1e293b",
    border: "2px solid #3b82f6",
    cursor: "pointer",
    zIndex: 20000,
    boxShadow: "0 6px 16px rgba(0,0,0,0.35)",
    color: "white",
  };

  return (
    <>
      <div style={buttonStyle} onClick={() => setOpen(true)}>
        <FiHelpCircle size={24} />
      </div>

      {open && <VoiceHelp onClose={() => setOpen(false)} />}
    </>
  );
}
