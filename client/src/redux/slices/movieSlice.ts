import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getMovies, getMovieById } from "../../api/movieService";

interface MovieState {
    movies: any[];
    selectedMovie: any | null;
    loading: boolean;
}

const initialState: MovieState = {
    movies: [],
    selectedMovie: null,
    loading: false,
};

// Fetch all movies
export const fetchMovies = createAsyncThunk(
    "movies/fetchMovies",
    async (params?: any) => {
        const res = await getMovies(params);
        return res.data.movies || res.data;
    }
);

// Fetch single movie
export const fetchMovieById = createAsyncThunk(
    "movies/fetchMovieById",
    async (id: string) => {
        const res = await getMovieById(id);
        return res.data;
    }
);

const movieSlice = createSlice({
    name: "movies",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchMovies.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchMovies.fulfilled, (state, action) => {
                state.loading = false;
                state.movies = action.payload;
            })
            .addCase(fetchMovieById.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchMovieById.fulfilled, (state, action) => {
                state.loading = false;
                state.selectedMovie = action.payload;
            });
    },
});

export default movieSlice.reducer;
