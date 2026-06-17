import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

// GET /api/messages?exchange_id=ex_1
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const exchangeId = searchParams.get("exchange_id");

    if (!exchangeId) {
      return NextResponse.json({ error: "Missing exchange_id" }, { status: 400 });
    }

    const db = getDb();

    const rows = db.prepare(`
      SELECT m.id, u.name AS sender_name, m.body AS text, m.sent_at, m.sender_id
      FROM messages m
      JOIN users u ON m.sender_id = u.id
      WHERE m.exchange_id = ?
      ORDER BY m.sent_at ASC
    `).all(exchangeId) as any[];

    const messages = rows.map((row) => {
      const isMe = row.sender_id === "u_ak";
      
      // Parse sent_at into friendly time string (e.g. 2:36 PM)
      let timeStr = "Just now";
      try {
        const date = new Date(row.sent_at.replace(" ", "T")); // handle sqlite YYYY-MM-DD HH:MM
        timeStr = date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
      } catch (e) {
        timeStr = row.sent_at;
      }

      return {
        id: row.id,
        sender: isMe ? "Me" : row.sender_name,
        text: row.text,
        time: timeStr,
        isMe,
      };
    });

    return NextResponse.json({ messages });
  } catch (error: any) {
    console.error("Error in GET /api/messages:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST /api/messages
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { exchange_id, text } = body;

    if (!exchange_id || !text) {
      return NextResponse.json({ error: "Missing exchange_id or text" }, { status: 400 });
    }

    const db = getDb();
    const messageId = `msg_${Date.now()}`;
    const nowStr = new Date().toISOString().slice(0, 19).replace("T", " ");

    db.prepare(`
      INSERT INTO messages (id, exchange_id, sender_id, body, sent_at, is_read)
      VALUES (?, ?, 'u_ak', ?, ?, 0)
    `).run(messageId, exchange_id, text, nowStr);

    const timeStr = new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

    return NextResponse.json({
      message: {
        id: messageId,
        sender: "Me",
        text,
        time: timeStr,
        isMe: true,
      }
    });
  } catch (error: any) {
    console.error("Error in POST /api/messages:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
