import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { ChevronLeftIcon } from '../components/icons/ChevronLeftIcon';
import { UserRole } from '../types';

export const ProfileManagement: React.FC = () => {
    const navigate = useNavigate();
    const { user, logout, updateUser } = useAuth();
    
    const [name, setName] = useState('');
    const [photoUrl, setPhotoUrl] = useState('');
    const [specialization, setSpecialization] = useState('');
    const [availability, setAvailability] = useState<'available' | 'busy' | 'unavailable'>('unavailable');

    useEffect(() => {
        if (user) {
            setName(user.name);
            setPhotoUrl(user.photoUrl);
            setSpecialization(user.specialization || '');
            setAvailability(user.availabilityStatus || 'unavailable');
        }
    }, [user]);
    
    const handleLogout = () => {
        logout();
        navigate('/login', { replace: true });
    };

    if (!user) {
        return (
             <div className="flex items-center justify-center h-screen bg-slate-900 text-slate-100">
                Loading...
            </div>
        )
    }
    
    const handleChangePhoto = () => {
        const newUrl = prompt("Enter new photo URL:", photoUrl);
        if (newUrl) {
            setPhotoUrl(newUrl);
        }
    }

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        const updatedUser = {
            ...user,
            name,
            photoUrl,
            specialization,
            availabilityStatus: availability,
        };
        updateUser(updatedUser);
        navigate(-1); // Go back after saving
    };

    return (
        <div className="bg-slate-900 text-slate-100 min-h-screen font-sans">
             <header className="bg-slate-800/80 backdrop-blur-sm sticky top-0 z-10 p-4 shadow-md">
                <div className="container mx-auto flex items-center">
                    <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-slate-700/50 transition-colors">
                        <ChevronLeftIcon className="w-6 h-6 text-lime-400" />
                    </button>
                    <h1 className="text-xl font-bold ml-4">Profile Management</h1>
                </div>
            </header>
            <main className="container mx-auto p-6 animate-fade-in-up">
                 <form onSubmit={handleSave} className="bg-slate-800 p-8 rounded-lg max-w-2xl mx-auto shadow-lg">
                    <div className="flex flex-col items-center mb-8">
                        <div className="relative">
                            <img src={photoUrl} alt={name} className="w-24 h-24 rounded-full border-4 border-lime-400 object-cover" />
                            <button type="button" onClick={handleChangePhoto} className="absolute -bottom-2 -right-2 bg-slate-600 hover:bg-slate-500 text-white p-2 rounded-full border-2 border-slate-800">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" /><path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" /></svg>
                            </button>
                        </div>
                        <h2 className="text-2xl font-bold text-white mt-4">{name}</h2>
                        <p className="text-slate-400">{user.email}</p>
                    </div>

                    <div className="space-y-6">
                        {user.role === UserRole.Coach && (
                            <>
                                <div>
                                    <label htmlFor="specialization" className="block text-sm font-medium text-slate-300 mb-2">Specialization</label>
                                    <input
                                        id="specialization"
                                        type="text"
                                        value={specialization}
                                        onChange={(e) => setSpecialization(e.target.value)}
                                        className="w-full px-4 py-2.5 rounded bg-slate-700 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-lime-500"
                                        placeholder="e.g., Junior Development"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">Availability Status</label>
                                    <div className="grid grid-cols-3 gap-2 rounded-lg bg-slate-700 p-1">
                                        {(['available', 'busy', 'unavailable'] as const).map(status => (
                                            <button
                                                key={status}
                                                type="button"
                                                onClick={() => setAvailability(status)}
                                                className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors capitalize ${availability === status ? 'bg-lime-500 text-slate-900' : 'text-slate-300 hover:bg-slate-600'}`}
                                            >
                                                {status}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">Certifications</label>
                                    <div className="flex flex-wrap gap-2">
                                        {user.certifications?.map(cert => (
                                            <span key={cert} className="text-sm bg-slate-700 text-lime-300 px-3 py-1 rounded-full">{cert}</span>
                                        ))}
                                    </div>
                                </div>
                            </>
                        )}
                         <div className="mt-8 border-t border-slate-700 pt-6 space-y-4">
                             <button type="submit" className="w-full bg-lime-500 text-slate-900 font-bold py-2.5 rounded hover:bg-lime-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-lime-500 transition-all duration-200 active:scale-95">
                                Save Changes
                            </button>
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="w-full bg-slate-700 text-slate-300 font-bold py-2.5 rounded hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-red-500 transition-all duration-200 active:scale-95"
                            >
                                Sign Out
                            </button>
                        </div>
                    </div>
                 </form>
            </main>
        </div>
    );
};