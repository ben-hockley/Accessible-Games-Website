import React from "react";
import { FiX } from "react-icons/fi";

export default function VoiceHelp({ onClose, tab, setTab }) {

  const tabs = [
    { id: "help", label: "Help" },
    { id: "navigation", label: "Navigation" },
    { id: "filtering", label: "Category filtering" },
    { id: "rating_reviews", label: "Rating and Reviews" },
    
  ];

  const TabHeader = () => (
    <div style={{
      display: "grid",
      gridTemplateColumns: `repeat(${tabs.length}, auto)`,
      gap: "10px",
      marginBottom: "20px"
    }}>
      {tabs.map(t => (
        <button
          key={t.id}
          onClick={() => setTab(t.id)}
          style={{
            padding: "8px 14px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            backgroundColor: tab === t.id ? "#334155" : "#1e293b",
            color: "white",
            fontWeight: tab === t.id ? "600" : "400"
          }}
        >
          {t.label}
        </button>
      ))}
    </div>
  );

  const Card = ({ children }) => (
    <div style={{
      backgroundColor: "#1e293b",
      padding: "12px 15px",
      borderRadius: "10px",
      marginBottom: "10px",
      fontSize: "15px"
    }}>
      {children}
    </div>
  );


  const renderContent = () => {
    switch (tab) {

      case "help":
        return (
          <>
          <Card><strong>"Wake up"</strong> — Activate assistant</Card>
          <Card><strong>"Show navigation commands"</strong></Card>
          <Card><strong>"Show filtering commands"</strong></Card>
          <Card><strong>"Show review commands"</strong></Card>
          <Card><strong>"Select Game [game]"</strong>opens the page for a specific game.</Card>
          <Card><strong>"Close Help"</strong>- closes this help modal</Card>
          </>
        );

      case "navigation":
        return (
          <>
          <Card><strong>"Scroll up / down"</strong> — Scroll page</Card>
          <Card><strong>"Go to [page] "</strong> - go to a specific page (say what the button/hyperlink display)</Card>
          <Card><strong>"Go to home"</strong>- go to the home page</Card>
          <Card><strong>"Navigate to [page]"</strong> - navigates to a specific page</Card>
          <Card><strong>"Take me to [page]"</strong> - takes you to a specific page</Card>
          </>
        );

      case "filtering":
        return (
          <>
          <Card><strong>"Filter [category]"</strong></Card>
          <Card><strong>"Filter by [category]"</strong></Card>
          <Card><strong>"Select [category] filter"</strong></Card>
          <Card><strong>"Clear the [category] filter"</strong>- clears one filter</Card>
          <Card><strong>"Clear all filters"</strong>- clears all filters</Card>
          </>
        );
      case "rating_reviews":
        return (
          <>
          <Card><strong>"Leave a review"</strong> — Start writing a review for the current game</Card>
          <Card><strong>"Rate this game [1-5] stars"</strong></Card>
          <Card><strong>"Start Writing: [your review here] "</strong></Card>
          <Card><strong>"Stop Writing"</strong></Card>
          <Card><strong>"Submit review"</strong></Card>
          <Card><strong>"Clear review"</strong></Card>
          {/* <Card><strong>"Edit my review"</strong> — Edit your existing review for the current game [currently not working]</Card> */}
          </>
        );

      default:
      return null;
    }
  };

  return (
    <div style={{
      position: "fixed",
      top: 0, left: 0,
      width: "100vw",
      height: "100vh",
      backgroundColor: "rgba(0,0,0,0.6)",
      zIndex: 30000,
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }} onClick={onClose}>
      
      <div style={{
        width: "90%",
        maxWidth: "600px",
        backgroundColor: "#0f172a",
        borderRadius: "12px",
        padding: "25px",
        color: "white",
        boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
        maxHeight: "80vh",
        overflowY: "auto"
      }} onClick={(e) => e.stopPropagation()}>
        
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "15px"
        }}>
          <h2 style={{ fontSize: "22px", fontWeight: "600" }}>Voice Commands</h2>
          <FiX size={28} onClick={onClose} style={{ cursor: "pointer" }} />
        </div>

        <TabHeader />

        {renderContent()}
      </div>

    </div>
  );
}
