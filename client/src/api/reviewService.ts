import apiClient from "./apiClient";

export const getReviewsByMovie = (movieId: string) =>
    apiClient.get(`/movies/${movieId}/reviews`);

export const addReview = (movieId: string, data: any) =>
    apiClient.post(`/movies/${movieId}/reviews`, data);
