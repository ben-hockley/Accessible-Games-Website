import Review from "./Review";
import ReviewForm from "./ReviewForm";

function ReviewsContainer({ dark, gameId }) {

const containerBg = dark ? "bg-black text-white" : "bg-white text-gray-900";
const borderClass = dark ? "border-gray-700" : "border-gray-300";
const exampleGameId = gameId; // Use the passed gameId prop

const exampleReviews = [
  {
    reviewId: 1,
    reviewDate: "2025-11-26",
    rating: 2,
    description: "Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review Review ",
    gameId: exampleGameId ?? 1,
    userId: "ff93ca8b-4083-4240-aec4-999900ff62a7",
    username: "bird@example.com"
  },
  {
    reviewId: 2,
    reviewDate: "2025-11-26",
    rating: 4,
    description: "Game",
    gameId: exampleGameId ?? 1,
    userId: "ff93ca8b-4083-4240-aec4-999900ff62a7",
    username: "bird@example.com"
  },
  {
    reviewId: 3,
    reviewDate: "2025-11-25",
    rating: 5,
    description: "Fantastic accessibility!",
    gameId: exampleGameId ?? 1,
    userId: "aa12bb34-5566-7788-99aa-bbccddeeff00",
    username: "player@example.com"
  }
];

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
                {exampleReviews.map((review) => (
                  <Review key={review.reviewId} review={review} dark={dark} />
                ))}
            </div>
      

      
    </div>
  );
}

export default ReviewsContainer;