import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { createAudienceSession } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const { code } = await request.json();
    if (!code || typeof code !== "string") {
      return NextResponse.json({ error: "Code is required" }, { status: 400 });
    }

    const cleanCode = code.trim().toUpperCase();
    
    const { rows } = await query("SELECT * FROM audience_codes WHERE code = $1", [cleanCode]);
    const codeRecord = rows.length > 0 ? rows[0] : null;

    if (!codeRecord) {
      return NextResponse.json({ error: "Invalid code" }, { status: 401 });
    }

    // Mark as used if not already (first-time login)
    if (codeRecord.used === 0) {
      await query("UPDATE audience_codes SET used = 1 WHERE code = $1", [cleanCode]);
    }

    // Always (re-)issue the session cookie — this allows re-login
    await createAudienceSession(cleanCode);

    return NextResponse.json({ success: true, code: cleanCode });
  } catch (error) {
    console.error("Vote login error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
