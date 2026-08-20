"use client";

import { useEffect, useState } from "react";
import Crewmate from "./Crewmate";

type RevealAnimationProps = {
  founderName: string;
  isImpostor: boolean;
  remainingCount: number;
  onComplete: () => void;
};

export function RevealAnimation({ founderName, isImpostor, remainingCount, onComplete }: RevealAnimationProps) {
  const [phase, setPhase] = useState<0 | 1 | 2 | 3>(0);

  useEffect(() => {
    // Phase 1: Tumble starts immediately (CSS animation takes 5s)
    
    // Phase 2: Typing name after 4 seconds (as tumble finishes)
    const t1 = setTimeout(() => setPhase(1), 4000);
    
    // Phase 3: Reveal impostor status after 6.5 seconds
    const t2 = setTimeout(() => setPhase(2), 6500);

    // Phase 4: Show remaining count and trigger completion
    const t3 = setTimeout(() => {
      setPhase(3);
      setTimeout(onComplete, 3000); // 3 seconds to read
    }, 9000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <div className="absolute inset-0 z-50 bg-space-950 overflow-hidden flex flex-col items-center justify-center font-display">
      {/* Parallax Starfield Background */}
      <div className="absolute inset-0 pointer-events-none opacity-50 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] animate-float" />
      
      {/* Tumble Animation */}
      <div className="absolute top-1/3 w-full flex justify-center h-[200px]">
        {phase === 0 && (
          <div className="animate-eject-tumble relative">
            <Crewmate color="red" size={120} />
          </div>
        )}
      </div>

      {/* Text Reveal Card */}
      {(phase > 0) && (
        <div className="animate-fade-in relative z-10 w-[90%] max-w-2xl bg-space-900 border-4 border-crew-white rounded-xl p-8 text-center shadow-[0_0_50px_rgba(255,255,255,0.1)]">
          <div className="mb-4 overflow-hidden whitespace-nowrap border-r-4 border-transparent mx-auto text-crew-white text-2xl md:text-4xl animate-typewriter w-fit max-w-full">
            {founderName} was ejected.
          </div>

          {phase >= 2 && (
            <div className="animate-fade-in mt-6">
              {isImpostor ? (
                <div className="text-crew-red text-3xl md:text-5xl font-bold tracking-widest drop-shadow-[0_0_15px_rgba(255,0,0,0.8)]">
                  {founderName} was The Impostor.
                </div>
              ) : (
                <div className="text-crew-cyan text-3xl md:text-5xl font-bold tracking-widest drop-shadow-[0_0_15px_rgba(0,255,255,0.8)]">
                  {founderName} was not The Impostor.
                </div>
              )}
            </div>
          )}

          {phase >= 3 && (
            <div className="animate-fade-in mt-8 text-crew-white/70 font-body text-xl">
              {remainingCount} {remainingCount === 1 ? "founder remains" : "founders remain"}.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
