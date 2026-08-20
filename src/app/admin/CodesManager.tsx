"use client";

import { useState, useEffect } from "react";
import { Card, Button } from "@/components";

type Code = {
  code: string;
  used: number;
  created_at: string;
};

export default function CodesManager() {
  const [codes, setCodes] = useState<Code[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [count, setCount] = useState("50");

  useEffect(() => {
    fetchCodes();
  }, []);

  async function fetchCodes() {
    const res = await fetch("/api/admin/codes");
    const data = await res.json();
    setCodes(data.codes || []);
    setLoading(false);
  }

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setGenerating(true);
    
    await fetch("/api/admin/codes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ count }),
    });

    setGenerating(false);
    fetchCodes();
  }

  function handlePrint() {
    window.open("/admin/print-codes", "_blank");
  }

  if (loading) return <div className="text-crew-white">Loading codes...</div>;

  const usedCount = codes.filter(c => c.used === 1).length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Generator">
          <form onSubmit={handleGenerate} className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="block text-xs font-display text-crew-white/50 mb-1">Number of Codes</label>
              <input 
                type="number" 
                min="1" 
                max="500" 
                value={count} 
                onChange={e => setCount(e.target.value)}
                className="w-full px-3 py-2 bg-space-800 border border-glass-border rounded-lg text-crew-white"
              />
            </div>
            <Button type="submit" disabled={generating}>
              {generating ? "Generating..." : "Generate"}
            </Button>
          </form>
          <div className="mt-4 pt-4 border-t border-glass-border flex justify-between items-center">
            <p className="text-sm text-crew-white/70">
              Total: {codes.length} | Used: {usedCount}
            </p>
            <Button variant="ghost" size="sm" onClick={handlePrint}>Print Slips</Button>
          </div>
        </Card>
      </div>

      <Card title="Code Registry">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-glass-border text-crew-white/50 text-xs uppercase tracking-wider font-display">
                <th className="pb-3 pr-4">Code</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3">Created</th>
              </tr>
            </thead>
            <tbody className="text-sm font-body">
              {codes.map((c) => (
                <tr key={c.code} className="border-b border-glass-border/50 hover:bg-space-600/30">
                  <td className="py-3 pr-4 font-mono text-crew-cyan">{c.code}</td>
                  <td className="py-3 pr-4">
                    {c.used === 1 ? (
                      <span className="text-crew-red bg-crew-red/10 px-2 py-0.5 rounded text-xs font-bold">Used</span>
                    ) : (
                      <span className="text-crew-green bg-crew-green/10 px-2 py-0.5 rounded text-xs font-bold">Valid</span>
                    )}
                  </td>
                  <td className="py-3 text-crew-white/50">
                    {new Date(c.created_at + 'Z').toLocaleString()}
                  </td>
                </tr>
              ))}
              {codes.length === 0 && (
                <tr>
                  <td colSpan={3} className="py-8 text-center text-crew-white/50">No codes generated yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
