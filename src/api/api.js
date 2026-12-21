
import axios from "axios";

let baseURL;

if (process.env.NODE_ENV === "production") {
    baseURL = "https://hrms-backend-l86o.onrender.com";
} else {
    baseURL = "http://localhost:8080";
}

const api = axios.create({
    baseURL: baseURL
});

api.interceptors.request.use((config) => {

    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = "Bearer " + token;
    }

    return config;

});

export default api;
