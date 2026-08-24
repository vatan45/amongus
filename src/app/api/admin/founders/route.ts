import { NextResponse } from "next/server";
import { query } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const { rows: founders } = await query("SELECT * FROM founders ORDER BY name ASC");
    return NextResponse.json({ founders });
  } catch (error) {
    console.error("Error fetching founders:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { name, photo_url = "", bio = "", is_impostor = 0 } = await request.json();
    if (!name) return NextResponse.json({ error: "Name is required" }, { status: 400 });

    if (is_impostor === 1) {
      const { rows } = await query("SELECT COUNT(*) as count FROM founders WHERE is_impostor = 1");
      if (parseInt(rows[0].count, 10) >= 3) {
        return NextResponse.json({ error: "Maximum of 3 impostors allowed" }, { status: 400 });
      }
    }

    await query(
      "INSERT INTO founders (name, photo_url, bio, is_impostor) VALUES ($1, $2, $3, $4)",
      [name, photo_url, bio, is_impostor]
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error creating founder:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const { id, name, photo_url, bio, is_impostor, status, ejected_round } = await request.json();
    if (!id || !name) return NextResponse.json({ error: "ID and Name are required" }, { status: 400 });

    if (is_impostor === 1) {
      const { rows } = await query("SELECT COUNT(*) as count FROM founders WHERE is_impostor = 1 AND id != $1", [id]);
      if (parseInt(rows[0].count, 10) >= 3) {
        return NextResponse.json({ error: "Maximum of 3 impostors allowed" }, { status: 400 });
      }
    }

    await query(`
      UPDATE founders 
      SET name = $1, photo_url = $2, bio = $3, is_impostor = $4, status = $5, ejected_round = $6
      WHERE id = $7
    `, [name, photo_url, bio, is_impostor, status, ejected_round, id]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error updating founder:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { id } = await request.json();
    if (!id) return NextResponse.json({ error: "ID is required" }, { status: 400 });

    // Delete associated votes first to satisfy foreign key constraint
    await query("DELETE FROM votes WHERE founder_id = $1", [id]);
    await query("DELETE FROM founders WHERE id = $1", [id]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting founder:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

