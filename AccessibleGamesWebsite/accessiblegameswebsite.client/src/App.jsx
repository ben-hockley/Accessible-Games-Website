import './App.css';
import './index.css';
import Home from './components/Home';
import Footer from './footer';
import Navbar from './components/navbar';
import Register from './components/Register';
import Login from './components/Login';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BrowseGames from './components/BrowseGames';
import GameCard from './components/ui/GameCard';

function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route path="/browse" element={<BrowseGames />} />
            </Routes>
            <BrowseGames/>
            <Footer />
        </BrowserRouter>
    );
}

export default App;