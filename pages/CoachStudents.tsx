import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { User, UserRole } from '../types';

// Icons
import { SearchIcon } from '../components/icons/SearchIcon';
import { PlusIcon } from '../components/icons/PlusIcon';
import { HomeIcon } from '../components/icons/HomeIcon';
import { UsersIcon } from '../components/icons/UsersIcon';
import { BookOpenIcon } from '../components/icons/BookOpenIcon';
import { CalendarIcon } from '../components/icons/CalendarIcon';
import { FilmIcon } from '../components/icons/FilmIcon';
import { XMarkIcon } from '../components/icons/XMarkIcon';
import { ChevronRightIcon } from '../components/icons/ChevronRightIcon';
import { ChatBubbleLeftRightIcon } from '../components/icons/ChatBubbleLeftRightIcon';


const StudentListItem: React.FC<{ student: User; lastSessionDate: string | null; index: number }> = ({ student, lastSessionDate, index }) => {
    const navigate = useNavigate();
    
    return (
        <div 
          className="bg-slate-800 rounded-lg shadow-lg p-4 flex items-center space-x-4 hover:bg-slate-700/50 transition-all duration-200 cursor-pointer animate-fade-in-up"
          style={{ animationDelay: `${index * 50}ms` }}
          onClick={() => navigate(`/student_detail_coach_view/${student.id}`)}
          role="link"
          tabIndex={0}
          onKeyPress={(e) => e.key === 'Enter' && navigate(`/student_detail_coach_view/${student.id}`)}
        >
            <img src={student.photoUrl} alt={student.name} className="w-14 h-14 rounded-full border-2 border-lime-400 object-cover" />
            <div className="flex-1">
                <p className="font-bold text-lg text-white">{student.name}</p>
                <p className="text-sm text-slate-400">
                    {lastSessionDate ? `Last Session: ${lastSessionDate}` : 'No recent sessions'}
                </p>
            </div>
             <ChevronRightIcon className="w-5 h-5 text-slate-500" />
        </div>
    );
};

export const CoachStudents: React.FC = () => {
    const { user, users, sessions } = useAuth();
    const [searchQuery, setSearchQuery] = useState('');
    const [isSearchVisible, setIsSearchVisible] = useState(false);
    const searchInputRef = useRef<HTMLInputElement>(null);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        if (isSearchVisible) {
            searchInputRef.current?.focus();
        }
    }, [isSearchVisible]);

    const myStudents = useMemo(() => {
        if (!user) return [];
        return users.filter(u => u.role === UserRole.Student && u.coachIds?.includes(user.id));
    }, [user, users]);
    
    const getLastSessionDate = (studentId: string): string | null => {
        const studentSessions = sessions
            .filter(s => s.studentIds.includes(studentId) && s.startTime < new Date())
            .sort((a, b) => b.startTime.getTime() - a.startTime.getTime());
        
        if (studentSessions.length > 0) {
            return studentSessions[0].startTime.toLocaleDateString();
        }
        return null;
    };

    const filteredStudents = useMemo(() => {
        if (!searchQuery) return myStudents;
        return myStudents.filter(student =>
            student.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [myStudents, searchQuery]);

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

    return (
        <div className="bg-slate-900 text-slate-100 flex flex-col h-screen font-sans">
            {/* AppBar */}
            <header className="flex-shrink-0 bg-slate-900/80 backdrop-blur-sm z-20 shadow-md sticky top-0">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16 transition-all duration-300">
                        
                        <div className={`transition-all duration-300 ${isSearchVisible ? 'opacity-0 -translate-x-4' : 'opacity-100'}`}>
                           <h1 className="text-xl font-bold tracking-tight text-white">My Students</h1>
                        </div>
                        
                        <div className={`absolute left-1/2 -translate-x-1/2 w-full max-w-md px-4 transition-all duration-300 ${isSearchVisible ? 'opacity-100 z-10' : 'opacity-0 -z-10'}`}>
                            <div className="relative w-full">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                                    <SearchIcon className="w-5 h-5 text-slate-400" />
                                </span>
                                <input
                                    ref={searchInputRef}
                                    type="text"
                                    placeholder="Search students..."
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

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto pb-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    {filteredStudents.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {filteredStudents.map((student, index) => (
                                <StudentListItem key={student.id} student={student} lastSessionDate={getLastSessionDate(student.id)} index={index} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16 animate-fade-in-up">
                            <UsersIcon className="w-16 h-16 mx-auto text-slate-600" />
                            <h3 className="mt-4 text-lg font-semibold text-white">No Students Found</h3>
                            <p className="mt-1 text-sm text-slate-400">
                                {searchQuery ? "Try a different search term." : "Add a student to get started."}
                            </p>
                        </div>
                    )}
                </div>
            </main>

            {/* FAB */}
            <button
                onClick={() => navigate('/add_student_form')}
                className="fixed z-30 bottom-20 right-6 bg-lime-500 hover:bg-lime-400 text-slate-900 rounded-full p-4 shadow-lg transition-transform duration-200 ease-in-out active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-lime-500"
                aria-label="Add new student"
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