// File: `accessiblegameswebsite.client/src/components/ui/GameCard.jsx`
import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';
import { IoHeartDislikeOutline, IoHeart } from "react-icons/io5";

export async function populateGameData() {
    try {
        const response = await fetch('http://localhost:5290/api/games');
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        return Array.isArray(data) ? data : [];
    } catch (err) {
        console.error('populateGameData error:', err);
        return [];
    }
}

const accessibilityLabels = new Map([
    [1, 'Hearing Impairment'],
    [2, 'Dexterity Impairment'],
    [3, 'Visual Impairment'],
    [4, 'Cognitive Impairment'],
    [5, 'Speech Impairment']
]);

const categoryLabels = new Map([
    [1, 'Action'],
    [2, 'Adventure'],
    [3, 'RPG'],
    [4, 'Simulation'],
    [5, 'Strategy'],
    [6, 'Sports']
]);

function mapAccessibilities(ids) {
    if (ids == null) return '';
    const arr = Array.isArray(ids) ? ids : [ids];
    return arr
        .map(id => accessibilityLabels.get(Number(id)))
        .filter(Boolean)
        .join(', ');
}

function mapCategories(ids) {
    if (ids == null) return '';
    const arr = Array.isArray(ids) ? ids : [ids];
    return arr
        .map(id => categoryLabels.get(Number(id)))
        .filter(Boolean)
        .join(', ');
}

function formatDateIfPossible(value) {
    if (!value) return '';
    try {
        const d = new Date(value);
        if (Number.isNaN(d.getTime())) return String(value);
        return d.toLocaleDateString();
    } catch {
        return String(value);
    }
}

export default function GameCard({ game, index = 0, imageUrls = null, isFavourite = false, onToggleFavourite }) {
    if (!game) return null;

    const id = game.gameId ?? game.id;
    const title = game.title ?? game.gameName ?? 'Untitled';
    const thumbnail = game.thumbnail ?? null;

    // Determine image source:
    // priority: imageUrls prop (array or string) -> game.thumbnail (array or string) -> null
    let imageSource = null;
    if (Array.isArray(imageUrls) && imageUrls.length) {
        imageSource = imageUrls[0];
    } else if (typeof imageUrls === 'string' && imageUrls) {
        imageSource = imageUrls;
    } else if (Array.isArray(thumbnail) && thumbnail.length) {
        imageSource = thumbnail[0];
    } else if (typeof thumbnail === 'string' && thumbnail) {
        imageSource = thumbnail;
    }

    const categoryText = game.genre ?? mapCategories(game.categoryId);
    const accessibilityText = mapAccessibilities(game.accessibilitiesIds);

    const releaseRaw = game.releaseDate ?? game.released ?? game.release ?? null;
    const releaseText = formatDateIfPossible(releaseRaw);

    return (
        <article
            className="relative bg-gray-900 text-white rounded-lg overflow-hidden shadow-sm flex flex-col transform transition-all duration-200 ease-out hover:scale-105 hover:shadow-xl hover:shadow-indigo-600/30 hover:ring-2 hover:ring-indigo-500/25 hover:z-10"
            role="article"
            aria-labelledby={`game-title-${id}`}
            style={{ willChange: 'transform, box-shadow' }}
        >
            {onToggleFavourite && (
                <button
                    onClick={(e) => {
                        // prevent the surrounding link navigation when toggling favourite
                        e.preventDefault();
                        e.stopPropagation();
                        onToggleFavourite(id);
                    }}
                    className="absolute top-2 right-2 z-10 w-12! h-12! p-0! flex items-center justify-center rounded-full! bg-black/40 hover:bg-black/60 transition"
                    aria-label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
                >
                    {isFavourite ? (
                        <IoHeart size={22} className="text-red-500" />
                    ) : (
                        <IoHeartDislikeOutline size={22} className="text-white" />
                    )}
                </button>
            )}

            <Link to={`/game/${id}`} state={{game}} className="block">
                <div className="h-40 sm:h-48 w-full overflow-hidden bg-gray-800">
                    {imageSource ? (
                        <img
                            src={imageSource}
                            alt={`${title} image`}
                            className="w-full h-full object-cover"
                            draggable="false"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                            No image
                        </div>
                    )}
                </div>

                <div className="p-3 flex-1 flex flex-col">
                    <h3 id={`game-title-${id}`} className="text-lg font-semibold truncate">
                        {title}
                    </h3>

                    {(game.genre || game.categoryId) && (
                        <p className="text-sm text-gray-300 mt-1">
                            {game.genre ?? mapCategories(game.categoryId)}
                        </p>
                    )}

                    {releaseText && (
                        <p className="text-sm text-gray-400 mt-1">
                            Released: {releaseText}
                        </p>
                    )}

                    {game.description && (
                        <p className="text-sm text-gray-400 mt-2 line-clamp-3 text-left">
                            {game.description}
                        </p>
                    )}

                    <div className="mt-3 flex items-center gap-2">
                        <FaStar className="text-yellow-400" aria-hidden="true" />
                        <span className="text-sm text-gray-200" aria-hidden="true">
                            Stars go here
                        </span>
                        <span className="text-sm text-gray-400 ml-2" aria-hidden="true">
                            Review count goes here
                        </span>
                    </div>

                    {(categoryText || accessibilityText) && (
                        <div className="mt-auto space-y-1">
                            {categoryText && (
                                <span className="inline-block text-xs bg-white/10 text-gray-200 px-2 py-1 rounded-full">
                                    {categoryText}
                                </span>
                            )}
                            {accessibilityText && (
                                <span className="inline-block text-xs bg-white/5 text-gray-300 px-2 py-1 rounded-full">
                                    {accessibilityText}
                                </span>
                            )}
                        </div>
                    )}
                </div>
            </Link>
        </article>
    );
}
