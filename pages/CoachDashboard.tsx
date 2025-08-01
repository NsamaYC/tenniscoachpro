import React, { useState, useMemo } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Link, useLocation, useNavigate } from 'react-router-dom';

// Icons
import { BellIcon } from '../components/icons/BellIcon';
import { PlusIcon } from '../components/icons/PlusIcon';
import { HomeIcon } from '../components/icons/HomeIcon';
import { UsersIcon } from '../components/icons/UsersIcon';
import { BookOpenIcon } from '../components/icons/BookOpenIcon';
import { CalendarIcon } from '../components/icons/CalendarIcon';
import { ChartBarIcon } from '../components/icons/ChartBarIcon';
import { PencilSquareIcon } from '../components/icons/PencilSquareIcon';
import { CalendarPlusIcon } from '../components/icons/CalendarPlusIcon';
import { ArrowUpTrayIcon } from '../components/icons/ArrowUpTrayIcon';
import { FilmIcon } from '../components/icons/FilmIcon';
import { ChatBubbleLeftRightIcon } from '../components/icons/ChatBubbleLeftRightIcon';
import { mockAnalytics } from '../data/mockData';

const StatCard: React.FC<{ title: string; value: string; change: string }> = ({ title, value, change }) => (
    <div className="bg-slate-800 p-4 rounded-lg">
        <p className="text-sm text-slate-400">{title}</p>
        <p className="text-2xl font-bold text-white">{value}</p>
        <p className="text-sm text-green-400">{change}</p>
    </div>
);

const BarChart: React.FC<{ data: { month: string; value: number }[] }> = ({ data }) => {
    const maxValue = Math.max(...data.map(d => d.value));
    return (
        <div className="bg-slate-800 p-4 rounded-lg h-60 flex items-end justify-around gap-2">
            {data.map(item => (
                <div key={item.month} className="flex flex-col items-center flex-1">
                    <div className="w-full bg-slate-700 hover:bg-slate-600 rounded-t-md transition-colors" style={{ height: `${(item.value / maxValue) * 100}%` }}></div>
                    <p className="text-xs text-slate-400 mt-1">{item.month}</p>
                </div>
            ))}
        </div>
    );
};

export const CoachDashboard: React.FC = () => {
  const { user, sessions, activityFeed, notifications, messages } = useAuth();
  const [isFabMenuOpen, setIsFabMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const unreadNotificationsCount = useMemo(() => notifications.filter(n => !n.read).length, [notifications]);

  const formatTime = (date: Date) => date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
  const formatDate = (date: Date) => date.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });

  const fabOptions = [
    { icon: PencilSquareIcon, label: 'New Lesson', action: () => navigate('/lesson_editor') },
    { icon: CalendarPlusIcon, label: 'New Session', action: () => navigate('/session_editor') },
    { icon: ArrowUpTrayIcon, label: 'Upload Media', action: () => navigate('/media_upload') },
  ];

  const navItems = [
    { path: '/coach_dashboard', icon: HomeIcon, label: 'Home' },
    { path: '/coach_students', icon: UsersIcon, label: 'Students' },
    { path: '/coach_lessons', icon: BookOpenIcon, label: 'Lessons' },
    { path: '/messages', icon: ChatBubbleLeftRightIcon, label: 'Messages' },
    { path: '/coach_schedule', icon: CalendarIcon, label: 'Schedule' },
    { path: '/media_library', icon: FilmIcon, label: 'Media' },
  ];

  if (!user) {
    return (
      <div className="bg-slate-900 text-slate-100 flex items-center justify-center h-screen">
          Loading...
      </div>
    );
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
                    <h1 className="text-lg font-bold tracking-tight text-white">Welcome, {user.name.split(' ')[0]}!</h1>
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
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Main Column */}
            <div className="md:col-span-2 space-y-6">
                {/* Upcoming Sessions */}
                <section>
                    <div className="flex justify-between items-center mb-3">
                        <h2 className="text-xl font-semibold text-lime-400">Upcoming Sessions</h2>
                        <Link to="/coach_schedule" className="text-sm text-lime-400 hover:underline">View All</Link>
                    </div>
                    <div className="bg-slate-800 rounded-lg shadow-lg p-4 space-y-3">
                        {sessions.filter(s => s.status === 'scheduled').slice(0, 3).map(session => (
                            <div key={session.id} className="flex items-center space-x-4 p-3 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors cursor-pointer" onClick={() => navigate(`/session_detail/${session.id}`)}>
                                <div className="text-center w-16">
                                    <p className="font-bold text-lg text-white">{formatTime(session.startTime)}</p>
                                    <p className="text-xs text-slate-400">{formatDate(session.startTime)}</p>
                                </div>
                                <div className="flex-1 border-l-2 border-lime-500 pl-4">
                                    <p className="font-semibold text-white">{session.topic}</p>
                                    <p className="text-sm text-slate-400">{session.studentNames.join(', ')}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
                
                {/* Recent Student Activity */}
                <section>
                     <h2 className="text-xl font-semibold text-lime-400 mb-3">Recent Student Activity</h2>
                     <div className="bg-slate-800 rounded-lg shadow-lg p-4">
                        <ul className="divide-y divide-slate-700">
                            {activityFeed.slice(0, 3).map(activity => (
                                <li key={activity.id} className="py-3 flex items-center space-x-3">
                                    <img src={`https://i.pravatar.cc/150?u=${activity.studentId}`} alt={activity.studentName} className="w-8 h-8 rounded-full"/>
                                    <div>
                                        <p className="text-sm text-slate-300">
                                            <span className="font-bold text-white">{activity.studentName}</span> {activity.type.replace('_', ' ')} {activity.target}.
                                        </p>
                                        <p className="text-xs text-slate-500 mt-0.5">{new Date(activity.timestamp).toLocaleString()}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                     </div>
                </section>
            </div>

            {/* Side Column */}
            <div className="space-y-6">
                 {/* Recent Messages */}
                 <section>
                    <h2 className="text-xl font-semibold text-lime-400 mb-3">Recent Messages</h2>
                    <div className="bg-slate-800 rounded-lg shadow-lg p-4">
                       <ul className="divide-y divide-slate-700">
                           {messages.slice(0, 4).map(message => (
                               <li key={message.id} className="py-3 flex items-center space-x-3 cursor-pointer hover:bg-slate-700/50 -mx-4 px-4 rounded-md" onClick={() => navigate(`/message_detail/${message.senderId}`)}>
                                   <div className="relative">
                                     <img src={message.senderPhotoUrl} alt={message.senderName} className="w-10 h-10 rounded-full"/>
                                     {!message.isRead && <span className="absolute top-0 right-0 block h-2.5 w-2.5 rounded-full bg-lime-400 ring-2 ring-slate-800"></span>}
                                   </div>
                                   <div className="flex-1">
                                       <div className="flex justify-between items-baseline">
                                           <p className="font-bold text-sm text-white">{message.senderName}</p>
                                           <p className="text-xs text-slate-500">{formatTime(message.timestamp)}</p>
                                       </div>
                                       <p className={`text-sm text-slate-400 truncate ${!message.isRead && 'font-semibold text-slate-200'}`}>{message.snippet}</p>
                                   </div>
                               </li>
                           ))}
                       </ul>
                       <Link to="/messages" className="text-sm text-lime-400 hover:underline block text-center mt-4">View All Messages</Link>
                    </div>
                 </section>

                {/* Analytics Snapshot */}
                <section>
                    <h2 className="text-xl font-semibold text-lime-400 mb-3">Analytics Snapshot</h2>
                     <div className="space-y-4">
                        <BarChart data={mockAnalytics.monthlyPerformance} />
                        <Link to="#" className="text-sm text-lime-400 hover:underline block text-center">View Full Analytics</Link>
                     </div>
                </section>
            </div>
        </div>
      </main>

      {/* FAB and Menu */}
       <div className="fixed z-30 bottom-20 right-6">
            <div className={`flex flex-col items-center space-y-3 transition-all duration-300 ${isFabMenuOpen ? 'opacity-100' : 'opacity-0 -translate-y-4 pointer-events-none'}`}>
                 {fabOptions.map((opt, index) => (
                    <div key={index} className="flex items-center space-x-3">
                        <span className="bg-slate-800 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg">{opt.label}</span>
                        <button onClick={opt.action} className="bg-slate-700 hover:bg-slate-600 text-lime-400 rounded-full p-3 shadow-lg transition-colors">
                            <opt.icon className="h-5 w-5" />
                        </button>
                    </div>
                ))}
            </div>
            <button
                onClick={() => setIsFabMenuOpen(!isFabMenuOpen)}
                className={`mt-4 bg-lime-500 hover:bg-lime-400 text-slate-900 rounded-full p-4 shadow-lg transition-transform duration-200 ease-in-out active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-lime-500 ${isFabMenuOpen ? 'rotate-45' : ''}`}
                aria-label="Toggle Create Menu"
                aria-expanded={isFabMenuOpen}
            >
                <PlusIcon className="h-6 w-6" />
            </button>
      </div>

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