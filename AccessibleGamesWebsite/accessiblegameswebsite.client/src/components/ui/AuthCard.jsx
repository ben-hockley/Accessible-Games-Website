import React from 'react';
import { Link } from 'react-router-dom';

function AuthCard({ active = 'register', children }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-transparent-50">
      <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-8">
        <h1 className="text-5x1 sm:text-6x1 bg-gradient-to-r from-purple-600 to-blue-600 dark:from-purple-400 dark:to-blue-400 bg-clip-text text-transparent">Welcome to AccessiPlay</h1>
        <p className="text-center text-sm text-muted-foreground mt-2 mb-4 bg-white text-black">
          Login or create an account to save your favourites and leave reviews
        </p>

        <div className="flex gap-3 mb-6">
          <Link to="/login" className="w-1/2 text-center px-4 py-2 rounded-md border border-gray-300 text-sm">
            Login
          </Link>
          <Link to="/register" className="w-1/2 text-center px-4 py-2 rounded-md border border-gray-300 text-sm">
            Register
          </Link>
        </div>

        {children}
      </div>
    </div>
  );
}

export default AuthCard;
