import React from "react";
import { GrContact } from "react-icons/gr";
import { FaWpforms } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

export default function Footer({ dark }) {

  const footerBg = dark ? "bg-[#2A364B] text-white" : "bg-gray-100 text-gray-900";
  const borderTop = dark ? "border-gray-700" : "border-gray-300";
  const mutedText = dark ? "text-gray-400" : "text-muted-foreground";
  const linkText = dark ? "text-blue-400" : "text-primary";

  const navigate = useNavigate();


  return (
      <footer
          role="contentinfo"
          className={`bottom-0 left-0 w-screen ml-[calc(50%-50vw)] py-6 border-t ${footerBg} ${borderTop}`}
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="mb-2 text-sm sm:text-base">
            Accessiplay - Accessible Mobile Games Discovery Platform
          </p>

          <p className={`text-xs sm:text-sm ${mutedText}`}>
            Committed to making gaming accessible for everyone. All games are
            verified for accessibility compliance.
          </p>

        <div className="mt-4 space-x-6">
          <button className={`${linkText} hover:underline text-sm`}
              onClick={() => navigate("/privacy-policy")}> 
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
