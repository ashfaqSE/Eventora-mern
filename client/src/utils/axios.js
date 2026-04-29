import axios from 'axios';

const api = axios.create({
    // FIX: Use relative URL so it works via Vite proxy in dev, and same-origin in production
    baseURL: '/api',
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;
