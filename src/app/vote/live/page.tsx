import { redirect } from "next/navigation";
import { verifyAudienceSession } from "@/lib/auth";
import { Starfield } from "@/components";
import VoteLiveClient from "./VoteLiveClient";

export default async function VoteLivePage() {
  const session = await verifyAudienceSession();
  
  if (!session) {
    redirect("/");
  }

  return (
    <>
      <Starfield />
      <main className="relative z-10 min-h-screen px-4 py-8 md:px-8 max-w-4xl mx-auto flex flex-col">
        <header className="flex justify-between items-center mb-8 border-b border-glass-border pb-4">
          <h1 className="font-display font-bold text-xl text-crew-white">
            Founder&apos;s Among Us
          </h1>
          <div className="bg-space-800 px-3 py-1 rounded-full border border-crew-cyan text-crew-cyan font-mono text-sm tracking-widest">
            {session.code}
          </div>
        </header>

        <div className="flex-1 flex flex-col">
          <VoteLiveClient />
        </div>
      </main>
    </>
  );
}
