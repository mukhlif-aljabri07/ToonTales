import axios from "axios";

function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(";").shift();
    return null;
}

export const api = axios.create({
    baseURL: "http://localhost:8000",   // ✅ back to Laravel
    withCredentials: true,
    headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-Requested-With": "XMLHttpRequest",
    },
    xsrfCookieName: "XSRF-TOKEN",
    xsrfHeaderName: "X-XSRF-TOKEN",
});

// ✅ force CSRF header
api.interceptors.request.use((config) => {
    const token = getCookie("XSRF-TOKEN");
    if (token) config.headers["X-XSRF-TOKEN"] = decodeURIComponent(token);
    return config;
});
