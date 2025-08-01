import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { ChevronLeftIcon } from '../components/icons/ChevronLeftIcon';

export const Notifications: React.FC = () => {
    const navigate = useNavigate();
    const { notifications } = useAuth();
    
    const unreadNotifications = notifications.filter(n => !n.read).sort((a,b) => b.timestamp.getTime() - a.timestamp.getTime());
    const readNotifications = notifications.filter(n => n.read).sort((a,b) => b.timestamp.getTime() - a.timestamp.getTime());

    const timeSince = (date: Date) => {
        const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
        let interval = seconds / 31536000;
        if (interval > 1) return Math.floor(interval) + "y ago";
        interval = seconds / 2592000;
        if (interval > 1) return Math.floor(interval) + "mo ago";
        interval = seconds / 86400;
        if (interval > 1) return Math.floor(interval) + "d ago";
        interval = seconds / 3600;
        if (interval > 1) return Math.floor(interval) + "h ago";
        interval = seconds / 60;
        if (interval > 1) return Math.floor(interval) + "m ago";
        return Math.floor(seconds) + "s ago";
    };

    return (
        <div className="bg-slate-900 text-slate-100 min-h-screen font-sans">
             <header className="bg-slate-800/80 backdrop-blur-sm sticky top-0 z-10 p-4 shadow-md">
                <div className="container mx-auto flex items-center justify-between">
                    <div className="flex items-center">
                        <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-slate-700/50 transition-colors">
                            <ChevronLeftIcon className="w-6 h-6 text-lime-400" />
                        </button>
                        <h1 className="text-xl font-bold ml-4">Notifications</h1>
                    </div>
                    <button className="text-sm text-lime-400 hover:underline">Mark all as read</button>
                </div>
            </header>
            <main className="container mx-auto p-4 animate-fade-in-up">
                <div className="space-y-6">
                    <section>
                        <h2 className="text-lg font-semibold text-lime-400 mb-3 px-2">Unread</h2>
                        <div className="bg-slate-800 rounded-lg shadow-lg">
                            <ul className="divide-y divide-slate-700">
                                {unreadNotifications.length > 0 ? unreadNotifications.map(n => (
                                    <li key={n.id} className="p-4 flex items-start space-x-4">
                                        <span className="mt-1.5 block h-2.5 w-2.5 flex-shrink-0 rounded-full bg-lime-400"></span>
                                        <div className="flex-1">
                                            <p className="text-slate-200">{n.message}</p>
                                            <p className="text-xs text-slate-400 mt-1">{timeSince(n.timestamp)}</p>
                                        </div>
                                    </li>
                                )) : (
                                    <p className="text-slate-400 p-4 text-center">No unread notifications.</p>
                                )}
                            </ul>
                        </div>
                    </section>
                    <section>
                        <h2 className="text-lg font-semibold text-lime-400 mb-3 px-2">Read</h2>
                        <div className="bg-slate-800 rounded-lg shadow-lg">
                            <ul className="divide-y divide-slate-700">
                               {readNotifications.length > 0 ? readNotifications.map(n => (
                                    <li key={n.id} className="p-4 flex items-start space-x-4">
                                         <span className="mt-1.5 block h-2.5 w-2.5 flex-shrink-0 rounded-full bg-slate-600"></span>
                                        <div className="flex-1">
                                            <p className="text-slate-400">{n.message}</p>
                                            <p className="text-xs text-slate-500 mt-1">{timeSince(n.timestamp)}</p>
                                        </div>
                                    </li>
                                )) : (
                                     <p className="text-slate-400 p-4 text-center">No older notifications.</p>
                                )}
                            </ul>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
};