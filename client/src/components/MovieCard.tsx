import { Star, Calendar, Plus, Check } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../redux/store";
import {
    addMovieToWatchlist,
    removeMovieFromWatchlist,
} from "../redux/slices/watchSlice";
import { Link } from "react-router-dom";

interface MovieCardProps {
    movie: {
        _id: string;
        title: string;
        posterUrl: string;
        genre: string[];
        releaseYear?: string | number;
        averageRating?: number;
    };
    inWatchlist?: boolean;
}

const MovieCard = ({ movie, inWatchlist = false }: MovieCardProps) => {
    const dispatch = useDispatch<AppDispatch>();
    const { userId } = useSelector((state: RootState) => state.auth);
    const { loading } = useSelector((state: RootState) => state.watchlist);

    const handleWatchlistAction = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        if (!userId) {
            alert("Please login to manage your watchlist");
            return;
        }

        if (inWatchlist) {
            dispatch(removeMovieFromWatchlist({ userId, movieId: movie._id }));
        } else {
            dispatch(addMovieToWatchlist({ userId, movieId: movie._id }));
        }
    };

    return (
        <Link to={`/movies/${movie._id}`} className="block">
            <div className="group relative overflow-hidden rounded-lg text-white shadow-md transition-all duration-300 hover:shadow-xl bg-gray-900">
                {/* Movie Poster */}
                <div className="relative aspect-[2/3] overflow-hidden">
                    <img
                        src={movie.posterUrl}
                        alt={movie.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Watchlist Button */}
                    <button
                        onClick={handleWatchlistAction}
                        disabled={loading}
                        className={`absolute top-2 right-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 p-1.5 backdrop-blur-sm transition-all hover:bg-black/80 ${
                            inWatchlist ? "text-yellow-400" : "text-white"
                        }`}
                        title={
                            inWatchlist
                                ? "Remove from watchlist"
                                : "Add to watchlist"
                        }
                    >
                        {loading ? (
                            <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                        ) : inWatchlist ? (
                            <Check className="h-4 w-4" />
                        ) : (
                            <Plus className="h-4 w-4" />
                        )}
                    </button>

                    {/* Rating Badge */}
                    {movie.averageRating && (
                        <div className="absolute bottom-2 left-2 flex items-center space-x-1 rounded-full bg-black/70 px-2 py-1 backdrop-blur-sm">
                            <Star className="h-3 w-3 text-yellow-400 fill-current" />
                            <span className="text-xs font-semibold text-white">
                                {movie.averageRating.toFixed(1)}
                            </span>
                        </div>
                    )}
                </div>

                {/* Movie Info */}
                <div className="p-4">
                    <h3 className="mb-1 line-clamp-2 font-semibold text-gray-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                        {movie.title}
                    </h3>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                            <Calendar className="h-4 w-4" />
                            <span>{movie.releaseYear || "N/A"}</span>
                        </div>

                        {movie.genre && movie.genre.length > 0 && (
                            <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-800 dark:bg-gray-700 dark:text-gray-200">
                                {movie.genre[0]}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default MovieCard;
