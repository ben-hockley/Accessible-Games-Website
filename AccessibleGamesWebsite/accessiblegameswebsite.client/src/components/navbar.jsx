import { IoLogoGameControllerB } from "react-icons/io";
import { useAuth } from './AuthenticationProvider.jsx';
import { useState } from "react";
import { BiHomeAlt, BiCog, BiUser, BiHeart, BiLogOut , BiStar} from "react-icons/bi";
import Button from '@/components/ui/Button';
import SettingsPanel from '@/components/ui/SettingsPanel';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';

export default function Navbar({ dark, setDark, micEnabled, setMicEnabled }) {
    const [settingsOpen, setSettingsOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleSettings = () => setSettingsOpen(prev => !prev);
    const { isLoggedIn, user, logout, isAdmin } = useAuth();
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
                        title="Browse Games"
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
                    {isLoggedIn && (
                        <NavLink
                            to="/myReviews"
                            className={({ isActive }) =>
                                `flex items-center justify-center gap-2 h-12 min-w-12 px-3 rounded-lg transition duration-200 md:h-10 md:text-lg md:px-2 ${
                                    isActive ? activeBg : inactiveBg
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    <BiStar className={`text-xl md:text-lg ${isActive ? activeText : inactiveText}`} />
                                    <span className={`${isActive ? activeText : inactiveText}`}>My Reviews</span>
                                </>
                            )}
                        </NavLink>

                    )}
                </div>

                {/* Right side */}
                <div className="flex items-center gap-2 mr-[8%] md:mr-[5%]">
                    {/* Show return to admin page button when user is admin and not already on /admin */}
                    {isLoggedIn && isAdmin && location.pathname !== "/admin" && (
                        <button
                            onClick={() => navigate("/admin")}
                            className="mr-2 px-3 py-2 rounded-md bg-white text-black hover:bg-gray-100 transition"
                        >
                            Return to Admin Page
                        </button>
                    )}

                    <Button
                        onClick={toggleSettings}
                        buttonText=""
                        className={`icon-button w-12 h-10 rounded-lg border-2 transition ${dark
                            ? "bg-black border-gray-600 hover:bg-gray-800"
                            : "bg-white border-gray-300 hover:bg-gray-200"
                        }`}
                        title="Settings"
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
                                <div role="menu" aria-label="My Account" className="absolute right-0 mt-2 w-56 bg-slate-900 text-white rounded-lg shadow-xl z-50 ring-1 ring-black/40">
                                    <div className="px-4 py-3 border-b border-slate-700">
                                        <div className="text-sm font-semibold">My Account</div>
                                    </div>

                                    <div className="flex flex-col px-2 py-2">
                                        <NavLink
                                            to="/profile-page"
                                            role="menuitem"
                                            onClick={() => setMenuOpen(false)}
                                            className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-800"
                                        >
                                            <BiUser className="w-5 h-5 text-slate-200" />
                                            <span className="text-sm">Profile</span>
                                        </NavLink>
                                    </div>
                                    <div className="flex flex-col px-2 py-2">
                                        <button
                                            role="menuitem"
                                            onClick={() => {
                                                setMenuOpen(false);
                                                logout();
                                                navigate('/');
                                            }}
                                            className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-800"
                                        >
                                            <BiLogOut className="w-5 h-5 text-slate-200" />
                                            <span className="text-sm">Logout</span>
                                        </button>
                                    </div>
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
