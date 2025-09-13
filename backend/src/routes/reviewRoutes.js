import express from "express";
import {
    getReviewsForMovie,
    addReview,
} from "../controllers/reviewController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router({ mergeParams: true });

// @route GET /api/movies/:id/reviews
router.get("/", getReviewsForMovie);

// @route POST /api/movies/:id/reviews
router.post("/", protect, addReview);

export default router;
