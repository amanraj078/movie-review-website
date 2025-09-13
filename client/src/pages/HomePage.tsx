import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMovies } from "../redux/slices/movieSlice";
import type { RootState, AppDispatch } from "../redux/store";
import MovieCard from "../components/MovieCard";
import Loader from "../components/Loader";

const HomePage = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { movies, loading } = useSelector((state: RootState) => state.movies);

    useEffect(() => {
        dispatch(fetchMovies({ limit: 8 }));
    }, [dispatch]);

    if (loading) return <Loader />;

    return (
        <div className="container mx-auto px-4 py-6 bg-gray-800 text-white">
            <h1 className="text-2xl md:text-3xl font-bold mb-4">
                🎬 Featured Movies
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {movies.map((movie) => (
                    <MovieCard key={movie._id} movie={movie} />
                ))}
            </div>
        </div>
    );
};

export default HomePage;
