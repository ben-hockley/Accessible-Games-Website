import './App.css';
import './index.css';
import Home from './components/Home';
import Footer from './footer';
import Navbar from './components/navbar';
import Register from './components/Register';
import Login from './components/Login';
import {AuthenticationProvider} from './components/AuthenticationProvider.jsx';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
    return (
        <AuthenticationProvider>
            <BrowserRouter>
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/login" element={<Login />} />
                </Routes>
                <Footer />
            </BrowserRouter>
        </AuthenticationProvider>
    );
}

export default App;