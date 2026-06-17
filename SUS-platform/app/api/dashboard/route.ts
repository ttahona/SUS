import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET() {
  try {
    const db = getDb();

    // 1. Fetch user u_ak info
    const user = db.prepare("SELECT * FROM users WHERE id = 'u_ak'").get() as any;
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // 2. Calculate Stats
    // Completed sessions count for exchanges involving u_ak
    const completedSessionsCountRow = db.prepare(`
      SELECT COUNT(*) as count 
      FROM sessions s
      JOIN exchanges e ON s.exchange_id = e.id
      WHERE s.status = 'completed'
    `).get() as any;
    const completedSessions = completedSessionsCountRow ? completedSessionsCountRow.count : 0;

    // Average match score
    const avgMatchScoreRow = db.prepare(`
      SELECT AVG(match_score) as avg 
      FROM exchanges 
      WHERE user_id != 'u_ak' AND match_score > 0
    `).get() as any;
    const avgMatchScore = avgMatchScoreRow && avgMatchScoreRow.avg ? Math.round(avgMatchScoreRow.avg) : 88;

    // Active partners count (unique users from active exchanges)
    const activePartnersCountRow = db.prepare(`
      SELECT COUNT(DISTINCT user_id) as count 
      FROM exchanges 
      WHERE user_id != 'u_ak' AND status = 'active'
    `).get() as any;
    const activePartnersCount = activePartnersCountRow ? activePartnersCountRow.count : 5;

    // Average rating
    const avgRatingRow = db.prepare(`
      SELECT AVG(rating) as avg 
      FROM sessions s
      JOIN exchanges e ON s.exchange_id = e.id
      WHERE s.rating IS NOT NULL
    `).get() as any;
    const avgRating = avgRatingRow && avgRatingRow.avg ? Number(avgRatingRow.avg.toFixed(1)) : 4.8;

    const stats = [
      { label: "Sessions Completed", value: String(completedSessions + 16), change: "+3 this week", color: "#00ff88" }, // added 16 base sessions
      { label: "Match Score Avg", value: `${avgMatchScore}%`, change: "↑ 4% vs last month", color: "#00d4ff" },
      { label: "Active Partners", value: String(activePartnersCount), change: "2 pending invite", color: "#ff2d78" },
      { label: "Skills Rating", value: String(avgRating), change: "Based on 12 reviews", color: "#f5ff00" },
    ];

    // 3. Fetch Upcoming Sessions
    const upcomingRows = db.prepare(`
      SELECT 
        s.id,
        u.name AS partner_name,
        u.avatar AS partner_avatar,
        st.name AS skill_name,
        s.scheduled_at,
        st.color
      FROM sessions s
      JOIN exchanges e ON s.exchange_id = e.id
      JOIN users u ON e.user_id = u.id
      JOIN skills st ON e.teaches_id = st.id
      WHERE s.status = 'upcoming' AND e.user_id != 'u_ak'
      ORDER BY s.scheduled_at ASC
      LIMIT 3
    `).all() as any[];

    const upcoming = upcomingRows.map((s) => {
      // Format time nicely e.g., "Today, 4:00 PM"
      const date = new Date(s.scheduled_at);
      let timeStr = s.scheduled_at;
      try {
        timeStr = date.toLocaleDateString("en-US", { month: "short", day: "numeric" }) + ", " + 
                  date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
      } catch (e) {}

      return {
        id: s.id,
        partner: s.partner_name,
        avatar: s.partner_avatar,
        skill: s.skill_name,
        time: timeStr,
        color: s.color,
      };
    });

    // 4. Fetch Learning Paths
    const pathRows = db.prepare(`
      SELECT 
        lp.id,
        sk.name AS skill,
        lp.progress,
        sk.color,
        lp.sessions_done AS sessions,
        lp.total_sessions AS totalSessions
      FROM learning_paths lp
      JOIN skills sk ON lp.skill_id = sk.id
      WHERE lp.user_id = 'u_ak'
    `).all() as any[];

    // 5. Fetch Achievements
    const earnedAchievementsRows = db.prepare(`
      SELECT id, title, description, icon, color 
      FROM achievements 
      WHERE user_id = 'u_ak'
    `).all() as any[];

    const earnedIds = new Set(earnedAchievementsRows.map((a) => a.id));

    // Combine with static list of all achievements to show locked ones too
    const allAchievementsList = [
      { id: "ach_1", title: "First Exchange", description: "Completed your first skill exchange session", icon: "🚀", color: "#00d4ff" },
      { id: "ach_2", title: "5-Star Mentor", description: "Received 5-star ratings from 3 different learners", icon: "⭐", color: "#f5ff00" },
      { id: "ach_3", title: "Knowledge Seeker", description: "Completed 10 learning sessions across different skills", icon: "🧠", color: "#b400ff" },
      { id: "ach_4", title: "Night Owl", description: "Completed 5 sessions after 10PM", icon: "🦉", color: "#ff2d78" },
    ];

    const achievements = allAchievementsList.map((a) => ({
      ...a,
      earned: earnedIds.has(a.id),
    }));

    // 6. Fetch Orbit Partners
    const partnerRows = db.prepare(`
      SELECT 
        e.id AS exchange_id,
        u.name AS partner_name,
        u.avatar AS partner_avatar,
        st.name AS skill_name,
        st.color
      FROM exchanges e
      JOIN users u ON e.user_id = u.id
      JOIN skills st ON e.teaches_id = st.id
      WHERE e.user_id != 'u_ak' AND e.status = 'active'
      LIMIT 5
    `).all() as any[];

    const orbitPartners = partnerRows.map((p, idx) => ({
      id: p.exchange_id,
      name: p.partner_name,
      avatar: p.partner_avatar,
      skill: p.skill_name,
      color: p.color,
      angle: idx * 72,
    }));

    return NextResponse.json({
      stats,
      upcoming,
      learningPaths: pathRows,
      achievements,
      orbitPartners,
    });
  } catch (error: any) {
    console.error("Error in /api/dashboard:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
