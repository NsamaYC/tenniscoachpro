import React, { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { ChevronLeftIcon } from '../components/icons/ChevronLeftIcon';
import { PlusIcon } from '../components/icons/PlusIcon';
import { XMarkIcon } from '../components/icons/XMarkIcon';
import { BookOpenIcon } from '../components/icons/BookOpenIcon';
import { HomeIcon } from '../components/icons/HomeIcon';
import { CalendarIcon } from '../components/icons/CalendarIcon';
import { ChartBarIcon } from '../components/icons/ChartBarIcon';
import { FilmIcon } from '../components/icons/FilmIcon';
import { ChatBubbleLeftRightIcon } from '../components/icons/ChatBubbleLeftRightIcon';
import { Drill } from '../types';

export const PracticeRoutines: React.FC = () => {
    const navigate = useNavigate();
    const { user, lessonsAndDrills } = useAuth();
    
    const [routineDrills, setRoutineDrills] = useState<Drill[]>([]);
    
    const availableDrills = useMemo(() => {
        if (!user) return [];
        return lessonsAndDrills.filter(
            item => item.type === 'drill' && item.assignedTo?.includes(user.id) && !routineDrills.find(rd => rd.id === item.id)
        ) as Drill[];
    }, [user, lessonsAndDrills, routineDrills]);

    const addDrillToRoutine = (drill: Drill) => {
        setRoutineDrills(prev => [...prev, drill]);
    };
    
    const removeDrillFromRoutine = (drillId: string) => {
        setRoutineDrills(prev => prev.filter(d => d.id !== drillId));
    };

    const navItems = [
        { path: '/student_dashboard', icon: HomeIcon, label: 'Home' },
        { path: '/student_lessons', icon: BookOpenIcon, label: 'Lessons' },
        { path: '/student_schedule', icon: CalendarIcon, label: 'Schedule' },
        { path: '/student_progress', icon: ChartBarIcon, label: 'Progress' },
        { path: '/media_library', icon: FilmIcon, label: 'Media' },
        { path: '/messages', icon: ChatBubbleLeftRightIcon, label: 'Messages' },
    ];

    return (
        <div className="bg-slate-900 text-slate-100 flex flex-col h-screen font-sans">
             <header className="flex-shrink-0 bg-slate-800/80 backdrop-blur-sm sticky top-0 z-10 p-4 shadow-md">
                <div className="container mx-auto flex items-center">
                    <button onClick={() => navigate('/student_dashboard')} className="p-2 rounded-full hover:bg-slate-700/50 transition-colors">
                        <ChevronLeftIcon className="w-6 h-6 text-lime-400" />
                    </button>
                    <h1 className="text-xl font-bold ml-4">Practice Routines</h1>
                </div>
            </header>
            <main className="flex-1 overflow-y-auto p-6 pb-24 animate-fade-in-up">
                <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Available Drills */}
                    <section>
                        <h2 className="text-xl font-semibold text-lime-400 mb-4">Available Drills</h2>
                        <div className="space-y-3">
                            {availableDrills.map((drill, index) => (
                                <div key={drill.id} className="bg-slate-800 rounded-lg p-3 flex items-center space-x-4 animate-fade-in-up" style={{ animationDelay: `${index * 50}ms` }}>
                                    <img src={drill.mediaUrl} alt={drill.title} className="w-12 h-12 rounded-md object-cover"/>
                                    <div className="flex-1">
                                        <p className="font-bold text-white">{drill.title}</p>
                                        <p className="text-xs text-slate-400">{drill.focusArea}</p>
                                    </div>
                                    <button onClick={() => addDrillToRoutine(drill)} className="p-2 bg-slate-700 hover:bg-lime-500 hover:text-slate-900 rounded-full transition-colors">
                                        <PlusIcon className="w-5 h-5"/>
                                    </button>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Today's Routine */}
                    <section>
                        <h2 className="text-xl font-semibold text-lime-400 mb-4">Today's Routine</h2>
                        <div className="bg-slate-800 rounded-lg p-4 space-y-3 min-h-[200px]">
                            {routineDrills.length > 0 ? routineDrills.map((drill, index) => (
                                 <div key={drill.id} className="bg-slate-700 rounded-lg p-3 flex items-center space-x-4 animate-fade-in-up" style={{ animationDelay: `${index * 50}ms` }}>
                                    <div className="flex-1">
                                        <p className="font-semibold text-white">{drill.title}</p>
                                    </div>
                                     <button onClick={() => removeDrillFromRoutine(drill.id)} className="p-2 hover:bg-red-500/20 rounded-full transition-colors">
                                        <XMarkIcon className="w-5 h-5 text-red-400"/>
                                    </button>
                                </div>
                            )) : (
                                <div className="text-center py-10">
                                    <p className="text-slate-400">Add drills from the left to build your routine.</p>
                                </div>
                            )}
                        </div>
                    </section>
                </div>
            </main>
            <nav className="fixed bottom-0 left-0 right-0 h-16 bg-slate-800 border-t border-slate-700 flex justify-around items-center z-20">
                {navItems.map(item => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`flex flex-col items-center justify-center transition-colors flex-1 py-1 text-center text-slate-400 hover:text-lime-400`}
                    >
                        <item.icon className="w-6 h-6 mb-1" />
                        <span className="text-xs font-medium">{item.label}</span>
                    </Link>
                ))}
            </nav>
        </div>
    );
};
