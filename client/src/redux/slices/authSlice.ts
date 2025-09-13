import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
    userId: string | null;
    token: string | null;
}

const initialState: AuthState = {
    userId: localStorage.getItem("userId"),
    token: localStorage.getItem("token"),
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        login(state, action: PayloadAction<{ userId: string; token: string }>) {
            state.userId = action.payload.userId;
            state.token = action.payload.token;
            localStorage.setItem("userId", action.payload.userId);
            localStorage.setItem("token", action.payload.token);
        },
        logout(state) {
            state.userId = null;
            state.token = null;
            localStorage.removeItem("userId");
            localStorage.removeItem("token");
        },
    },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
