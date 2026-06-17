import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category") || "All";
    const sort = searchParams.get("sort") || "Best Match";
    const query = searchParams.get("query") || "";

    const db = getDb();

    let sql = `
      SELECT 
        e.id AS exchange_id,
        u.id AS user_id,
        u.name AS user_name,
        u.avatar AS user_avatar,
        u.location AS user_location,
        u.bio AS user_bio,
        u.rating AS user_rating,
        u.sessions_count AS user_sessions_count,
        e.match_score,
        st.id AS teaches_id,
        st.name AS teaches_name,
        st.category AS teaches_category,
        st.color AS teaches_color,
        st.icon AS teaches_icon,
        sl.id AS learns_id,
        sl.name AS learns_name,
        sl.category AS learns_category,
        sl.color AS learns_color,
        sl.icon AS learns_icon
      FROM exchanges e
      JOIN users u ON e.user_id = u.id
      JOIN skills st ON e.teaches_id = st.id
      JOIN skills sl ON e.learns_id = sl.id
      WHERE e.status = 'active' AND e.user_id != 'u_ak'
    `;

    const params: any[] = [];

    if (category !== "All") {
      sql += ` AND (st.category = ? OR sl.category = ?)`;
      params.push(category, category);
    }

    if (query) {
      sql += ` AND (u.name LIKE ? OR st.name LIKE ? OR sl.name LIKE ?)`;
      const searchWild = `%${query}%`;
      params.push(searchWild, searchWild, searchWild);
    }

    if (sort === "Best Match") {
      sql += ` ORDER BY e.match_score DESC`;
    } else if (sort === "Top Rated") {
      sql += ` ORDER BY u.rating DESC`;
    } else if (sort === "Most Sessions") {
      sql += ` ORDER BY u.sessions_count DESC`;
    } else if (sort === "Newest") {
      sql += ` ORDER BY e.created_at DESC`;
    }

    const rows = db.prepare(sql).all(...params);

    const exchanges = rows.map((row: any) => ({
      id: row.exchange_id,
      userId: row.user_id,
      name: row.user_name,
      avatar: row.user_avatar,
      location: row.user_location,
      bio: row.user_bio,
      rating: row.user_rating,
      sessions: row.user_sessions_count,
      matchScore: row.match_score,
      teaches: {
        id: row.teaches_id,
        name: row.teaches_name,
        category: row.teaches_category,
        color: row.teaches_color,
        icon: row.teaches_icon,
      },
      learns: {
        id: row.learns_id,
        name: row.learns_name,
        category: row.learns_category,
        color: row.learns_color,
        icon: row.learns_icon,
      }
    }));

    return NextResponse.json({ exchanges });
  } catch (error: any) {
    console.error("Error in /api/exchanges:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
