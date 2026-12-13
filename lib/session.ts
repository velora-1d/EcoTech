import crypto from "crypto";
import { cookies } from "next/headers";

const PLACEHOLDER_SECRET = "ganti-ini-dengan-string-random-panjang";
let ephemeralDevSecret: string | null = null;

function getSessionSecret(): string {
  const envSecret = process.env.SESSION_SECRET?.trim();
  if (envSecret && envSecret !== PLACEHOLDER_SECRET) {
    return envSecret;
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("SESSION_SECRET environment variable must be configured with a strong secret in production.");
  }

  if (!ephemeralDevSecret) {
    ephemeralDevSecret = crypto.randomBytes(32).toString("hex");
  }
  return ephemeralDevSecret;
}

export type SessionData = {
  userId: string;
  email: string;
  name: string;
  role: "user" | "admin";
  isSimulated?: boolean;
};

function sign(payload: SessionData): string {
  const secret = getSessionSecret();
  const data = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto.createHmac("sha256", secret).update(data).digest("base64url");
  return `${data}.${sig}`;
}

function verify(token: string): SessionData | null {
  try {
    const secret = getSessionSecret();
    const dot = token.lastIndexOf(".");
    if (dot === -1) return null;
    const data = token.slice(0, dot);
    const sig = Buffer.from(token.slice(dot + 1), "base64url");
    const expected = Buffer.from(
      crypto.createHmac("sha256", secret).update(data).digest("base64url"),
      "base64url"
    );
    if (sig.length !== expected.length || !crypto.timingSafeEqual(sig, expected)) return null;
    const parsed = JSON.parse(Buffer.from(data, "base64url").toString()) as SessionData;
    if (!parsed || typeof parsed.userId !== "string" || (parsed.role !== "user" && parsed.role !== "admin")) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function getSession(): Promise<SessionData | null> {
  const store = await cookies();
  const token = store.get("session")?.value;
  if (!token) return null;
  return verify(token);
}

export async function createSession(session: SessionData): Promise<void> {
  const store = await cookies();
  store.set("session", sign(session), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
    path: "/"
  });
}

export async function destroySession(): Promise<void> {
  const store = await cookies();
  store.delete("session");
}
