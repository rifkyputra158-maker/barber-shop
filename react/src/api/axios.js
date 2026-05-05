import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8000/api', 
    headers: {
        'Accept': 'application/json',
        // Jangan mengunci 'Content-Type' di sini agar FormData bisa bekerja otomatis
    }
});

// Interceptor untuk menyisipkan Token Sanctum
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

export default api;