import { IoLogoGameControllerB } from "react-icons/io";
import { useAuth } from './AuthenticationProvider.jsx';
import { useState } from "react";
import { BiHomeAlt, BiCog, BiUser, BiHeart} from "react-icons/bi";
import Button from '@/components/ui/Button';
import SettingsPanel from '@/components/ui/SettingsPanel';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';

export default function Navbar({ dark, setDark, micEnabled, setMicEnabled }) {
    const [settingsOpen, setSettingsOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleSettings = () => setSettingsOpen(prev => !prev);
    const { isLoggedIn, user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    
    const navBg = dark ? "bg-[#2A364B]" : "bg-gray-100";
    const activeBg = dark ? "bg-white text-black" : "bg-black text-white";
    const inactiveBg = dark ? "bg-clear text-white" : "bg-clear text-black";
    const activeText = dark ? "text-black" : "text-white";
    const inactiveText = dark ? "text-white" : "text-black";

    return (
        <>
            <nav
                className={`fixed top-0 left-0 w-full flex justify-between items-center px-0 py-2.5 z-50 shadow-md font-sans font-bold ${navBg}`}
            >
                {/* Left side */}
                <div className="flex items-center gap-2 ml-[8%] md:ml-[5%]">
                    <NavLink
                        to="/browse"
                        className="w-12 h-12 flex items-center justify-center rounded-lg bg-blue-900 hover:bg-blue-700 transition-all duration-200 md:w-10 md:h-10"
                    >
                        <IoLogoGameControllerB className="text-white text-xl md:text-lg" />
                    </NavLink>

                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            `flex items-center justify-center gap-2 h-12 min-w-12 px-3 rounded-lg transition duration-200 md:h-10 md:text-lg md:px-2 ${
                                isActive ? activeBg : inactiveBg
                            }`
                        }
                    >
                        {({ isActive }) => (
                            <>
                                <BiHomeAlt className={`text-xl md:text-lg ${isActive ? activeText : inactiveText}`} />
                                <span className={`${isActive ? activeText : inactiveText}`}>Home</span>
                            </>
                        )}
                    </NavLink>

                    {isLoggedIn && (
                        <NavLink
                            to="/favourites"
                            className={({ isActive }) =>
                                `flex items-center justify-center gap-2 h-12 min-w-12 px-3 rounded-lg transition duration-200 md:h-10 md:text-lg md:px-2 ${
                                    isActive ? activeBg : inactiveBg
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    <BiHeart className={`text-xl md:text-lg ${isActive ? activeText : inactiveText}`} />
                                    <span className={`${isActive ? activeText : inactiveText}`}>Favourites</span>
                                </>
                            )}
                        </NavLink>
                        )}
                </div>

                {/* Right side */}
                <div className="flex items-center gap-2 mr-[8%] md:mr-[5%]">
                    <Button
                        onClick={toggleSettings}
                        buttonText=""
                        className={`icon-button w-12 h-10 rounded-lg border-2 transition ${dark
                            ? "bg-black border-gray-600 hover:bg-gray-800"
                            : "bg-white border-gray-300 hover:bg-gray-200"
                        }`}
                    >
                        <BiCog className={`w-5 h-5 ${dark ? "text-white" : "text-black"}`} />
                    </Button>

                    {isLoggedIn ? (
                        <div className="relative">
                            <button
                                type="button"
                                aria-haspopup="menu"
                                aria-expanded={menuOpen}
                                onClick={() => setMenuOpen(prev => !prev)}
                                className={`flex items-center justify-center gap-2 h-12 min-w-12 px-3 rounded-lg transition duration-200 md:h-10 md:text-lg md:px-2 ${activeBg}`}
                            >
                                <BiUser className={`text-xl md:text-lg ${activeText}`} />
                                <span className={activeText}>{user?.username}</span>
                            </button>

                            {menuOpen && (
                                <div role="menu" aria-label="My Account" className="absolute right-0 mt-2 w-44 bg-white rounded shadow-lg z-50">
                                    <NavLink
                                        to="/profile-page"
                                        role="menuitem"
                                        onClick={() => setMenuOpen(false)}
                                        className="w-full text-left block px-4 py-2 text-sm text-gray-800 hover:bg-gray-100"
                                    >
                                        My Profile
                                    </NavLink>
                                    <button
                                        role="menuitem"
                                        onClick={() => { 
                                            setMenuOpen(false); 
                                            logout(); 
                                            if (location?.pathname === '/profile-page') navigate('/');
                                        }}
                                        className="w-full text-left block px-4 py-2 text-sm text-gray-800 hover:bg-gray-100"
                                    >
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <NavLink
                            to="/login"
                            className={`flex items-center justify-center gap-2 h-12 min-w-12 px-3 rounded-lg transition duration-200 md:h-10 md:text-lg md:px-2 ${activeBg}`}
                        >
                            <BiUser className={`text-xl md:text-lg ${activeText}`} />
                            <span className={activeText}>Login</span>
                        </NavLink>
                    )}
                </div>
            </nav>

            {/* Settings Panel */}
            <SettingsPanel
                isOpen={settingsOpen}
                onClose={() => setSettingsOpen(false)}
                dark={dark}
                setDark={setDark}
                micEnabled={micEnabled}
                setMicEnabled={setMicEnabled}
            />
        </>
    );
}
