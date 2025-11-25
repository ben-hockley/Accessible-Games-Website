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

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BrowseGames from './components/BrowseGames';
import FavouritesPage from "@/components/FavouritesPage.jsx";

function App() {
    const [dark, setDark] = UseDarkMode();
    
    return (
        <AuthenticationProvider>
            <BrowserRouter>
                <Navbar dark={dark} setDark={setDark} />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/browse" element={<BrowseGames />} />
                    <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                    <Route path="/contact-us" element={<ContactUsPage />} />
                    <Route path="/accessibility-statement" element={<AccessibilityStatementPage />} />
                    <Route path="/favourites" element={<FavouritesPage />} />
                </Routes>
                <Footer dark={dark} />
            </BrowserRouter>
        </AuthenticationProvider>

    );
}

export default App;