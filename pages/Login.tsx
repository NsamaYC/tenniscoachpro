import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { TennisBallIcon } from '../components/icons/TennisBallIcon';
import { useAuth } from '../hooks/useAuth';
import { UserRole } from '../types';

export const Login: React.FC = () => {
  const { login, user, loading, users } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      const targetPath = user.role === UserRole.Coach ? '/coach_dashboard' : '/student_dashboard';
      navigate(targetPath, { replace: true });
    }
  }, [user, navigate]);

  const handleLogin = (userId: string) => {
    login(userId);
  };

  const userButtonClasses = "w-full text-left p-4 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700/50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-lime-500 transition-all duration-200 active:scale-95 flex items-center space-x-4";

  // Prevent rendering login options if already logged in and about to redirect.
  if (loading || user) {
     return (
      <main className="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white p-4 font-sans">
      </main>
     );
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white p-4 font-sans animate-fade-in-up">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <TennisBallIcon className="w-16 h-16 text-lime-400 mx-auto mb-4" />
          <h1 className="text-3xl font-bold">Select Profile</h1>
          <p className="text-slate-400 mt-2">Choose a profile to continue.</p>
        </div>

        <div className="space-y-4">
          {users.map((mockUser) => (
            <button
              key={mockUser.id}
              onClick={() => handleLogin(mockUser.id)}
              className={userButtonClasses}
            >
              <img src={mockUser.photoUrl} alt={mockUser.name} className="w-12 h-12 rounded-full border-2 border-slate-600"/>
              <div>
                <p className="font-bold text-white">{mockUser.name}</p>
                <p className="text-sm text-lime-400 capitalize">{mockUser.role}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </main>
  );
};