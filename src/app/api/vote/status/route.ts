import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { verifyAudienceSession } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";
export const revalidate = 0;

export async function GET() {
  try {
    const session = await verifyAudienceSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { rows: rounds } = await query("SELECT * FROM rounds ORDER BY round_number DESC LIMIT 1");
    const currentRound = rounds.length > 0 ? rounds[0] : null;

    if (!currentRound) {
      return NextResponse.json({ status: "pending" });
    }

    const { rows: founders } = await query("SELECT id, name, photo_url, status FROM founders WHERE status = 'active'");

    let hasVoted = false;
    if (currentRound.status === "voting_open") {
      const { rows: voteRows } = await query("SELECT id FROM votes WHERE round_id = $1 AND audience_code = $2", [currentRound.id, session.code]);
      hasVoted = voteRows.length > 0;
    }

    const { rows: remainingResult } = await query("SELECT COUNT(*) as count FROM founders WHERE status = 'active'");
    const remaining_founders = parseInt(remainingResult[0].count, 10);

    let ejected_founder = null;
    if (currentRound.status === "revealed") {
      const { rows } = await query("SELECT name, is_impostor FROM founders WHERE ejected_round = $1", [currentRound.id]);
      if (rows.length > 0) {
        ejected_founder = {
          name: rows[0].name,
          is_impostor: Number(rows[0].is_impostor) === 1,
        };
      }
    }

    const headers = {
      "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
      "CDN-Cache-Control": "no-store",
      "Vercel-CDN-Cache-Control": "no-store",
    };

    return NextResponse.json({
      status: currentRound.status,
      round_number: currentRound.round_number,
      founders,
      hasVoted,
      remaining_founders,
      ejected_founder
    }, { headers });
  } catch (error) {
    console.error("Vote status error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
