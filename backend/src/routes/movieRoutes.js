import express from "express";
import {
    getMovies,
    getMovieById,
    addMovie,
} from "../controllers/movieController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// @route GET /api/movies
router.get("/", getMovies);

// @route GET /api/movies/:id
router.get("/:id", getMovieById);

// @route POST /api/movies (admin only later, for now protect)
router.post("/", protect, addMovie);

export default router;
