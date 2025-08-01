import React, { useMemo } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { StudentProgressMetric, User } from '../types';

// Icons
import { BellIcon } from '../components/icons/BellIcon';
import { HomeIcon } from '../components/icons/HomeIcon';
import { BookOpenIcon } from '../components/icons/BookOpenIcon';
import { CalendarIcon } from '../components/icons/CalendarIcon';
import { FilmIcon } from '../components/icons/FilmIcon';
import { CloudArrowUpIcon } from '../components/icons/CloudArrowUpIcon';
import { ArrowTrendingUpIcon } from '../components/icons/ArrowTrendingUpIcon';
import { ArrowTrendingDownIcon } from '../components/icons/ArrowTrendingDownIcon';
import { ClipboardDocumentListIcon } from '../components/icons/ClipboardDocumentListIcon';
import { ChartBarIcon } from '../components/icons/ChartBarIcon';
import { ChatBubbleLeftRightIcon } from '../components/icons/ChatBubbleLeftRightIcon';

const TrendIcon: React.FC<{ trend: 'up' | 'down' | 'stable' }> = ({ trend }) => {
    if (trend === 'up') return <ArrowTrendingUpIcon className="w-5 h-5 text-green-400" />;
    if (trend === 'down') return <ArrowTrendingDownIcon className="w-5 h-5 text-red-400" />;
    return <span className="w-5 h-5 text-slate-500 font-bold">=</span>;
};


export const StudentDashboard: React.FC = () => {
    const { user, users, sessions, lessonsAndDrills, notifications, studentProgress } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const coach = useMemo(() => {
        if (!user?.coachIds?.[0]) return null;
        return users.find(u => u.id === user.coachIds![0]);
    }, [user, users]);

    const upcomingSessions = useMemo(() => {
        if (!user) return [];
        return sessions
            .filter(s => s.studentIds.includes(user.id) && s.startTime >= new Date())
            .sort((a, b) => a.startTime.getTime() - b.startTime.getTime())
            .slice(0, 5);
    }, [user, sessions]);
    
    const latestLessons = useMemo(() => {
        if (!user) return [];
        return lessonsAndDrills
            .filter(item => item.assignedTo?.includes(user.id) && item.status === 'published')
            .sort((a,b) => (b.publishDate?.getTime() ?? 0) - (a.publishDate?.getTime() ?? 0))
            .slice(0, 3);
    }, [user, lessonsAndDrills]);

    const unreadNotificationsCount = useMemo(() => {
        if (!user) return 0;
        return notifications.filter(n => n.recipientId === user.id && !n.read).length;
    }, [user, notifications]);

    const navItems = [
        { path: '/student_dashboard', icon: HomeIcon, label: 'Home' },
        { path: '/student_lessons', icon: BookOpenIcon, label: 'Lessons' },
        { path: '/student_schedule', icon: CalendarIcon, label: 'Schedule' },
        { path: '/student_progress', icon: ChartBarIcon, label: 'Progress' },
        { path: '/media_library', icon: FilmIcon, label: 'Media' },
        { path: '/messages', icon: ChatBubbleLeftRightIcon, label: 'Messages' },
    ];
    
    if (!user) {
        return <div className="bg-slate-900 text-slate-100 flex items-center justify-center h-screen">Loading...</div>;
    }

    return (
        <div className="bg-slate-900 text-slate-100 flex flex-col h-screen font-sans">
            {/* AppBar */}
            <header className="flex-shrink-0 bg-slate-900/80 backdrop-blur-sm z-20 shadow-md sticky top-0">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <button onClick={() => navigate('/profile_management')} className="flex items-center space-x-3 group">
                            <img src={user.photoUrl} alt="User Profile" className="w-10 h-10 rounded-full border-2 border-slate-700 group-hover:border-lime-400 transition-colors" />
                            <div>
                                <h1 className="text-lg font-bold tracking-tight text-white">Hello, {user.name.split(' ')[0]}!</h1>
                            </div>
                        </button>
                        <div className="flex items-center space-x-2">
                            <button onClick={() => navigate('/notifications')} className="relative p-2 rounded-full hover:bg-slate-700/50 transition-colors focus:outline-none focus:ring-2 focus:ring-lime-500">
                                <span className="sr-only">Notifications</span>
                                <BellIcon className="w-6 h-6" />
                                {unreadNotificationsCount > 0 && (
                                    <span className="absolute top-1 right-1 block h-4 w-4 rounded-full bg-red-500 text-white text-xs font-bold text-center leading-tight">
                                        {unreadNotificationsCount}
                                    </span>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto pb-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
                    
                    {/* Upcoming Sessions */}
                    <section className="animate-fade-in-up" style={{animationDelay: '100ms'}}>
                        <div className="flex justify-between items-center mb-3">
                            <h2 className="text-xl font-semibold text-lime-400">Upcoming Sessions</h2>
                            <Link to="/student_schedule" className="text-sm text-lime-400 hover:underline">View All</Link>
                        </div>
                        <div className="flex gap-4 -mx-4 px-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                            {upcomingSessions.length > 0 ? upcomingSessions.map(session => (
                                <Link to={`/session_detail/${session.id}`} key={session.id} className="flex-shrink-0 w-64 bg-slate-800 rounded-lg shadow-lg p-4 hover:bg-slate-700/50 transition-colors">
                                    <p className="font-bold text-white">{session.topic}</p>
                                    <p className="text-sm text-slate-400 mt-1">with {coach?.name || 'Coach'}</p>
                                    <p className="text-sm text-slate-300 mt-3 font-medium">{session.startTime.toLocaleDateString([], { weekday: 'long' })}</p>
                                    <p className="text-lime-400 font-semibold">{session.startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                </Link>
                            )) : <p className="text-slate-400">No upcoming sessions.</p>}
                        </div>
                    </section>

                    {/* Latest Lessons */}
                    <section className="animate-fade-in-up" style={{animationDelay: '200ms'}}>
                        <div className="flex justify-between items-center mb-3">
                            <h2 className="text-xl font-semibold text-lime-400">Latest Lessons & Drills</h2>
                            <Link to="/student_lessons" className="text-sm text-lime-400 hover:underline">View All</Link>
                        </div>
                         <div className="space-y-3">
                            {latestLessons.map(item => (
                                <Link to={`/lesson_editor/${item.id}`} key={item.id} className="bg-slate-800 rounded-lg p-3 flex items-center space-x-4 hover:bg-slate-700/50 transition-colors">
                                    <img src={item.mediaUrl} alt={item.title} className="w-16 h-16 rounded-md object-cover" />
                                    <div className="flex-1">
                                        <p className="font-bold text-white">{item.title}</p>
                                        <p className="text-sm text-slate-400 capitalize">{item.type} by {coach?.name || 'Coach'}</p>
                                    </div>
                                    <span className="text-xs bg-lime-500 text-slate-900 font-bold px-2 py-1 rounded-full">New</span>
                                </Link>
                            ))}
                        </div>
                    </section>

                    {/* Progress Snapshot */}
                    <section className="animate-fade-in-up" style={{animationDelay: '300ms'}}>
                         <div className="flex justify-between items-center mb-3">
                            <h2 className="text-xl font-semibold text-lime-400">My Progress Snapshot</h2>
                            <Link to="/student_progress" className="text-sm text-lime-400 hover:underline">View Details</Link>
                        </div>
                        <div className="bg-slate-800 rounded-lg shadow-lg p-4 space-y-4">
                            {studentProgress.map(metric => (
                                <div key={metric.name}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <p className="text-slate-300">{metric.name}</p>
                                        <div className="flex items-center gap-2">
                                            <TrendIcon trend={metric.trend} />
                                            <p className="font-bold text-lg text-white">{metric.value}%</p>
                                        </div>
                                    </div>
                                    <div className="w-full bg-slate-700 rounded-full h-2.5">
                                        <div className="bg-lime-500 h-2.5 rounded-full" style={{ width: `${metric.value}%` }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Quick Actions */}
                    <section className="animate-fade-in-up" style={{animationDelay: '400ms'}}>
                        <h2 className="text-xl font-semibold text-lime-400 mb-3">Quick Actions</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            <button onClick={() => navigate('/media_upload')} className="bg-slate-800 hover:bg-slate-700/50 p-4 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors">
                                <CloudArrowUpIcon className="w-8 h-8 text-lime-400" />
                                <span className="font-semibold text-white">Upload Clip</span>
                            </button>
                            <button onClick={() => navigate('/messages')} className="bg-slate-800 hover:bg-slate-700/50 p-4 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors">
                                <ChatBubbleLeftRightIcon className="w-8 h-8 text-lime-400" />
                                <span className="font-semibold text-white">Message Coach</span>
                            </button>
                             <button onClick={() => navigate('/practice_routines')} className="bg-slate-800 hover:bg-slate-700/50 p-4 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors">
                                <ClipboardDocumentListIcon className="w-8 h-8 text-lime-400" />
                                <span className="font-semibold text-white">Routines</span>
                            </button>
                        </div>
                    </section>
                </div>
            </main>

            {/* FAB */}
            <button
                onClick={() => navigate('/media_upload')}
                className="fixed z-30 bottom-20 right-6 bg-lime-500 hover:bg-lime-400 text-slate-900 rounded-full p-4 shadow-lg transition-transform duration-200 ease-in-out active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-lime-500"
                aria-label="Upload Media"
            >
                <CloudArrowUpIcon className="h-6 h-6" />
            </button>
            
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