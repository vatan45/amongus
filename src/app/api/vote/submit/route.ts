import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { verifyAudienceSession } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const session = await verifyAudienceSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { founder_id } = await request.json();
    if (!founder_id) {
      return NextResponse.json({ error: "Founder ID required" }, { status: 400 });
    }

    const { rows: rounds } = await query("SELECT * FROM rounds ORDER BY round_number DESC LIMIT 1");
    const currentRound = rounds.length > 0 ? rounds[0] : null;

    if (!currentRound || currentRound.status !== "voting_open") {
      return NextResponse.json({ error: "Voting is closed" }, { status: 400 });
    }

    // Verify founder is active
    const { rows: founders } = await query("SELECT status FROM founders WHERE id = $1", [founder_id]);
    if (founders.length === 0 || founders[0].status !== "active") {
      return NextResponse.json({ error: "Invalid founder" }, { status: 400 });
    }

    // Insert vote. If it fails due to UNIQUE constraint, they already voted
    try {
      await query(
        "INSERT INTO votes (round_id, audience_code, founder_id) VALUES ($1, $2, $3)",
        [currentRound.id, session.code, founder_id]
      );
    } catch (dbError: unknown) {
      // Postgres unique violation code is 23505
      if (typeof dbError === 'object' && dbError !== null && 'code' in dbError && (dbError as { code: string }).code === '23505') {
        return NextResponse.json({ error: "You have already voted in this round" }, { status: 400 });
      }
      throw dbError;
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Vote submit error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
