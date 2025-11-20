import React from 'react';
import { Link } from 'react-router-dom';

function AuthCard({ active = 'register', children }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-8">
        <h1 className="text-center text-2xl font-semibold bg-white text-black">Welcome to AccessiPlay</h1>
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
