import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import movieReducer from "./slices/movieSlice";
import watchlistReducer from "./slices/watchSlice";

const store = configureStore({
    reducer: {
        auth: authReducer,
        movies: movieReducer,
        watchlist: watchlistReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
