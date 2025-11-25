import { IoLogoGameControllerB } from "react-icons/io";
import { useAuth } from './AuthenticationProvider.jsx';
import { useState } from "react";
import { BiHomeAlt, BiCog, BiUser } from "react-icons/bi";
import Button from '@/components/ui/Button';
import SettingsPanel from '@/components/ui/SettingsPanel';

export default function Navbar({ dark, setDark, micEnabled, setMicEnabled }) {
    const [settingsOpen, setSettingsOpen] = useState(false);

    const toggleSettings = () => setSettingsOpen(prev => !prev);
    const { isLoggedIn, user, logout } = useAuth();
    
    const navBg = dark ? "bg-[#2A364B]" : "bg-gray-100";
    const homeBg = dark ? "bg-white text-black" : "bg-black text-white";
    const loginBg = dark ? "bg-white text-black" : "bg-black text-white";
    const iconColor = dark ? "text-black" : "text-white";

    return (
        <>
            <nav
                className={`fixed top-0 left-0 w-full flex justify-between items-center px-0 py-2.5 z-50 shadow-md font-sans font-bold ${navBg}`}
            >
                {/* Left side */}
                <div className="flex items-center gap-2 ml-[8%] md:ml-[5%]">
                    <a
                        href="/browse"
                        className="w-12 h-12 flex items-center justify-center rounded-lg bg-blue-900 hover:bg-blue-700 transition-all duration-200 md:w-10 md:h-10"
                    >
                        <IoLogoGameControllerB className="text-white text-xl md:text-lg" />
                    </a>

                    <a
                        href="/"
                        className={`flex items-center justify-center gap-2 h-12 min-w-12 px-3 rounded-lg transition duration-200 md:h-10 md:text-lg md:px-2 ${homeBg}`}
                    >
                        <BiHomeAlt className={`text-xl md:text-lg ${iconColor}`} />
                        <span className={iconColor}>Home</span>
                    </a>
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
                        <a
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                logout();
                            }}
                            className={`flex items-center justify-center gap-2 h-12 min-w-12 px-3 rounded-lg transition duration-200 md:h-10 md:text-lg md:px-2 ${loginBg}`}
                        >
                            <BiUser className={`text-xl md:text-lg ${iconColor}`} />
                            <span className={iconColor}>{user?.username}</span>
                        </a>
                    ) : (
                        <a
                            href="/login"
                            className={`flex items-center justify-center gap-2 h-12 min-w-12 px-3 rounded-lg transition duration-200 md:h-10 md:text-lg md:px-2 ${loginBg}`}
                        >
                            <BiUser className={`text-xl md:text-lg ${iconColor}`} />
                            <span className={iconColor}>Login</span>
                        </a>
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
