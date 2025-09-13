import apiClient from "./apiClient";

export const getMovies = (params?: any) => apiClient.get("/movies", { params });

export const getMovieById = (id: string) => apiClient.get(`/movies/${id}`);

export const addMovie = (data: any) => apiClient.post("/movies", data);

export const getReviewsForMovie = (id: string) =>
    apiClient.get(`/movies/${id}/reviews`);

export const addReviewToMovie = (id: string, data: any) =>
    apiClient.post(`/movies/${id}/reviews`, data);
