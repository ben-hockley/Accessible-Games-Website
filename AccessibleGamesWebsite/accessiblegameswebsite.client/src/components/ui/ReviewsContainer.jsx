import ReviewForm from "./ReviewForm";

function ReviewsContainer({ dark, gameId }) {

const containerBg = dark ? "bg-black text-white" : "bg-white text-gray-900";
const borderClass = dark ? "border-gray-700" : "border-gray-300";
const exampleGameId = gameId; // Use the passed gameId prop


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
            </div>
      

      
    </div>
  );
}

export default ReviewsContainer;