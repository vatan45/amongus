"use client";

import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Card, Button } from "@/components";
import Crewmate from "@/components/Crewmate";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get("from") || "/admin";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Login failed");
        setLoading(false);
        return;
      }

      // Redirect to the originally requested page
      router.push(from);
      router.refresh();
    } catch {
      setError("Network error — try again");
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-sm">
      {/* Crewmate icon */}
      <div className="flex justify-center mb-6">
        <div className="animate-float">
          <Crewmate color="red" size={80} />
        </div>
      </div>

      <Card title="Admin Access" accent="linear-gradient(90deg, #C51111 0%, #6B2FBB 100%)">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Error message */}
          {error && (
            <div className="px-3 py-2 rounded-lg bg-crew-red/20 border border-crew-red/40 text-crew-red text-sm font-body">
              <span className="mr-1">⚠</span> {error}
            </div>
          )}

          {/* Username */}
          <div>
            <label
              htmlFor="username"
              className="block text-xs font-display font-semibold uppercase tracking-widest text-crew-white/50 mb-1.5"
            >
              Username
            </label>
            <input
              id="username"
              type="text"
              autoComplete="username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="
                w-full px-4 py-2.5 rounded-xl
                bg-space-800 border border-glass-border
                text-crew-white font-body text-sm
                placeholder:text-crew-white/25
                focus:outline-none focus:ring-2 focus:ring-crew-red/50 focus:border-crew-red/50
                transition-all
              "
              placeholder="Enter username"
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-xs font-display font-semibold uppercase tracking-widest text-crew-white/50 mb-1.5"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="
                w-full px-4 py-2.5 rounded-xl
                bg-space-800 border border-glass-border
                text-crew-white font-body text-sm
                placeholder:text-crew-white/25
                focus:outline-none focus:ring-2 focus:ring-crew-red/50 focus:border-crew-red/50
                transition-all
              "
              placeholder="Enter password"
            />
          </div>

          {/* Submit */}
          <Button
            type="submit"
            variant="primary"
            size="md"
            className="w-full mt-2"
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Verifying…
              </span>
            ) : (
              "Log In"
            )}
          </Button>
        </form>

        <p className="mt-4 text-center text-[10px] text-crew-white/25 font-body">
          Authorized personnel only. Impostors will be ejected.
        </p>
      </Card>
    </div>
  );
}
