import { useState, useEffect } from "react";

export const useFavourites = (initialFavourites = [], token, isLoggedIn) => {
    const [favourites, setFavourites] = useState(initialFavourites);

    // Fetch favourites on login
    useEffect(() => {
        if (!isLoggedIn) return;

        const fetchFavourites = async () => {
            try {
                const response = await fetch("http://localhost:5290/api/favourites", {
                    headers: { "Authorization": `Bearer ${token}` }
                });
                if (response.ok) {
                    const data = await response.json();
                    setFavourites(data);
                } else {
                    console.error("Failed to fetch favourites:", response.status);
                }
            } catch (err) {
                console.error("Error fetching favourites:", err);
            }
        };

        fetchFavourites();
    }, [isLoggedIn, token]);

    const handleToggleFavourite = async (gameId) => {
        if (!isLoggedIn) {
            alert("You must be logged in to favourite games.");
            return;
        }

        const isFav = favourites.some(f => f.gameId === gameId);

        try {
            if (isFav) {
                await fetch(`http://localhost:5290/api/favourites/${gameId}`, {
                    method: "DELETE",
                    headers: { "Authorization": `Bearer ${token}` }
                });
                setFavourites(prev => prev.filter(f => f.gameId !== gameId));
            } else {
                await fetch(`http://localhost:5290/api/favourites`, {
                    method: "POST",
                    headers: {
                        "Authorization": `Bearer ${token}`,
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ gameId })
                });
                setFavourites(prev => [...prev, { gameId }]);
            }
        } catch (err) {
            console.error("Error toggling favourite:", err);
        }
    };

    return { favourites, handleToggleFavourite };
};
