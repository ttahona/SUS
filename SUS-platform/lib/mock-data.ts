export type Skill = {
  id: string;
  name: string;
  category: string;
  color: string;
  icon: string;
};

export type User = {
  id: string;
  userId?: string;
  name: string;
  avatar: string;
  teaches: Skill;
  learns: Skill;
  matchScore: number;
  location: string;
  bio: string;
  sessions: number;
  rating: number;
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  earned: boolean;
};

export type Message = {
  id: string;
  sender: string;
  text: string;
  time: string;
  isMe: boolean;
};

export type LearningPath = {
  id: string;
  skill: string;
  progress: number;
  color: string;
  sessions: number;
  totalSessions: number;
};

export const floatingSkills: Skill[] = [
  { id: "1", name: "React.js", category: "Engineering", color: "#22d3ee", icon: "⚛️" },
  { id: "2", name: "Fluent Spanish", category: "Language", color: "#a855f7", icon: "🌎" },
  { id: "3", name: "Guitar", category: "Music", color: "#f472b6", icon: "🎸" },
  { id: "4", name: "UI/UX Design", category: "Design", color: "#34d399", icon: "✦" },
  { id: "5", name: "Photography", category: "Creative", color: "#fb923c", icon: "📷" },
];

export const marketplaceUsers: User[] = [
  {
    id: "u1",
    name: "Aria Chen",
    avatar: "AC",
    teaches: { id: "t1", name: "React.js", category: "Engineering", color: "#22d3ee", icon: "⚛️" },
    learns: { id: "l1", name: "Fluent Spanish", category: "Language", color: "#a855f7", icon: "🌎" },
    matchScore: 97,
    location: "San Francisco, CA",
    bio: "Senior frontend engineer passionate about teaching modern web technologies.",
    sessions: 24,
    rating: 4.9,
  },
  {
    id: "u2",
    name: "Marco Rivera",
    avatar: "MR",
    teaches: { id: "t2", name: "Spanish", category: "Language", color: "#a855f7", icon: "🌎" },
    learns: { id: "l2", name: "UI/UX Design", category: "Design", color: "#34d399", icon: "✦" },
    matchScore: 91,
    location: "Barcelona, Spain",
    bio: "Native Spanish speaker and bilingual educator with 5 years experience.",
    sessions: 38,
    rating: 4.8,
  },
  {
    id: "u3",
    name: "Yuki Tanaka",
    avatar: "YT",
    teaches: { id: "t3", name: "UI/UX Design", category: "Design", color: "#34d399", icon: "✦" },
    learns: { id: "l3", name: "Guitar", category: "Music", color: "#f472b6", icon: "🎸" },
    matchScore: 88,
    location: "Tokyo, Japan",
    bio: "Product designer at a Y Combinator startup. Figma wizard.",
    sessions: 17,
    rating: 4.7,
  },
  {
    id: "u4",
    name: "Lena Müller",
    avatar: "LM",
    teaches: { id: "t4", name: "Photography", category: "Creative", color: "#fb923c", icon: "📷" },
    learns: { id: "l4", name: "Python", category: "Engineering", color: "#22d3ee", icon: "🐍" },
    matchScore: 84,
    location: "Berlin, Germany",
    bio: "Commercial photographer specializing in editorial and portrait work.",
    sessions: 12,
    rating: 4.6,
  },
  {
    id: "u5",
    name: "James Okafor",
    avatar: "JO",
    teaches: { id: "t5", name: "Guitar", category: "Music", color: "#f472b6", icon: "🎸" },
    learns: { id: "l5", name: "Data Science", category: "Engineering", color: "#22d3ee", icon: "📊" },
    matchScore: 79,
    location: "Lagos, Nigeria",
    bio: "Professional musician and session guitarist with 10 years of experience.",
    sessions: 31,
    rating: 4.9,
  },
  {
    id: "u6",
    name: "Sofia Patel",
    avatar: "SP",
    teaches: { id: "t6", name: "Machine Learning", category: "Engineering", color: "#22d3ee", icon: "🤖" },
    learns: { id: "l6", name: "Photography", category: "Creative", color: "#fb923c", icon: "📷" },
    matchScore: 76,
    location: "London, UK",
    bio: "ML researcher at DeepMind. Loves making AI concepts approachable.",
    sessions: 9,
    rating: 4.5,
  },
];

export const achievements: Achievement[] = [
  {
    id: "a1",
    title: "First Exchange",
    description: "Completed your first skill exchange",
    icon: "🚀",
    color: "#22d3ee",
    earned: true,
  },
  {
    id: "a2",
    title: "5-Star Mentor",
    description: "Received 5-star rating from 3 learners",
    icon: "⭐",
    color: "#f59e0b",
    earned: true,
  },
  {
    id: "a3",
    title: "Knowledge Seeker",
    description: "Completed 10 learning sessions",
    icon: "🧠",
    color: "#a855f7",
    earned: true,
  },
  {
    id: "a4",
    title: "Global Connector",
    description: "Exchanged skills across 3 continents",
    icon: "🌍",
    color: "#34d399",
    earned: false,
  },
];

export const learningPaths: LearningPath[] = [
  { id: "lp1", skill: "React.js", progress: 72, color: "#22d3ee", sessions: 9, totalSessions: 12 },
  { id: "lp2", skill: "Spanish", progress: 45, color: "#a855f7", sessions: 5, totalSessions: 11 },
  { id: "lp3", skill: "Guitar", progress: 28, color: "#f472b6", sessions: 3, totalSessions: 10 },
];

export const mockMessages: Message[] = [
  { id: "m1", sender: "Aria Chen", text: "Hey! Ready for our React session tomorrow?", time: "2:34 PM", isMe: false },
  { id: "m2", sender: "Me", text: "Absolutely! I've been practicing hooks all week 🎉", time: "2:36 PM", isMe: true },
  { id: "m3", sender: "Aria Chen", text: "Perfect. I'll send over the curriculum tonight.", time: "2:37 PM", isMe: false },
  { id: "m4", sender: "Me", text: "Can we cover useContext too? Really struggling with state management.", time: "2:41 PM", isMe: true },
  { id: "m5", sender: "Aria Chen", text: "Of course! That's actually session 4 in my plan. We'll do useState and useContext back-to-back.", time: "2:43 PM", isMe: false },
];

export const orbitPartners = [
  { id: "op1", name: "Aria Chen", avatar: "AC", skill: "React.js", color: "#22d3ee", angle: 0 },
  { id: "op2", name: "Marco R.", avatar: "MR", skill: "Spanish", color: "#a855f7", angle: 72 },
  { id: "op3", name: "Yuki T.", avatar: "YT", skill: "Design", color: "#34d399", angle: 144 },
  { id: "op4", name: "James O.", avatar: "JO", skill: "Guitar", color: "#f472b6", angle: 216 },
  { id: "op5", name: "Sofia P.", avatar: "SP", skill: "ML", color: "#fb923c", angle: 288 },
];
