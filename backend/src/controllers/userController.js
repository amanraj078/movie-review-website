import User from "../models/User.js";
import Review from "../models/Review.js";
import Watchlist from "../models/Watchlist.js";
import mongoose from "mongoose";
import Movie from "../models/Movie.js";

// @desc    Get user profile
// @route   GET /api/users/:id
export const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select("-password");
        if (!user) return res.status(404).json({ message: "User not found" });

        const reviews = await Review.find({ userId: user._id }).populate(
            "movieId",
            "title"
        );

        res.json({ ...user.toObject(), reviews });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update user profile
// @route   PUT /api/users/:id
export const updateUserProfile = async (req, res) => {
    try {
        const { username, profilePicture } = req.body;

        const user = await User.findByIdAndUpdate(
            req.params.id,
            { username, profilePicture },
            { new: true }
        ).select("-password");

        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get watchlist
// @route   GET /api/users/:id/watchlist
// Get user's watchlist
export const getWatchlist = async (req, res) => {
    try {
        const { id } = req.params;

        const watchlist = await Watchlist.find({ userId: id })
            .populate("movieId", "title posterUrl") // only fetch title & posterUrl
            .sort({ dateAdded: -1 });

        // console.log("Raw watchlist:", watchlist);

        res.json(watchlist);
    } catch (err) {
        res.status(500).json({
            message: "Error fetching watchlist",
            error: err.message,
        });
    }
};

// @desc    Add movie to watchlist
// @route   POST /api/users/:id/watchlist
export const addToWatchlist = async (req, res) => {
    try {
        const { id } = req.params; // userId
        const { movieId } = req.body;

        // 1. Validate movieId is a valid ObjectId
        if (!mongoose.Types.ObjectId.isValid(movieId)) {
            return res.status(400).json({ message: "Invalid movieId" });
        }

        // 2. Ensure movie exists
        const movie = await Movie.findById(movieId);
        if (!movie) {
            return res.status(404).json({ message: "Movie not found" });
        }

        // 3. Prevent duplicates
        const existing = await Watchlist.findOne({ userId: id, movieId });
        if (existing) {
            return res
                .status(400)
                .json({ message: "Movie already in watchlist" });
        }

        // 4. Save correctly with ObjectId
        const watchlistEntry = await Watchlist.create({
            userId: new mongoose.Types.ObjectId(id),
            movieId: new mongoose.Types.ObjectId(movieId),
        });

        await watchlistEntry.populate("movieId", "title posterUrl");

        res.status(201).json(watchlistEntry);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// @desc    Remove movie from watchlist
// @route   DELETE /api/users/:id/watchlist/:movieId
export const removeFromWatchlist = async (req, res) => {
    try {
        await Watchlist.findOneAndDelete({
            userId: req.params.id,
            movieId: req.params.movieId,
        });
        res.json({ message: "Removed from watchlist" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
