import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeftIcon } from '../components/icons/ChevronLeftIcon';
import { useAuth } from '../hooks/useAuth';
import { PaperAirplaneIcon } from '../components/icons/PaperAirplaneIcon';
import { UserRole } from '../types';

export const MessageDetail: React.FC = () => {
    const { chatId } = useParams<{ chatId: string }>();
    const navigate = useNavigate();
    const { user, users, messages: allMessages, addMessage } = useAuth();
    
    const [newMessage, setNewMessage] = useState('');

    const participant = useMemo(() => {
       if (user?.role === UserRole.Coach) return users.find(u => u.id === chatId);
       // if student, chat is with coach
       return users.find(u => u.id === user?.coachIds?.[0])
    }, [chatId, users, user]);
    
    // This logic creates a "chat history" between the logged-in user and the other participant.
    const messages = useMemo(() => {
        if (!user || !participant) return [];
        return allMessages.filter(m => 
            (m.senderId === user.id && m.recipientId === participant.id) ||
            (m.senderId === participant.id && m.recipientId === user.id)
        ).sort((a,b) => a.timestamp.getTime() - b.timestamp.getTime());
    }, [allMessages, user, participant]);

    const handleSendMessage = () => {
        if (!newMessage.trim() || !user || !participant) return;

        addMessage({
            senderId: user.id,
            recipientId: participant.id,
            senderName: user.name,
            senderPhotoUrl: user.photoUrl,
            snippet: newMessage,
            timestamp: new Date(),
            isRead: false
        });
        setNewMessage('');

        // Simulate a reply for demo purposes
        if (user.role === UserRole.Student) {
            setTimeout(() => {
                addMessage({
                    senderId: participant.id,
                    recipientId: user.id,
                    senderName: participant.name,
                    senderPhotoUrl: participant.photoUrl,
                    snippet: "Got it, I'll take a look and get back to you shortly!",
                    timestamp: new Date(),
                    isRead: false,
                })
            }, 2000);
        }
    };

    if (!participant) {
        return (
             <div className="flex flex-col items-center justify-center h-screen bg-slate-900 text-slate-100 font-sans">
                <h1 className="text-2xl font-bold text-red-400">Chat Not Found</h1>
                 <button onClick={() => navigate(-1)} className="mt-4 flex items-center gap-2 text-lime-400 hover:underline">
                    <ChevronLeftIcon className="w-5 h-5" />
                    Go Back
                </button>
            </div>
        )
    }

    return (
        <div className="bg-slate-900 text-slate-100 flex flex-col h-screen font-sans">
            <header className="flex-shrink-0 bg-slate-800/80 backdrop-blur-sm z-20 shadow-md">
                <div className="container mx-auto px-4 flex items-center h-16">
                    <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-slate-700/50 transition-colors">
                        <ChevronLeftIcon className="w-6 h-6 text-lime-400" />
                    </button>
                    <img src={participant.photoUrl} alt={participant.name} className="w-10 h-10 rounded-full ml-2" />
                    <h1 className="text-xl font-bold ml-3">{participant.name}</h1>
                </div>
            </header>

            <main className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg) => {
                    const isMe = msg.senderId === user?.id;
                    return (
                        <div key={msg.id} className={`flex items-start gap-3 ${isMe ? 'justify-end' : ''}`}>
                            {!isMe && <img src={msg.senderPhotoUrl} alt={msg.senderName} className="w-8 h-8 rounded-full" />}
                            <div className={`p-3 rounded-lg max-w-xs md:max-w-md ${
                                isMe 
                                ? 'bg-lime-500 text-slate-900 rounded-br-none' 
                                : 'bg-slate-800 text-slate-200 rounded-tl-none'
                            }`}>
                                <p>{msg.snippet}</p>
                            </div>
                        </div>
                    );
                })}
            </main>
            
            <footer className="flex-shrink-0 bg-slate-800 p-2 border-t border-slate-700">
                <form onSubmit={(e) => { e.preventDefault(); handleSendMessage();}} className="container mx-auto flex items-center gap-2">
                    <input
                        type="text"
                        placeholder={`Message ${participant.name}`}
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        className="flex-1 w-full px-4 py-2.5 rounded-full bg-slate-700 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-lime-500"
                    />
                    <button type="submit" className="bg-lime-500 text-slate-900 p-3 rounded-full hover:bg-lime-400 active:scale-95 transition-colors disabled:bg-slate-600" disabled={!newMessage.trim()}>
                        <PaperAirplaneIcon className="w-5 h-5" />
                    </button>
                </form>
            </footer>
        </div>
    );
};

// Add PaperAirplaneIcon here to avoid creating a new file for a single-use icon
const PaperAirplaneIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 20 20" 
    fill="currentColor" 
    {...props}
  >
    <path d="M3.105 2.289a.75.75 0 00-.826.95l1.414 4.949a.75.75 0 00.95.826L11.25 9.75l-7.43 1.65a.75.75 0 00-.826.95l1.414 4.949a.75.75 0 00.95.826l12.228-4.32a.75.75 0 000-1.39L3.105 2.289z" />
  </svg>
);