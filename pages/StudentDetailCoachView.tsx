import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { ChevronLeftIcon } from '../components/icons/ChevronLeftIcon';

export const StudentDetailCoachView: React.FC = () => {
    const { studentId } = useParams<{ studentId: string }>();
    const navigate = useNavigate();
    const { users } = useAuth();
    const student = users.find(u => u.id === studentId);

    if (!student) {
        return (
             <div className="flex flex-col items-center justify-center h-screen bg-slate-900 text-slate-100 font-sans">
                <h1 className="text-2xl font-bold text-red-400">Student Not Found</h1>
                 <button onClick={() => navigate(-1)} className="mt-4 flex items-center gap-2 text-lime-400 hover:underline">
                    <ChevronLeftIcon className="w-5 h-5" />
                    Go Back
                </button>
            </div>
        )
    }

    return (
        <div className="bg-slate-900 text-slate-100 min-h-screen font-sans">
             <header className="bg-slate-800/80 backdrop-blur-sm sticky top-0 z-10 p-4 shadow-md">
                <div className="container mx-auto flex items-center">
                    <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-slate-700/50 transition-colors">
                        <ChevronLeftIcon className="w-6 h-6 text-lime-400" />
                    </button>
                    <h1 className="text-xl font-bold ml-4">Student Profile</h1>
                </div>
            </header>
            <main className="container mx-auto p-6 text-center animate-fade-in-up">
                 <img src={student.photoUrl} alt={student.name} className="w-32 h-32 rounded-full border-4 border-lime-400 object-cover mx-auto mb-4" />
                <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-green-500">{student.name}</h2>
                <p className="text-slate-400 mt-2">{student.email}</p>
                <div className="mt-8 p-6 bg-slate-800 rounded-lg">
                    <p className="text-lg">This is the detail view for {student.name}.</p>
                    <p className="mt-2 text-slate-400">More detailed components and data will be built out here.</p>
                </div>
            </main>
        </div>
    );
};