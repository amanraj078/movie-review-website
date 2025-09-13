import { useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import apiClient from "../api/apiClient";

const AddMoviePage: React.FC = () => {
    const { token } = useSelector((state: RootState) => state.auth);

    const [form, setForm] = useState({
        title: "",
        genre: "",
        releaseYear: "",
        director: "",
        cast: "",
        synopsis: "",
        posterUrl: "",
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!token) {
            setMessage("You must be logged in as admin.");
            return;
        }

        setLoading(true);
        setMessage("");

        try {
            const payload = {
                ...form,
                releaseYear: Number(form.releaseYear),
                cast: form.cast.split(",").map((c) => c.trim()),
            };

            await apiClient.post("/movies", payload, {
                headers: { Authorization: `Bearer ${token}` },
            });

            setMessage("✅ Movie added successfully!");
            setForm({
                title: "",
                genre: "",
                releaseYear: "",
                director: "",
                cast: "",
                synopsis: "",
                posterUrl: "",
            });
        } catch (error: any) {
            setMessage(
                "❌ Error adding movie: " +
                    (error.response?.data?.message || error.message)
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-lg mx-auto mt-10 p-6 bg-gray-800 text-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">Add New Movie</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    type="text"
                    name="title"
                    placeholder="Movie Title"
                    value={form.title}
                    onChange={handleChange}
                    className="w-full border p-2 rounded"
                    required
                />
                <input
                    type="text"
                    name="genre"
                    placeholder="Genre"
                    value={form.genre}
                    onChange={handleChange}
                    className="w-full border p-2 rounded"
                    required
                />
                <input
                    type="number"
                    name="releaseYear"
                    placeholder="Release Year"
                    value={form.releaseYear}
                    onChange={handleChange}
                    className="w-full border p-2 rounded"
                    required
                />
                <input
                    type="text"
                    name="director"
                    placeholder="Director"
                    value={form.director}
                    onChange={handleChange}
                    className="w-full border p-2 rounded"
                />
                <input
                    type="text"
                    name="cast"
                    placeholder="Cast (comma separated)"
                    value={form.cast}
                    onChange={handleChange}
                    className="w-full border p-2 rounded"
                />
                <textarea
                    name="synopsis"
                    placeholder="Synopsis"
                    value={form.synopsis}
                    onChange={handleChange}
                    className="w-full border p-2 rounded"
                />
                <input
                    type="url"
                    name="posterUrl"
                    placeholder="Poster URL"
                    value={form.posterUrl}
                    onChange={handleChange}
                    className="w-full border p-2 rounded"
                />
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
                    disabled={loading}
                >
                    {loading ? "Adding..." : "Add Movie"}
                </button>
            </form>
            {message && <p className="mt-4 text-center">{message}</p>}
        </div>
    );
};

export default AddMoviePage;
