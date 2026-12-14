import { createHmac, timingSafeEqual } from "node:crypto";
import { site } from "../site";

/*
 * Session token: base64url JSON + HMAC-SHA256 signature.
 * Kept free of request APIs so both the session helpers and Proxy can use it.
 */
export type PlanInterval = "monthly" | "annual";
export type SubscriptionStatus = "active" | "cancelled" | "past_due";

export type Session = {
  name: string;
  email: string;
  role: "member" | "admin";
  subscription: {
    interval: PlanInterval;
    status: SubscriptionStatus;
    /** End of the current paid period (ISO). Access lasts until then. */
    periodEnd: string;
  } | null;
};

export const SESSION_COOKIE = "khw_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 30;

function secret() {
  const value = process.env.SESSION_SECRET;
  if (value && value.length >= 32) return value;
  if (process.env.NODE_ENV === "production" && !site.demoMode) {
    throw new Error("SESSION_SECRET must be set (32+ characters) in production.");
  }
  return "khw-demo-only-secret-do-not-use-in-production";
}

function sign(payload: string) {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}

export function encodeSession(session: Session) {
  const payload = Buffer.from(JSON.stringify(session)).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function decodeSession(value: string | undefined): Session | null {
  if (!value) return null;
  const [payload, signature] = value.split(".");
  if (!payload || !signature) return null;
  const expected = Buffer.from(sign(payload));
  const given = Buffer.from(signature);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  try {
    return JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as Session;
  } catch {
    return null;
  }
}
