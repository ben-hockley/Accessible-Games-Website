import './App.css';
import './index.css';

import React, { useState } from 'react';

import Home from './components/Home';
import Footer from './components/Footer';
import Navbar from './components/navbar';
import Register from './components/Register';
import Login from './components/Login';
import AdminPage from './components/AdminPage';
import RequireAdmin from './components/RequireAdmin';
import { AuthenticationProvider } from './components/AuthenticationProvider.jsx';
import UseDarkMode from './hooks/useDarkMode';
import PrivacyPolicyPage from './components/PrivacyPage';
import ContactUsPage from './components/ContactUsPage';
import AccessibilityStatementPage from './components/AccessibilityStatement';
import SandboxPage from './components/SandboxPage';
import GameDetailsPage from './components/GameDetailsPage';

import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import BrowseGames from './components/BrowseGames';
import ProfilePage from './components/ProfilePage';
import useVoiceAssistant from './hooks/useVoiceAssistant';
import VoiceStatus from './components/VoiceStatus.jsx';
import VoiceTranscript from './components/VoiceTranscript.jsx';
import VoiceHelpButton from './components/ui/VoiceHelpButton.jsx';
import FavouritesPage from "@/components/FavouritesPage.jsx";
import UserReviewsPage from '@/components/UserReviewsPage.jsx';
import VoiceHelp from './components/VoiceHelp.jsx';

  function AppRoutes({ dark }) {
  const location = useLocation();

  return (
    <Routes location={location}>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/browse"
        element={<BrowseGames key={location.key} dark={dark} />}
      />
      <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
      <Route path="/contact-us" element={<ContactUsPage />} />
      <Route path="/accessibility-statement" element={<AccessibilityStatementPage />} />
      <Route path="/favourites" element={<FavouritesPage />} />
      <Route path="/myReviews" element={<UserReviewsPage />} />
      <Route path="/profile-page" element={<ProfilePage />} />
      <Route path="/sandbox" element={<SandboxPage dark={dark} />} />
      <Route path="/game/:id" element={<GameDetailsPage dark={dark} />} />
      <Route path="/admin" element={<RequireAdmin><AdminPage /></RequireAdmin>} />
    </Routes>
  );
}

function App() {
  

  // turning the microphone on/off
  const [micEnabled, setMicEnabled] = useState(true);

  // voice help modal
  const [showVoiceHelp, setShowVoiceHelp] = useState(false);
  const [helpTab, setHelpTab] = useState("navigation");

  // voice assistant hook
  const { redirectUrl, isAwake, transcript, displayTranscript } = useVoiceAssistant(micEnabled, {
    setShowVoiceHelp,
    setHelpTab,
    enableGameCommands: false
  });

  // redirect mapping
  const urls = {
    home: "/",
    register: "/register",
    login: "/login",
    "privacy policy": "/privacy-policy",
    "contact us": "/contact-us",
    "accessibility statement": "/accessibility-statement",
    "browse": "/browse", "favourites": "/favourites",
    "my reviews": "/myReviews",
  };

  // redirect component
  let redirect = null;
  if (redirectUrl) {
    redirect = urls[redirectUrl]
        ? <Navigate to={urls[redirectUrl]} />
        : <p style={{ padding: "10px" }}>Could not find page: {redirectUrl}</p>;
  }

  const [dark, setDark] = UseDarkMode();

  return (
      <AuthenticationProvider>
        <BrowserRouter>

          {redirect}

          <Navbar dark={dark} setDark={setDark} micEnabled={micEnabled} setMicEnabled={setMicEnabled}/>
          <AppRoutes dark={dark} />

          <Footer dark={dark} />

          {/* UI Components for Voice Assistant */}
          <VoiceHelpButton setShowVoiceHelp={setShowVoiceHelp} />

          {showVoiceHelp && (
              <VoiceHelp
                  onClose={() => setShowVoiceHelp(false)}
                  tab={helpTab}
                  setTab={setHelpTab}
              />
          )}
          <VoiceTranscript text={isAwake ? (displayTranscript || transcript) : ""}/>
          <VoiceStatus isAwake={isAwake} />

        </BrowserRouter>
      </AuthenticationProvider>
  );
}

export default App;
