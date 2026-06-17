/**
 * SUS Platform — Database Seed Script (Bangladeshi Mock Data)
 * Run with:  npx tsx scripts/seed.ts
 */
import Database from "better-sqlite3";
import path from "path";

const DB_PATH = path.join(process.cwd(), "sus.db");

// ── Open DB (creates file if missing) ────────────────────────────────────────
const db = new Database(DB_PATH);
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

// ── Schema ───────────────────────────────────────────────────────────────────
db.exec(`
  CREATE TABLE IF NOT EXISTS skills (
    id TEXT PRIMARY KEY, name TEXT NOT NULL, category TEXT NOT NULL,
    color TEXT NOT NULL DEFAULT '#00ff88', icon TEXT NOT NULL DEFAULT '⚡'
  );
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY, name TEXT NOT NULL, avatar TEXT NOT NULL,
    location TEXT NOT NULL DEFAULT '', bio TEXT NOT NULL DEFAULT '',
    rating REAL NOT NULL DEFAULT 0, sessions_count INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS exchanges (
    id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id),
    teaches_id TEXT NOT NULL REFERENCES skills(id),
    learns_id TEXT NOT NULL REFERENCES skills(id),
    match_score INTEGER NOT NULL DEFAULT 0, status TEXT NOT NULL DEFAULT 'active',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS sessions (
    id TEXT PRIMARY KEY, exchange_id TEXT NOT NULL REFERENCES exchanges(id),
    scheduled_at TEXT NOT NULL, duration_mins INTEGER NOT NULL DEFAULT 60,
    status TEXT NOT NULL DEFAULT 'upcoming', notes TEXT, rating INTEGER,
    completed_at TEXT
  );
  CREATE TABLE IF NOT EXISTS messages (
    id TEXT PRIMARY KEY, exchange_id TEXT NOT NULL REFERENCES exchanges(id),
    sender_id TEXT NOT NULL REFERENCES users(id), body TEXT NOT NULL,
    sent_at TEXT NOT NULL DEFAULT (datetime('now')), is_read INTEGER NOT NULL DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS achievements (
    id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id),
    title TEXT NOT NULL, description TEXT NOT NULL DEFAULT '',
    icon TEXT NOT NULL DEFAULT '🏆', color TEXT NOT NULL DEFAULT '#00ff88',
    earned_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS learning_paths (
    id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id),
    skill_id TEXT NOT NULL REFERENCES skills(id),
    progress INTEGER NOT NULL DEFAULT 0,
    sessions_done INTEGER NOT NULL DEFAULT 0, total_sessions INTEGER NOT NULL DEFAULT 12,
    started_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE INDEX IF NOT EXISTS idx_exchanges_user    ON exchanges(user_id);
  CREATE INDEX IF NOT EXISTS idx_exchanges_status  ON exchanges(status);
  CREATE INDEX IF NOT EXISTS idx_sessions_exchange ON sessions(exchange_id);
  CREATE INDEX IF NOT EXISTS idx_messages_exchange ON messages(exchange_id);
`);

// ── Wipe existing data ───────────────────────────────────────────────────────
console.log("🗑️  Clearing SQLite data...");
db.exec(`
  DELETE FROM learning_paths;
  DELETE FROM achievements;
  DELETE FROM messages;
  DELETE FROM sessions;
  DELETE FROM exchanges;
  DELETE FROM users;
  DELETE FROM skills;
`);

// ── SKILLS ───────────────────────────────────────────────────────────────────
console.log("⚡ Seeding skills...");
const SKILLS = [
  { id: "sk_react",     name: "React.js",            category: "Engineering", color: "#00d4ff", icon: "⚛️" },
  { id: "sk_bangla",    name: "Spoken Bangla",        category: "Language",    color: "#ff2d78", icon: "🇧🇩" },
  { id: "sk_english",   name: "Spoken English",      category: "Language",    color: "#ff6a00", icon: "🇬🇧" },
  { id: "sk_python",    name: "Python Coding",       category: "Engineering", color: "#00ff88", icon: "🐍" },
  { id: "sk_figma",     name: "UI/UX & Figma",       category: "Design",      color: "#b400ff", icon: "🎨" },
  { id: "sk_photo",     name: "Photography",         category: "Creative",    color: "#ff6a00", icon: "📷" },
  { id: "sk_music",     name: "Rabindra Sangeet",     category: "Music",       color: "#f5ff00", icon: "🎤" },
  { id: "sk_seo",       name: "SEO & Marketing",      category: "Business",    color: "#00d4ff", icon: "📈" },
  { id: "sk_yoga",      name: "Yoga & Wellness",      category: "Wellness",    color: "#00ff88", icon: "🧘" },
  { id: "sk_spanish",   name: "Spanish",             category: "Language",    color: "#ff2d78", icon: "🇪🇸" },
];

const insertSkill = db.prepare(`
  INSERT INTO skills (id, name, category, color, icon) VALUES (@id, @name, @category, @color, @icon)
`);
for (const s of SKILLS) insertSkill.run(s);

// ── USERS ─────────────────────────────────────────────────────────────────────
console.log("👤 Seeding users...");
const USERS = [
  { id: "u_ak",      name: "Alex Kim",         avatar: "AK", location: "Gulshan, Dhaka",     bio: "Expat software developer. Loves local foods and finding the perfect vim config. Wants to practice Spoken Bangla.", rating: 4.7, sessions_count: 11 },
  { id: "u_tasnim",  name: "Tasnim Rahman",    avatar: "TR", location: "Dhanmondi, Dhaka",   bio: "CS student at Dhaka University. Proficient in React.js, React Native, and Tailwind. Wants to practice Spoken English.", rating: 4.9, sessions_count: 24 },
  { id: "u_anika",   name: "Anika Kabir",      avatar: "AK", location: "GEC, Chittagong",    bio: "Freelance graphic designer and auto-layout nerd. Wants to learn DSLR photography to shoot product mockups.", rating: 4.8, sessions_count: 15 },
  { id: "u_rafiq",   name: "Rafiqul Islam",    avatar: "RI", location: "Zindabazar, Sylhet",  bio: "English lecturer with a passion for literature. Wants to learn Python coding to do basic data analysis.", rating: 4.8, sessions_count: 32 },
  { id: "u_farhan",  name: "Farhan Zaman",     avatar: "FZ", location: "Uttara, Dhaka",      bio: "Commercial photographer specializing in portraits. Wants to learn React.js to build a personal portfolio website.", rating: 4.6, sessions_count: 12 },
  { id: "u_nusrat",  name: "Nusrat Jahan",     avatar: "NJ", location: "Banani, Dhaka",      bio: "Rabindra Sangeet trainer. Classical vocalist with 8 years of teaching experience. Wants to learn Spoken English for travel.", rating: 5.0, sessions_count: 40 },
  { id: "u_sadia",   name: "Sadia Ahmed",      avatar: "SA", location: "Rajshahi",           bio: "Yoga coach and certified mindfulness trainer. Wants to learn UI/UX design in Figma to build a wellness app prototype.", rating: 4.9, sessions_count: 19 },
  { id: "u_imtiaz",  name: "Imtiaz Hasan",     avatar: "IH", location: "Mirpur, Dhaka",      bio: "Backend developer writing Python and Django. Wants to learn Spanish for higher studies in Madrid.", rating: 4.5, sessions_count: 8 },
];

const insertUser = db.prepare(`
  INSERT INTO users (id, name, avatar, location, bio, rating, sessions_count)
  VALUES (@id, @name, @avatar, @location, @bio, @rating, @sessions_count)
`);
for (const u of USERS) insertUser.run(u);

// ── EXCHANGES ────────────────────────────────────────────────────────────────
console.log("🔄 Seeding exchanges...");
const EXCHANGES = [
  { id: "ex_1",  user_id: "u_tasnim", teaches_id: "sk_react",   learns_id: "sk_english", match_score: 97 },
  { id: "ex_2",  user_id: "u_anika",  teaches_id: "sk_figma",   learns_id: "sk_photo",   match_score: 91 },
  { id: "ex_3",  user_id: "u_rafiq",  teaches_id: "sk_english", learns_id: "sk_python",  match_score: 88 },
  { id: "ex_4",  user_id: "u_farhan", teaches_id: "sk_photo",   learns_id: "sk_react",   match_score: 84 },
  { id: "ex_5",  user_id: "u_nusrat", teaches_id: "sk_music",   learns_id: "sk_english", match_score: 79 },
  { id: "ex_6",  user_id: "u_sadia",  teaches_id: "sk_yoga",    learns_id: "sk_figma",   match_score: 87 },
  { id: "ex_7",  user_id: "u_imtiaz", teaches_id: "sk_python",  learns_id: "sk_spanish", match_score: 76 },
  { id: "ex_8",  user_id: "u_ak",     teaches_id: "sk_react",   learns_id: "sk_bangla",  match_score: 0  },
];

const insertExchange = db.prepare(`
  INSERT INTO exchanges (id, user_id, teaches_id, learns_id, match_score)
  VALUES (@id, @user_id, @teaches_id, @learns_id, @match_score)
`);
for (const e of EXCHANGES) insertExchange.run(e);

// ── SESSIONS ─────────────────────────────────────────────────────────────────
console.log("📅 Seeding sessions...");
const SESSIONS = [
  { id: "ses_1",  exchange_id: "ex_1",  scheduled_at: "2026-06-01 10:00", duration_mins: 60,  status: "completed", notes: "Covered React fundamentals and state hooks. Tasnim is an excellent coder.", rating: 5, completed_at: "2026-06-01 11:00" },
  { id: "ses_2",  exchange_id: "ex_1",  scheduled_at: "2026-06-05 14:00", duration_mins: 60,  status: "completed", notes: "Discussed React Router and custom hooks. Fun session.", rating: 5, completed_at: "2026-06-05 15:00" },
  { id: "ses_3",  exchange_id: "ex_1",  scheduled_at: "2026-06-10 10:00", duration_mins: 90,  status: "completed", notes: "React Query caching parameters. Understood everything.", rating: 5, completed_at: "2026-06-10 11:30" },
  { id: "ses_4",  exchange_id: "ex_3",  scheduled_at: "2026-06-03 09:00", duration_mins: 45,  status: "completed", notes: "Spoken english tips. Rafiq's vocabulary is massive.", rating: 5, completed_at: "2026-06-03 09:45" },
  { id: "ses_5",  exchange_id: "ex_3",  scheduled_at: "2026-06-08 16:00", duration_mins: 60,  status: "completed", notes: "Accent and conversational fluency drill.", rating: 5, completed_at: "2026-06-08 17:00" },
  { id: "ses_6",  exchange_id: "ex_2",  scheduled_at: "2026-06-07 11:00", duration_mins: 60,  status: "completed", notes: "Figma autolayout, components and variants with Anika.", rating: 5, completed_at: "2026-06-07 12:00" },
  { id: "ses_7",  exchange_id: "ex_4",  scheduled_at: "2026-06-02 15:00", duration_mins: 60,  status: "completed", notes: "Shutter speed and exposure triangle with Farhan.", rating: 5, completed_at: "2026-06-02 16:00" },
  { id: "ses_8",  exchange_id: "ex_5",  scheduled_at: "2026-06-04 13:00", duration_mins: 90,  status: "completed", notes: "Vocal coaching on Rabindra Sangeet basics. Nadia had fun.", rating: 5, completed_at: "2026-06-04 14:30" },
  // Upcoming sessions
  { id: "ses_9",  exchange_id: "ex_1",  scheduled_at: "2026-06-17 16:00", duration_mins: 60,  status: "upcoming",  notes: null, rating: null, completed_at: null },
  { id: "ses_10", exchange_id: "ex_3",  scheduled_at: "2026-06-18 10:00", duration_mins: 60,  status: "upcoming",  notes: null, rating: null, completed_at: null },
  { id: "ses_11", exchange_id: "ex_2",  scheduled_at: "2026-06-19 14:00", duration_mins: 90,  status: "upcoming",  notes: null, rating: null, completed_at: null },
  { id: "ses_12", exchange_id: "ex_6",  scheduled_at: "2026-06-20 18:00", duration_mins: 60,  status: "upcoming",  notes: null, rating: null, completed_at: null },
];

const insertSession = db.prepare(`
  INSERT INTO sessions (id, exchange_id, scheduled_at, duration_mins, status, notes, rating, completed_at)
  VALUES (@id, @exchange_id, @scheduled_at, @duration_mins, @status, @notes, @rating, @completed_at)
`);
for (const s of SESSIONS) insertSession.run(s);

// ── MESSAGES ─────────────────────────────────────────────────────────────────
console.log("💬 Seeding messages...");
const MESSAGES = [
  { id: "msg_1",  exchange_id: "ex_1", sender_id: "u_tasnim", body: "Hey! Ready for our React session tomorrow? 🚀", sent_at: "2026-06-16 14:00", is_read: 1 },
  { id: "msg_2",  exchange_id: "ex_1", sender_id: "u_ak",     body: "Absolutely! I've been practicing custom hooks all week 🎉", sent_at: "2026-06-16 14:02", is_read: 1 },
  { id: "msg_3",  exchange_id: "ex_1", sender_id: "u_tasnim", body: "Perfect. We'll do custom hooks and useContext back to back.", sent_at: "2026-06-16 14:03", is_read: 1 },
  { id: "msg_4",  exchange_id: "ex_3", sender_id: "u_rafiq",  body: "Hi Alex, did you check the grammar sheet I sent you?", sent_at: "2026-06-15 09:00", is_read: 1 },
  { id: "msg_5",  exchange_id: "ex_3", sender_id: "u_ak",     body: "Yes, I went through the tenses overview! Very helpful.", sent_at: "2026-06-15 09:15", is_read: 1 },
];

const insertMessage = db.prepare(`
  INSERT INTO messages (id, exchange_id, sender_id, body, sent_at, is_read)
  VALUES (@id, @exchange_id, @sender_id, @body, @sent_at, @is_read)
`);
for (const m of MESSAGES) insertMessage.run(m);

// ── ACHIEVEMENTS ─────────────────────────────────────────────────────────────
console.log("🏆 Seeding achievements...");
const ACHIEVEMENTS = [
  { id: "ach_1",  user_id: "u_ak", title: "First Exchange",     description: "Completed your first skill exchange session",            icon: "🚀", color: "#00d4ff" },
  { id: "ach_2",  user_id: "u_ak", title: "5-Star Mentor",      description: "Received 5-star ratings from 3 different learners",     icon: "⭐", color: "#f5ff00" },
  { id: "ach_3",  user_id: "u_ak", title: "Knowledge Seeker",   description: "Completed 10 learning sessions across different skills", icon: "🧠", color: "#b400ff" },
  { id: "ach_4",  user_id: "u_ak", title: "Night Owl",          description: "Completed 5 sessions after 10PM",                        icon: "🦉", color: "#ff2d78" },
];

const insertAchievement = db.prepare(`
  INSERT INTO achievements (id, user_id, title, description, icon, color)
  VALUES (@id, @user_id, @title, @description, @icon, @color)
`);
for (const a of ACHIEVEMENTS) insertAchievement.run(a);

// ── LEARNING PATHS ───────────────────────────────────────────────────────────
console.log("📚 Seeding learning paths...");
const PATHS = [
  { id: "lp_1", user_id: "u_ak", skill_id: "sk_react",   progress: 72, sessions_done: 9,  total_sessions: 12, started_at: "2026-05-01" },
  { id: "lp_2", user_id: "u_ak", skill_id: "sk_bangla",  progress: 45, sessions_done: 5,  total_sessions: 11, started_at: "2026-05-10" },
  { id: "lp_3", user_id: "u_ak", skill_id: "sk_english", progress: 28, sessions_done: 3,  total_sessions: 10, started_at: "2026-05-20" },
];

const insertPath = db.prepare(`
  INSERT INTO learning_paths (id, user_id, skill_id, progress, sessions_done, total_sessions, started_at)
  VALUES (@id, @user_id, @skill_id, @progress, @sessions_done, @total_sessions, @started_at)
`);
for (const p of PATHS) insertPath.run(p);

console.log("\n✅ SQLite Database Seeding Complete with Bangladeshi Mock Data!\n");
db.close();
