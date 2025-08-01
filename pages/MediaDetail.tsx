import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeftIcon } from '../components/icons/ChevronLeftIcon';
import { useAuth } from '../hooks/useAuth';

export const MediaDetail: React.FC = () => {
    const { mediaId } = useParams<{ mediaId: string }>();
    const navigate = useNavigate();
    const { media } = useAuth();
    const mediaItem = media.find(m => m.id === mediaId);

    if (!mediaItem) {
        return (
             <div className="flex flex-col items-center justify-center h-screen bg-slate-900 text-slate-100 font-sans">
                <h1 className="text-2xl font-bold text-red-400">Media Not Found</h1>
                 <button onClick={() => navigate(-1)} className="mt-4 flex items-center gap-2 text-lime-400 hover:underline">
                    <ChevronLeftIcon className="w-5 h-5" />
                    Go Back
                </button>
            </div>
        )
    }

    return (
        <div className="bg-slate-900 text-slate-100 min-h-screen font-sans">
             <header className="bg-slate-800/80 backdrop-blur-sm sticky top-0 z-10 p-4 shadow-md">
                <div className="container mx-auto flex items-center">
                    <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-slate-700/50 transition-colors">
                        <ChevronLeftIcon className="w-6 h-6 text-lime-400" />
                    </button>
                    <h1 className="text-xl font-bold ml-4">Media Detail</h1>
                </div>
            </header>
            <main className="container mx-auto p-6 animate-fade-in-up">
                 <div className="bg-slate-800 rounded-lg max-w-4xl mx-auto shadow-lg overflow-hidden">
                    <img src={mediaItem.thumbnailUrl} alt={mediaItem.title} className="w-full h-auto object-contain bg-black" />
                    <div className="p-6">
                        <h2 className="text-3xl font-bold text-white">{mediaItem.title}</h2>
                        <p className="text-slate-400 mt-2">Uploaded by {mediaItem.uploaderName} on {mediaItem.timestamp.toLocaleDateString()}</p>
                        <div className="mt-4 flex flex-wrap gap-2">
                            {mediaItem.tags.map(tag => (
                                <span key={tag} className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded-full">{tag}</span>
                            ))}
                        </div>
                        <p className="mt-6 text-slate-300">Detailed view with player, comments, and analysis tools will be built here.</p>
                    </div>
                </div>
            </main>
        </div>
    );
};