import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Verificar si hay usuario logueado al cargar la app
    useEffect(() => {
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');
        
        if (token && userData) {
            try {
                setUser(JSON.parse(userData));
                
                // Verificar con el servidor que el token sea válido
                authAPI.verify()
                    .then(response => {
                        if (!response.data.valid) {
                            logout();
                        }
                    })
                    .catch(() => {
                        logout();
                    });
            } catch (error) {
                logout();
            }
        }
        setLoading(false);
    }, []);

    // Función para login
    const login = async (email, password) => {
        try {
            const response = await authAPI.login(email, password);
            const { token, user } = response.data;
            
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));
            setUser(user);
            
            return { success: true, user };
        } catch (error) {
            return { 
                success: false, 
                error: error.response?.data?.error || 'Error en el login' 
            };
        }
    };

    // Función para registro
    const register = async (nombre, email, password, telefono) => {
        try {
            const response = await authAPI.register(nombre, email, password, telefono);
            return { success: true, data: response.data };
        } catch (error) {
            return { 
                success: false, 
                error: error.response?.data?.error || 'Error en el registro' 
            };
        }
    };

    // Función para logout
    const logout = () => {
        authAPI.logout();
        setUser(null);
    };

    const value = {
        user,
        login,
        register,
        logout,
        loading,
        isAuthenticated: !!user
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};