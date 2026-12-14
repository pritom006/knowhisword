import "server-only";
import { io } from "next/cache";
import { cookies } from "next/headers";
import type { Tier } from "../content/layers";
import { decodeSession, encodeSession, SESSION_COOKIE, SESSION_MAX_AGE, type Session } from "./token";

/**
 * Signed cookie session.
 *
 * In demo mode this is the whole "account system": it lets the client review
 * every visitor, member and premium state. When real authentication and
 * Stripe webhooks are connected, keep this interface (getSession / getTier)
 * and back it with the auth provider and the subscriptions table instead.
 */
export type { PlanInterval, Session, SubscriptionStatus } from "./token";

export async function getSession(): Promise<Session | null> {
  const value = (await cookies()).get(SESSION_COOKIE)?.value;
  // Entitlement checks compare against the current time, so keep everything
  // after a session read out of the prerendered shell.
  await io();
  return decodeSession(value);
}

export async function setSession(session: Session) {
  (await cookies()).set(SESSION_COOKIE, encodeSession(session), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

export async function clearSession() {
  (await cookies()).delete(SESSION_COOKIE);
}

/** Premium lasts until the paid period ends, even after cancelling. */
export function hasPremium(session: Session | null, now = Date.now()) {
  if (!session) return false;
  if (session.role === "admin") return true;
  const sub = session.subscription;
  return Boolean(sub && new Date(sub.periodEnd).getTime() > now);
}

export function tierOf(session: Session | null): Tier {
  if (!session) return "visitor";
  return hasPremium(session) ? "premium" : "free";
}

export async function getTier(): Promise<Tier> {
  return tierOf(await getSession());
}

/** Narrow, client-safe view of the signed-in user. */
export type Viewer = { name: string; email: string; tier: Tier; isAdmin: boolean } | null;

export async function getViewer(): Promise<Viewer> {
  const session = await getSession();
  if (!session) return null;
  return {
    name: session.name,
    email: session.email,
    tier: tierOf(session),
    isAdmin: session.role === "admin",
  };
}
