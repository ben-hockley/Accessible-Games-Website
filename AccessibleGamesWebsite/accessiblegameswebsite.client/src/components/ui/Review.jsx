import { FaStar, FaRegStar } from "react-icons/fa";

function GameReview({ review, dark }) {
    const { username, reviewDate, rating, description } = review;

    // compute classes from the dark prop
    const containerBg = dark ? "bg-gray-800 text-white" : "bg-gray-50 text-gray-900";

  return (
    <div className={`mb-4 rounded-md px-4 py-3 ${containerBg}`}>
      
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-md font-medium text-blue-400">{username}</h2>
        <div className="flex items-center gap-1 mb-2" aria-hidden="true">
            {[1,2,3,4,5].map(i =>
            i <= rating ? (
                <FaStar key={i} className="w-4 h-4 text-yellow-500" />
            ) : (
                <FaRegStar key={i} className="w-4 h-4 text-gray-300" />
            )
            )}
        </div>
      </div>
      <h3 className="text-sm font-medium text-gray-500 text-left pb-2">{reviewDate}</h3>

      <p className="text-sm text-left break-words whitespace-pre-wrap">{description}</p>
    </div>
  );
}

export default GameReview;