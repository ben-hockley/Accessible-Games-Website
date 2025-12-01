import React, { useEffect, useState } from 'react';
import { useAuth } from './AuthenticationProvider.jsx';
import { useNavigate } from 'react-router-dom';
import { BiUser, BiUpload, BiStar, BiHeart } from 'react-icons/bi';
import { useFavourites } from '@/hooks/useFavourites.js';

export default function ProfilePage() {
  const { user, logout, token, isLoggedIn } = useAuth();
  const { favourites } = useFavourites([], token, isLoggedIn);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  //const memberSince = new Date().toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' });
  const [reviewsCount, setReviewsCount] = useState(null);

  // fetch user reviews (same approach as UserReviewContainer)
  useEffect(() => {
    if (!token) return;

    let mounted = true;

    (async () => {
      try {
        const res = await fetch(`/api/reviews/user`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token ?? ''}`,
          },
        });

        if (!mounted) return;

        if (!res.ok) {
          setReviewsCount(0);
          return;
        }

        const data = await res.json();
        setReviewsCount(Array.isArray(data) ? data.length : 0);
      } catch (err) {
        if (mounted) setReviewsCount(0);
      }
    })();

    return () => { mounted = false; };
  }, [token]);

  const usernameValue = user?.username && !String(user.username).includes('@') ? user.username : '';
  const emailValue = user?.email ?? (user?.username && String(user.username).includes('@') ? user.username : '');

  return (
    <div className="min-h-screen pt-24 px-6 md:px-12 lg:px-24">
      <div className="max-w -7xl mx-auto mb-8">
        <h2>Sorry, you are unable to edit your profile as of now, coming soon!</h2>
      </div>
      <div className="max-w-5xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold flex items-center gap-3"><BiUser className="w-6 h-6" /> My Profile</h1>
          <p className="text-sm text-slate-400 text-left my-2">Manage your profile information and preferences</p>
        </div>

        <div className="bg-slate-900 border border-slate-700 rounded-xl p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left column: avatar + upload */}
            <div className="flex flex-col items-start gap-4">
              <div className="w-28 h-28 rounded-full bg-slate-800 flex items-center justify-center text-3xl text-white">
                {user?.username ? user.username.charAt(0).toUpperCase() : 'B'}
              </div>

              
              <div className="flex gap-3">
                {/* Uncomment this when Upload Picture functionality is implemented
                <button className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 border border-slate-700 rounded-md text-sm text-white hover:bg-slate-800/90">
                  <BiUpload className="w-4 h-4" />
                  Upload Picture
                </button>
                */}

                <button onClick={handleLogout} className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 border border-red-700 rounded-md text-sm text-white hover:bg-red-700">
                  Logout
                </button>
              </div>

              {/* Uncomment this when upload picture functionality is implemented
              <div className="text-xs text-slate-400">Recommended: Square image, at least 200x200 pixels</div>
               */}
            </div>
            

            {/* Right column: details */}
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-start">
                <div className="w-1/2">
                {/* Pull the Username here if exists */}

                {/* Uncomment this when Username is added to authentication
                  <div className="text-xs text-slate-400">Username</div>
                  <input type="text" value={usernameValue} readOnly className="mt-1 w-full bg-slate-800 border border-slate-700 text-white rounded px-3 py-2" />
                  */}
                </div>

                <div className="w-1/2 justify-between">
                  <div className="text-xs text-slate-400">Email</div>
                  <input type="text" value={emailValue} readOnly className="mt-1 w-full bg-slate-800 border border-slate-700 text-white rounded px-3 py-2"
                  title="Email Address"/>
                </div>
              </div>

              
              <div className="flex gap-6 justify-evenly">
                {
                <div>
                  <div className="text-xs text-slate-400">Favourites</div>
                  {/* Pull the number of user favourites here */}
                  <a href="/favourites"><div className="mt-1 flex items-center gap-2 text-white"><BiHeart className="text-red-400" /> {Array.isArray(favourites) ? `${favourites.length} favourites` : '0 favourites'}</div></a>
                </div>
                }

                <div>
                  <div className="text-xs text-slate-400">Total Reviews</div>
                  {/* Pull the number of user reviews here */}
                  <a href="/myReviews"><div className="mt-1 flex items-center gap-2 text-white"><BiStar className="text-yellow-400" /> {reviewsCount === null ? '— reviews' : `${reviewsCount} reviews`}</div></a>
                </div>
              </div>

              {/* Uncomment this when Edit profile functionality is implemented
              <div className="flex justify-end">
                
                <button className="text-sm text-sky-400">Edit</button>
              </div>
               */}
            </div>
          </div>

          {/* Uncomment this when About Me functionality is implemented
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold text-white">About Me</div>
              <button className="text-sm text-sky-400">Edit</button>
            </div>

            <div className="mt-3 bg-slate-800 rounded-md p-4 text-slate-300 min-h-[120px]">
              No description yet. Click Edit to add one.
            </div>
          </div>
           */}
        </div>

        
      </div>
    </div>
  );
}
