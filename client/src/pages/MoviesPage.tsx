import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMovies } from "../redux/slices/movieSlice";
import type { RootState, AppDispatch } from "../redux/store";
import MovieCard from "../components/MovieCard";
import Loader from "../components/Loader";

const MoviesPage = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { movies, loading } = useSelector((state: RootState) => state.movies);
    const [search, setSearch] = useState("");

    useEffect(() => {
        dispatch(fetchMovies({ limit: 50 }));
    }, [dispatch]);

    if (loading) return <Loader />;

    const filtered = movies.filter((m) =>
        m.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container mx-auto px-4 py-6 bg-gray-800 text-white">
            <h1 className="text-2xl md:text-3xl font-bold mb-4">All Movies</h1>
            <input
                type="text"
                placeholder="Search by title..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full md:w-1/2 mb-6 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {filtered.map((movie) => (
                    <MovieCard key={movie._id} movie={movie} />
                ))}
            </div>
        </div>
    );
};

export default MoviesPage;
