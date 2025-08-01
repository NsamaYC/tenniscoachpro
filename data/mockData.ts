import { User, Session, Activity, Notification, UserRole, ContentItem, MediaItem, Message, StudentProgressMetric } from '../types';

export const mockUsers: User[] = [
  { 
    id: 'coach01', 
    email: 'coach@tennispro.com', 
    role: UserRole.Coach, 
    name: 'Sarah Chen', 
    photoUrl: `https://i.pravatar.cc/150?u=coach01`,
    certifications: ['USPTA Certified', 'Advanced Stroke Mechanics'],
    specialization: 'High-Performance Junior Development',
    availabilityStatus: 'available'
  },
  { 
    id: 'student01', 
    email: 'alex.m@example.com', 
    role: UserRole.Student, 
    name: 'Alex Morgan',
    photoUrl: `https://i.pravatar.cc/150?u=student01`,
    coachIds: ['coach01']
  },
  { 
    id: 'student02', 
    email: 'jordan.s@example.com', 
    role: UserRole.Student, 
    name: 'Jordan Smith',
    photoUrl: `https://i.pravatar.cc/150?u=student02`,
    coachIds: ['coach01']
  },
   { 
    id: 'student03', 
    email: 'casey.l@example.com', 
    role: UserRole.Student, 
    name: 'Casey Lee',
    photoUrl: `https://i.pravatar.cc/150?u=student03`,
    coachIds: ['coach01']
  },
    { 
    id: 'student04', 
    email: 'sam.t@example.com', 
    role: UserRole.Student, 
    name: 'Sam Taylor',
    photoUrl: `https://i.pravatar.cc/150?u=student04`,
    coachIds: ['coach01']
  },
   { 
    id: 'coach02', 
    email: 'guillermo.d@example.com', 
    role: UserRole.Coach, 
    name: 'Guillermo Delgado',
    photoUrl: `https://i.pravatar.cc/150?u=coach02`,
    certifications: ['ATP Certified Coach'],
    specialization: 'Serve & Volley Tactics',
    availabilityStatus: 'available'
  },
];

const now = new Date();
const getSessionTime = (dayOffset: number, hour: number, minute: number = 0) => {
    const date = new Date(now);
    date.setDate(date.getDate() + dayOffset);
    date.setHours(hour, minute, 0, 0);
    return date;
};


export const mockSessions: Session[] = [
  { id: 'sess01', coachId: 'coach01', studentIds: ['student01'], studentNames: ['Alex Morgan'], startTime: getSessionTime(-3, 10), endTime: getSessionTime(-3, 11), topic: 'Serve Practice', status: 'completed' },
  { id: 'sess02', coachId: 'coach01', studentIds: ['student02'], studentNames: ['Jordan Smith'], startTime: getSessionTime(-5, 14), endTime: getSessionTime(-5, 15), topic: 'Forehand Drills', status: 'completed' },
  { id: 'sess03', coachId: 'coach01', studentIds: ['student03'], studentNames: ['Casey Lee'], startTime: getSessionTime(1, 11), endTime: getSessionTime(1, 12), topic: 'Match Analysis', status: 'scheduled' },
  { id: 'sess04', coachId: 'coach01', studentIds: ['student01', 'student02'], studentNames: ['Alex Morgan', 'Jordan Smith'], startTime: getSessionTime(2, 16), endTime: getSessionTime(2, 17), topic: 'Doubles Strategy', status: 'scheduled' },
  { id: 'sess05', coachId: 'coach01', studentIds: ['student04'], studentNames: ['Sam Taylor'], startTime: getSessionTime(0, 9), endTime: getSessionTime(0, 10), topic: 'Backhand Consistency', status: 'scheduled' },
  { id: 'sess06', coachId: 'coach01', studentIds: ['student03'], studentNames: ['Casey Lee'], startTime: getSessionTime(0, 14), endTime: getSessionTime(0, 15, 30), topic: 'Volley & Net Play', status: 'scheduled' },
  { id: 'sess07', coachId: 'coach01', studentIds: ['student03'], studentNames: ['Casey Lee'], startTime: getSessionTime(-1, 13), endTime: getSessionTime(-1, 14), topic: 'Footwork Drills', status: 'cancelled' },
  { id: 'sess08', coachId: 'coach01', studentIds: ['student01'], studentNames: ['Alex Morgan'], startTime: getSessionTime(5, 10), endTime: getSessionTime(5, 11), topic: 'Mental Toughness', status: 'scheduled' },
  { id: 'sess09', coachId: 'coach01', studentIds: ['student02'], studentNames: ['Jordan Smith'], startTime: getSessionTime(-8, 11), endTime: getSessionTime(-8, 12), topic: 'Fitness Assessment', status: 'completed' },
];

export const mockActivityFeed: Activity[] = [
    { id: 'act01', coachId: 'coach01', studentId: 'student04', studentName: 'Sam Taylor', type: 'new_comment', target: 'on "Backhand Technique"', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) },
    { id: 'act02', coachId: 'coach02', studentId: 'student05', studentName: 'Jamie Rivera', type: 'media_upload', target: 'a new video for review', timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000) },
    { id: 'act03', coachId: 'coach01', studentId: 'student01', studentName: 'Alex Morgan', type: 'lesson_completion', target: 'the "Footwork Fundamentals" lesson', timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000) },
    { id: 'act04', coachId: 'coach01', studentId: 'student02', studentName: 'Jordan Smith', type: 'new_comment', target: 'on "Serve Motion Analysis"', timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
];

export const mockNotifications: Notification[] = [
    { id: 'notif01', recipientId: 'coach01', message: 'New comment from Sam Taylor.', read: false, timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) },
    { id: 'notif02', recipientId: 'coach01', message: 'Casey Lee rescheduled a session.', read: false, timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000) },
    { id: 'notif03', recipientId: 'coach01', message: 'Your weekly summary is ready.', read: true, timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) },
    { id: 'notif04', recipientId: 'coach01', message: 'Alex Morgan uploaded a new video.', read: true, timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
    { id: 'notif05', recipientId: 'student01', message: 'New lesson assigned: Topspin Forehand Fundamentals', read: false, timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) },
    { id: 'notif06', recipientId: 'student01', message: 'Coach Sarah commented on your serve video.', read: false, timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000) },
];


export const mockAnalytics = {
    lessonsTaught: { thisMonth: 24, lastMonth: 20 },
    activeStudents: { thisMonth: 12, lastMonth: 10 },
    monthlyPerformance: [
        { month: 'Jan', value: 18 },
        { month: 'Feb', value: 22 },
        { month: 'Mar', value: 25 },
        { month: 'Apr', value: 21 },
        { month: 'May', value: 28 },
        { month: 'Jun', value: 24 },
    ]
};

export const mockLessonsAndDrills: ContentItem[] = [
  {
    id: 'drill01',
    coachId: 'coach01',
    type: 'drill',
    title: 'Explosive Serve Drill',
    description: 'A drill focused on improving serve speed and accuracy through kinetic chain movements.',
    mediaUrl: 'https://images.unsplash.com/photo-1554062309-38986125341a?w=800&q=80',
    tags: ['serve', 'power', 'advanced'],
    status: 'published',
    publishDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    skillLevel: 'advanced',
    focusArea: 'Serving',
    assignedTo: ['student01', 'student02']
  },
  {
    id: 'lesson01',
    coachId: 'coach01',
    type: 'lesson',
    title: 'Topspin Forehand Fundamentals',
    description: 'Master the basics of a consistent and powerful topspin forehand.',
    mediaUrl: 'https://images.unsplash.com/photo-1585921429215-991159883580?w=800&q=80',
    tags: ['forehand', 'topspin', 'beginner'],
    status: 'published',
    publishDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    assignedTo: ['student01', 'student03', 'student04'],
  },
  {
    id: 'drill02',
    coachId: 'coach01',
    type: 'drill',
    title: 'Volley Reflex Challenge',
    description: 'Quick-fire volleys at the net to improve reaction time and hand-eye coordination.',
    mediaUrl: 'https://images.unsplash.com/photo-1622287958448-8a436536104d?w=800&q=80',
    tags: ['volley', 'net-play', 'intermediate'],
    status: 'published',
    publishDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    skillLevel: 'intermediate',
    focusArea: 'Net Play',
    assignedTo: ['student01', 'student04']
  },
  {
    id: 'lesson02',
    coachId: 'coach01',
    type: 'lesson',
    title: 'Advanced Backhand Slice',
    description: 'A deep dive into the strategy and technique of the backhand slice for defensive and offensive plays.',
    mediaUrl: 'https://images.unsplash.com/photo-1612872825002-33c9a66528be?w=800&q=80',
    tags: ['backhand', 'slice', 'strategy'],
    status: 'draft',
    assignedTo: ['student01']
  },
  {
    id: 'lesson03',
    coachId: 'coach01',
    type: 'lesson',
    title: 'Mental Toughness in Tie-Breaks',
    description: 'Strategies to stay focused and perform under the pressure of a tie-break.',
    mediaUrl: 'https://images.unsplash.com/photo-1521588646793-ce537dc2153c?w=800&q=80',
    tags: ['mental-game', 'pressure', 'all-levels'],
    status: 'scheduled',
    publishDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    assignedTo: ['student01']
  },
   {
    id: 'drill03',
    coachId: 'coach01',
    type: 'drill',
    title: 'Footwork Agility Ladder',
    description: 'Improve your court coverage and speed with these agility ladder exercises.',
    mediaUrl: 'https://images.unsplash.com/photo-1594499063229-37a5b47a0589?w=800&q=80',
    tags: ['footwork', 'agility', 'fitness'],
    status: 'draft',
    skillLevel: 'beginner',
    focusArea: 'Fitness'
  }
];

export const mockMedia: MediaItem[] = [
  { id: 'media01', uploaderId: 'coach01', uploaderName: 'Sarah Chen', type: 'video', url: '#', thumbnailUrl: 'https://images.unsplash.com/photo-1554062309-38986125341a?w=800&q=80', timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), title: "Serve Mechanics Analysis", tags: ['serve', 'analysis'], status: 'ready', assignedTo: ['student01', 'student02'] },
  { id: 'media02', uploaderId: 'student01', uploaderName: 'Alex Morgan', type: 'video', url: '#', thumbnailUrl: 'https://images.unsplash.com/photo-1533732588849-54a7d77181d9?w=800&q=80', timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), title: "My Forehand Practice", tags: ['forehand', 'practice'], status: 'pending_review' },
  { id: 'media03', uploaderId: 'coach01', uploaderName: 'Sarah Chen', type: 'image', url: '#', thumbnailUrl: 'https://images.unsplash.com/photo-1587888191479-8cbc9c944f93?w=800&q=80', timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), title: "Correct Grip Diagram", tags: ['grip', 'technique'], status: 'ready', assignedTo: ['student01','student02','student03', 'student04'] },
  { id: 'media04', uploaderId: 'student02', uploaderName: 'Jordan Smith', type: 'video', url: '#', thumbnailUrl: 'https://images.unsplash.com/photo-1594499063229-37a5b47a0589?w=800&q=80', timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), title: "Footwork Drill Attempt", tags: ['footwork', 'drill'], status: 'ready' },
  { id: 'media05', uploaderId: 'coach01', uploaderName: 'Sarah Chen', type: 'video', url: '#', thumbnailUrl: 'https://images.unsplash.com/photo-1622287958448-8a436536104d?w=800&q=80', timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), title: "Volley Challenge Example", tags: ['volley', 'net-play'], status: 'ready', assignedTo: ['student01', 'student04'] },
  { id: 'media06', uploaderId: 'student01', uploaderName: 'Alex Morgan', type: 'image', url: '#', thumbnailUrl: 'https://images.unsplash.com/photo-1613203290033-433433693e53?w=800&q=80', timestamp: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), title: "My Match Scorecard", tags: ['match', 'results'], status: 'ready' },
];

export const mockMessages: Message[] = [
    { id: 'msg01', recipientId: 'coach01', senderId: 'student01', senderName: 'Alex Morgan', senderPhotoUrl: `https://i.pravatar.cc/150?u=student01`, snippet: "Thanks for the feedback on my serve! I'll work on it.", timestamp: new Date(Date.now() - 10 * 60 * 1000), isRead: false },
    { id: 'msg02', recipientId: 'coach01', senderId: 'student02', senderName: 'Jordan Smith', senderPhotoUrl: `https://i.pravatar.cc/150?u=student02`, snippet: "Can we move our session to 4 PM instead?", timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), isRead: false },
    { id: 'msg03', recipientId: 'coach01', senderId: 'student03', senderName: 'Casey Lee', senderPhotoUrl: `https://i.pravatar.cc/150?u=student03`, snippet: "Just completed the footwork lesson, it was great!", timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), isRead: true },
    { id: 'msg04', recipientId: 'student02', senderId: 'coach01', senderName: 'Sarah Chen', senderPhotoUrl: 'https://i.pravatar.cc/150?u=coach01', snippet: "Sure, 4 PM works for me. See you then.", timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000), isRead: true },
    { id: 'msg05', recipientId: 'student01', senderId: 'coach01', senderName: 'Sarah Chen', senderPhotoUrl: 'https://i.pravatar.cc/150?u=coach01', snippet: "You're welcome! Let's check progress next week.", timestamp: new Date(Date.now() - 5 * 60 * 1000), isRead: true },
];

export const mockStudentProgress: StudentProgressMetric[] = [
    { name: 'Forehand Consistency', value: 82, trend: 'up' },
    { name: 'Serve Accuracy', value: 65, trend: 'stable' },
    { name: 'Lesson Completion', value: 90, trend: 'up' },
];