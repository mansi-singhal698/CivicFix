import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
export const ProtectedRoute = ({ children, requireAdmin = false }) => {
    const { isAuthenticated, isAdmin, loading } = useAuth();
    const location = useLocation();
    if (loading) {
        return (<div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 text-xs font-semibold text-slate-500">
        Authenticating CivicFix session...
      </div>);
    }
    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location }} replace/>;
    }
    if (requireAdmin && !isAdmin) {
        return <Navigate to="/citizen/dashboard" replace/>;
    }
    return <>{children}</>;
};
