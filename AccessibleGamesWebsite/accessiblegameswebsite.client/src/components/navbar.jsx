import './Navbar.css';
import { FaHome, FaCog, FaSignInAlt, FaGamepad } from 'react-icons/fa';

export default function Navbar() {
  return (
    <nav className="navbar">
      {/* Left side */}
      <div className="navbar-left">
        <a href ="/games" className="nav-item logo">
          <FaGamepad className="icon" />
        </a>
        <a href="/" className="nav-item home">
          <FaHome className="icon" /> Home
        </a>
      </div>

      {/* Right side */}
      <div className="navbar-right">
        <a href="/settings" className="nav-item settings">
          <FaCog className="icon" />
        </a>
        <a href="/login" className="nav-item login">
          <FaSignInAlt className="icon" /> Login
        </a>
      </div>
    </nav>
  );
}
