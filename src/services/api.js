import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8080',
    headers: { 'Content-Type': 'application/json' }
});

// Agrega token a todas las peticiones
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) config.headers['Authorization'] = `Bearer ${token}`;
        return config;
    },
    (error) => Promise.reject(error)
);

// Manejo centralizado de errores de autenticación
api.interceptors.response.use(
    (response) => response,
    (error) => {
        const originalRequest = error.config;

        // Deja que la pantalla de Login maneje su propio error
        if (error.response &&
            (error.response.status === 401 || error.response.status === 403)
        ) {
            if (originalRequest.url.includes('/login')) {
                return Promise.reject(error);
            }

            // Para cualquier otra petición, cerrar sesión
            localStorage.removeItem('token');
        }

        return Promise.reject(error);
    }
);

export default api;
