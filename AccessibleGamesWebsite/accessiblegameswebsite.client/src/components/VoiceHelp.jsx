import React from "react";
import { FiX } from "react-icons/fi";

export default function VoiceHelp({ onClose }) {

  const overlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0,0,0,0.6)",
    zIndex: 30000,
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  };

  const modalStyle = {
    width: "90%",
    maxWidth: "600px",
    backgroundColor: "#0f172a",
    borderRadius: "12px",
    padding: "25px",
    color: "white",
    boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
    maxHeight: "80vh",
    overflowY: "auto"
  };

  const headerStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "15px"
  };

  const commandCardStyle = {
    backgroundColor: "#1e293b",
    padding: "12px 15px",
    borderRadius: "10px",
    marginBottom: "12px",
    fontSize: "15px"
  };

  const titleStyle = {
    fontSize: "22px",
    fontWeight: "600",
    marginBottom: "10px"
  };

  const subtitleStyle = {
    fontSize: "15px",
    color: "#cbd5e1",
    marginBottom: "20px"
  };

  return (
    <div style={overlayStyle} onClick={onClose}>
      <div style={modalStyle} onClick={(e) => e.stopPropagation()}>

        <div style={headerStyle}>
          <h2 style={titleStyle}>Voice Commands</h2>
          <FiX size={28} onClick={onClose} style={{ cursor: "pointer" }} />
        </div>

        <p style={subtitleStyle}>
          Say any of the commands below after waking the voice assistant.
        </p>

        {/* List of commands */}
        <div style={commandCardStyle}>
          <strong>“Wake up” / “Hello” / “Hi”</strong> — Activate the assistant
        </div>

        <div style={commandCardStyle}>
          <strong>“Open home” / “Go to home”</strong> — Navigate to home page
        </div>

        <div style={commandCardStyle}>
          <strong>“Open login” / “Go to login”</strong> — Navigate to login
        </div>

        <div style={commandCardStyle}>
          <strong>“Open register” / “Go to register”</strong> — Navigate to registration
        </div>

        <div style={commandCardStyle}>
          <strong>“Open privacy policy”</strong> — View privacy policy
        </div>

        <div style={commandCardStyle}>
          <strong>“Open contact us”</strong> — View contact page
        </div>

        <div style={commandCardStyle}>
          <strong>“Open accessibility statement”</strong> — View accessibility page
        </div>

        <div style={commandCardStyle}>
          <strong>“Scroll up”</strong> — Scroll the page upward
        </div>

        <div style={commandCardStyle}>
          <strong>“Scroll down”</strong> — Scroll the page downward
        </div>

      </div>
    </div>
  );
}
