import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const ProtectedRoute: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="bg-slate-900 text-slate-100 flex items-center justify-center h-screen">
        <div className="relative flex items-center justify-center">
            <div className="absolute h-16 w-16 rounded-full border-4 border-lime-500/50 border-t-lime-500 animate-spin"></div>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};
