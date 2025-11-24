import './App.css';
import './index.css';

import Home from './components/Home';
import Footer from './footer';
import Navbar from './components/navbar';
import Register from './components/Register';
import Login from './components/Login';
import { AuthenticationProvider } from './components/AuthenticationProvider.jsx';
import UseDarkMode from './hooks/useDarkMode';
import PrivacyPolicyPage from './components/PrivacyPage';
import ContactUsPage from './components/ContactUsPage';
import AccessibilityStatementPage from './components/AccessibilityStatement';

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import useVoiceAssistant from './hooks/useVoiceAssistant';

function App() {

  const { redirectUrl, isAwake, transcript } = useVoiceAssistant();

  // redirect mapping
  const urls = {
    home: "/",
    register: "/register",
    login: "/login",
    "privacy policy": "/privacy-policy",
    "contact us": "/contact-us",
    "accessibility statement": "/accessibility-statement",
  };

  // redirect component
  let redirect = null;
  if (redirectUrl) {
    if (urls[redirectUrl]) {
      redirect = <Navigate to={urls[redirectUrl]} />;
    } else {
      redirect = (
        <p style={{ padding: "10px" }}>
          Could not find page: {redirectUrl}
        </p>
      );
    }
  }

  const [dark, setDark] = UseDarkMode();

  return (
    <AuthenticationProvider>
      <BrowserRouter>

        {redirect}

        <Navbar dark={dark} setDark={setDark} />

        <p style={{ padding: "10px", fontStyle: "italic" }}>
          You said: {transcript}
        </p>

        <p style={{ padding: "10px" }}>
          Assistant is: <strong>{isAwake ? "AWAKE" : "SLEEPING"}</strong>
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
