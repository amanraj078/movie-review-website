import { useState } from "react";
import { addReview } from "../api/reviewService";

interface ReviewFormProps {
    movieId: string;
    setReviews: (reviews: any[]) => void;
}

const ReviewForm = ({ movieId, setReviews }: ReviewFormProps) => {
    const [rating, setRating] = useState(0);
    const [reviewText, setReviewText] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await addReview(movieId, { rating, reviewText });
            setReviews((prev) => [res.data, ...prev]);
            setRating(0);
            setReviewText("");
        } catch (err) {
            console.error(err);
        }
        setLoading(false);
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="mb-4 bg-gray-50 p-4 rounded-md"
        >
            <div className="flex items-center mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        type="button"
                        key={star}
                        className={`text-2xl mr-1 ${
                            rating >= star ? "text-yellow-500" : "text-gray-400"
                        }`}
                        onClick={() => setRating(star)}
                    >
                        ★
                    </button>
                ))}
            </div>
            <textarea
                placeholder="Write your review..."
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                className="w-full p-2 mb-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
            />
            <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
            >
                {loading ? "Submitting..." : "Submit Review"}
            </button>
        </form>
    );
};

export default ReviewForm;
