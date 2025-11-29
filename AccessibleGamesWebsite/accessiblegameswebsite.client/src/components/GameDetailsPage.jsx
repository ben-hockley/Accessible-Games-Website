import React from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import GameReviewsContainer from "@/components/ui/ReviewsContainer.jsx";

function toEmbedUrl(raw) {
    if (!raw) return null;
    if (raw.includes("youtube.com/watch?v=")) raw =  raw.replace("watch?v=", "embed/");
    if (raw.includes("youtu.be/")) raw = raw.replace("youtu.be/", "www.youtube.com/embed/");

    // If captions are not enabled, add them.
    if (!(raw.includes("cc_load_policy=1"))) raw += "?cc_load_policy=1";

    return raw;
}

export default function GameDetailsPage({ dark }) {
    const { id } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const game = location.state?.game;

    const gamePanelBg = dark ? "bg-[#2A364B]" : "bg-gray-100";
    const otherPanelBg = dark ? "bg-black" : "bg-gray-100";
    const text = dark ? "text-white" : "text-gray-900";
    const backBtnOverrides = dark ? "!bg-transparent !text-white" : "!bg-transparent !text-gray-900";

    const categoryLabels = new Map([
        [1, 'Action'],
        [2, 'Adventure'],
        [3, 'RPG'],
        [4, 'Simulation'],
        [5, 'Strategy'],
        [6, 'Sports']
    ]);

    const rawTrailer = game?.trailer ?? game?.trailerUrl ?? game?.trailer_link ?? null;
    const embedUrl = toEmbedUrl(rawTrailer);
    
    return (
        <div className="w-full flex justify-center px-4 pt-20 pb-5">
            <div className={`w-full ${text} space-y-6`}>

                <div className="flex justify-start">
                    <button
                        onClick={() => navigate(-1)}
                        className={`${backBtnOverrides} px-4 py-2 rounded-lg hover:opacity-90 transition font-medium`}
                    >
                        ← Back
                    </button>
                </div>

                {!game ? (
                    <p className="text-left">No game data passed. Game ID: {id}</p>
                ) : (
                    <>
                        <div className={`flex w-[98%] items-start gap-6 ${gamePanelBg} p-6 rounded-xl shadow-md`}>
                            {game.thumbnail && (
                                <img
                                    src={game.thumbnail}
                                    alt={`${game.gameName} thumbnail`}
                                    className="w-72 h-72 object-cover rounded-lg shrink-0"
                                />
                            )}

                            <div className="flex-1 space-y-3 text-left">
                                <h2 className="text-3xl font-semibold">{game.gameName}</h2>
                                {game.author && (
                                    <p className="text-lg"><strong>Author:</strong> {game.author}</p>
                                )}
                                <div className="space-y-1">
                                    {game.rating && <p><strong>Rating:</strong> {game.rating}</p>}
                                    {game.reviewCount && <p><strong>Reviews:</strong> {game.reviewCount}</p>}
                                    <p>Released {game.releaseDate}</p>
                                </div>
                                <p className="leading-relaxed">
                                    {game.description}
                                </p>
                                {Array.isArray(game.categoryId) && (
                                    <div>
                                        <strong>Categories</strong>
                                        <div className="mt-1 flex flex-wrap gap-x-4">
                                            {game.categoryId.map(catId => (
                                                <span
                                                    key={catId}
                                                    className="bg-gray-700 text-white px-2 py-1 rounded-md text-sm"
                                                >
                                                    {categoryLabels.get(catId) ?? `Category ${catId}`}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                            </div>
                        </div>

                        {/* Trailer Panel — now correctly stacked below */}
                        <div className={`flex flex-col w-[98%] ${otherPanelBg} p-6 rounded-xl shadow-md text-left`}>
                            <h3 className="text-2xl font-semibold mb-4">Trailer</h3>

                            {embedUrl ? (
                                <div className="relative w-full pb-[56.25%] rounded-lg overflow-hidden">
                                    <iframe
                                        className="absolute top-0 left-0 w-full h-full"
                                        src={embedUrl}
                                        title={`${game.gameName} trailer`}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    />
                                </div>
                            ) : (
                                <p className="opacity-70">No trailer available.</p>
                            )}
                        </div>

                        {/* Accessibility Features Panel */}
                        <div className={`flex flex-col w-[98%] ${otherPanelBg} p-6 rounded-xl shadow-md text-left`}>
                            <h3 className="text-2xl font-semibold mb-4">Accessibility Features</h3>
                            <p className="mb-3">This game supports the following accessibility features:</p>

                            {Array.isArray(game.accessibilities) && game.accessibilities.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {game.accessibilities.map(a => (
                                        <div
                                            key={a.accessibilityId}
                                            className="bg-blue-600 text-white p-3 rounded-xl"
                                        >
                                            {/* Title */}
                                            <span className="font-semibold text-sm block">
                                                {a.accessibilityTitle}
                                            </span>

                                            {/* Description under title */}
                                            <p className="text-xs opacity-90 mt-1 leading-snug">
                                                {a.accessibilityDescription}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="opacity-70">No accessibility features listed.</p>
                            )}
                        </div>

                        <GameReviewsContainer dark={dark} gameId={id} />
                        
                    </>
                )}
            </div>
        </div>
    );
}
