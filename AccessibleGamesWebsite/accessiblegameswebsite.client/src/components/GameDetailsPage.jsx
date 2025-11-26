import React from "react";
import { useParams, useLocation } from "react-router-dom";

export default function GameDetailsPage() {
    const { id } = useParams();
    const location = useLocation();
    const game = location.state?.game;

    return (
        <div className="p-10 pt-20 text-white">
            <h1 className="text-3xl font-bold mb-4">Game Details Page</h1>

            {!game ? (
                <p>No game data passed. Game ID: {id}</p>
            ) : (
                <div className="space-y-4">
                    <h2 className="text-2xl font-semibold">{game.gameName}</h2>

                    {game.thumbnail && (
                        <img
                            src={game.thumbnail}
                            alt={`${game.gameName} thumbnail`}
                            className="w-64 h-64 object-cover rounded-lg my-4"
                        />
                    )}

                    <p><strong>Description:</strong> {game.description}</p>

                    <p><strong>Release Date:</strong> {game.releaseDate}</p>

                    {Array.isArray(game.categoryId) && (
                        <p><strong>Categories:</strong> {game.categoryId.join(", ")}</p>
                    )}

                    {Array.isArray(game.accessibilitiesIds) && (
                        <p><strong>Accessibilities:</strong> {game.accessibilitiesIds.join(", ")}</p>
                    )}
                </div>
            )}
        </div>
    );
}
