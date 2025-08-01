import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import { User, UserRole, MediaItem, ContentItem, Session, Activity, Notification, Message, StudentProgressMetric } from '../types';
import { mockUsers, mockSessions, mockActivityFeed, mockNotifications, mockLessonsAndDrills, mockMedia, mockMessages, mockStudentProgress } from '../data/mockData';

// This function will help re-hydrate dates from JSON strings
const parseDates = (data: any) => {
    data.sessions.forEach((s: Session) => {
        s.startTime = new Date(s.startTime);
        s.endTime = new Date(s.endTime);
    });
    data.activityFeed.forEach((a: Activity) => a.timestamp = new Date(a.timestamp));
    data.notifications.forEach((n: Notification) => n.timestamp = new Date(n.timestamp));
    data.lessonsAndDrills.forEach((c: ContentItem) => {
        if (c.publishDate) c.publishDate = new Date(c.publishDate);
    });
    data.media.forEach((m: MediaItem) => m.timestamp = new Date(m.timestamp));
    data.messages.forEach((m: Message) => m.timestamp = new Date(m.timestamp));
    return data;
};

const getInitialData = () => {
    const defaultData = {
      users: mockUsers,
      sessions: mockSessions,
      activityFeed: mockActivityFeed,
      notifications: mockNotifications,
      lessonsAndDrills: mockLessonsAndDrills,
      media: mockMedia,
      messages: mockMessages,
      studentProgress: mockStudentProgress,
    };
    try {
        const storedData = localStorage.getItem('tennisProCoachData');
        if (storedData) {
            return parseDates(JSON.parse(storedData));
        }
        localStorage.setItem('tennisProCoachData', JSON.stringify(defaultData));
        return defaultData;
    } catch (e) {
        console.error("Failed to process data", e);
        return defaultData;
    }
};


interface AppContextType {
  user: User | null;
  loading: boolean;
  login: (userId: string) => void;
  logout: () => void;
  // Data
  users: User[];
  sessions: Session[];
  activityFeed: Activity[];
  notifications: Notification[];
  lessonsAndDrills: ContentItem[];
  media: MediaItem[];
  messages: Message[];
  studentProgress: StudentProgressMetric[];
  // Updaters
  addMediaItem: (item: { title: string, tags: string[] }) => void;
  addContentItem: (item: Omit<ContentItem, 'id' | 'coachId'>) => void;
  updateContentItem: (item: ContentItem) => void;
  addSession: (session: Omit<Session, 'id' | 'coachId'>) => void;
  updateSession: (session: Session) => void;
  updateUser: (updatedUser: User) => void;
  addMessage: (message: Omit<Message, 'id'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  
  const [users, setUsers] = useState<User[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [activityFeed, setActivityFeed] = useState<Activity[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [lessonsAndDrills, setLessonsAndDrills] = useState<ContentItem[]>([]);
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [studentProgress, setStudentProgress] = useState<StudentProgressMetric[]>([]);


  useEffect(() => {
    const allData = getInitialData();
    setUsers(allData.users);
    setSessions(allData.sessions);
    setActivityFeed(allData.activityFeed);
    setNotifications(allData.notifications);
    setLessonsAndDrills(allData.lessonsAndDrills);
    setMedia(allData.media);
    setMessages(allData.messages);
    setStudentProgress(allData.studentProgress);
    
    const checkAuthStatus = () => {
      setLoading(true);
      try {
        const storedUserId = localStorage.getItem('userId');
        if (storedUserId) {
          const currentUser = allData.users.find((u:User) => u.id === storedUserId) || null;
          setUser(currentUser);
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error("Failed to parse auth status", error);
        setUser(null);
      } finally {
        setTimeout(() => setLoading(false), 250);
      }
    };
    checkAuthStatus();
  }, []);
  
  // Persist data changes to localStorage
  useEffect(() => {
    const allData = { users, sessions, activityFeed, notifications, lessonsAndDrills, media, messages, studentProgress };
    localStorage.setItem('tennisProCoachData', JSON.stringify(allData));
  }, [users, sessions, activityFeed, notifications, lessonsAndDrills, media, messages, studentProgress]);


  const login = (userId: string) => {
    localStorage.setItem('userId', userId);
    const currentUser = users.find(u => u.id === userId) || null;
    setUser(currentUser);
  };

  const logout = () => {
    localStorage.removeItem('userId');
    // For demo purposes, we can reset all data on logout
    localStorage.removeItem('tennisProCoachData');
    setUser(null);
  };
  
  const addMediaItem = (item: { title: string, tags: string[] }) => {
      if (!user) return;
      const newMedia: MediaItem = {
          id: `media${Date.now()}`,
          uploaderId: user.id,
          uploaderName: user.name,
          type: 'video', // default to video for now
          url: '#',
          thumbnailUrl: `https://images.unsplash.com/photo-1533732588849-54a7d77181d9?w=800&q=80&t=${Date.now()}`, // random image
          timestamp: new Date(),
          title: item.title,
          tags: item.tags,
          status: user.role === UserRole.Coach ? 'ready' : 'pending_review',
      };
      setMedia(prev => [newMedia, ...prev]);
  };
  
  const addContentItem = (item: Omit<ContentItem, 'id' | 'coachId'>) => {
      if(!user) return;
      const newItem = { ...item, id: `content${Date.now()}`, coachId: user.id };
      setLessonsAndDrills(prev => [newItem as ContentItem, ...prev]);
  };

  const updateContentItem = (item: ContentItem) => {
    setLessonsAndDrills(prev => prev.map(i => i.id === item.id ? item : i));
  };
  
  const addSession = (session: Omit<Session, 'id' | 'coachId'>) => {
      if(!user) return;
      const newSession = { ...session, id: `session${Date.now()}`, coachId: user.id };
      setSessions(prev => [newSession, ...prev]);
  };
  
  const updateSession = (session: Session) => {
      setSessions(prev => prev.map(s => s.id === session.id ? session : s));
  };
  
  const updateUser = (updatedUser: User) => {
      setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
      if (user?.id === updatedUser.id) {
          setUser(updatedUser);
      }
  };

  const addMessage = (message: Omit<Message, 'id'>) => {
    const newMessage = { ...message, id: `msg${Date.now()}` };
    setMessages(prev => [...prev, newMessage]);
  };

  return React.createElement(
    AppContext.Provider,
    { value: { 
        user, loading, login, logout, 
        users, sessions, activityFeed, notifications, lessonsAndDrills, media, messages, studentProgress,
        addMediaItem, addContentItem, updateContentItem,
        addSession, updateSession, updateUser, addMessage
    } },
    children
  );
};

export const useAuth = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AppProvider');
  }
  return context;
};