import { Pool, neonConfig } from "@neondatabase/serverless";

// Enable HTTP fetch for the Pool to bypass WebSockets entirely and avoid Webpack/ws errors
neonConfig.poolQueryViaFetch = true;

// If DATABASE_URL is not set, we throw an error (or mock it during build)
const connectionString = process.env.DATABASE_URL || "";

const pool = new Pool({ connectionString });

export async function query(text: string, params: unknown[] = []) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return await pool.query(text, params as any[]);
}

export async function getDb() {
  return pool;
}

// Keep the interfaces for type safety
export interface Founder {
  id: number;
  name: string;
  photo_url: string;
  bio: string;
  is_impostor: 0 | 1;
  status: "active" | "ejected";
  ejected_round: number | null;
}

export interface AudienceCode {
  code: string;
  used: 0 | 1;
  created_at: string;
}

export interface Round {
  id: number;
  round_number: number;
  status: "pending" | "voting_open" | "voting_closed" | "revealed";
  started_at: string | null;
  ended_at: string | null;
}

export interface Vote {
  id: number;
  round_id: number;
  audience_code: string;
  founder_id: number;
  created_at: string;
}
