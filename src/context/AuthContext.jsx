import React, { createContext, useContext, useEffect, useState } from 'react';
import { authService } from '../services/api.js';
const AuthContext = createContext(undefined);
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(() => localStorage.getItem('civicfix_token'));
    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
        const initAuth = async () => {
            if (token) {
                try {
                    const userData = await authService.getMe();
                    setUser(userData);
                }
                catch (err) {
                    console.error('Session expired or invalid token:', err);
                    logout();
                }
            }
            else {
                setUser(null);
            }
            setIsLoading(false);
        };
        initAuth();
    }, [token]);
    const login = async (email, password) => {
        const response = await authService.login(email, password);
        localStorage.setItem('civicfix_token', response.token);
        setToken(response.token);
        setUser(response.user);
        return response.user;
    };
    const register = async (userData) => {
        const response = await authService.register(userData);
        localStorage.setItem('civicfix_token', response.token);
        setToken(response.token);
        setUser(response.user);
        return response.user;
    };
    const logout = () => {
        localStorage.removeItem('civicfix_token');
        setToken(null);
        setUser(null);
    };
    const updateUser = (updatedData) => {
        if (user) {
            setUser({ ...user, ...updatedData });
        }
    };
    return (<AuthContext.Provider value={{
            user,
            token,
            isLoading,
            login,
            register,
            logout,
            updateUser,
            isAuthenticated: !!user,
            isAdmin: user?.role === 'admin',
        }}>
      {children}
    </AuthContext.Provider>);
};
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};
