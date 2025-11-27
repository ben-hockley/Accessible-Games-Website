import GameReview, { UserReview } from "./Review";
import ReviewForm from "./ReviewForm";
import { useState, useEffect } from "react";
import { useAuth } from "../AuthenticationProvider";

function GameReviewsContainer({ dark, gameId }) {

    const [gameReviews, setGameReviews] = useState([]);

    const containerBg = dark ? "bg-black text-white" : "bg-white text-gray-900";
    const borderClass = dark ? "border-gray-700" : "border-gray-300";

    async function fetchReviews() {
        try {
            const response = await fetch(`/api/reviews/game/${gameId}`);
            if (!response.ok) {
                throw new Error("Failed to fetch reviews");
            }
            const data = await response.json();
            console.log("Fetched reviews:", data);
            setGameReviews(data);
        } catch (error) {
            console.error("Error fetching reviews:", error);
        }
    }

// Fetch reviews when component mounts
useState(() => {
        fetchReviews();
    }, [gameId]);

    return (
        <div
            className={`mb-6 flex flex-col gap-6 rounded-xl border 
            ${containerBg} 
            ${borderClass}`}>
            <div className="grid auto-rows-min grid-rows-[auto-auto] items-start gap-1.5 px-6 pt-6">
                <h2 className="text-left">Reviews & Ratings</h2>
            </div>

            <div className="px-6 pb-6">
                <ReviewForm dark={dark} gameId={gameId} />
                {gameReviews.map((gameReview) => (
                  <GameReview key={gameReview.reviewId} review={gameReview} dark={dark} onDelete={() => window.location.reload()} />
                ))}
            </div>
        </div>
    );
}


function UserReviewContainer({ dark }) {

    const { token } = useAuth();
    const [userReviews, setUserReviews] = useState([]);

    async function fetchUserReviews() {
        try {
            const response = await fetch(`/api/reviews/user`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token ?? ""}`,
                },
            });

            if (!response.ok) {
                throw new Error("Failed to fetch user reviews");
            }

            const data = await response.json();
            setUserReviews(data);
        } catch (error) {
            console.error("Error fetching user reviews:", error);
        }
    }

    useEffect(() => {
        if (token) fetchUserReviews();
    }, [token]);


    async function handleDeleteReview(reviewId) {
        if (!confirm("Are you sure you want to delete this review?")) return;

        try {
            const response = await fetch(`/api/reviews/${reviewId}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!response.ok) {
                console.error("Failed to delete review");
                return;
            }

            window.location.reload();

        } catch (error) {
            console.error("Error deleting review:", error);
        }
    }


    return (
        <>
            <p className="mt-1 text-sm text-gray-600">
                You have {userReviews?.length ?? 0} reviews
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6 justify-items-center">
                {userReviews?.map((review) => (
                    <UserReview
                        key={review.reviewId}
                        review={review}
                        dark={dark}
                        onDelete={handleDeleteReview}
                    />
                ))}
            </div>
        </>
    );
}


export default GameReviewsContainer;
export { UserReviewContainer };
