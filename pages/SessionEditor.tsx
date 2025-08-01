import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { ChevronLeftIcon } from '../components/icons/ChevronLeftIcon';
import { Session, User, UserRole } from '../types';

const StudentMultiSelect: React.FC<{
    students: User[];
    selectedStudentIds: string[];
    onSelectionChange: (ids: string[]) => void;
}> = ({ students, selectedStudentIds, onSelectionChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [wrapperRef]);

    const toggleStudent = (studentId: string) => {
        const newSelection = selectedStudentIds.includes(studentId)
            ? selectedStudentIds.filter(id => id !== studentId)
            : [...selectedStudentIds, studentId];
        onSelectionChange(newSelection);
    };

    return (
        <div className="relative" ref={wrapperRef}>
            <label className="block text-sm font-medium text-slate-300 mb-2">Student(s)</label>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center px-4 py-2.5 rounded bg-slate-700 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-lime-500"
            >
                <span className="text-slate-200">{selectedStudentIds.length} student(s) selected</span>
                {/* ChevronDownIcon can be inlined or imported */}
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-5 h-5 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
            </button>
            {isOpen && (
                <div className="absolute z-10 w-full mt-1 bg-slate-700 border border-slate-600 rounded-md shadow-lg max-h-60 overflow-y-auto">
                    {students.map(student => (
                        <div
                            key={student.id}
                            className="flex items-center p-3 cursor-pointer hover:bg-slate-600"
                            onClick={() => toggleStudent(student.id)}
                        >
                            <input
                                type="checkbox"
                                className="h-4 w-4 rounded border-slate-500 text-lime-500 bg-slate-800 focus:ring-lime-500"
                                checked={selectedStudentIds.includes(student.id)}
                                readOnly
                            />
                            <img src={student.photoUrl} alt={student.name} className="w-8 h-8 rounded-full mx-3" />
                            <span className="text-white">{student.name}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export const SessionEditor: React.FC = () => {
    const { sessionId } = useParams<{ sessionId?: string }>();
    const navigate = useNavigate();
    const { user, users, sessions, addSession, updateSession } = useAuth();
    const isEditing = Boolean(sessionId);

    const [topic, setTopic] = useState('');
    const [studentIds, setStudentIds] = useState<string[]>([]);
    const [dateTime, setDateTime] = useState('');
    const [status, setStatus] = useState<Session['status']>('scheduled');
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (isEditing && sessions.length > 0) {
            const sessionToEdit = sessions.find(s => s.id === sessionId);
            if (sessionToEdit) {
                setTopic(sessionToEdit.topic);
                setStudentIds(sessionToEdit.studentIds);
                // Format date for datetime-local input
                const d = sessionToEdit.startTime;
                const dateString = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}T${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
                setDateTime(dateString);
                setStatus(sessionToEdit.status);
            }
        }
    }, [sessionId, isEditing, sessions]);
    
    const myStudents = users.filter(u => u.role === UserRole.Student && u.coachIds?.includes(user?.id ?? ''));

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!topic || studentIds.length === 0 || !dateTime) {
            alert("Please fill all fields.");
            return;
        }
        setIsSubmitting(true);
        const startTime = new Date(dateTime);
        const endTime = new Date(startTime.getTime() + 60 * 60 * 1000); // Assume 1-hour sessions

        const studentNames = users
            .filter(u => studentIds.includes(u.id))
            .map(u => u.name);

        const sessionData = { topic, studentIds, studentNames, startTime, endTime, status };

        setTimeout(() => {
            if (isEditing && sessionId) {
                updateSession({ ...sessionData, id: sessionId, coachId: user!.id });
            } else {
                addSession(sessionData);
            }
            setIsSubmitting(false);
            navigate('/coach_schedule');
        }, 1000);
    };

    return (
        <div className="bg-slate-900 text-slate-100 min-h-screen font-sans">
             <header className="bg-slate-800/80 backdrop-blur-sm sticky top-0 z-10 p-4 shadow-md">
                <div className="container mx-auto flex items-center">
                    <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-slate-700/50 transition-colors">
                        <ChevronLeftIcon className="w-6 h-6 text-lime-400" />
                    </button>
                    <h1 className="text-xl font-bold ml-4">{isEditing ? 'Edit Session' : 'New Session'}</h1>
                </div>
            </header>
            <main className="container mx-auto p-6 animate-fade-in-up">
                 <form onSubmit={handleSubmit} className="bg-slate-800 p-8 rounded-lg max-w-2xl mx-auto shadow-lg space-y-6">
                    <div>
                        <label htmlFor="topic" className="block text-sm font-medium text-slate-300 mb-2">Topic</label>
                        <input id="topic" type="text" value={topic} onChange={(e) => setTopic(e.target.value)} required className="w-full px-4 py-2.5 rounded bg-slate-700 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-lime-500" placeholder="e.g., Serve Practice" />
                    </div>

                    <StudentMultiSelect students={myStudents} selectedStudentIds={studentIds} onSelectionChange={setStudentIds} />
                    
                    <div>
                         <label htmlFor="dateTime" className="block text-sm font-medium text-slate-300 mb-2">Date & Time</label>
                         <input id="dateTime" type="datetime-local" value={dateTime} onChange={e => setDateTime(e.target.value)} required className="w-full px-4 py-2.5 rounded bg-slate-700 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-lime-500" style={{ colorScheme: 'dark' }}/>
                    </div>
                    
                    {isEditing && (
                         <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">Status</label>
                            <div className="grid grid-cols-3 gap-2 rounded-lg bg-slate-700 p-1">
                                {(['scheduled', 'completed', 'cancelled'] as const).map(s => (
                                    <button
                                        key={s}
                                        type="button"
                                        onClick={() => setStatus(s)}
                                        className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors capitalize ${status === s ? 'bg-lime-500 text-slate-900' : 'text-slate-300 hover:bg-slate-600'}`}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                    
                    <div className="mt-8 border-t border-slate-700 pt-6">
                         <button type="submit" disabled={isSubmitting} className="w-full bg-lime-500 text-slate-900 font-bold py-2.5 rounded hover:bg-lime-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-lime-500 transition-all duration-200 active:scale-95 disabled:opacity-50 flex items-center justify-center">
                            {isSubmitting && <div className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin mr-2"></div>}
                            {isSubmitting ? 'Saving...' : (isEditing ? 'Save Changes' : 'Schedule Session')}
                        </button>
                    </div>
                 </form>
            </main>
        </div>
    );
};