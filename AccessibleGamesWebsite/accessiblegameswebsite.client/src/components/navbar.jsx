import './Navbar.css';
import { FaHome, FaRegUser } from 'react-icons/fa';
import { IoLogoGameControllerB } from "react-icons/io";
import { IoSettingsOutline } from "react-icons/io5";

export default function Navbar() {
  return (
    <nav className="navbar">
      {/* Left side */}
      <div className="navbar-left">
        <a href ="/games" className="nav-item logo">
            <IoLogoGameControllerB className="icon" />
        </a>
        <a href="/" className="nav-item home">
          <FaHome className="icon" /> Home
        </a>
      </div>

      {/* Right side */}
      <div className="navbar-right">
        <a href="/settings" className="nav-item settings">
            <IoSettingsOutline className="icon" />
        </a>
        <a href="/login" className="nav-item login">
          <FaRegUser className="icon" /> Login
        </a>
      </div>
    </nav>
  );
}
