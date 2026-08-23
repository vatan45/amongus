import { NextResponse } from "next/server";
import { query } from "@/lib/db";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";
export const revalidate = 0;

export async function GET() {
  try {
    const { rows: rounds } = await query("SELECT * FROM rounds ORDER BY round_number DESC");
    const currentRound = rounds.length > 0 ? rounds[0] : null;

    let tallies: Record<string, unknown>[] = [];
    let totalCodes = 0;
    let totalVotes = 0;

    const { rows: codesResult } = await query("SELECT COUNT(*) as count FROM audience_codes");
    totalCodes = parseInt(codesResult[0].count, 10);

    if (currentRound && currentRound.status !== 'pending') {
      const { rows } = await query(`
        SELECT f.id as founder_id, f.name, COUNT(v.id) as vote_count
        FROM founders f
        LEFT JOIN votes v ON f.id = v.founder_id AND v.round_id = $1
        WHERE f.status = 'active'
        GROUP BY f.id
        ORDER BY vote_count DESC
      `, [currentRound.id]);
      tallies = rows.map(r => ({
        ...r,
        founder_id: Number(r.founder_id),
        vote_count: Number(r.vote_count),
      }));

      totalVotes = tallies.reduce((sum, t) => sum + (t.vote_count as number), 0);
    }

    const headers = {
      "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
      "CDN-Cache-Control": "no-store",
      "Vercel-CDN-Cache-Control": "no-store",
    };

    return NextResponse.json({ rounds, currentRound, tallies, totalCodes, totalVotes }, { headers });
  } catch (error) {
    console.error("Error fetching rounds:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { action, founder_id } = await request.json();
    
    const { rows: rounds } = await query("SELECT * FROM rounds ORDER BY round_number DESC LIMIT 1");
    const currentRound = rounds.length > 0 ? rounds[0] : null;

    if (action === "open") {
      if (currentRound && (currentRound.status === 'pending' || currentRound.status === 'voting_open')) {
        await query("UPDATE rounds SET status = 'voting_open', started_at = CURRENT_TIMESTAMP WHERE id = $1", [currentRound.id]);
      } else {
        const nextRoundNum = currentRound ? currentRound.round_number + 1 : 1;
        await query("INSERT INTO rounds (round_number, status, started_at) VALUES ($1, 'voting_open', CURRENT_TIMESTAMP)", [nextRoundNum]);
      }
      return NextResponse.json({ success: true });
    }

    if (action === "close") {
      if (!currentRound || currentRound.status !== 'voting_open') {
        return NextResponse.json({ error: "No open round to close" }, { status: 400 });
      }
      await query("UPDATE rounds SET status = 'voting_closed', ended_at = CURRENT_TIMESTAMP WHERE id = $1", [currentRound.id]);
      return NextResponse.json({ success: true });
    }

    if (action === "eject") {
      if (!currentRound || currentRound.status !== 'voting_closed') {
        return NextResponse.json({ error: "Voting must be closed before ejecting" }, { status: 400 });
      }
      if (!founder_id) {
        return NextResponse.json({ error: "Founder ID required for ejection" }, { status: 400 });
      }

      await query("UPDATE founders SET status = 'ejected', ejected_round = $1 WHERE id = $2", [currentRound.id, founder_id]);
      await query("UPDATE rounds SET status = 'revealed' WHERE id = $1", [currentRound.id]);
      
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Error managing rounds:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
