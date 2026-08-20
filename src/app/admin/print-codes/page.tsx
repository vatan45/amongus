import { query, AudienceCode } from "@/lib/db";
import { verifySession } from "@/lib/auth";
import { redirect } from "next/navigation";

// Next.js config to ensure this renders on the server and isn't statically cached
export const dynamic = "force-dynamic";

export default async function PrintCodesPage() {
  const session = await verifySession();
  if (!session) redirect("/admin/login");

  const { rows } = await query("SELECT * FROM audience_codes WHERE used = 0 ORDER BY created_at DESC");
  const codesData = rows as AudienceCode[];

  return (
    <html lang="en">
      <head>
        <title>Print Audience Codes</title>
        <style>{`
          body {
            font-family: sans-serif;
            background: white;
            color: black;
            margin: 0;
            padding: 20px;
          }
          .print-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 1px;
            background: #ccc;
            border: 1px solid #ccc;
          }
          .slip {
            background: white;
            padding: 20px 10px;
            text-align: center;
            display: flex;
            flex-direction: column;
            justify-content: center;
            aspect-ratio: 2/1;
          }
          .event-name {
            font-size: 10px;
            text-transform: uppercase;
            color: #666;
            margin-bottom: 5px;
          }
          .code {
            font-size: 20px;
            font-weight: bold;
            font-family: monospace;
            letter-spacing: 2px;
          }
          .instruction {
            font-size: 8px;
            color: #999;
            margin-top: 8px;
          }
          @media print {
            body { padding: 0; }
            .no-print { display: none; }
            @page { margin: 0.5in; }
          }
        `}</style>
      </head>
      <body>
        <div className="no-print" style={{ marginBottom: 20, textAlign: 'center' }}>
          <button onClick={() => window.print()} style={{ padding: '10px 20px', fontSize: 16, cursor: 'pointer' }}>
            Print {codesData.length} Slips
          </button>
          <p style={{ color: '#666', fontSize: 12 }}>Only unused codes are shown.</p>
        </div>

        <div className="print-grid">
          {codesData.map((c) => (
            <div key={c.code} className="slip">
              <div className="event-name">Founder&apos;s Among Us</div>
              <div className="code">{c.code}</div>
              <div className="instruction">Scan QR & Enter Code to Vote</div>
            </div>
          ))}
        </div>
      </body>
    </html>
  );
}
