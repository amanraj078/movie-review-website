import express from "express";
import {
    getUserProfile,
    updateUserProfile,
    getWatchlist,
    addToWatchlist,
    removeFromWatchlist,
} from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// @route GET /api/users/:id
router.get("/:id", protect, getUserProfile);

// @route PUT /api/users/:id
router.put("/:id", protect, updateUserProfile);

// @route GET /api/users/:id/watchlist
router.get("/:id/watchlist", protect, getWatchlist);

// @route POST /api/users/:id/watchlist
router.post("/:id/watchlist", protect, addToWatchlist);

// @route DELETE /api/users/:id/watchlist/:movieId
router.delete("/:id/watchlist/:movieId", protect, removeFromWatchlist);

export default router;
