import './App.css';
import './index.css';
import Home from './components/Home';
import Footer from './footer';
import Navbar from './components/navbar';
import Register from './components/Register';
import Login from './components/Login';
import {AuthenticationProvider} from './components/AuthenticationProvider.jsx';
import UseDarkMode from './hooks/useDarkMode';
import PrivacyPolicyPage from './components/PrivacyPage';
import ContactUsPage from './components/ContactUsPage';
import AccessibilityStatementPage from './components/AccessibilityStatement';

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import React, { useState, useEffect } from 'react';

function App() {


    const [redirectUrl, setRedirectUrl] = useState("");

    function handleVoiceNavigation(spokenPage) {
    const cleaned = spokenPage.toLowerCase().trim();

    const synonyms = {
      home: ["home", "homepage", "main page"],
      login: ["login", "log in", "sign in", "sign-in", "account login"],
      register: ["register", "sign up", "sign-up", "create account"],
      "privacy policy": ["privacy policy", "privacy", "policy"],
      "contact us": ["contact", "contact us", "support"],
      "accessibility statement": ["accessibility", "accessibility statement"]
    };

    for (const page in synonyms) {
      if (synonyms[page].some(s => cleaned.includes(s))) {
        setRedirectUrl(page);
        return;
      }
    }

    setRedirectUrl(cleaned);
  }

  // different voice commands for navigation and scrolling
  const commands = [
    {
        // Navigation commands
      command: [
        "open *",
        "go to *",
        "navigate to *",
        "take me to *",
        "open the * page",
        "go to the * page",
        "take me to the * page"
      ],
      callback: spokenPage => handleVoiceNavigation(spokenPage)
    },

    // Scroll commands
    {
      command: ["scroll up", "Scroll up"],
      callback: () => window.scrollBy({ top: -400, behavior: "smooth" })
    },
    {
      command: ["scroll down", "Scroll down"],
      callback: () => window.scrollBy({ top: 400, behavior: "smooth" })
    }
  ];

  const { transcript } = useSpeechRecognition({ commands });

  const urls = {
    home: "/",
    register: "/register",
    login: "/login",
    "privacy policy": "/privacy-policy",
    "contact us": "/contact-us",
    "accessibility statement": "/accessibility-statement",
  };

  if (!SpeechRecognition.browserSupportsSpeechRecognition()) {
    console.log("Browser does not support speech recognition.");
  }

  // redirect
  let redirect = "";
  if (redirectUrl) {
    if (urls[redirectUrl]) {
      redirect = <Navigate to={urls[redirectUrl]} />;
    } else {
      redirect = <p style={{ padding: "10px" }}>Could not find page: {redirectUrl}</p>;
    }
  }

  // Start listening as soon as page loads
  useEffect(() => {
    SpeechRecognition.startListening({ continuous: true });
  }, []);




    const [dark, setDark] = UseDarkMode();


    
    
    return (
        <AuthenticationProvider>
            <BrowserRouter>
            {redirect}

        
                <Navbar dark={dark} setDark={setDark} />

                <p style={{ padding: "10px", fontStyle: "italic" }}>
                You said: {transcript}
                </p>

                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                    <Route path="/contact-us" element={<ContactUsPage />} />
                    <Route path="/accessibility-statement" element={<AccessibilityStatementPage />} />
                </Routes>
                <Footer dark={dark} />
            </BrowserRouter>

        </AuthenticationProvider>
    );
}

export default App;