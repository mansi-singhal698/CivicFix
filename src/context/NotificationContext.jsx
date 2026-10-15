import React, { createContext, useContext, useEffect, useState } from 'react';
import { notificationService } from '../services/api.js';
import { useAuth } from './AuthContext.jsx';
const NotificationContext = createContext(undefined);
export const NotificationProvider = ({ children }) => {
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const { isAuthenticated } = useAuth();
    const refreshNotifications = async () => {
        if (!isAuthenticated)
            return;
        try {
            setIsLoading(true);
            const data = await notificationService.getNotifications();
            setNotifications(data.notifications);
            setUnreadCount(data.unreadCount);
        }
        catch (err) {
            console.error('Error loading notifications:', err);
        }
        finally {
            setIsLoading(false);
        }
    };
    useEffect(() => {
        refreshNotifications();
        const interval = setInterval(() => {
            if (isAuthenticated) {
                refreshNotifications();
            }
        }, 15000); // Polling every 15s
        return () => clearInterval(interval);
    }, [isAuthenticated]);
    const markAsRead = async (id) => {
        try {
            await notificationService.markRead(id);
            setNotifications((prev) => prev.map((n) => (n._id === id ? { ...n, isRead: true } : n)));
            setUnreadCount((prev) => Math.max(0, prev - 1));
        }
        catch (err) {
            console.error('Failed to mark read:', err);
        }
    };
    const markAllAsRead = async () => {
        try {
            await notificationService.markAllRead();
            setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
            setUnreadCount(0);
        }
        catch (err) {
            console.error('Failed to mark all read:', err);
        }
    };
    return (<NotificationContext.Provider value={{
            notifications,
            unreadCount,
            isLoading,
            refreshNotifications,
            markAsRead,
            markAllAsRead,
        }}>
      {children}
    </NotificationContext.Provider>);
};
export const useNotifications = () => {
    const context = useContext(NotificationContext);
    if (!context) {
        throw new Error('useNotifications must be used within NotificationProvider');
    }
    return context;
};
