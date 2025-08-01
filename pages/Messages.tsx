import React, { useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Message, UserRole } from '../types';

// Icons
import { HomeIcon } from '../components/icons/HomeIcon';
import { UsersIcon } from '../components/icons/UsersIcon';
import { BookOpenIcon } from '../components/icons/BookOpenIcon';
import { CalendarIcon } from '../components/icons/CalendarIcon';
import { FilmIcon } from '../components/icons/FilmIcon';
import { ChatBubbleLeftRightIcon } from '../components/icons/ChatBubbleLeftRightIcon';
import { SearchIcon } from '../components/icons/SearchIcon';
import { ChartBarIcon } from '../components/icons/ChartBarIcon';

export const Messages: React.FC = () => {
    const { user, users, messages } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const isCoach = user?.role === UserRole.Coach;

    const threads = useMemo(() => {
        if (!user) return [];

        // Group messages by conversation thread
        const conversations = new Map<string, Message[]>();
        messages.forEach(msg => {
            if (msg.senderId === user.id || msg.recipientId === user.id) {
                const otherParticipantId = msg.senderId === user.id ? msg.recipientId : msg.senderId;
                if (!conversations.has(otherParticipantId)) {
                    conversations.set(otherParticipantId, []);
                }
                conversations.get(otherParticipantId)!.push(msg);
            }
        });

        const sortedConversations = Array.from(conversations.values());
        
        // For each conversation, sort messages by timestamp
        sortedConversations.forEach(thread => {
            thread.sort((a,b) => b.timestamp.getTime() - a.timestamp.getTime());
        });

        // Sort conversations by the timestamp of the latest message
        return sortedConversations.sort((a,b) => b[0].timestamp.getTime() - a[0].timestamp.getTime());

    }, [messages, user]);
    
    const formatTime = (date: Date) => {
        const now = new Date();
        if (date.toDateString() === now.toDateString()) {
             return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
        }
        return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }

    const coachNavItems = [
        { path: '/coach_dashboard', icon: HomeIcon, label: 'Home' },
        { path: '/coach_students', icon: UsersIcon, label: 'Students' },
        { path: '/coach_lessons', icon: BookOpenIcon, label: 'Lessons' },
        { path: '/messages', icon: ChatBubbleLeftRightIcon, label: 'Messages' },
        { path: '/coach_schedule', icon: CalendarIcon, label: 'Schedule' },
        { path: '/media_library', icon: FilmIcon, label: 'Media' },
    ];
    
     const studentNavItems = [
        { path: '/student_dashboard', icon: HomeIcon, label: 'Home' },
        { path: '/student_lessons', icon: BookOpenIcon, label: 'Lessons' },
        { path: '/student_schedule', icon: CalendarIcon, label: 'Schedule' },
        { path: '/student_progress', icon: ChartBarIcon, label: 'Progress' },
        { path: '/media_library', icon: FilmIcon, label: 'Media' },
        { path: '/messages', icon: ChatBubbleLeftRightIcon, label: 'Messages' },
    ];

    const navItems = isCoach ? coachNavItems : studentNavItems;

    if (!user) {
        return <div className="bg-slate-900 text-slate-100 flex items-center justify-center h-screen">Loading...</div>;
    }
    
    return (
        <div className="bg-slate-900 text-slate-100 flex flex-col h-screen font-sans">
            <header className="flex-shrink-0 bg-slate-900/80 backdrop-blur-sm z-20 shadow-md sticky top-0">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                       <h1 className="text-xl font-bold tracking-tight text-white">Messages</h1>
                       <button className="p-2 rounded-full hover:bg-slate-700/50 transition-colors focus:outline-none focus:ring-2 focus:ring-lime-500">
                           <SearchIcon className="w-6 h-6" />
                       </button>
                    </div>
                </div>
            </header>

            <main className="flex-1 overflow-y-auto pb-24">
                <div className="container mx-auto px-0 sm:px-4 lg:px-8 py-4">
                   <ul className="divide-y divide-slate-800">
                       {threads.map(thread => {
                           const latestMessage = thread[0];
                           const otherParticipantId = latestMessage.senderId === user.id ? latestMessage.recipientId : latestMessage.senderId;
                           const otherParticipant = users.find(u => u.id === otherParticipantId);

                           if (!otherParticipant) return null;

                           const isUnread = !latestMessage.isRead && latestMessage.senderId !== user.id;

                           return (
                               <li 
                                  key={otherParticipant.id} 
                                  className="p-4 flex items-center space-x-4 cursor-pointer hover:bg-slate-800/50 transition-colors"
                                  onClick={() => navigate(`/message_detail/${otherParticipant.id}`)}
                                >
                                   <div className="relative">
                                     <img src={otherParticipant.photoUrl} alt={otherParticipant.name} className="w-12 h-12 rounded-full"/>
                                     {isUnread && <span className="absolute top-0 right-0 block h-3 w-3 rounded-full bg-lime-400 ring-2 ring-slate-900"></span>}
                                   </div>
                                   <div className="flex-1">
                                       <div className="flex justify-between items-baseline">
                                           <p className="font-bold text-base text-white">{otherParticipant.name}</p>
                                           <p className="text-xs text-slate-500">{formatTime(latestMessage.timestamp)}</p>
                                       </div>
                                       <p className={`text-sm text-slate-400 truncate ${isUnread && 'font-semibold text-slate-200'}`}>{latestMessage.snippet}</p>
                                   </div>
                               </li>
                           )
                       })}
                   </ul>
                </div>
            </main>

            <nav className="fixed bottom-0 left-0 right-0 h-16 bg-slate-800 border-t border-slate-700 flex justify-around items-center z-20">
                {navItems.map(item => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`flex flex-col items-center justify-center transition-colors flex-1 py-1 text-center
                            ${ location.pathname.startsWith(item.path)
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