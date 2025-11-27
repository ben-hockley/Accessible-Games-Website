import { FaStar, FaRegStar, FaEdit, FaTrashAlt } from "react-icons/fa";
import { useAuth } from "../AuthenticationProvider";

function GameReview({ review, dark, onEdit = () => {}, onDelete = () => {} }) {
    const { user, token } = useAuth();
    const { username, reviewDate, rating, description, reviewId } = review;

    // compute classes from the dark prop
    const containerBg = dark ? "bg-gray-800 text-white" : "bg-gray-50 text-gray-900";
    const isOwner = user?.username === username;

    async function handleDelete() {
        if (!confirm("Are you sure you want to delete your review?")) return;

        const response = await fetch(`/api/reviews/${reviewId}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        if (response.ok) {
            window.location.reload();
        }
    }

    return (
        <div className={`mb-4 rounded-md px-4 py-3 relative ${containerBg}`}>

            {isOwner && (
                <button
                    onClick={() => onEdit(review)}
                    aria-label="Edit Review"
                    className="absolute top-10 right-18 p-2 rounded-full bg-black/40 hover:bg-black/60 transition"
                >
                    <FaEdit className="text-blue-300" />
                </button>
            )}

            {isOwner && (
                <button
                    onClick={handleDelete}
                    aria-label="Delete Review"
                    className="absolute top-10 right-2 p-2 rounded-full bg-black/40 hover:bg-black/60 transition"
                >
                    <FaTrashAlt className="text-red-400" />
                </button>
            )}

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

function UserReview({ review, dark, onEdit = () => {}, onDelete = () => {} }) {
    const { gameId, gameName, reviewDate, rating, description, thumbnail } = review;

    const containerBg = dark ? "bg-gray-900 text-white" : "bg-black text-gray-400";

    return (
        <article className={`relative rounded-lg overflow-hidden shadow-sm flex flex-col transform transition-all duration-200 ease-out hover:scale-105 hover:shadow-xl hover:shadow-indigo-600/30 hover:ring-2 hover:ring-indigo-500/25 hover:z-10 w-full min-w-2xs max-w-sm ${containerBg}`}>

            <button 
                onClick={() => onEdit(review)}
                aria-label="Edit Review"
                className="absolute top-2 right-2 p-2 rounded-full bg-black/50 hover:bg-black/70 transition">
                <FaEdit className="text-white size{20}" />
            </button>

            {/* Delete button */}
            <button
                onClick={() => onDelete(review.reviewId)}
                aria-label="Delete Review"
                className="absolute top-12 right-2 p-2 rounded-full bg-black/50 hover:bg-black/70 transition">
                <FaTrashAlt className="text-red-400 size{20}" />
            </button>

            <div className="h-40 sm:h-48 w-full overflow-hidden bg-gray-800">
                {thumbnail ? (
                    <img
                        src={thumbnail}
                        alt={`${gameName} image`}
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
                <div className="flex items-center justify-between">
                    <h3 id={`game-title-${gameId}`} className="text-lg font-semibold truncate">
                        {gameName}
                    </h3>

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

              <p className="text-sm text-gray-400 mt-1">
                  {reviewDate}
              </p>
                <p className="text-sm text-gray-400 mt-2 line-clamp-3 text-left">
                    {description}
                </p>
            </div>
        </article>
    );
}

export default GameReview;
export { UserReview };
