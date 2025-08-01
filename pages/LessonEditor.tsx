import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { ChevronLeftIcon } from '../components/icons/ChevronLeftIcon';
import { ContentItem, ContentItemStatus, UserRole, User } from '../types';
import { ChevronDownIcon } from '../components/icons/ChevronDownIcon';
import { XMarkIcon } from '../components/icons/XMarkIcon';

// A custom multi-select component for assigning students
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
            <label className="block text-sm font-medium text-slate-300 mb-2">Assign To</label>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center px-4 py-2.5 rounded bg-slate-700 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-lime-500"
            >
                <span className="text-slate-200">{selectedStudentIds.length} student(s) selected</span>
                <ChevronDownIcon className={`w-5 h-5 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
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

export const LessonEditor: React.FC = () => {
    const { itemId } = useParams<{ itemId?: string }>();
    const navigate = useNavigate();
    const { user, lessonsAndDrills, users, addContentItem, updateContentItem } = useAuth();
    const isEditing = Boolean(itemId);

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [mediaUrl, setMediaUrl] = useState('');
    const [tags, setTags] = useState('');
    const [type, setType] = useState<'lesson' | 'drill'>('lesson');
    const [status, setStatus] = useState<ContentItemStatus>('published');
    const [assignedTo, setAssignedTo] = useState<string[]>([]);
    
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (isEditing && lessonsAndDrills.length > 0) {
            const itemToEdit = lessonsAndDrills.find(item => item.id === itemId);
            if (itemToEdit) {
                setTitle(itemToEdit.title);
                setDescription(itemToEdit.description);
                setMediaUrl(itemToEdit.mediaUrl);
                setTags(itemToEdit.tags.join(', '));
                setStatus(itemToEdit.status);
                if ('skillLevel' in itemToEdit) setType('drill');
                else setType('lesson');
                if (itemToEdit.assignedTo) setAssignedTo(itemToEdit.assignedTo);
            }
        }
    }, [itemId, isEditing, lessonsAndDrills]);
    
    const myStudents = users.filter(u => u.role === UserRole.Student && u.coachIds?.includes(user?.id ?? ''));

    const handleSubmit = (submittedStatus: ContentItemStatus) => {
        if (!title) {
            alert("Title is required.");
            return;
        }
        setIsSubmitting(true);
        const tagsArray = tags.split(',').map(t => t.trim()).filter(Boolean);

        const baseItem = {
            title,
            description,
            mediaUrl,
            tags: tagsArray,
            status: submittedStatus,
            publishDate: submittedStatus === 'published' ? new Date() : undefined,
            assignedTo,
        };
        
        const finalItem = type === 'lesson'
            ? { ...baseItem, type: 'lesson' as const }
            : { ...baseItem, type: 'drill' as const, skillLevel: 'intermediate' as const, focusArea: 'General' };

        setTimeout(() => {
            if (isEditing && itemId) {
                updateContentItem({ ...finalItem, id: itemId, coachId: user!.id });
            } else {
                addContentItem(finalItem);
            }
            setIsSubmitting(false);
            navigate('/coach_lessons');
        }, 1000);
    };

    return (
        <div className="bg-slate-900 text-slate-100 min-h-screen font-sans">
            <header className="bg-slate-800/80 backdrop-blur-sm sticky top-0 z-10 p-4 shadow-md">
                <div className="container mx-auto flex items-center">
                    <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-slate-700/50 transition-colors">
                        <ChevronLeftIcon className="w-6 h-6 text-lime-400" />
                    </button>
                    <h1 className="text-xl font-bold ml-4">{isEditing ? 'Edit Content' : 'Create New Content'}</h1>
                </div>
            </header>
            <main className="container mx-auto p-6 animate-fade-in-up pb-24">
                <div className="bg-slate-800 p-8 rounded-lg max-w-2xl mx-auto shadow-lg">
                    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                        {/* Content Type Toggle */}
                        <div>
                           <label className="block text-sm font-medium text-slate-300 mb-2">Content Type</label>
                            <div className="grid grid-cols-2 gap-2 rounded-lg bg-slate-700 p-1">
                                <button type="button" onClick={() => setType('lesson')} className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${type === 'lesson' ? 'bg-lime-500 text-slate-900' : 'text-slate-300 hover:bg-slate-600'}`}>Lesson</button>
                                <button type="button" onClick={() => setType('drill')} className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${type === 'drill' ? 'bg-lime-500 text-slate-900' : 'text-slate-300 hover:bg-slate-600'}`}>Drill</button>
                            </div>
                        </div>

                        {/* Title */}
                        <div>
                            <label htmlFor="title" className="block text-sm font-medium text-slate-300 mb-2">Title</label>
                            <input id="title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} required className="w-full px-4 py-2.5 rounded bg-slate-700 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-lime-500" placeholder="e.g., Topspin Forehand" />
                        </div>
                        
                        {/* Description */}
                        <div>
                            <label htmlFor="description" className="block text-sm font-medium text-slate-300 mb-2">Description</label>
                            <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} rows={4} className="w-full px-4 py-2.5 rounded bg-slate-700 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-lime-500" placeholder="A detailed breakdown of the technique..."></textarea>
                        </div>

                        {/* Media URL */}
                        <div>
                            <label htmlFor="mediaUrl" className="block text-sm font-medium text-slate-300 mb-2">Media URL (Cover Image)</label>
                            <input id="mediaUrl" type="url" value={mediaUrl} onChange={(e) => setMediaUrl(e.target.value)} className="w-full px-4 py-2.5 rounded bg-slate-700 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-lime-500" placeholder="https://example.com/image.png" />
                        </div>

                        {/* Student Assignment */}
                        <StudentMultiSelect students={myStudents} selectedStudentIds={assignedTo} onSelectionChange={setAssignedTo} />

                        {/* Tags */}
                        <div>
                            <label htmlFor="tags" className="block text-sm font-medium text-slate-300 mb-2">Tags (comma-separated)</label>
                            <input id="tags" type="text" value={tags} onChange={(e) => setTags(e.target.value)} className="w-full px-4 py-2.5 rounded bg-slate-700 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-lime-500" placeholder="e.g., forehand, beginner, topspin" />
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-8 border-t border-slate-700 pt-6 flex flex-col sm:flex-row gap-4">
                            <button type="button" onClick={() => handleSubmit('draft')} disabled={isSubmitting} className="w-full bg-slate-600 text-white font-bold py-2.5 rounded hover:bg-slate-500 transition-all duration-200 active:scale-95 disabled:opacity-50">
                                {isSubmitting ? 'Saving...' : 'Save as Draft'}
                            </button>
                            <button type="button" onClick={() => handleSubmit('published')} disabled={isSubmitting} className="w-full bg-lime-500 text-slate-900 font-bold py-2.5 rounded hover:bg-lime-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-lime-500 transition-all duration-200 active:scale-95 disabled:opacity-50 flex items-center justify-center">
                                {isSubmitting && <div className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin mr-2"></div>}
                                {isSubmitting ? 'Publishing...' : 'Publish Content'}
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
};

const ChevronDownIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    fill="none" 
    viewBox="0 0 24 24" 
    strokeWidth={1.5} 
    stroke="currentColor" 
    {...props}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
  </svg>
);