import React from "react";
import {GrContact} from 'react-icons/gr';
import { FaWpforms } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 w-screen ml-[calc(50%-50vw)] bg-[#1C2636] text-gray-200 py-6 border-t border-slate-700">

      <div className="max-w-screen-xl mx-auto px-4 text-center">
        <p className="mb-2 text-gray-100 text-sm sm:text-base">
          Accessiplay - Accessible Mobile Games Discovery Platform
        </p>

        <p className="text-xs sm:text-sm text-gray-400">
          Committed to making gaming accessible for everyone. All games are verified for accessibility compliance.
        </p>

        <div className="mt-4 space-x-6">
          <button className="text-blue-400 hover:underline text-sm gap-1">  <FaWpforms className="inline-block mr-1" />  Privacy Policy</button>
          <button className="text-blue-400 hover:underline text-sm gap-1"> <FaWpforms className="inline-block mr-1" /> Accessibility Statement</button>
          <button className="text-blue-400 hover:underline text-sm gap-1">
            <GrContact className="inline-block mr-1" />
            Contact Us 
            </button>
        </div>
      </div>
    </footer>
  );
}
