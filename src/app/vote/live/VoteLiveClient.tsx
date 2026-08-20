"use client";

import { useState, useEffect } from "react";
import { Crewmate, RevealAnimation } from "@/components";

type Founder = {
  id: number;
  name: string;
  photo_url: string;
  bio: string;
};

type StatusResponse = {
  status: "pending" | "voting_open" | "voting_closed" | "revealed";
  round_number?: number;
  founders: Founder[];
  hasVoted: boolean;
  remaining_founders: number;
  ejected_founder: {
    name: string;
    is_impostor: number;
  } | null;
};

export default function VoteLiveClient() {
  const [data, setData] = useState<StatusResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [voteError, setVoteError] = useState("");
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(fetchStatus, 2000);
    return () => clearInterval(interval);
  }, []);

  async function fetchStatus() {
    try {
      const res = await fetch("/api/vote/status");
      if (res.ok) {
        const json = await res.json();
        setData((prev) => {
          if (prev?.status !== "revealed" && json.status === "revealed") {
            setAnimating(true);
          }
          return json;
        });
      }
    } catch (e) {
      console.error("Poll error", e);
    } finally {
      setLoading(false);
    }
  }

  async function handleVote(founder_id: number) {
    if (!confirm("Are you sure you want to vote to eject this founder? You cannot change your vote.")) return;
    
    setSubmitting(true);
    setVoteError("");

    try {
      const res = await fetch("/api/vote/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ founder_id }),
      });

      const result = await res.json();
      if (!res.ok) {
        setVoteError(result.error || "Failed to submit vote");
      } else {
        // Optimistically update
        if (data) {
          setData({ ...data, hasVoted: true });
        }
      }
    } catch {
      setVoteError("Network error. Try again.");
    } finally {
      setSubmitting(false);
      fetchStatus();
    }
  }

  if (loading && !data) {
    return <div className="flex-1 flex items-center justify-center text-crew-white/50">Establishing connection...</div>;
  }

  if (data?.status === "revealed" && animating && data.ejected_founder) {
    return (
      <RevealAnimation 
        founderName={data.ejected_founder.name}
        isImpostor={data.ejected_founder.is_impostor === 1}
        remainingCount={data.remaining_founders}
        onComplete={() => setAnimating(false)}
      />
    );
  }

  if (!data || data.status === "pending") {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6">
        <Crewmate color="green" size={100} className="animate-bounce" />
        <h2 className="font-display font-bold text-3xl text-crew-white drop-shadow-md">
          Waiting for next round...
        </h2>
        <p className="font-body text-crew-white/70">
          Pay attention to the main screen. Voting will open soon.
        </p>
      </div>
    );
  }

  if (data.status === "voting_closed" || data.status === "revealed") {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6">
        <Crewmate color="orange" size={100} />
        <h2 className="font-display font-bold text-3xl text-crew-white drop-shadow-md">
          Results are in!
        </h2>
        <p className="font-body text-crew-white/70">
          Check the main screen to see who was ejected.
        </p>
      </div>
    );
  }

  // Voting Open State
  if (data.hasVoted) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6">
        <div className="w-24 h-24 bg-crew-green rounded-full flex items-center justify-center mb-4">
          <span className="text-4xl">✅</span>
        </div>
        <h2 className="font-display font-bold text-3xl text-crew-white drop-shadow-md">
          Vote Cast!
        </h2>
        <p className="font-body text-crew-white/70 max-w-sm">
          Your vote has been securely recorded. Waiting for the remaining audience to finish voting...
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="text-center mb-6">
        <h2 className="font-display font-bold text-2xl text-crew-red uppercase tracking-wider mb-2">
          Emergency Meeting
        </h2>
        <p className="text-crew-white/80 font-body">
          Who is the Impostor? Tap a founder to vote for ejection.
        </p>
      </div>

      {voteError && (
        <div className="bg-crew-red/20 border border-crew-red text-white p-3 rounded-xl mb-6 text-center text-sm font-bold">
          {voteError}
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pb-8">
        {data.founders.map((founder) => (
          <button
            key={founder.id}
            onClick={() => handleVote(founder.id)}
            disabled={submitting}
            className="group relative bg-space-800/80 border-2 border-glass-border rounded-2xl overflow-hidden flex flex-col items-center p-3 transition-all hover:border-crew-red hover:scale-105 active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
          >
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden mb-3 bg-space-900 border-2 border-glass-border flex items-center justify-center shrink-0">
              {founder.photo_url ? (
                <img src={founder.photo_url} alt={founder.name} className="w-full h-full object-cover" />
              ) : (
                <Crewmate color="blue" size={40} />
              )}
            </div>
            <h3 className="font-display font-bold text-crew-white text-sm md:text-base leading-tight mb-1">
              {founder.name}
            </h3>
            
            <div className="absolute inset-0 bg-crew-red/0 group-hover:bg-crew-red/10 transition-colors pointer-events-none" />
          </button>
        ))}
      </div>
    </div>
  );
}
