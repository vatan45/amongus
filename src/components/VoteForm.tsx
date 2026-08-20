"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "./Button";

export function VoteForm() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/vote/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: code.trim().toUpperCase() }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Invalid code");
      setLoading(false);
    } else {
      router.push("/vote/live");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-sm mx-auto space-y-4">
      <div>
        <input
          type="text"
          required
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          placeholder="ENTER CODE: FA-XXXX"
          className="w-full text-center text-xl md:text-2xl font-mono tracking-widest px-4 py-3 bg-space-900 border-2 border-glass-border rounded-xl text-crew-cyan uppercase focus:border-crew-cyan focus:outline-none transition-colors placeholder:text-crew-white/20"
          maxLength={10}
        />
      </div>

      {error && (
        <p className="text-crew-red text-sm font-bold font-display uppercase tracking-widest">{error}</p>
      )}

      <Button type="submit" disabled={loading || code.length < 5} className="w-full py-4 text-lg">
        {loading ? "Verifying..." : "Join Mission"}
      </Button>
    </form>
  );
}
