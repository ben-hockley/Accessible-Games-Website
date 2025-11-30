import GameReview, { UserReview } from "./Review";
import ReviewForm from "./ReviewForm";
import { useState, useEffect, useRef } from "react";
import { useAuth } from "../AuthenticationProvider";
import EditReviewModal from "./EditReviewModal";
import useVoiceAssistant from "../../hooks/useVoiceAssistant";
import { useNavigate } from "react-router-dom";

const REAL_GAMES_API = "http://localhost:5290/api/games";

function GameReviewsContainer({ dark, gameId }) {

    const { token } = useAuth();
    const [gameReviews, setGameReviews] = useState([]);

    // Voice controls for the review form
    const focusReviewBox = useRef(null);
    const setReviewRating = useRef(null);
    const setVoiceReviewText = useRef(null);
    const submitReview = useRef(null);
    const clearReview = useRef(null);

    // hook allowing voice control
    useVoiceAssistant(true,{
        focusReviewBox,
        setReviewRating,
        setVoiceReviewText,
        submitReview,
        clearReview
    });

    // Edit modal state
    const [editingReview, setEditingReview] = useState(null);
    const [editDescription, setEditDescription] = useState("");
    const [editRating, setEditRating] = useState(1);

    const containerBg = dark ? "bg-black text-white" : "bg-white text-gray-900";
    const borderClass = dark ? "border-gray-700" : "border-gray-300";

    async function fetchReviews() {
        try {
            const response = await fetch(`/api/reviews/game/${gameId}`);
            if (!response.ok) throw new Error("Failed to fetch reviews");

            const data = await response.json();
            setGameReviews(data);
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        fetchReviews();
    }, [gameId]);

    async function handleUpdateReview() {
        if (!editingReview) return;

        try {
            await fetch(`/api/reviews/${editingReview.reviewId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    reviewId: editingReview.reviewId,
                    reviewDate: new Date().toISOString().split("T")[0],
                    gameId: gameId,
                    description: editDescription,
                    rating: editRating,
                }),
            });

            window.location.reload();
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <>
            <div
                className={`mb-6 flex flex-col gap-6 rounded-xl border 
                ${containerBg} 
                ${borderClass}`}>
                <div className="grid auto-rows-min grid-rows-[auto-auto] items-start gap-1.5 px-6 pt-6">
                    <h2 className="text-left">Reviews & Ratings</h2>
                </div>

                <div className="px-6 pb-6">
                    <ReviewForm 
                        dark={dark} 
                        gameId={gameId}
                        voiceControls={{
                            focusReviewBox,
                            setReviewRating,
                            setVoiceReviewText,
                            submitReview,
                            clearReview
                        }}
                    />

                    {gameReviews.map((gameReview) => (
                        <GameReview
                            key={gameReview.reviewId}
                            review={gameReview}
                            dark={dark}
                            onEdit={(rev) => {
                                setEditingReview(rev);
                                setEditDescription(rev.description);
                                setEditRating(rev.rating);
                            }}
                            onDelete={() => window.location.reload()}
                        />
                    ))}
                </div>
            </div>

            <EditReviewModal
                review={editingReview}
                editRating={editRating}
                setEditRating={setEditRating}
                editDescription={editDescription}
                setEditDescription={setEditDescription}
                onClose={() => setEditingReview(null)}
                onSave={handleUpdateReview}
            />
        </>
    );
}

function UserReviewContainer({ dark }) {

    const { token } = useAuth();
    const navigate = useNavigate();
    const [userReviews, setUserReviews] = useState([]);

    // Edit modal state
    const [editingReview, setEditingReview] = useState(null);
    const [editDescription, setEditDescription] = useState("");
    const [editRating, setEditRating] = useState(1);

    async function fetchUserReviews() {
        try {
            const response = await fetch(`/api/reviews/user`, {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token ?? ""}`,
                },
            });

            if (!response.ok) throw new Error();

            const data = await response.json();
            setUserReviews(data);
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        if (token) fetchUserReviews();
    }, [token]);

    async function handleDeleteReview(reviewId) {
        if (!confirm("Are you sure you want to delete this review?")) return;

        try {
            await fetch(`/api/reviews/${reviewId}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            });

            window.location.reload();
        } catch (error) {
            console.error(error);
        }
    }

    async function handleUpdateReview() {
        if (!editingReview) return;

        try {
            await fetch(`/api/reviews/${editingReview.reviewId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    reviewId: editingReview.reviewId,
                    reviewDate: new Date().toISOString().split("T")[0],
                    gameId: editingReview.gameId,
                    description: editDescription,
                    rating: editRating,
                }),
            });

            window.location.reload();
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <>
            <p className="mt-1 text-sm text-gray-600">
                You have {userReviews?.length ?? 0} reviews
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6 justify-items-center">

                {userReviews.map((review) => (
                    <div
                        key={review.reviewId}
                        className="w-full cursor-pointer hover:opacity-80 transition"
                        onClick={async () => {
                            try {
                                const res = await fetch(REAL_GAMES_API);
                                if (!res.ok) throw new Error("Failed to fetch games");

                                const allGames = await res.json();

                                // Find the selected game
                                const game = allGames.find(
                                    g => Number(g.gameId) === Number(review.gameId)
                                );

                                if (!game) {
                                    console.error("Game not found:", review.gameId);
                                    return;
                                }

                                navigate(`/game/${review.gameId}`, { state: { game } });
                            } catch (err) {
                                console.error("Error loading game:", err);
                            }
                        }}>
                            
                        <UserReview
                            review={review}
                            dark={dark}
                            onEdit={(rev) => {
                                setEditingReview(rev);
                                setEditDescription(rev.description);
                                setEditRating(rev.rating);
                            }}
                            onDelete={handleDeleteReview}
                        />
                    </div>
                ))}

            </div>

            <EditReviewModal
                review={editingReview}
                editRating={editRating}
                setEditRating={setEditRating}
                editDescription={editDescription}
                setEditDescription={setEditDescription}
                onClose={() => setEditingReview(null)}
                onSave={handleUpdateReview}
            />
        </>
    );
}

export default GameReviewsContainer;
export { UserReviewContainer };
