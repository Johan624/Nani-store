import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor para agregar token automáticamente
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Interceptor para manejar errores de autenticación
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export const authAPI = {
    login: (email, password) => api.post('/login', { email, password }),
    register: (nombre, email, password, telefono) => 
        api.post('/registro', { nombre, email, password, telefono }),
    verify: () => api.get('/verify'),
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    }
};

export const productosAPI = {
    getProductos: () => api.get('/productos'),
    getProductosPorCategoria: (categoriaId) => 
        api.get(`/productos/categoria/${categoriaId}`),
    getCategorias: () => api.get('/categorias'),
    getProducto: (id) => api.get(`/productos/${id}`),
};

export const carritoAPI = {
    getCarrito: () => api.get('/carrito'),
    agregarAlCarrito: (producto_id, talla, cantidad = 1) => 
        api.post('/carrito', { producto_id, talla, cantidad }),
    eliminarDelCarrito: (itemId) => api.delete(`/carrito/${itemId}`),
    actualizarCantidad: (itemId, cantidad) => 
        api.put(`/carrito/${itemId}`, { cantidad }),
};

export default api;