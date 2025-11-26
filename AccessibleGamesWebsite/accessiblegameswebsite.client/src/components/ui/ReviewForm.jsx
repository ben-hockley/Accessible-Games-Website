import { FaRegStar, FaStar } from "react-icons/fa";
import { useState } from "react";
import Button from "./Button";
import { useAuth } from "../AuthenticationProvider";

function ReviewForm({ dark }) {

    const { isLoggedIn, user } = useAuth();
    const [hoveredRating, setHoveredRating] = useState(0);
    const [selectedRating, setSelectedRating] = useState(0);

    // compute classes from the dark prop
    const containerBg = dark ? "bg-gray-800 text-white" : "bg-gray-50 text-gray-900";
    const buttonColor = dark ? "bg-white text-black" : "bg-black text-white";

    const handleMouseEnter = (rating) => {
        setHoveredRating(rating);
    };

    const handleMouseLeave = () => {
        setHoveredRating(0);
    };

    const handleClick = (rating) => {
        setSelectedRating(rating);
    };

    const isStarActive = (starIndex) => {
        const activeRating = hoveredRating || selectedRating;
        return starIndex <= activeRating;
    };

    // If user is not logged in, show a message prompting them to log in

    if (!isLoggedIn) {
        return (
            <div className={`mb-6 p-4 rounded-lg ${containerBg}`}>
                <p className="text-center mb-4">Please log in to submit a review</p>
                <Button 
                    buttonText="Log In" 
                    onClick={() => { window.location.href = '/login'; }} 
                    className={`mx-auto ${buttonColor}`}
                />
            </div>
        );
    }

    // If user is logged in, show the review form

    return (
        <div 
            className={`mb-6 p-4 rounded-lg 
            ${containerBg}`}>
        <h3 className="text-start mb-3">Rate this game</h3>
        <div className="mb-4">
            <label className="block mb-2 text-sm text-left">
                Your rating
            </label>
            <div className="flex items-center gap-1" role="radiogroup" aria-label="Star rating">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button 
                            key={star}
                            className="cursor-pointer hover:scale-110 transition-transform" 
                            aria-label={`${star} star${star > 1 ? 's' : ''}`}
                            aria-checked={selectedRating === star}
                            role="radio" 
                            tabIndex="0"
                            onMouseEnter={() => handleMouseEnter(star)}
                            onMouseLeave={handleMouseLeave}
                            onClick={() => handleClick(star)}
                        >
                            {isStarActive(star) ? (
                                <FaStar className="w-8 h-8 text-yellow-500 transition-colors" />
                            ) : (
                                <FaRegStar className="w-8 h-8 text-gray-300 transition-colors" />
                            )}
                        </button>
                    ))}
            </div>
            <div className="mb-4">
                <label 
                    className="block text-left mb-2 text-sm" for="review-textarea">
                    Your review
                </label>
                <textarea 
                    id="review-textarea"
                    placeholder="Share your experience with this game..."
                    rows="4"
                    className="resize-none border-input placeholder:text-muted-foreground 
                            focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 
                            dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 
                            flex field-sizing-content min-h-16 w-full rounded-md border px-3 py-2 text-base">

                </textarea>
            </div>
            <Button 
                buttonText="Submit Review" 
                onClick={() => { window.location.href = '#'; }} 
                className={`flex justify-end ${buttonColor}`}>
            </Button>
        </div>
        </div>
        );
}

export default ReviewForm;