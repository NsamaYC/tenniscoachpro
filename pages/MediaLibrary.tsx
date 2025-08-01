import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { MediaItem, UserRole } from '../types';

// Icons
import { HomeIcon } from '../components/icons/HomeIcon';
import { UsersIcon } from '../components/icons/UsersIcon';
import { BookOpenIcon } from '../components/icons/BookOpenIcon';
import { CalendarIcon } from '../components/icons/CalendarIcon';
import { FilmIcon } from '../components/icons/FilmIcon';
import { CloudArrowUpIcon } from '../components/icons/CloudArrowUpIcon';
import { SearchIcon } from '../components/icons/SearchIcon';
import { XMarkIcon } from '../components/icons/XMarkIcon';
import { VideoCameraIcon } from '../components/icons/VideoCameraIcon';
import { PhotoIcon } from '../components/icons/PhotoIcon';
import { ChatBubbleLeftRightIcon } from '../components/icons/ChatBubbleLeftRightIcon';
import { ChartBarIcon } from '../components/icons/ChartBarIcon';

type CoachFilterType = 'all' | 'coach' | 'student';
type StudentFilterType = 'all' | 'my_uploads' | 'coach_content';

const MediaCard: React.FC<{ item: MediaItem; index: number }> = ({ item, index }) => {
    return (
        <Link 
          to={`/media_detail/${item.id}`}
          className="bg-slate-800 rounded-lg shadow-lg overflow-hidden group animate-fade-in-up transition-all duration-300 hover:shadow-lime-500/20 hover:-translate-y-1"
          style={{ animationDelay: `${index * 50}ms` }}
        >
            <div className="relative">
                <img src={item.thumbnailUrl} alt={item.title} className="w-full h-32 sm:h-40 object-cover transition-transform duration-300 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute top-2 right-2 bg-slate-900/50 p-1.5 rounded-full backdrop-blur-sm">
                    {item.type === 'video' ? <VideoCameraIcon className="w-5 h-5 text-white" /> : <PhotoIcon className="w-5 h-5 text-white" />}
                </div>
                 {item.status === 'pending_review' && (
                    <div className="absolute bottom-2 left-2 text-xs bg-amber-500 text-slate-900 font-bold px-2 py-0.5 rounded-full">
                        Pending
                    </div>
                )}
            </div>
            <div className="p-3">
                <h3 className="font-bold text-sm text-white truncate group-hover:text-lime-400 transition-colors">{item.title}</h3>
                <p className="text-xs text-slate-400 mt-1">By {item.uploaderName}</p>
            </div>
        </Link>
    );
};

export const MediaLibrary: React.FC = () => {
    const { user, users, media } = useAuth();
    const [searchQuery, setSearchQuery] = useState('');
    const [isSearchVisible, setIsSearchVisible] = useState(false);
    const [activeFilter, setActiveFilter] = useState<CoachFilterType | StudentFilterType>('all');
    const searchInputRef = useRef<HTMLInputElement>(null);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        if (isSearchVisible) {
            searchInputRef.current?.focus();
        }
    }, [isSearchVisible]);
    
    const isCoach = user?.role === UserRole.Coach;

    const filteredMedia = useMemo(() => {
        if (!user) return [];
        let currentMedia = media;
        
        if (isCoach) {
            if (activeFilter === 'coach') {
                currentMedia = currentMedia.filter(item => item.uploaderId === user.id);
            } else if (activeFilter === 'student') {
                const studentIds = users.filter(u => u.coachIds?.includes(user.id)).map(u => u.id);
                currentMedia = currentMedia.filter(item => studentIds.includes(item.uploaderId));
            }
        } else { // Student logic
            const coachId = user.coachIds?.[0];
            if (activeFilter === 'my_uploads') {
                 currentMedia = currentMedia.filter(item => item.uploaderId === user.id);
            } else if (activeFilter === 'coach_content') {
                 currentMedia = currentMedia.filter(item => item.uploaderId === coachId && item.assignedTo?.includes(user.id));
            } else { // 'all'
                currentMedia = currentMedia.filter(item => item.uploaderId === user.id || (item.uploaderId === coachId && item.assignedTo?.includes(user.id)))
            }
        }

        if (!searchQuery) return currentMedia.sort((a,b) => b.timestamp.getTime() - a.timestamp.getTime());
        return currentMedia.filter(item =>
            item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
        ).sort((a,b) => b.timestamp.getTime() - a.timestamp.getTime());
    }, [user, users, media, searchQuery, activeFilter, isCoach]);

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

    const coachFilters: { id: CoachFilterType; label: string }[] = [
        { id: 'all', label: 'All' },
        { id: 'coach', label: 'My Uploads' },
        { id: 'student', label: 'Student Videos' },
    ];

    const studentFilters: { id: StudentFilterType; label: string }[] = [
        { id: 'all', label: 'All' },
        { id: 'my_uploads', label: 'My Uploads' },
        { id: 'coach_content', label: "Coach's Content" },
    ];

    const FILTERS = isCoach ? coachFilters : studentFilters;
    
    // Reset filter when switching roles, although this is unlikely to happen without a page reload.
    useEffect(() => {
        setActiveFilter('all');
    }, [isCoach]);


    if (!user) {
        return <div className="bg-slate-900 text-slate-100 flex items-center justify-center h-screen">Loading...</div>;
    }

    return (
        <div className="bg-slate-900 text-slate-100 flex flex-col h-screen font-sans">
            {/* AppBar */}
            <header className="flex-shrink-0 bg-slate-900/80 backdrop-blur-sm z-20 shadow-md sticky top-0">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                     <div className="flex items-center justify-between h-16 transition-all duration-300">
                        <div className={`transition-all duration-300 ${isSearchVisible ? 'opacity-0 -translate-x-4' : 'opacity-100'}`}>
                           <h1 className="text-xl font-bold tracking-tight text-white">{isCoach ? 'Media Library' : 'My Media'}</h1>
                        </div>
                        <div className={`absolute left-1/2 -translate-x-1/2 w-full max-w-md px-4 transition-all duration-300 ${isSearchVisible ? 'opacity-100 z-10' : 'opacity-0 -z-10'}`}>
                            <div className="relative w-full">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                                    <SearchIcon className="w-5 h-5 text-slate-400" />
                                </span>
                                <input
                                    ref={searchInputRef}
                                    type="text"
                                    placeholder="Search media..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-slate-800 border-slate-700 text-white rounded-md py-2 pl-10 pr-10 focus:ring-lime-500 focus:border-lime-500"
                                />
                                {searchQuery && (
                                     <button onClick={() => setSearchQuery('')} className="absolute inset-y-0 right-0 flex items-center pr-3">
                                        <XMarkIcon className="w-5 h-5 text-slate-400" />
                                    </button>
                                )}
                            </div>
                        </div>
                        <button 
                          onClick={() => setIsSearchVisible(!isSearchVisible)} 
                          className="p-2 rounded-full hover:bg-slate-700/50 transition-colors focus:outline-none focus:ring-2 focus:ring-lime-500 z-20"
                          aria-label={isSearchVisible ? "Close search" : "Open search"}
                        >
                            {isSearchVisible ? <XMarkIcon className="w-6 h-6" /> : <SearchIcon className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </header>

            {/* Filter Chips */}
             <div className="flex-shrink-0 bg-slate-900 border-b border-slate-800 py-2">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex space-x-2 overflow-x-auto">
                        {FILTERS.map(filter => (
                            <button
                                key={filter.id}
                                onClick={() => setActiveFilter(filter.id as any)}
                                className={`px-4 py-1.5 text-sm font-semibold rounded-full transition-colors duration-200 whitespace-nowrap
                                    ${activeFilter === filter.id 
                                        ? 'bg-lime-500 text-slate-900'
                                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                                    }`}
                            >
                                {filter.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto pb-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    {filteredMedia.length > 0 ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                            {filteredMedia.map((item, index) => (
                                <MediaCard key={item.id} item={item} index={index} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16 animate-fade-in-up">
                            <FilmIcon className="w-16 h-16 mx-auto text-slate-600" />
                            <h3 className="mt-4 text-lg font-semibold text-white">No Media Found</h3>
                            <p className="mt-1 text-sm text-slate-400">
                                {searchQuery ? "Try a different search term." : "Upload media to get started."}
                            </p>
                        </div>
                    )}
                </div>
            </main>

            {/* FAB */}
            <button
                onClick={() => navigate('/media_upload')}
                className="fixed z-30 bottom-20 right-6 bg-lime-500 hover:bg-lime-400 text-slate-900 rounded-full p-4 shadow-lg transition-transform duration-200 ease-in-out active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-lime-500"
                aria-label="Upload Media"
            >
                <CloudArrowUpIcon className="h-6 w-6" />
            </button>

            {/* Bottom Navigation */}
            <nav className="fixed bottom-0 left-0 right-0 h-16 bg-slate-800 border-t border-slate-700 flex justify-around items-center z-20">
                {navItems.map(item => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`flex flex-col items-center justify-center transition-colors flex-1 py-1 text-center
                           ${ location.pathname.startsWith(item.path) && (item.path !== '/coach_dashboard' && item.path !== '/student_dashboard') || location.pathname === item.path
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