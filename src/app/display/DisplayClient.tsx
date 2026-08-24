"use client";

import { useState, useEffect } from "react";
import { Crewmate, RevealAnimation } from "@/components";

type PublicStatusResponse = {
  status: "pending" | "voting_open" | "voting_closed" | "revealed";
  round_number?: number;
  remaining_founders: number;
  ejected_founder: {
    name: string;
    is_impostor: boolean;
  } | null;
};

export default function DisplayClient() {
  const [data, setData] = useState<PublicStatusResponse | null>(null);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(fetchStatus, 2000);
    return () => clearInterval(interval);
  }, []);

  async function fetchStatus() {
    try {
      const res = await fetch("/api/public/status");
      if (res.ok) {
        const json = await res.json();
        
        setData((prev) => {
          // If we transitioned into 'revealed', trigger the animation
          if (prev?.status !== "revealed" && json.status === "revealed") {
            setAnimating(true);
          }
          return json;
        });
      }
    } catch (e) {
      console.error("Poll error", e);
    }
  }

  if (!data) {
    return <div className="flex w-full h-full items-center justify-center text-crew-white">Initializing display...</div>;
  }

  // Active Ejection Animation overriding everything
  if (data.status === "revealed" && animating && data.ejected_founder) {
    return (
      <RevealAnimation 
        founderName={data.ejected_founder.name}
        isImpostor={data.ejected_founder.is_impostor}
        remainingCount={data.remaining_founders}
        onComplete={() => setAnimating(false)}
      />
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center text-center p-8 space-y-12">
      {data.status === "pending" && (
        <>
          <Crewmate color="green" size={200} className="animate-bounce" />
          <h1 className="font-display font-bold text-6xl text-crew-white drop-shadow-md">
            Founder&apos;s Among Us
          </h1>
          <p className="font-body text-4xl text-crew-white/70">
            Join the mission. Scan your code to enter.
          </p>
        </>
      )}

      {data.status === "voting_open" && (
        <>
          <h1 className="font-display font-bold text-7xl text-crew-red uppercase tracking-widest animate-pulse">
            Emergency Meeting!
          </h1>
          <p className="font-body text-4xl text-crew-white">
            Voting is now open. Check your devices!
          </p>
          <div className="flex gap-4 items-end mt-12">
            {[...Array(5)].map((_, i) => {
              const colors: ("red" | "blue" | "green" | "yellow" | "cyan")[] = ['red', 'blue', 'green', 'yellow', 'cyan'];
              return (
                <div key={i} className="animate-bounce-subtle" style={{ animationDelay: `${i * 0.2}s` }}>
                  <Crewmate color={colors[i]} size={120} />
                </div>
              );
            })}
          </div>
        </>
      )}

      {data.status === "voting_closed" && (
        <>
          <Crewmate color="orange" size={200} className="animate-pulse" />
          <h1 className="font-display font-bold text-6xl text-crew-white drop-shadow-md">
            Voting Closed
          </h1>
          <p className="font-body text-4xl text-crew-white/70">
            The results are being calculated...
          </p>
        </>
      )}

      {(data.status === "revealed" && !animating) && (
        <>
          {data.ejected_founder ? (
            <div className="flex flex-col items-center gap-6 animate-pop-out">
              {/* Ejected crewmate floating away */}
              <div className="animate-float opacity-50 mb-2">
                <Crewmate color={data.ejected_founder.is_impostor ? "red" : "cyan"} size={140} />
              </div>

              {/* Ejection result — Name pops out huge */}
              <div className="flex flex-col items-center gap-2">
                <span className="text-crew-yellow font-display font-black text-6xl md:text-9xl uppercase tracking-wider scale-110 drop-shadow-[0_0_50px_rgba(245,245,87,0.9)] animate-pulse-glow">
                  {data.ejected_founder.name}
                </span>
                <span className="font-display font-bold text-4xl md:text-6xl text-crew-white drop-shadow-md">
                  was ejected.
                </span>
              </div>

              {/* Impostor verdict — big and dramatic with glow */}
              <div className={`px-10 py-6 rounded-2xl border-4 mt-4 ${
                data.ejected_founder.is_impostor 
                  ? 'border-crew-red bg-crew-red/20 shadow-[0_0_60px_rgba(255,0,0,0.5)]' 
                  : 'border-crew-cyan bg-crew-cyan/20 shadow-[0_0_60px_rgba(0,255,255,0.5)]'
              }`}>
                <p className={`font-display font-black text-4xl md:text-7xl tracking-wide ${
                  data.ejected_founder.is_impostor ? 'text-crew-red' : 'text-crew-cyan'
                } drop-shadow-lg animate-bounce-subtle`}>
                  {data.ejected_founder.is_impostor 
                    ? `🔴 ${data.ejected_founder.name} was The Impostor.` 
                    : `🔵 ${data.ejected_founder.name} was not The Impostor.`
                  }
                </p>
              </div>

              {/* Remaining count */}
              <p className="font-body text-3xl md:text-5xl text-crew-white/80 mt-6 font-semibold">
                🚀 {data.remaining_founders} {data.remaining_founders === 1 ? 'founder remains' : 'founders remain'}.
              </p>
            </div>
          ) : (
            <>
              <Crewmate color="cyan" size={200} />
              <h1 className="font-display font-bold text-6xl text-crew-white drop-shadow-md">
                Round Complete
              </h1>
              <p className="font-body text-4xl text-crew-white/70">
                {data.remaining_founders} founders remain. Waiting for the next round.
              </p>
            </>
          )}
        </>
      )}
    </div>
  );
}
