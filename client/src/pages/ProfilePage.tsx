import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../redux/store";
import { fetchWatchlist } from "../redux/slices/watchSlice";
import MovieCard from "../components/MovieCard";
import Loader from "../components/Loader";

const ProfilePage = () => {
    const dispatch = useDispatch<AppDispatch>();
    const userId = localStorage.getItem("userId");
    const { movies, loading } = useSelector(
        (state: RootState) => state.watchlist
    );

    useEffect(() => {
        if (userId) dispatch(fetchWatchlist(userId));
    }, [dispatch, userId]);

    if (loading) return <Loader />;

    return (
        <div className="container mx-auto px-4 py-6 bg-gray-800 text-white">
            <h1 className="text-3xl font-bold mb-4">My Watchlist</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {movies.length > 0 ? (
                    movies.map((w) => {
                        // Ensure we have valid movie data before rendering
                        if (!w.movieId) return null;

                        // Ensure genre is an array
                        const movieData = {
                            ...w.movieId,
                            genre: Array.isArray(w.movieId.genre)
                                ? w.movieId.genre
                                : [],
                        };

                        return (
                            <MovieCard
                                key={w._id}
                                movie={movieData}
                                inWatchlist={true}
                            />
                        );
                    })
                ) : (
                    <p className="text-white">
                        Your watchlist is empty. Add some movies!
                    </p>
                )}
            </div>
        </div>
    );
};

export default ProfilePage;
