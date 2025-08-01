import React, { useState, useMemo } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { ContentItem, ContentItemStatus } from '../types';

// Icons
import { PlusIcon } from '../components/icons/PlusIcon';
import { HomeIcon } from '../components/icons/HomeIcon';
import { UsersIcon } from '../components/icons/UsersIcon';
import { BookOpenIcon } from '../components/icons/BookOpenIcon';
import { CalendarIcon } from '../components/icons/CalendarIcon';
import { FilmIcon } from '../components/icons/FilmIcon';
import { FilterIcon } from '../components/icons/FilterIcon';
import { VideoCameraIcon } from '../components/icons/VideoCameraIcon';
import { DocumentTextIcon } from '../components/icons/DocumentTextIcon';
import { ChatBubbleLeftRightIcon } from '../components/icons/ChatBubbleLeftRightIcon';

const ContentCard: React.FC<{ item: ContentItem; index: number }> = ({ item, index }) => {
    return (
        <Link 
          to={`/lesson_editor/${item.id}`}
          className="bg-slate-800 rounded-lg shadow-lg overflow-hidden group animate-fade-in-up transition-all duration-300 hover:shadow-lime-500/20 hover:-translate-y-1"
          style={{ animationDelay: `${index * 50}ms` }}
        >
            <div className="relative">
                <img src={item.mediaUrl} alt={item.title} className="w-full h-40 object-cover transition-transform duration-300 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute top-2 right-2 bg-slate-900/50 p-1.5 rounded-full backdrop-blur-sm">
                    {item.type === 'drill' ? <VideoCameraIcon className="w-5 h-5 text-white" /> : <DocumentTextIcon className="w-5 h-5 text-white" />}
                </div>
                 {item.status === 'scheduled' && (
                    <div className="absolute bottom-2 left-2 text-xs bg-amber-500 text-slate-900 font-bold px-2 py-0.5 rounded-full">
                        Scheduled
                    </div>
                )}
            </div>
            <div className="p-4">
                <h3 className="font-bold text-lg text-white truncate group-hover:text-lime-400 transition-colors">{item.title}</h3>
                <p className="text-sm text-slate-400 mt-1 h-10 overflow-hidden text-ellipsis">{item.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                    {item.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded-full">{tag}</span>
                    ))}
                </div>
            </div>
        </Link>
    );
};

export const CoachLessons: React.FC = () => {
    const { user, lessonsAndDrills } = useAuth();
    const [activeTab, setActiveTab] = useState<ContentItemStatus>('published');
    const location = useLocation();
    const navigate = useNavigate();

    const filteredContent = useMemo(() => {
        if (!user) return [];
        return lessonsAndDrills.filter(item => 
            item.coachId === user.id && item.status === activeTab
        ).sort((a, b) => (b.publishDate?.getTime() ?? 0) - (a.publishDate?.getTime() ?? 0));
    }, [user, activeTab, lessonsAndDrills]);

    const navItems = [
        { path: '/coach_dashboard', icon: HomeIcon, label: 'Home' },
        { path: '/coach_students', icon: UsersIcon, label: 'Students' },
        { path: '/coach_lessons', icon: BookOpenIcon, label: 'Lessons' },
        { path: '/messages', icon: ChatBubbleLeftRightIcon, label: 'Messages' },
        { path: '/coach_schedule', icon: CalendarIcon, label: 'Schedule' },
        { path: '/media_library', icon: FilmIcon, label: 'Media' },
    ];
    
    const TABS: { id: ContentItemStatus; label: string }[] = [
        { id: 'published', label: 'Published' },
        { id: 'draft', label: 'Drafts' },
        { id: 'scheduled', label: 'Scheduled' },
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
                       <h1 className="text-xl font-bold tracking-tight text-white">My Lessons & Drills</h1>
                       <button className="p-2 rounded-full hover:bg-slate-700/50 transition-colors focus:outline-none focus:ring-2 focus:ring-lime-500">
                           <FilterIcon className="w-6 h-6" />
                       </button>
                    </div>
                </div>
            </header>

            {/* Tabs */}
            <div className="flex-shrink-0 bg-slate-900 border-b border-slate-800">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <nav className="flex space-x-2 sm:space-x-4" aria-label="Tabs">
                        {TABS.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-3 sm:px-4 py-2 text-sm sm:text-base font-medium rounded-t-md transition-all duration-200 outline-none focus:ring-2 focus:ring-lime-500 focus:ring-offset-2 focus:ring-offset-slate-900 whitespace-nowrap
                                  ${activeTab === tab.id
                                    ? 'border-b-2 border-lime-400 text-lime-400'
                                    : 'text-slate-400 hover:text-white'
                                  }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </nav>
                </div>
            </div>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto pb-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    {filteredContent.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                            {filteredContent.map((item, index) => (
                                <ContentCard key={item.id} item={item} index={index} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16 animate-fade-in-up">
                            <BookOpenIcon className="w-16 h-16 mx-auto text-slate-600" />
                            <h3 className="mt-4 text-lg font-semibold text-white">No content in {TABS.find(t => t.id === activeTab)?.label ?? activeTab}</h3>
                            <p className="mt-1 text-sm text-slate-400">
                                {activeTab === 'published' && "You haven't published any lessons or drills yet."}
                                {activeTab === 'draft' && "You have no saved drafts."}
                                {activeTab === 'scheduled' && "You have no content scheduled for future release."}
                            </p>
                        </div>
                    )}
                </div>
            </main>

            {/* FAB */}
            <button
                onClick={() => navigate('/lesson_editor')}
                className="fixed z-30 bottom-20 right-6 bg-lime-500 hover:bg-lime-400 text-slate-900 rounded-full p-4 shadow-lg transition-transform duration-200 ease-in-out active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-lime-500"
                aria-label="Create New Lesson or Drill"
            >
                <PlusIcon className="h-6 w-6" />
            </button>

            {/* Bottom Navigation */}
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