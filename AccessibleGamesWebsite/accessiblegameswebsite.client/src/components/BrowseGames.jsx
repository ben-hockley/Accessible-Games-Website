import React, { useState, useEffect, useRef } from 'react';
import GameCard, { populateGameData } from './ui/GameCard';
import { useAuth } from "@/components/AuthenticationProvider.jsx";
import { useFavourites } from "@/hooks/useFavourites.js";
import { FaMicrophone } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import { IoIosArrowUp, IoIosArrowDown } from "react-icons/io";
import LoginModal from "@/components/LoginModal.jsx";
import useVoiceAssistant from '../hooks/useVoiceAssistant';
import { useNavigate, useLocation } from 'react-router-dom';

function BrowseGames({ initialGames = [], dark }) {
    const { token, isLoggedIn } = useAuth(); 
    const loggedRef = useRef(false);

    const [games, setGames] = useState(initialGames);
    const { favourites, handleToggleFavourite } = useFavourites([], token, isLoggedIn);

    const [accessOpen, setAccessOpen] = useState(true);
    const [genresOpen, setGenresOpen] = useState(true);
    const [showLoginModal, setShowLoginModal] = useState(false);

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedAccessibilities, setSelectedAccessibilities] = useState([]);
    const [selectedGenres, setSelectedGenres] = useState([]);

    const navigate = useNavigate();
    const location = useLocation();

    const onToggleFavourite = (gameId) => {
        if (!isLoggedIn) {
            setShowLoginModal(true);
            return;
        }
        handleToggleFavourite(gameId);
    };

    useEffect(() => {
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, []);

    useEffect(() => {
        let mounted = true;
        (async () => {
            const data = await populateGameData();
            if (mounted) setGames(data.length ? data : initialGames);
            if (!loggedRef.current) {
                if (typeof process !== 'undefined' && process.env && process.env.NODE_ENV !== 'test') {
                    // only log during development, avoid noisy test output
                    // eslint-disable-next-line no-console
                    console.log(data);
                }
                loggedRef.current = true;
            }
        })();
        return () => { mounted = false; };
    }, []);

    useEffect(() => {
    if (location.pathname === "/browse") {
        (async () => {
            const data = await populateGameData();

            console.log(
                "%c[BROWSE] Loaded games after navigation:",
                "color: cyan; font-weight: bold;",
                data
            );

            setGames(data.length ? data : initialGames);
        })();
    }
}, [location.pathname]);
useEffect(() => {
    console.log(
        "%c[BROWSE] games state updated:",
        "color: yellow; font-weight: bold;",
        games
    );
}, [games]);

    function getTitle(g) {
        return String(g.gameName);
    }

    // Sort the games alphabetically A-Z / Z-A
    function sortAlphabetical(list, desc = false) {
        const sorted = [...list].sort((a, b) => {
            const A = getTitle(a).toUpperCase();
            const B = getTitle(b).toUpperCase();
            if (A < B) return -1;
            if (A > B) return 1;
            return 0;
        });
        return desc ? sorted.reverse() : sorted;
    }
    
    // Get the release time as a timestamp => Use this to sort the games by release date
    function getReleaseTime(game) {
        if (!game) return 0;
        const val = game.releaseDate ?? game.released ?? game.release ?? null;
        if (!val) return 0;
        try {
            const d = new Date(val);
            const t = d.getTime();
            return Number.isFinite(t) && !Number.isNaN(t) ? t : 0;
        } catch {
            return 0;
        }
    }

    async function handleSort(option) {
        if (!Array.isArray(games)) return;
        let sorted = [...games];

        // helper to safely get id for a game
        const getId = (g) => g?.gameId ?? g?.id ?? null;

        // compute averages in parallel, but tolerate failures per-game
        const computeAverages = async (list) => {
            const results = await Promise.all(list.map(async (g) => {
                const id = getId(g);
                if (!id) return { game: g, avg: 0, count: 0 };
                try {
                    const res = await fetch(`/api/reviews?gameId=${encodeURIComponent(id)}`);
                    if (!res.ok) return { game: g, avg: 0, count: 0 };
                    const data = await res.json();
                    const gameReviews = Array.isArray(data) ? data.filter(r => String(r.gameId ?? r.gameId) === String(id)) : [];
                    const ratings = gameReviews.map(r => Number(r.rating) || 0).filter(n => n >= 0);
                    const count = ratings.length;
                    const avg = count > 0 ? Math.round((ratings.reduce((a, b) => a + b, 0) / count) * 10) / 10 : 0;
                    return { game: g, avg, count };
                } catch {
                    return { game: g, avg: 0, count: 0 };
                }
            }));
            return results;
        };

        switch (option) {
            case 'az':
                sorted = sortAlphabetical(games, false);
                break;
            case 'za':
                sorted = sortAlphabetical(games, true);
                break;
            case 'newest':
                sorted = [...games].sort((a, b) => getReleaseTime(b) - getReleaseTime(a));
                break;
            case 'oldest':
                sorted = [...games].sort((a, b) => getReleaseTime(a) - getReleaseTime(b));
                break;
            case 'rating-desc': {
                const withAvg = await computeAverages(games);
                withAvg.sort((a, b) => (b.avg ?? 0) - (a.avg ?? 0));
                sorted = withAvg.map(x => x.game);
                break;
            }
            case 'rating-asc': {
                const withAvg = await computeAverages(games);
                withAvg.sort((a, b) => (a.avg ?? 0) - (b.avg ?? 0));
                sorted = withAvg.map(x => x.game);
                break;
            }
            default:
                sorted = [...games];
        }
        setGames(sorted);
    }
    const accessibilityOptions = [
        { id: 1, label: 'Hearing Impairment' },
        { id: 2, label: 'Dexterity Impairment' },
        { id: 3, label: 'Visual Impairment' },
        { id: 4, label: 'Cognitive Impairment' },
        { id: 5, label: 'Speech Impairment' }
    ];

    const genres = [
        { id: 1, label: 'Action' },
        { id: 2, label: 'Adventure' },
        { id: 3, label: 'RPG' },
        { id: 4, label: 'Simulation' },
        { id: 5, label: 'Strategy' },
        { id: 6, label: 'Sports' },
        { id: 7, label: 'Exploration' },
        { id: 8, label: 'Memory' },
        { id: 9, label: 'Music' },
        { id: 10, label: 'Puzzle' },
        { id: 11, label: 'Racing' },
        { id: 12, label: 'Rhythm' },
        { id: 13, label: 'Story' },
        { id: 14, label: 'Turn-Based' },
        { id: 15, label: 'Word' }
    ];

    const genreMap = Object.fromEntries(
        genres.map(genre => [genre.label.toLowerCase(), genre.id])
    );

    const accessibilityMap = Object.fromEntries(
        accessibilityOptions.map(opt => [opt.label.toLowerCase(), opt.id])
    );

    function getGenreTextFromGame(game) {
        if (!game) return '';
        if (game.genre) return String(game.genre);
        const ids = Array.isArray(game.categoryId) ? game.categoryId : [game.categoryId];
        return ids
            .map(id => {
                const g = genres.find(x => Number(x.id) === Number(id));
                return g ? g.label : '';
            })
            .filter(Boolean)
            .join(' ');
    }

    const filteredGames = (Array.isArray(games) ? games : []).filter(game => {
        const gameAccess = Array.isArray(game.accessibilitiesIds) ? game.accessibilitiesIds : [game.accessibilitiesIds];
        const gameGenres = Array.isArray(game.categoryId) ? game.categoryId : [game.categoryId];
        const matchesAccess = selectedAccessibilities.length === 0 || selectedAccessibilities.every(id => gameAccess.includes(id));
        const matchesGenres = selectedGenres.length === 0 || selectedGenres.every(id => gameGenres.includes(id));
        
        if (!searchQuery || !searchQuery.trim()) {
            return matchesAccess && matchesGenres;
        }

        const q = searchQuery.trim().toLowerCase();
        const title = String(game.gameName ?? game.title ?? '').toLowerCase();
        const desc = String(game.description ?? '').toLowerCase();
        const genreText = String(getGenreTextFromGame(game)).toLowerCase();

        const matchesSearch = title.includes(q) || desc.includes(q) || genreText.includes(q);

        return matchesAccess && matchesGenres && matchesSearch;
    });

   
   

    const voice = useVoiceAssistant(games.length > 0, {
        setSelectedAccessibilities,
        setSelectedGenres,
        genreMap,
        accessibilityMap,
        games,  
        navigate,
        enableGameCommands: games.length > 0
    });

    return (
        <div className="BrowseBody pt-20 mx-0 px-0 min-h-screen overflow-x-hidden">
            <p className="text-2xl font-semibold mb-2">Discover Accessible Mobile Games</p>
            <p className="text-gray-400 mb-4">Find mobile games designed with accessibility in mind. Filter by your needs and discover <br/>games that work for you.</p>

            <div className="flex flex-col md:flex-row items-start justify-start w-full gap-6">
                <aside className="FiltersBox flex-none w-full md:w-[280px] min-w-[220px] sticky top-20 left-0 bg-gray-800 text-white backdrop-blur-sm border border-white/10 p-4 rounded-lg shadow-sm">
                    <h3 className="text-white font-semibold mb-3 text-left text-xl">Filters</h3>

                    <div className="flex items-center justify-between mb-2">
                        <h4 className="text-white font-semibold">Accessibility Features</h4>
                        <button type="button" onClick={() => setAccessOpen(prev => !prev)} aria-expanded={accessOpen} aria-controls="accessibility-section" className="p-1 rounded hover:bg-gray-700">
                            {accessOpen ? (
                                <IoIosArrowUp className="h-4 w-4 text-gray-300 transition-transform duration-200" aria-hidden="true" />
                            ) : (
                                <IoIosArrowDown className="h-4 w-4 text-gray-300 transition-transform duration-200" aria-hidden="true" />
                            )}
                        </button>
                    </div>

                    <div id="accessibility-section" className={`${accessOpen ? 'block' : 'hidden'} mb-4 space-y-2`}>
                        {accessibilityOptions.map(opt => (
                            <label key={opt.id} className="flex items-center">
                                <input
                                    type="checkbox"
                                    value={opt.id}
                                    checked={selectedAccessibilities.includes(opt.id)}
                                    onChange={(e) => {
                                        const id = Number(e.target.value);
                                        setSelectedAccessibilities(prev =>
                                            e.target.checked ? [...prev,id] : prev.filter(x=> x !== id)
                                        );
                                    }}
                                    className="h-5 w-5 sm:h-6 sm:w-6 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded mr-3"
                                />
                                <span className="text-base sm:text-lg text-gray-300 leading-snug">
                                    {opt.label}
                                </span>
                            </label>
                        ))}
                    </div>

                    <div className="flex items-center justify-between mb-2">
                        <h4 className="text-white font-semibold">Genres</h4>
                        <button type="button" onClick={() => setGenresOpen(prev => !prev)} aria-expanded={genresOpen} aria-controls="genres-section" className="p-1 rounded hover:bg-gray-700"
                        >
                            {genresOpen ? (
                                <IoIosArrowUp className="h-4 w-4 text-gray-300 transition-transform duration-200" aria-hidden="true" />
                            ) : (
                                <IoIosArrowDown className="h-4 w-4 text-gray-300 transition-transform duration-200" aria-hidden="true" />
                            )}
                        </button>
                    </div>

                    <div id="genres-section" className={`${genresOpen ? 'block' : 'hidden'} mb-4 space-y-2`}>
                        {genres.map(genre => ( <label key={genre.id} className="flex items-center">
                                <input
                                    type="checkbox"
                                    value={genre.id}
                                    checked={selectedGenres.includes(genre.id)}
                                    onChange={(e) => {const id = Number(e.target.value);
                                        setSelectedGenres(prev => e.target.checked ? [...prev, id] : prev.filter(x => x !== id)
                                        );
                                    }}
                                    className="h-5 w-5 sm:h-6 sm:w-6 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded mr-3"
                                />
                                <span className="text-base sm:text-lg text-gray-300 leading-snug">
                    {genre.label}
                    </span>
                            </label>
                        ))}
                    </div>
                </aside>

                <main className="w-full md:flex-1 flex flex-col items-stretch">
                    <div className="w-full flex items-center justify-between gap-4 mb-6">
                        <div className="SearchBarMicButton flex-1 bg-white/70 dark:bg-white/10 backdrop-blur-sm border border-white/20 dark:border-white/5 py-2 px-3 rounded-full shadow-sm flex items-center">
                            <CiSearch className="text-gray-400 dark:text-gray-300 mr-3" />
                            <input
                                type="text"
                                placeholder="Search Games..."
                                aria-label="Search games"
                                className="flex-1 bg-transparent text-sm text-gray-800 dark:text-white placeholder-gray-400 outline-none px-2 py-1"
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                            />
                            <button
                                className="ml-2 p-1.5 rounded-full bg-white/20 hover:bg-white/30 dark:bg-gray-700 dark:hover:bg-gray-600 flex items-center justify-center"
                                onClick={() => {
                                    if (searchQuery) setSearchQuery('');
                                }}
                                aria-label="Clear search"
                            >
                                <FaMicrophone />
                            </button>
                        </div>

                        <div className="SortByFilter w-auto bg-gray-800 text-white p-3 rounded-lg flex items-center gap-3">
                            <label htmlFor="sort-select" className="sr-only">Sort by</label>
                            <span className="hidden md:inline-block text-sm font-medium">Sort</span>
                            <select id="sort-select" defaultValue="az" onChange={e => handleSort(e.target.value)} className="ml-1 rounded-md bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm py-1 px-2 focus:outline-none" aria-label="Sort games">
                                <option value="az" className="text-black" >A - Z</option>
                                <option value="za" className="text-black">Z - A</option>
                                <option value="newest" className="text-black">Newest</option>
                                <option value="oldest" className="text-black">Oldest</option>
                                <option value="rating-desc" className="text-black">Highest rating</option>
                                <option value="rating-asc" className="text-black">Lowest rating</option>
                            </select>
                        </div>
                    </div>



                    <section className="w-full">
                        <h2 className="text-xl font-semibold mb-4">Results</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {Array.isArray(filteredGames) && filteredGames.length > 0 ?
                                filteredGames.map((game, idx) => (
                                    <GameCard
                                        key={game?.gameId ?? idx}
                                        game={game}
                                        imageUrls={game.imageUrls ?? game.imageURLs ?? game.thumbnail ?? null}
                                        isFavourite={favourites.some(f => f.gameId === game.gameId)}
                                        onToggleFavourite={onToggleFavourite}
                                    />

                                )) : (
                                    <p className="text-gray-400">No games found.</p>
                                )}
                        </div>
                        <LoginModal show={showLoginModal}
                                    onClose={() => setShowLoginModal(false)}
                                    dark={dark}/>
                    </section>
                </main>
            </div>
        </div>
    );
}

export default BrowseGames;
