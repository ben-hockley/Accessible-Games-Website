import React, { useEffect, useState } from 'react';
import { BiHeart } from 'react-icons/bi';
import { useAuth } from "@/components/AuthenticationProvider.jsx";
import GameCard from './ui/GameCard.jsx';

function FavouritesPage() {
    const [favourites, setFavourites] = useState([]);
    const { token, isLoggedIn } = useAuth();

    useEffect(() => {
        if (!isLoggedIn) return;

        const fetchFavourites = async () => {
            try {
                const response = await fetch('http://localhost:5290/api/favourites', {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });

                if (!response.ok) throw new Error('Network response was not ok');

                const data = await response.json();
                setFavourites(Array.isArray(data) ? data : []);
            } catch (err) {
                console.error("Error fetching favourites:", err);
            }
        };

        fetchFavourites();
    }, [isLoggedIn, token]);

    if (!isLoggedIn) {
        return <p className="p-4">Please log in to see your favourite games.</p>;
    }

    return (
        <div className="FavouritesPage pt-20 px-4 min-h-screen text-left">
            <div className="flex items-center gap-2">
                <BiHeart className="text-red-500" size={35} />
                <h3 className="text-lg font-normal">My Favourites</h3>
            </div>

            <p className="mt-1 text-sm text-gray-600">
                You have {favourites.length} favourite games
            </p>

            {/* Use same grid styling as the Games list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                {favourites.map(fav => (
                    <GameCard key={fav.favouriteId} game={fav.game} />
                ))}
            </div>
        </div>
    );
}

export default FavouritesPage;
