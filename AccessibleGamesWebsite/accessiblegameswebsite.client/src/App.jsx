import './App.css';
import './index.css';
import Home from './components/Home';
import Footer from './footer';
import Navbar from './components/navbar';
import Register from './components/Register';
import Login from './components/Login';
import UseDarkMode from './hooks/useDarkMode';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
    const [dark, setDark] = UseDarkMode();
    
    return (
        <BrowserRouter>
            <Navbar dark={dark} setDark={setDark} />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
            </Routes>
            <Footer dark={dark} />
        </BrowserRouter>
    );
}

export default App;