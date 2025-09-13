import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchMovieById } from "../redux/slices/movieSlice";
import type { RootState, AppDispatch } from "../redux/store";
import Loader from "../components/Loader";
import ReviewForm from "../components/ReviewForm";

const MovieDetailsPage = () => {
    const { id } = useParams();
    const dispatch = useDispatch<AppDispatch>();
    const { selectedMovie: movie, loading } = useSelector(
        (state: RootState) => state.movies
    );

    useEffect(() => {
        if (id) dispatch(fetchMovieById(id));
    }, [dispatch, id]);

    if (loading) return <Loader />;
    if (!movie) return <p className="text-center mt-10">Movie not found</p>;

    return (
        <div className="container mx-auto px-4 py-6 bg-gray-900 text-white min-h-screen">
            {/* Movie Info */}
            <div className="flex flex-col md:flex-row gap-6">
                <img
                    src={movie.posterUrl}
                    alt={movie.title}
                    className="w-full md:w-1/3 rounded-lg shadow-lg"
                />
                <div className="flex-1">
                    <h1 className="text-3xl font-bold mb-2">{movie.title}</h1>
                    <p className="text-gray-400 mb-2">
                        {Array.isArray(movie.genre)
                            ? movie.genre.join(", ")
                            : movie.genre}
                    </p>
                    <p className="mb-2 text-yellow-400 text-lg">
                        ⭐ {movie.averageRating || "N/A"}
                    </p>
                    <p className="mb-4 leading-relaxed">{movie.synopsis}</p>

                    <h2 className="text-xl font-semibold mb-2">Cast</h2>
                    <p className="text-gray-300">
                        {Array.isArray(movie.cast)
                            ? movie.cast.join(", ")
                            : movie.cast}
                    </p>
                </div>
            </div>

            {/* Trailer */}
            {movie.trailerUrl && (
                <div className="mt-10">
                    <h2 className="text-2xl font-bold mb-4">Watch Trailer</h2>
                    <div className="aspect-video w-full rounded-lg overflow-hidden shadow-lg">
                        <iframe
                            src={movie.trailerUrl}
                            title="Movie Trailer"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="w-full h-full"
                        />
                    </div>
                </div>
            )}

            {/* Reviews */}
            <div className="mt-10">
                <h2 className="text-2xl font-bold mb-4">Reviews</h2>
                <ReviewForm movieId={id!} setReviews={() => {}} />
                <div className="space-y-4 mt-6">
                    {movie.reviews?.length ? (
                        movie.reviews.map((r: any) => (
                            <div
                                key={r._id}
                                className="p-4 rounded-lg bg-gray-800 border border-gray-700 shadow-md"
                            >
                                <p className="font-semibold text-yellow-300">
                                    {r.userId?.username || "Anonymous"}
                                </p>
                                <p className="text-yellow-400">⭐ {r.rating}</p>
                                <p className="mt-2 text-gray-200">
                                    {r.reviewText}
                                </p>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-400">No reviews yet.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MovieDetailsPage;
