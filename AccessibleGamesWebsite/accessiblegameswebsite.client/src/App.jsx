import { useEffect, useState } from 'react';
import './App.css';
import './index.css';
import Home from './components/Home';
import Footer from './footer';
import Navbar from './components/navbar';

function App() {


    return (

        <>
            <Navbar />
            <Home />
            <Footer />
        </>
);
}

export default App;