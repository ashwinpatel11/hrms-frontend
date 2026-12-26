
import axios from "axios";

let baseURL;
    console.log("Current NODE_ENV:", process.env.NODE_ENV);

if (process.env.NODE_ENV === "production") {
    baseURL = "https://hrms-backend-l86o.onrender.com";
    console.log("Production baseURL:", baseURL);
} else {
    baseURL = "http://localhost:8080";
    console.log("Development baseURL:", baseURL);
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
