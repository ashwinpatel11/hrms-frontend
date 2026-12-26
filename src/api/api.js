
import axios from "axios";

const baseURL =
    process.env.NODE_ENV === "production"
        ? "https://hrms-backend-l86o.onrender.com"
        : "http://localhost:8080";

console.log("Current NODE_ENV:", process.env.NODE_ENV);
console.log("API Base URL:", baseURL);

const api = axios.create({
    baseURL: baseURL,
    headers: {
        "Content-Type": "application/json"
    },
    timeout: 30000
});

// Request interceptor
api.interceptors.request.use(
    (config) => {

        const token = localStorage.getItem("token");

        // Login request par token ki zarurat nahi hai
        if (token && !config.url?.includes("/auth/login")) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor
api.interceptors.response.use(
    (response) => response,
    (error) => {

        console.error("API Error:", {
            url: error.config?.url,
            method: error.config?.method,
            status: error.response?.status,
            data: error.response?.data,
            message: error.message
        });

        return Promise.reject(error);
    }
);

export default api;
