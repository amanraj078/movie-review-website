import Movie from "../models/Movie.js";
import Review from "../models/Review.js";

// @desc    Get all movies with pagination & filtering
// @route   GET /api/movies
export const getMovies = async (req, res) => {
    try {
        const { page = 1, limit = 10, genre } = req.query;

        const filter = genre ? { genre: { $in: [genre] } } : {};

        const movies = await Movie.find(filter)
            .skip((page - 1) * limit)
            .limit(Number(limit));

        res.json(movies);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single movie with reviews
// @route   GET /api/movies/:id
export const getMovieById = async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);
        if (!movie) return res.status(404).json({ message: "Movie not found" });

        const reviews = await Review.find({ movieId: movie._id }).populate(
            "userId",
            "username"
        );

        res.json({ ...movie.toObject(), reviews });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add new movie (Admin only later)
// @route   POST /api/movies
export const addMovie = async (req, res) => {
    try {
        const movie = new Movie(req.body);
        await movie.save();
        res.status(201).json(movie);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
