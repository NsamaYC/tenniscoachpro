
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { TennisBallIcon } from '../components/icons/TennisBallIcon';

export const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would call your auth provider's reset password function.
    console.log('Password reset link sent to:', email);
    setSubmitted(true);
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white p-4 font-sans">
      <div className="w-full max-w-sm text-center">
        <TennisBallIcon className="w-16 h-16 text-lime-400 mx-auto mb-4" />
        <h1 className="text-3xl font-bold mb-2">Forgot Password?</h1>
        <p className="text-slate-400 mb-8">
          No worries, we'll send you reset instructions.
        </p>

        {submitted ? (
          <div className="bg-green-500/10 border border-green-500/30 text-green-300 p-4 rounded text-center">
            <h2 className="font-bold">Check your email</h2>
            <p className="text-sm mt-1">If an account with that email exists, we've sent a link to reset your password.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="sr-only">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-2.5 rounded bg-slate-800 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-lime-500 transition-all duration-200 shadow-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-lime-500 text-slate-900 font-bold py-2.5 rounded hover:bg-lime-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-lime-500 transition-all duration-200 active:scale-95"
            >
              Send Reset Link
            </button>
          </form>
        )}
        <div className="mt-8">
          <Link to="/login" className="text-sm text-lime-400 hover:text-lime-300 hover:underline transition-colors flex items-center justify-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            Back to Sign In
          </Link>
        </div>
      </div>
    </main>
  );
};
