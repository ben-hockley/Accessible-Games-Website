// accessiblegameswebsite.client/src/components/navbar.jsx
import { IoLogoGameControllerB } from "react-icons/io";
import { useAuth } from './AuthenticationProvider.jsx';
import { useState } from "react";
import { BiHomeAlt, BiCog, BiUser, BiHeart, BiLogOut, BiStar, BiMenu, BiChevronDown } from "react-icons/bi";
import SettingsPanel from '@/components/ui/SettingsPanel';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';

export default function Navbar({ dark, setDark, micEnabled, setMicEnabled }) {
    const [settingsOpen, setSettingsOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false); // desktop account menu
    const [mobileOpen, setMobileOpen] = useState(false); // mobile burger
    const toggleSettings = () => setSettingsOpen(prev => !prev);
    const { isLoggedIn, user, logout, isAdmin } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const navBg = dark ? "bg-[#2A364B]" : "bg-gray-100";
    const activeBg = dark ? "bg-white text-black" : "bg-black text-white";
    const inactiveBg = dark ? "bg-clear text-white" : "bg-clear text-black";
    const activeText = dark ? "text-black" : "text-white";
    const inactiveText = dark ? "text-white" : "text-black";

    const mobileMenuBg = dark ? "bg-slate-900 text-white ring-black/40" : "bg-white text-black ring-black/10";
    const mobileHover = dark ? "hover:bg-slate-800" : "hover:bg-gray-200";
    const mobileText = dark ? "!text-white" : "!text-black";
    const mobileMenuItemClasses = `
         w-full flex items-center justify-start gap-3 !px-3 !py-3 rounded-md
         ${mobileHover} ${mobileText}
         text-left !appearance-none !border-none focus:!outline-none`;

    
    return (
        <>
            <nav className={`fixed top-0 left-0 w-full flex justify-between items-center px-0 py-2.5 z-50 shadow-md font-sans font-bold ${navBg}`}>
                {/* Left side */}
                <div className="flex items-center gap-2 ml-[8%] md:ml-[5%]">
                    <NavLink
                        to="/browse"
                        className="w-12 h-12 flex items-center justify-center rounded-lg bg-blue-900 hover:bg-blue-700 transition-all duration-200 md:w-10 md:h-10"
                        title="Browse Games"
                    >
                        <IoLogoGameControllerB className="text-white text-xl md:text-lg" />
                    </NavLink>

                    {/* Keep Home visible on mobile */}
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            `md:hidden flex items-center justify-center gap-2 h-10 min-w-10 px-2 rounded-lg transition duration-200 ${isActive ? activeBg : inactiveBg}`
                        }
                    >
                        {({ isActive }) => (
                            <>
                                <BiHomeAlt className={`w-5! h-5! shrink-0 ${isActive ? activeText : inactiveText}`} />
                                <span className={`text-sm ${isActive ? activeText : inactiveText}`}>Home</span>
                            </>
                        )}
                    </NavLink>

                    {/* Desktop nav links */}
                    <div className="hidden md:flex items-center gap-2">
                        <NavLink
                            to="/"
                            className={({ isActive }) =>
                                `flex items-center justify-center gap-2 h-12 min-w-12 px-3 rounded-lg transition duration-200 md:h-10 md:text-lg md:px-2 ${isActive ? activeBg : inactiveBg}`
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
                                    `flex items-center justify-center gap-2 h-12 min-w-12 px-3 rounded-lg transition duration-200 md:h-10 md:text-lg md:px-2 ${isActive ? activeBg : inactiveBg}`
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
                                    `flex items-center justify-center gap-2 h-12 min-w-12 px-3 rounded-lg transition duration-200 md:h-10 md:text-lg md:px-2 ${isActive ? activeBg : inactiveBg}`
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
                </div>

                {/* Right side (desktop only) */}
                <div className="hidden md:flex items-center gap-2 mr-[8%] md:mr-[5%]">
                    {isLoggedIn && isAdmin && location.pathname !== "/admin" && (
                        <button
                            onClick={() => navigate("/admin")}
                            className="mr-2 px-3 py-2 rounded-md bg-white text-black hover:bg-gray-100 transition"
                        >
                            Return to Admin Page
                        </button>
                    )}

                    {/* Settings button */}
                    <button
                        type="button"
                        aria-label="Open settings"
                        onClick={toggleSettings}
                        className={`w-12 h-10 flex items-center justify-center rounded-lg border-2 transition ${
                            dark ? "bg-black border-gray-600 hover:bg-gray-800 text-white" : "bg-white border-gray-300 hover:bg-gray-200 text-black"
                        }`}
                        title="Settings"
                    >
                        <BiCog className="w-5! h-5! shrink-0" />
                    </button>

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

                {/* Burger (mobile only) */}
                <div className="flex items-center gap-2 mr-[8%] md:mr-[5%] md:hidden">
                    <button
                        type="button"
                        aria-label={mobileOpen ? "Close menu" : "Open menu"}
                        aria-expanded={mobileOpen}
                        onClick={() => setMobileOpen(prev => !prev)}
                        className={`w-12 h-10 flex items-center justify-center rounded-lg border-2 transition ${
                            dark ? "bg-black border-gray-600 hover:bg-gray-800 text-white" : "bg-white border-gray-300 hover:bg-gray-200 text-black"
                        }`}
                    >
                        <BiMenu className="w-5! h-5! shrink-0" />
                    </button>
                </div>
            </nav>

            {/* Mobile dropdown menu */}
            {mobileOpen && (
                <div
                    className={`md:hidden fixed top-14 left-0 w-full rounded-none shadow-xl z-50 ring-1 ${mobileMenuBg} bg-black text-white`}
                >
                    <div className="flex flex-col p-2">

                        {isLoggedIn && (
                            <NavLink
                                to="/favourites"
                                onClick={() => setMobileOpen(false)}
                                className={mobileMenuItemClasses}
                            >
                                <BiHeart className="w-5 h-5 shrink-0" />
                                <span>My Favourites</span>
                            </NavLink>
                        )}

                        {isLoggedIn && (
                            <NavLink
                                to="/myReviews"
                                onClick={() => setMobileOpen(false)}
                                className={mobileMenuItemClasses}
                            >
                                <BiStar className="w-5 h-5 shrink-0" />
                                <span>Reviews</span>
                            </NavLink>
                        )}

                        <button
                            onClick={() => {
                                setMobileOpen(false);
                                toggleSettings();
                            }}
                            className={mobileMenuItemClasses}
                            type="button"
                        >
                            <BiCog className="w-5 h-5 shrink-0" />
                            <span>Settings</span>
                        </button>

                        {/* User Account dropdown in mobile */}
                        {isLoggedIn ? (
                            <div className="relative">
                                <button
                                    type="button"
                                    aria-haspopup="menu"
                                    aria-expanded={menuOpen}
                                    onClick={() => setMenuOpen(prev => !prev)}
                                    className={`flex items-center justify-between w-full px-3 py-2 rounded-md transition ${activeBg} !hover:bg-transparent`}
                                >
                                    <div className="flex items-center gap-2">
                                        <BiUser className={`text-xl ${activeText}`} />
                                        <span className={activeText}>{user?.username}</span>
                                    </div>
                                    <BiChevronDown
                                        className={`ml-auto transition-transform ${menuOpen ? 'rotate-180' : ''} text-xl ${activeText}`}
                                    />
                                </button>

                                {/* Dropdown menu */}
                                {menuOpen && (
                                    <div className="flex flex-col mt-1 bg-slate-900 text-white rounded-md shadow-md">
                                        <NavLink
                                            to="/profile-page"
                                            onClick={() => {
                                                setMenuOpen(false);
                                                setMobileOpen(false);
                                            }}
                                            className="flex items-center gap-3 px-3 py-2 rounded-md !hover:bg-transparent"
                                        >
                                            <BiUser className="w-5 h-5 text-slate-200" />
                                            <span>Profile</span>
                                        </NavLink>

                                        <button
                                            onClick={() => {
                                                setMenuOpen(false);
                                                setMobileOpen(false);
                                                logout();
                                                navigate('/');
                                            }}
                                            className="flex items-center gap-3 px-3 py-2 rounded-md !hover:bg-transparent"
                                        >
                                            <BiLogOut className="w-5 h-5 text-slate-200" />
                                            <span>Logout</span>
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <NavLink
                                to="/login"
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-3 px-3 py-2 rounded-md !hover:bg-transparent"
                            >
                                <BiUser className="w-5 h-5 shrink-0" />
                                <span>Login</span>
                            </NavLink>
                        )}
                        
                    </div>
                </div>
            )}
            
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
