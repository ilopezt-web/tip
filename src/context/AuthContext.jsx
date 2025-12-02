import { createContext, useState, useContext, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);

    // Verifica token almacenado al iniciar la aplicación
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            setIsAuthenticated(true);
        }
        setLoading(false);
    }, []);

    // Login: solicita token y actualiza estado
    const login = async (username, password) => {
        try {
            const response = await api.post('/api/auth/login', { username, password });
            const { token } = response.data;

            localStorage.setItem('token', token);
            setIsAuthenticated(true);
            setUser({ username });

            return true;
        } catch (error) {
            console.error("Error de login:", error);
            throw new Error("Credenciales inválidas");
        }
    };

    // Logout: limpia token y estado
    const logout = () => {
        localStorage.removeItem('token');
        setIsAuthenticated(false);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, login, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
}; 

export const useAuth = () => useContext(AuthContext);
