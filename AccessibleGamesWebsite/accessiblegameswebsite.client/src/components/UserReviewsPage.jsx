import { useAuth } from "@/components/AuthenticationProvider.jsx";
import { FaRegStar } from "react-icons/fa";
import { useState, useEffect } from "react";
import { UserReviewContainer } from "./ui/ReviewsContainer";

function UserReviewsPage({ dark }) {

    return (
        <div className="pt-20 px-4 min-h-screen text-left pb-6">
            <div className="flex items-center gap-2">
                <FaRegStar className="text-yellow-500" size={35} />
                <h3 className="text-lg font-normal">My Reviews</h3>
            </div>

            <div className="">
                <UserReviewContainer dark={dark} />
            </div>

        </div>
    );

}

export default UserReviewsPage;
