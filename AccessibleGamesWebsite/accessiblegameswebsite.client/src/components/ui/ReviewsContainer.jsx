import GameReview from "./Review";
import ReviewForm from "./ReviewForm";
import { useState } from "react";

function ReviewsContainer({ dark, gameId }) {

const [reviews, setReviews] = useState([]);

const containerBg = dark ? "bg-black text-white" : "bg-white text-gray-900";
const borderClass = dark ? "border-gray-700" : "border-gray-300";
const exampleGameId = gameId; // Use the passed gameId prop

async function fetchReviews() {
    try {
        const response = await fetch(`/api/reviews?gameId=${exampleGameId}`);
        if (!response.ok) {
            throw new Error("Failed to fetch reviews");
        }
        const data = await response.json();
        setReviews(data);
    } catch (error) {
        console.error("Error fetching reviews:", error);
    }
}

// Fetch reviews when component mounts
useState(() => {
    fetchReviews();
}, [exampleGameId]);

  return (
    <div 
        className={`mb-6 flex flex-col gap-6 rounded-xl border 
        ${containerBg} 
        ${borderClass}`}>
            <div className="grid auto-rows-min grid-rows-[auto-auto] items-start gap-1.5 px-6 pt-6">
                <h2 className="text-left">Reviews & Ratings</h2>
            </div>
            <div className="px-6 pb-6">
                <ReviewForm dark={dark} gameId={exampleGameId} />
                {reviews.map((review) => (
                  <GameReview key={review.reviewId} review={review} dark={dark} />
                ))}
            </div>
      

      
    </div>
  );
}

export default ReviewsContainer;