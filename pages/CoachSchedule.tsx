import React, { useState, useMemo, useCallback } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Session } from '../types';

// Icons
import { PlusIcon } from '../components/icons/PlusIcon';
import { HomeIcon } from '../components/icons/HomeIcon';
import { UsersIcon } from '../components/icons/UsersIcon';
import { BookOpenIcon } from '../components/icons/BookOpenIcon';
import { CalendarIcon } from '../components/icons/CalendarIcon';
import { FilmIcon } from '../components/icons/FilmIcon';
import { ChevronLeftIcon } from '../components/icons/ChevronLeftIcon';
import { ChevronRightIcon } from '../components/icons/ChevronRightIcon';
import { CalendarPlusIcon } from '../components/icons/CalendarPlusIcon';
import { ClockIcon } from '../components/icons/ClockIcon';
import { CheckCircleIcon } from '../components/icons/CheckCircleIcon';
import { XCircleIcon } from '../components/icons/XCircleIcon';
import { ChatBubbleLeftRightIcon } from '../components/icons/ChatBubbleLeftRightIcon';

const SessionStatusIcon: React.FC<{ status: Session['status'] }> = ({ status }) => {
    switch (status) {
        case 'scheduled':
            return <ClockIcon className="w-5 h-5 text-blue-400" />;
        case 'completed':
            return <CheckCircleIcon className="w-5 h-5 text-green-400" />;
        case 'cancelled':
            return <XCircleIcon className="w-5 h-5 text-red-400" />;
        default:
            return null;
    }
};

const formatTime = (date: Date) => date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });

export const CoachSchedule: React.FC = () => {
    const { user, sessions } = useAuth();
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());
    const location = useLocation();
    const navigate = useNavigate();

    const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
    const startingDayOfWeek = firstDayOfMonth.getDay();

    const sessionsByDay = useMemo(() => {
        const map = new Map<string, Session[]>();
        if (user) {
            sessions
                .filter(s => s.coachId === user.id)
                .forEach(s => {
                    const dateKey = s.startTime.toDateString();
                    if (!map.has(dateKey)) {
                        map.set(dateKey, []);
                    }
                    map.get(dateKey)!.push(s);
                });
        }
        return map;
    }, [user, sessions]);

    const sessionsForSelectedDay = useMemo(() => {
        return sessionsByDay.get(selectedDate.toDateString())?.sort((a,b) => a.startTime.getTime() - b.startTime.getTime()) ?? [];
    }, [selectedDate, sessionsByDay]);

    const changeMonth = (amount: number) => {
        setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + amount, 1));
    };

    const navItems = [
        { path: '/coach_dashboard', icon: HomeIcon, label: 'Home' },
        { path: '/coach_students', icon: UsersIcon, label: 'Students' },
        { path: '/coach_lessons', icon: BookOpenIcon, label: 'Lessons' },
        { path: '/messages', icon: ChatBubbleLeftRightIcon, label: 'Messages' },
        { path: '/coach_schedule', icon: CalendarIcon, label: 'Schedule' },
        { path: '/media_library', icon: FilmIcon, label: 'Media' },
    ];
    
    if (!user) {
        return <div className="bg-slate-900 text-slate-100 flex items-center justify-center h-screen">Loading...</div>;
    }

    const calendarDays = Array.from({ length: startingDayOfWeek }, (_, i) => <div key={`empty-${i}`}></div>);
    for (let day = 1; day <= daysInMonth; day++) {
        const dayDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
        const dayDateString = dayDate.toDateString();
        const isToday = dayDateString === new Date().toDateString();
        const isSelected = dayDateString === selectedDate.toDateString();
        const hasSessions = sessionsByDay.has(dayDateString);

        calendarDays.push(
            <div key={day} className="flex justify-center items-center">
                 <button 
                    onClick={() => setSelectedDate(dayDate)}
                    className={`h-10 w-10 flex flex-col items-center justify-center rounded-full transition-all duration-200 
                    ${isSelected ? 'bg-lime-500 text-slate-900 font-bold' : 'hover:bg-slate-700'}
                    ${!isSelected && isToday ? 'border-2 border-lime-400' : ''}
                    ${!isSelected && !isToday ? 'text-white' : ''}
                    `}
                >
                    <span>{day}</span>
                    {hasSessions && <div className={`h-1.5 w-1.5 rounded-full mt-0.5 ${isSelected ? 'bg-slate-900' : 'bg-lime-400'}`}></div>}
                </button>
            </div>
        );
    }
    
    return (
        <div className="bg-slate-900 text-slate-100 flex flex-col h-screen font-sans">
            <header className="flex-shrink-0 bg-slate-900/80 backdrop-blur-sm z-20 shadow-md sticky top-0">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                       <h1 className="text-xl font-bold tracking-tight text-white">My Schedule</h1>
                       <button onClick={() => navigate('/session_editor')} className="p-2 rounded-full hover:bg-slate-700/50 transition-colors focus:outline-none focus:ring-2 focus:ring-lime-500">
                           <CalendarPlusIcon className="w-6 h-6" />
                       </button>
                    </div>
                </div>
            </header>

            <main className="flex-1 overflow-y-auto pb-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    {/* Calendar */}
                    <div className="bg-slate-800 rounded-lg p-4 shadow-lg">
                        <div className="flex items-center justify-between mb-4">
                            <button onClick={() => changeMonth(-1)} className="p-2 rounded-full hover:bg-slate-700/50"><ChevronLeftIcon className="w-6 h-6"/></button>
                            <h2 className="text-lg font-semibold text-lime-400">{currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}</h2>
                            <button onClick={() => changeMonth(1)} className="p-2 rounded-full hover:bg-slate-700/50"><ChevronRightIcon className="w-6 h-6"/></button>
                        </div>
                        <div className="grid grid-cols-7 gap-y-2 text-center text-sm text-slate-400 mb-2">
                           {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => <div key={day}>{day.slice(0,1)}</div>)}
                        </div>
                        <div className="grid grid-cols-7 gap-y-2">
                            {calendarDays}
                        </div>
                    </div>

                    {/* Session List */}
                    <div className="mt-6">
                         <h3 className="text-lg font-semibold text-white mb-3">
                            Sessions for {selectedDate.toLocaleDateString('default', { weekday: 'long', month: 'long', day: 'numeric' })}
                        </h3>
                        {sessionsForSelectedDay.length > 0 ? (
                            <div className="space-y-3">
                                {sessionsForSelectedDay.map((session, index) => (
                                    <div 
                                        key={session.id} 
                                        className="bg-slate-800 rounded-lg p-4 flex items-center space-x-4 animate-fade-in-up cursor-pointer hover:bg-slate-700/50 transition-transform hover:-translate-y-0.5" 
                                        style={{ animationDelay: `${index * 50}ms` }}
                                        onClick={() => navigate(`/session_editor/${session.id}`)}
                                    >
                                        <div className="flex flex-col items-center justify-center w-20">
                                          <p className="font-bold text-white">{formatTime(session.startTime)}</p>
                                          <p className="text-xs text-slate-400">to {formatTime(session.endTime)}</p>
                                        </div>
                                        <div className="flex-1 border-l-2 border-slate-700 pl-4">
                                            <p className={`font-semibold text-white ${session.status === 'cancelled' ? 'line-through' : ''}`}>{session.topic}</p>
                                            <p className="text-sm text-slate-400">{session.studentNames.join(', ')}</p>
                                        </div>
                                        <div className="flex flex-col items-center">
                                            <SessionStatusIcon status={session.status}/>
                                            <span className="text-xs text-slate-500 mt-1 capitalize">{session.status}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-10 bg-slate-800 rounded-lg animate-fade-in-up">
                                <CalendarIcon className="w-12 h-12 mx-auto text-slate-600" />
                                <p className="mt-4 text-slate-400">No sessions scheduled for this day.</p>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <button
                onClick={() => navigate('/session_editor')}
                className="fixed z-30 bottom-20 right-6 bg-lime-500 hover:bg-lime-400 text-slate-900 rounded-full p-4 shadow-lg transition-transform duration-200 ease-in-out active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-lime-500"
                aria-label="Add new session"
            >
                <PlusIcon className="h-6 w-6" />
            </button>

            <nav className="fixed bottom-0 left-0 right-0 h-16 bg-slate-800 border-t border-slate-700 flex justify-around items-center z-20">
                {navItems.map(item => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`flex flex-col items-center justify-center transition-colors flex-1 py-1 text-center
                            ${ (item.path === '/coach_dashboard' ? location.pathname === item.path : location.pathname.startsWith(item.path))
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