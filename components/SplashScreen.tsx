
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { UserRole } from '../types';
import { TennisBallIcon } from './icons/TennisBallIcon';

export const SplashScreen: React.FC = () => {
  const { loading, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading) {
      if (user) {
        navigate(user.role === UserRole.Coach ? '/coach_dashboard' : '/student_dashboard');
      } else {
        navigate('/login');
      }
    }
  }, [loading, user, navigate]);

  return (
    <main className="flex flex-col items-center justify-center h-screen bg-slate-900 text-slate-100" role="status" aria-busy="true" aria-live="polite">
      <div className="relative flex items-center justify-center">
        <div className="absolute h-32 w-32 rounded-full border-4 border-lime-500/50 border-t-lime-500 animate-spin"></div>
        <TennisBallIcon className="h-24 w-24" />
      </div>
      <h1 className="text-4xl font-bold mt-8 tracking-wider font-sans">Tennis Pro Coach</h1>
      <p className="mt-2 text-slate-400 animate-pulse">Verifying session...</p>
    </main>
  );
};
