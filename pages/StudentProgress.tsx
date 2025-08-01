import React, { useMemo } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { ChevronLeftIcon } from '../components/icons/ChevronLeftIcon';
import { ChartBarIcon } from '../components/icons/ChartBarIcon';
import { HomeIcon } from '../components/icons/HomeIcon';
import { BookOpenIcon } from '../components/icons/BookOpenIcon';
import { CalendarIcon } from '../components/icons/CalendarIcon';
import { FilmIcon } from '../components/icons/FilmIcon';
import { ChatBubbleLeftRightIcon } from '../components/icons/ChatBubbleLeftRightIcon';
import { ArrowTrendingUpIcon } from '../components/icons/ArrowTrendingUpIcon';
import { ArrowTrendingDownIcon } from '../components/icons/ArrowTrendingDownIcon';
import { StudentProgressMetric } from '../types';

const TrendIcon: React.FC<{ trend: 'up' | 'down' | 'stable' }> = ({ trend }) => {
    if (trend === 'up') return <ArrowTrendingUpIcon className="w-5 h-5 text-green-400" />;
    if (trend === 'down') return <ArrowTrendingDownIcon className="w-5 h-5 text-red-400" />;
    return <span className="w-5 h-5 text-slate-500 font-bold">=</span>;
};

const ProgressLineChart: React.FC<{ data: { month: string, value: number }[]}> = ({ data }) => {
    const maxValue = Math.max(...data.map(d => d.value));
    const points = data.map((d, i) => `${i * (100 / (data.length -1))},${100 - (d.value / maxValue * 100)}`).join(' ');

    return (
        <div className="bg-slate-800 p-4 rounded-lg h-60 flex flex-col">
            <h3 className="text-lg font-semibold text-white mb-4">Performance Over Time</h3>
            <div className="flex-1 relative">
                <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0">
                     {/* Gradient */}
                    <defs>
                        <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#a3e635" stopOpacity="0.4"/>
                        <stop offset="100%" stopColor="#a3e635" stopOpacity="0"/>
                        </linearGradient>
                    </defs>
                    {/* Area fill */}
                    <polygon points={`0,100 ${points} 100,100`} fill="url(#chartGradient)" />
                    {/* Line */}
                    <polyline fill="none" stroke="#a3e635" strokeWidth="1" points={points} />
                </svg>
            </div>
            <div className="flex justify-between text-xs text-slate-400 mt-2">
                {data.map(d => <span key={d.month}>{d.month}</span>)}
            </div>
        </div>
    );
};

export const StudentProgress: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { studentProgress } = useAuth();
    
    // Mock data for the line chart
    const performanceData = [
        { month: 'Jan', value: 68 }, { month: 'Feb', value: 72 }, { month: 'Mar', value: 75 },
        { month: 'Apr', value: 71 }, { month: 'May', value: 78 }, { month: 'Jun', value: 82 },
    ];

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
                    <h1 className="text-xl font-bold ml-4">My Progress</h1>
                </div>
            </header>
            <main className="flex-1 overflow-y-auto p-6 pb-24 animate-fade-in-up">
                <div className="container mx-auto space-y-6">
                    <section>
                         <h2 className="text-xl font-semibold text-lime-400 mb-3">Key Metrics</h2>
                         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {studentProgress.map((metric: StudentProgressMetric) => (
                                <div key={metric.name} className="bg-slate-800 p-4 rounded-lg">
                                    <div className="flex justify-between items-start">
                                        <p className="text-slate-300 font-medium">{metric.name}</p>
                                        <TrendIcon trend={metric.trend} />
                                    </div>
                                    <p className="text-4xl font-bold text-white mt-2">{metric.value}<span className="text-2xl text-slate-400">%</span></p>
                                </div>
                            ))}
                         </div>
                    </section>
                    <section>
                        <ProgressLineChart data={performanceData} />
                    </section>
                </div>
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