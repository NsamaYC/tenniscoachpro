import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { ChevronLeftIcon } from '../components/icons/ChevronLeftIcon';
import { CloudArrowUpIcon } from '../components/icons/CloudArrowUpIcon';

export const MediaUpload: React.FC = () => {
    const navigate = useNavigate();
    const { addMediaItem } = useAuth();
    const [title, setTitle] = useState('');
    const [tags, setTags] = useState('');
    const [fileName, setFileName] = useState('');
    const [isUploading, setIsUploading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !fileName) {
            alert('Please provide a title and a file name.');
            return;
        }
        setIsUploading(true);
        // Simulate network delay
        setTimeout(() => {
            const tagsArray = tags.split(',').map(t => t.trim()).filter(Boolean);
            addMediaItem({ title, tags: tagsArray });
            setIsUploading(false);
            navigate('/media_library');
        }, 1500);
    };

    return (
        <div className="bg-slate-900 text-slate-100 min-h-screen font-sans">
            <header className="bg-slate-800/80 backdrop-blur-sm sticky top-0 z-10 p-4 shadow-md">
                <div className="container mx-auto flex items-center">
                    <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-slate-700/50 transition-colors">
                        <ChevronLeftIcon className="w-6 h-6 text-lime-400" />
                    </button>
                    <h1 className="text-xl font-bold ml-4">Upload Media</h1>
                </div>
            </header>
            <main className="container mx-auto p-6 animate-fade-in-up">
                <div className="bg-slate-800 p-8 rounded-lg max-w-lg mx-auto shadow-lg">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div className="text-center">
                             <h2 className="text-2xl font-bold mb-2 text-white">Upload New Media</h2>
                             <p className="text-slate-400">Add a video or image to the library.</p>
                        </div>
                        
                        {/* Simulated File Input */}
                        <div className="border-2 border-dashed border-slate-600 rounded-lg p-6 flex flex-col items-center justify-center text-center">
                            <CloudArrowUpIcon className="w-12 h-12 text-slate-500" />
                            <label htmlFor="file-name" className="mt-4 font-semibold text-white">
                                {fileName ? 'File Selected:' : 'Click to select a file'}
                            </label>
                            <input 
                                type="text" 
                                id="file-name"
                                value={fileName}
                                onChange={(e) => setFileName(e.target.value)}
                                className="mt-2 w-full px-3 py-2 text-center rounded bg-slate-700 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-lime-500 transition-all duration-200"
                                placeholder="Type a filename to simulate selection"
                                required
                            />
                            <p className="text-xs text-slate-400 mt-1">This is a text-based simulation.</p>
                        </div>

                        <div>
                            <label htmlFor="media-title" className="block text-sm font-medium text-slate-300 mb-1">Title</label>
                            <input 
                                type="text" 
                                id="media-title" 
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="w-full px-4 py-2.5 rounded bg-slate-700 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-lime-500 transition-all duration-200" 
                                placeholder="e.g., Forehand Analysis" 
                                required
                            />
                        </div>
                         <div>
                            <label htmlFor="media-tags" className="block text-sm font-medium text-slate-300 mb-1">Tags (comma-separated)</label>
                            <input 
                                type="text" 
                                id="media-tags" 
                                value={tags}
                                onChange={(e) => setTags(e.target.value)}
                                className="w-full px-4 py-2.5 rounded bg-slate-700 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-lime-500 transition-all duration-200" 
                                placeholder="e.g., forehand, practice, slow-motion" 
                            />
                        </div>
                        <div className="pt-2">
                             <button 
                                type="submit" 
                                disabled={isUploading}
                                className="w-full bg-lime-500 text-slate-900 font-bold py-2.5 rounded hover:bg-lime-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-lime-500 transition-all duration-200 active:scale-95 disabled:bg-slate-600 disabled:cursor-not-allowed flex items-center justify-center"
                            >
                                {isUploading && <div className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin mr-2"></div>}
                                {isUploading ? 'Uploading...' : 'Upload and Process'}
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
};