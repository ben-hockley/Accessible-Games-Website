import React from 'react';
import { useAuth } from './AuthenticationProvider.jsx';
import { useNavigate } from 'react-router-dom';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <div className="min-h-screen pt-24 px-4">
      <h1>Profile Page</h1>
      <p className="mt-4">Logged in as: {user?.username}</p>
      <div className="mt-6">
        <button onClick={handleLogout} className="px-4 py-2 bg-red-600 text-white rounded">Logout</button>
      </div>
    </div>
  );
}
