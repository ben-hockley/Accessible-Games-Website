import { FaStar, FaRegStar } from "react-icons/fa";

export default function EditReviewModal({
    review,
    editRating,
    setEditRating,
    editDescription,
    setEditDescription,
    onClose,
    onSave,
}) {
    if (!review) return null;

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-gray-800 text-black dark:text-white p-6 rounded-xl w-[90%] max-w-md">

                <h3 className="text-xl font-semibold mb-4">Edit Your Review</h3>

                <div className="flex gap-2 mb-4">
                    {[1, 2, 3, 4, 5].map(i => (
                        <button key={i} onClick={() => setEditRating(i)}>
                            {i <= editRating ? (
                                <FaStar className="text-yellow-400 text-2xl" />
                            ) : (
                                <FaRegStar className="text-gray-400 text-2xl" />
                            )}
                        </button>
                    ))}
                </div>

                <textarea
                    className="w-full p-3 rounded bg-gray-200 dark:bg-gray-700"
                    rows="4"
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                />

                <div className="flex justify-end gap-3 mt-4">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-gray-500 text-white rounded-lg"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={onSave}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                    >
                        Save
                    </button>
                </div>

            </div>
        </div>
    );
}

