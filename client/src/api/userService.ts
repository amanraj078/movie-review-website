import apiClient from "./apiClient";

export const getUserProfile = (id: string) => apiClient.get(`/users/${id}`);

export const updateUserProfile = (id: string, data: any) =>
    apiClient.put(`/users/${id}`, data);

export const getWatchlist = (id: string) =>
    apiClient.get(`/users/${id}/watchlist`);

export const addToWatchlist = (id: string, movieId: string) =>
    apiClient.post(`/users/${id}/watchlist`, { movieId });

export const removeFromWatchlist = (id: string, movieId: string) =>
    apiClient.delete(`/users/${id}/watchlist/${movieId}`);
