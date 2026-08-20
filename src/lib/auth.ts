import { SignJWT, jwtVerify, type JWTPayload } from "jose";
import { cookies } from "next/headers";

const COOKIE_NAME = "amongus_session";
const COOKIE_MAX_AGE = 60 * 60 * 8; // 8 hours

/**
 * Get the session secret as a Uint8Array for jose.
 * Reads from SESSION_SECRET env var.
 */
function getSecret(): Uint8Array {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error("SESSION_SECRET is not set");
  return new TextEncoder().encode(secret);
}

/* ─── Session payload ─────────────────────────────────────── */

export interface SessionPayload extends JWTPayload {
  username: string;
  role: "admin";
}

/* ─── Create session (set cookie) ─────────────────────────── */

export async function createSession(username: string): Promise<string> {
  const token = await new SignJWT({ username, role: "admin" } as SessionPayload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${COOKIE_MAX_AGE}s`)
    .sign(getSecret());

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });

  return token;
}

/* ─── Verify session from cookie ──────────────────────────── */

export async function verifySession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, getSecret());
    return payload as SessionPayload;
  } catch {
    return null;
  }
}

/* ─── Destroy session (clear cookie) ──────────────────────── */

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

/* ─── Verify a raw token (for Edge middleware) ────────────── */

export async function verifyToken(token: string): Promise<SessionPayload | null> {
  try {
    const secret = new TextEncoder().encode(process.env.SESSION_SECRET || "");
    const { payload } = await jwtVerify(token, secret);
    return payload as SessionPayload;
  } catch {
    return null;
  }
}

/* ─── Audience Session ──────────────────────────────────────── */

const AUDIENCE_COOKIE_NAME = "audience_session";

export interface AudienceSessionPayload extends JWTPayload {
  code: string;
  role: "audience";
}

export async function createAudienceSession(code: string): Promise<string> {
  const token = await new SignJWT({ code, role: "audience" } as AudienceSessionPayload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${COOKIE_MAX_AGE}s`) // same 8 hr expiry
    .sign(getSecret());

  const cookieStore = await cookies();
  cookieStore.set(AUDIENCE_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });

  return token;
}

export async function verifyAudienceSession(): Promise<AudienceSessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUDIENCE_COOKIE_NAME)?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, getSecret());
    return payload as AudienceSessionPayload;
  } catch {
    return null;
  }
}

export { COOKIE_NAME, AUDIENCE_COOKIE_NAME };
