import { NextResponse } from "next/server";
import { query } from "@/lib/db";

export async function GET() {
  try {
    const { rows: codes } = await query("SELECT * FROM audience_codes ORDER BY created_at DESC");
    return NextResponse.json({ codes });
  } catch (error) {
    console.error("Error fetching codes:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { count } = await request.json();
    if (!count || count < 1 || count > 500) {
      return NextResponse.json({ error: "Invalid count (1-500)" }, { status: 400 });
    }

    const newCodes = [];
    for (let i = 0; i < count; i++) {
      const code = `FA-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
      newCodes.push(code);
    }

    // Insert codes
    for (const code of newCodes) {
      await query("INSERT INTO audience_codes (code) VALUES ($1) ON CONFLICT DO NOTHING", [code]);
    }

    return NextResponse.json({ success: true, count: newCodes.length });
  } catch (error) {
    console.error("Error generating codes:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
