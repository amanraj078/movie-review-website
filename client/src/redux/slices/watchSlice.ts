import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
    getWatchlist,
    addToWatchlist,
    removeFromWatchlist,
} from "../../api/userService";

interface WatchlistState {
    movies: any[];
    loading: boolean;
}

const initialState: WatchlistState = {
    movies: [],
    loading: false,
};

export const fetchWatchlist = createAsyncThunk(
    "watchlist/fetch",
    async (userId: string) => {
        const res = await getWatchlist(userId);
        return res.data;
    }
);

export const addMovieToWatchlist = createAsyncThunk(
    "watchlist/add",
    async ({ userId, movieId }: { userId: string; movieId: string }) => {
        const res = await addToWatchlist(userId, movieId);
        return res.data;
    }
);

export const removeMovieFromWatchlist = createAsyncThunk(
    "watchlist/remove",
    async ({ userId, movieId }: { userId: string; movieId: string }) => {
        await removeFromWatchlist(userId, movieId);
        return movieId;
    }
);

const watchlistSlice = createSlice({
    name: "watchlist",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchWatchlist.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchWatchlist.fulfilled, (state, action) => {
                state.loading = false;
                state.movies = action.payload;
            })
            .addCase(addMovieToWatchlist.fulfilled, (state, action) => {
                state.movies.push(action.payload);
            })
            .addCase(removeMovieFromWatchlist.fulfilled, (state, action) => {
                state.movies = state.movies.filter(
                    (m) => m._id !== action.payload
                );
            });
    },
});

export default watchlistSlice.reducer;
