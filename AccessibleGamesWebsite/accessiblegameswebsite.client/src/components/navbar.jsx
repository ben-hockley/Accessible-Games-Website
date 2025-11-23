    import { IoLogoGameControllerB } from "react-icons/io";
import { BiHomeAlt, BiCog, BiUser } from "react-icons/bi";
    import { useAuth } from './AuthenticationProvider.jsx';

export default function Navbar() {
    const { isLoggedIn, user, logout } = useAuth();
    
    return (
        <nav className="fixed top-0 left-0 w-full flex justify-between items-center bg-gray-100 dark:bg-[#1C2636] px-0 py-2.5 z-50 shadow-md font-sans font-bold">

            {/* Left side */}
            <div className="flex items-center gap-2 ml-[8%] md:ml-[5%]">
                <a
                    href="/games"
                    className="w-12 h-12 flex items-center justify-center rounded-lg bg-blue-900 hover:bg-blue-700 transition-all duration-200 md:w-10 md:h-10"
                >
                    <IoLogoGameControllerB className="text-white text-xl md:text-lg" />
                    <span className="sr-only">Logo</span>
                </a>

                <a
                    href="/"
                    className="flex items-center justify-center gap-2 h-12 min-w-[3rem] px-3 rounded-lg 
                     bg-black dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-200 transition duration-200 md:h-10 md:text-lg md:px-2"
                >
                    <BiHomeAlt className="text-white dark:text-black text-xl md:text-lg" />
                    <span className="text-white dark:text-black">Home</span>
                </a>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-2 mr-[8%] md:mr-[5%]">
                <a
                    href="/settings"
                    className="w-12 h-12 flex items-center justify-center rounded-lg 
                     bg-white dark:bg-black border-2 border-gray-300 dark:border-gray-600 
                     hover:bg-gray-200 dark:hover:bg-gray-800 transition-all duration-200 md:w-10 md:h-10"
                >
                    <BiCog className="text-black dark:text-white text-xl md:text-lg" />
                    <span className="text-black dark:text-white"></span>
                </a>

                {isLoggedIn ? (
                    <a
                        href="#"
                        onClick={(e) => {
                            e.preventDefault();
                            logout();
                        }}
                        className="flex items-center justify-center gap-2 h-12 min-w-[3rem] px-3 rounded-lg 
             bg-black dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-200 transition duration-200 md:h-10 md:text-lg md:px-2"
                    >
                        <BiUser className="text-white dark:text-black text-xl md:text-lg" />
                        <span className="text-white dark:text-black">{user?.username}</span>
                    </a>
                ) : (
                    <a
                        href="/login"
                        className="flex items-center justify-center gap-2 h-12 min-w-[3rem] px-3 rounded-lg 
             bg-black dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-200 transition duration-200 md:h-10 md:text-lg md:px-2"
                    >
                        <BiUser className="text-white dark:text-black text-xl md:text-lg" />
                        <span className="text-white dark:text-black">Login</span>
                    </a>
                )}
                
            </div>

        </nav>
    );
}
