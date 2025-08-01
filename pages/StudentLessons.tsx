import React from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { ChevronLeftIcon } from '../components/icons/ChevronLeftIcon';
import { BookOpenIcon } from '../components/icons/BookOpenIcon';
import { HomeIcon } from '../components/icons/HomeIcon';
import { CalendarIcon } from '../components/icons/CalendarIcon';
import { FilmIcon } from '../components/icons/FilmIcon';
import { ChartBarIcon } from '../components/icons/ChartBarIcon';
import { ChatBubbleLeftRightIcon } from '../components/icons/ChatBubbleLeftRightIcon';


export const StudentLessons: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();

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
                    <h1 className="text-xl font-bold ml-4">My Lessons & Drills</h1>
                </div>
            </header>
            <main className="flex flex-col items-center justify-center h-full flex-1 text-center p-6 pb-24 animate-fade-in-up">
                <BookOpenIcon className="w-16 h-16 mx-auto text-slate-600" />
                <h2 className="mt-4 text-2xl font-bold text-white">All Lessons & Drills</h2>
                <p className="mt-2 text-slate-400">This page will show a complete list of all assigned content.</p>
            </main>
             {/* Bottom Navigation */}
            <nav className="fixed bottom-0 left-0 right-0 h-16 bg-slate-800 border-t border-slate-700 flex justify-around items-center z-20">
                {navItems.map(item => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`flex flex-col items-center justify-center transition-colors flex-1 py-1 text-center
                            ${ (item.path === '/student_dashboard' ? location.pathname === item.path : location.pathname.startsWith(item.path))
                                ? 'text-lime-400' 
                                : 'text-slate-400 hover:text-lime-400'
                            }`
                        }
                    >
                        <item.icon className="w-6 h-6 mb-1" />
                        <span className="text-xs font-medium">{item.label}</span>
                    </Link>
                ))}
            </nav>
        </div>
    );
};