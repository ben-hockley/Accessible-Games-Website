import React, { useState } from "react";

export default function Footer() {
    const [showContact, setShowContact] = useState(false);

    return (
    <footer className="w-full border-t border-slate-700 bg-[#1E2D42] text-gray-200 py-8">


      <div className="container mx-auto px-4 text-center">
        <p className="mb-2 text-gray-100 text-sm sm:text-base">
          AccessiPlay - Accessible Mobile Games Discovery Platform
        </p>
        <p className="text-xs sm:text-sm text-gray-400">
          Committed to making gaming accessible for everyone. All games are verified for accessibility compliance.
        </p>

        <div className="mt-4 space-x-6">
          <button
            className="text-blue-500 hover:underline focus:outline-none text-sm"
            aria-label="View privacy policy"
          >
            Privacy Policy
          </button>
          <button
            className="text-blue-500 hover:underline focus:outline-none text-sm"
            aria-label="View accessibility statement"
          >
            Accessibility Statement
          </button>
          <button
            onClick={() => setShowContact(true)}
            className="text-blue-500 hover:underline focus:outline-none text-sm"
            aria-label="Contact us"
          >
            Contact Us
          </button>
        </div>

      </div>
    </footer>
  );
}