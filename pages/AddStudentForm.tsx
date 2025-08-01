import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeftIcon } from '../components/icons/ChevronLeftIcon';

export const AddStudentForm: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-slate-900 text-slate-100 min-h-screen font-sans">
            <header className="bg-slate-800/80 backdrop-blur-sm sticky top-0 z-10 p-4 shadow-md">
                <div className="container mx-auto flex items-center">
                    <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-slate-700/50 transition-colors">
                        <ChevronLeftIcon className="w-6 h-6 text-lime-400" />
                    </button>
                    <h1 className="text-xl font-bold ml-4">Add New Student</h1>
                </div>
            </header>
            <main className="container mx-auto p-6 animate-fade-in-up">
                <div className="bg-slate-800 p-8 rounded-lg max-w-lg mx-auto shadow-lg">
                    <h2 className="text-2xl font-bold mb-6 text-white">Student Information</h2>
                    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                        <div>
                            <label htmlFor="student-name" className="block text-sm font-medium text-slate-300 mb-1">Full Name</label>
                            <input type="text" id="student-name" className="w-full px-4 py-2.5 rounded bg-slate-700 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-lime-500 transition-all duration-200" placeholder="e.g., Alex Morgan" />
                        </div>
                         <div>
                            <label htmlFor="student-email" className="block text-sm font-medium text-slate-300 mb-1">Email Address</label>
                            <input type="email" id="student-email" className="w-full px-4 py-2.5 rounded bg-slate-700 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-lime-500 transition-all duration-200" placeholder="e.g., alex.m@example.com" />
                        </div>
                        <div className="pt-4">
                             <button type="submit" className="w-full bg-lime-500 text-slate-900 font-bold py-2.5 rounded hover:bg-lime-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-lime-500 transition-all duration-200 active:scale-95">
                                Send Invite
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
};