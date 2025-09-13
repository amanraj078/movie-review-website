import Review from "../models/Review.js";
import Movie from "../models/Movie.js";

// @desc    Get reviews for a movie
// @route   GET /api/movies/:id/reviews
export const getReviewsForMovie = async (req, res) => {
    try {
        const reviews = await Review.find({ movieId: req.params.id }).populate(
            "userId",
            "username"
        );
        res.json(reviews);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add review for a movie
// @route   POST /api/movies/:id/reviews
export const addReview = async (req, res) => {
    try {
        const { rating, reviewText } = req.body;
        const newReview = new Review({
            userId: req.user._id,
            movieId: req.params.id,
            rating,
            reviewText,
        });

        await newReview.save();

        // Recalculate average rating
        const reviews = await Review.find({ movieId: req.params.id });
        const avgRating =
            reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

        await Movie.findByIdAndUpdate(req.params.id, {
            averageRating: avgRating,
        });

        res.status(201).json(newReview);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
