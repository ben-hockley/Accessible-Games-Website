import React, { useState, useEffect } from 'react';
import { BiHeart } from 'react-icons/bi';
import { useAuth } from "@/components/AuthenticationProvider.jsx";
import GameCard, { populateGameData } from './ui/GameCard.jsx';
import { useFavourites } from "@/hooks/useFavourites.js";

function FavouritesPage() {
    const { token, isLoggedIn } = useAuth();
    const { favourites, handleToggleFavourite } = useFavourites([], token, isLoggedIn);
    const [games, setGames] = useState([]);

    // Fetch all games on mount
    useEffect(() => {
        let mounted = true;
        (async () => {
            const data = await populateGameData();
            if (mounted) setGames(data);
        })();
        return () => { mounted = false; };
    }, []);


    // If User is not logged in, do not show favourite games and prompt user to log in
    if (!isLoggedIn) {
        return <p className="p-20">Please log in to see your favourite games.</p>;
    }

    // Filter games to only favourites
    const favouriteGames = games.filter(game =>
        favourites.some(f => f.gameId === game.gameId)
    );

    return (
        <div className="FavouritesPage pt-20 px-4 min-h-screen text-left">
            <div className="flex items-center gap-2">
                <BiHeart className="text-red-500" size={35} />
                <h3 className="text-lg font-normal">My Favourites</h3>
            </div>

            {/* Show the user's number of favourited games */}
            <p className="mt-1 text-sm text-gray-600">
                You have {favourites.length} favourite games
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                {/* If the user has 1+ favourite games, display their game cards here. */}
                {favouriteGames.length > 0 ? favouriteGames.map((game, idx) => (
                    <GameCard
                        key={game?.gameId ?? idx}
                        game={game}
                        isFavourite={true} // All here are favourites
                        onToggleFavourite={handleToggleFavourite}
                    />
                )) : (
                    /* If no favourite games, show message */
                    <p className="text-gray-400">No favourite games found.</p>
                )}
            </div>
        </div>
    );
}

export default FavouritesPage;
