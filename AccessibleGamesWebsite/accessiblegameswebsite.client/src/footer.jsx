import React from "react";
import {GrContact} from 'react-icons/gr';
import { FaWpforms } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

export default function Footer() {
  const navigate = useNavigate();
  return (
    <footer 
    className=" bottom-0 left-0 w-screen ml-[calc(50%-50vw)] bg-background text-foreground dark:bg-[#1C2636] py-6 border-t " role ="contentinfo">

      <div className="max-w-screen-xl mx-auto px-4 text-center">
        <p className="mb-2 text-sm sm:text-base">
          Accessiplay - Accessible Mobile Games Discovery Platform
        </p>

        <p className="text-xs sm:text-sm text-muted-foreground dark:text-gray-400">
          Committed to making gaming accessible for everyone. All games are verified for accessibility compliance.
        </p>

        <div className="mt-4 space-x-6">
          <button onClick={() => navigate("/privacy-policy")} 
          className="text-primary hover:underline dark:text-blue-400 text-sm"> 
          <FaWpforms className="inline-block mr-1" />
          Privacy Policy
          </button>

          <button onClick={() => navigate("/accessibility-statement")}
          className="text-primary hover:underline dark:text-blue-400 text-sm"> 
          <FaWpforms className="inline-block mr-1" /> 
          Accessibility Statement
          </button>
          
          <button onClick={() => navigate("/contact-us")} className="text-primary hover:underline dark:text-blue-400 text-sm">
            <GrContact className="inline-block mr-1" />

            Contact Us 
            </button>

        </div>
      </div>
    </footer>
  );
}
