import axios from "axios";

const apiClient = axios.create({
    baseURL: "http://localhost:5000/api", // your backend URL
    headers: {
        "Content-Type": "application/json",
    },
});

// Attach token if available
apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default apiClient;
