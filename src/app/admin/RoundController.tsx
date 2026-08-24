"use client";

import { useState, useEffect } from "react";
import { Card, Button } from "@/components";

type Round = {
  id: number;
  round_number: number;
  status: "pending" | "voting_open" | "voting_closed" | "revealed";
  started_at: string | null;
  ended_at: string | null;
};

type Tally = {
  founder_id: number;
  name: string;
  vote_count: number;
};

export default function RoundController() {
  const [currentRound, setCurrentRound] = useState<Round | null>(null);
  const [tallies, setTallies] = useState<Tally[]>([]);
  const [totalCodes, setTotalCodes] = useState(0);
  const [totalVotes, setTotalVotes] = useState(0);
  const [loading, setLoading] = useState(true);
  const [actioning, setActioning] = useState(false);
  const [tieBreakerMode, setTieBreakerMode] = useState(false);
  const [tiedFounders, setTiedFounders] = useState<Tally[]>([]);

  useEffect(() => {
    fetchRoundData();
  }, []);

  // Poll every 2 seconds if voting is open
  useEffect(() => {
    if (currentRound?.status === 'voting_open') {
      const interval = setInterval(fetchRoundData, 2000);
      return () => clearInterval(interval);
    }
  }, [currentRound?.status]);

  async function fetchRoundData() {
    const res = await fetch("/api/admin/rounds");
    const data = await res.json();
    setCurrentRound(data.currentRound);
    setTallies(data.tallies || []);
    setTotalCodes(data.totalCodes || 0);
    setTotalVotes(data.totalVotes || 0);
    setLoading(false);
  }

  async function handleAction(action: "open" | "close" | "eject", founder_id?: number) {
    if (action === "eject" && !founder_id) {
      if (tallies.length === 0) return;
      
      // Find highest voted founder(s) (most votes)
      // PostgreSQL returns COUNT as a string; coerce to number for reliable comparison
      const maxVotes = Math.max(...tallies.map(t => Number(t.vote_count)));
      const candidates = tallies.filter(t => Number(t.vote_count) === maxVotes);
      
      if (candidates.length > 1) {
        setTiedFounders(candidates);
        setTieBreakerMode(true);
        return; // Wait for manual selection
      }
      
      founder_id = candidates[0].founder_id;
    }

    setActioning(true);
    try {
      const res = await fetch("/api/admin/rounds", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, founder_id }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: "Request failed" }));
        alert(`Error: ${err.error || "Unknown error"}`);
      }
    } catch (err) {
      console.error("handleAction fetch error:", err);
      alert("Network error — please check your connection and try again.");
    }

    setTieBreakerMode(false);
    setActioning(false);
    fetchRoundData();
  }

  if (loading) return <div className="text-crew-white">Loading round control...</div>;

  const statusText = {
    pending: "Waiting to Start",
    voting_open: "Voting is OPEN",
    voting_closed: "Voting is CLOSED",
    revealed: "Results Revealed",
  };

  const statusColor = {
    pending: "text-crew-white/50",
    voting_open: "text-crew-green",
    voting_closed: "text-crew-orange",
    revealed: "text-crew-cyan",
  };

  return (
    <div className="space-y-6">
      <Card title={`Round ${currentRound?.round_number || 1}`}>
        <div className="flex flex-col items-center justify-center py-6 text-center">
          <p className="font-display text-sm uppercase tracking-widest text-crew-white/50 mb-2">Status</p>
          <h2 className={`font-display font-bold text-3xl md:text-5xl ${statusColor[currentRound?.status || 'pending']} mb-8 drop-shadow-md`}>
            {statusText[currentRound?.status || 'pending']}
          </h2>

          <div className="flex flex-wrap justify-center gap-4">
            {(!currentRound || currentRound.status === 'pending' || currentRound.status === 'revealed') && (
              <Button 
                onClick={() => handleAction("open")} 
                disabled={actioning}
                className="bg-crew-green"
              >
                {currentRound?.status === 'revealed' ? 'Start Next Round' : 'Open Voting'}
              </Button>
            )}

            {currentRound?.status === 'voting_open' && (
              <Button 
                onClick={() => handleAction("close")} 
                disabled={actioning}
                className="bg-crew-orange"
              >
                Close Voting
              </Button>
            )}

            {currentRound?.status === 'voting_closed' && !tieBreakerMode && (
              <Button 
                onClick={() => handleAction("eject")} 
                disabled={actioning}
                variant="primary"
              >
                Eject Most Voted & Reveal
              </Button>
            )}
          </div>

          {currentRound && currentRound.status !== 'pending' && (
            <div className="mt-8 px-6 py-3 bg-space-800 border border-glass-border rounded-xl flex items-center justify-center gap-6">
              <div className="text-center">
                <p className="text-xs text-crew-white/50 uppercase tracking-wider font-display mb-1">Votes Cast</p>
                <p className="text-2xl font-mono text-crew-cyan">{totalVotes}</p>
              </div>
              <div className="text-crew-white/20 text-3xl">/</div>
              <div className="text-center">
                <p className="text-xs text-crew-white/50 uppercase tracking-wider font-display mb-1">Total Codes</p>
                <p className="text-2xl font-mono text-crew-white/70">{totalCodes}</p>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Tie Breaker Modal/Section */}
      {tieBreakerMode && (
        <Card title="⚠️ TIE BREAKER REQUIRED" accent="linear-gradient(90deg, #ED5F21 0%, #C51111 100%)">
          <p className="text-crew-white font-body mb-4">
            Multiple founders tied for the most votes ({tiedFounders[0]?.vote_count || 0}). 
            Manually select who to eject:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {tiedFounders.map(t => (
              <Button 
                key={t.founder_id} 
                variant="ghost" 
                className="border-crew-orange hover:bg-crew-orange/20"
                onClick={() => handleAction("eject", t.founder_id)}
                disabled={actioning}
              >
                Eject {t.name} ({t.vote_count} votes)
              </Button>
            ))}
          </div>
          <div className="mt-4 text-center">
             <Button variant="ghost" size="sm" onClick={() => setTieBreakerMode(false)}>Cancel Tie-Breaker</Button>
          </div>
        </Card>
      )}

      {/* Live Tallies Display */}
      {currentRound && currentRound.status !== 'pending' && (
        <Card title={currentRound.status === 'voting_open' ? "Live Tallies" : "Final Tallies"}>
           <div className="space-y-3">
             {tallies.length === 0 ? (
               <p className="text-crew-white/50 text-center py-4">No votes cast.</p>
             ) : (
               (() => {
                 const maxVotesOverall = Math.max(...tallies.map(x => Number(x.vote_count)));
                 const isClosed = currentRound.status === 'voting_closed' || currentRound.status === 'revealed';

                 return tallies.map((t) => {
                   const voteCountNum = Number(t.vote_count);
                   // Avoid division by zero
                   const percentage = maxVotesOverall > 0 ? Math.round((voteCountNum / maxVotesOverall) * 100) : 0;
                   const isHighest = voteCountNum === maxVotesOverall && maxVotesOverall > 0;
                   
                   return (
                     <div key={t.founder_id} className="relative">
                       <div className="flex justify-between items-end mb-1 relative z-10">
                         <span className={`font-display font-bold ${isClosed && isHighest ? 'text-crew-red' : 'text-crew-white'}`}>
                           {t.name} {isClosed && isHighest && '🎯'}
                         </span>
                         <span className="font-mono text-crew-cyan">{voteCountNum} votes</span>
                       </div>
                       <div className="w-full h-3 bg-space-900 rounded-full overflow-hidden">
                         <div 
                           className={`h-full rounded-full transition-all duration-500 ${isClosed && isHighest ? 'bg-crew-red shadow-[0_0_10px_rgba(255,0,0,0.5)]' : 'bg-crew-blue'}`}
                           style={{ width: `${percentage}%` }}
                         />
                       </div>
                     </div>
                   );
                 });
               })()
             )}
           </div>
        </Card>
      )}
    </div>
  );
}
