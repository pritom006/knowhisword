"use server";

import { redirect } from "next/navigation";
import { safeNext } from "../navigation";
import { site } from "../site";
import { clearSession, getSession, setSession, type Session } from "./session";
import {
  changePasswordSchema,
  fieldErrors,
  profileSchema,
  registerSchema,
  resetSchema,
  signInSchema,
  emailSchema,
  type FormState,
} from "./validation";

/*
 * Authentication actions.
 * Demo mode accepts any well-formed credentials so the flows can be reviewed.
 * Swap the bodies for the chosen auth provider (e.g. Auth.js or Supabase Auth);
 * the validation, return-path and error handling stay the same.
 */

function nameFromEmail(email: string) {
  const local = email.split("@")[0] ?? "Friend";
  return local.charAt(0).toUpperCase() + local.slice(1).replace(/[._-].*$/, "");
}

export async function signIn(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = signInSchema.safeParse(Object.fromEntries(formData));
  const email = String(formData.get("email") ?? "");
  if (!parsed.success) return { status: "error", errors: fieldErrors(parsed.error), values: { email } };

  const existing = await getSession();
  await setSession({
    name: existing?.email === parsed.data.email ? existing.name : nameFromEmail(parsed.data.email),
    email: parsed.data.email,
    role: existing?.email === parsed.data.email ? existing.role : "member",
    subscription: existing?.email === parsed.data.email ? existing.subscription : null,
  });
  redirect(safeNext(formData.get("next"), "/account"));
}

export async function register(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = registerSchema.safeParse(Object.fromEntries(formData));
  const values = { name: String(formData.get("name") ?? ""), email: String(formData.get("email") ?? "") };
  if (!parsed.success) return { status: "error", errors: fieldErrors(parsed.error), values };

  await setSession({ name: parsed.data.name, email: parsed.data.email, role: "member", subscription: null });
  const next = safeNext(formData.get("next"), "/");
  redirect(next === "/" ? "/account?welcome=1" : next);
}

export async function signOut() {
  await clearSession();
  redirect("/");
}

export async function requestPasswordReset(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = emailSchema.safeParse(formData.get("email"));
  if (!parsed.success) {
    return {
      status: "error",
      errors: { email: parsed.error.issues[0].message },
      values: { email: String(formData.get("email") ?? "") },
    };
  }
  // Always respond the same way so the form can't reveal which emails have accounts.
  redirect(`/check-email?email=${encodeURIComponent(parsed.data)}`);
}

export async function resetPassword(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = resetSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { status: "error", errors: fieldErrors(parsed.error) };
  redirect("/sign-in?reset=1");
}

async function requireSession() {
  const session = await getSession();
  if (!session) redirect("/sign-in?next=/account");
  return session;
}

export async function updateProfile(_prev: FormState, formData: FormData): Promise<FormState> {
  const session = await requireSession();
  const parsed = profileSchema.safeParse(Object.fromEntries(formData));
  const values = { name: String(formData.get("name") ?? ""), email: String(formData.get("email") ?? "") };
  if (!parsed.success) return { status: "error", errors: fieldErrors(parsed.error), values };
  await setSession({ ...session, ...parsed.data });
  return { status: "success", message: "Profile saved.", values: parsed.data };
}

export async function changePassword(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireSession();
  const parsed = changePasswordSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { status: "error", errors: fieldErrors(parsed.error) };
  return { status: "success", message: "Password changed. Use your new password next time you sign in." };
}

export async function deleteAccount() {
  await requireSession();
  await clearSession();
  redirect("/?deleted=1");
}

/* ---------- Demo preview: switch between reader states ---------- */

export type Persona = "visitor" | "free" | "premium" | "premium-cancelled" | "premium-past-due" | "admin";

function inDays(days: number) {
  return new Date(Date.now() + days * 86_400_000).toISOString();
}

export async function setPreviewPersona(formData: FormData) {
  if (!site.demoMode) return;
  const persona = formData.get("persona") as Persona;
  const back = safeNext(formData.get("back"), "/");
  const base: Omit<Session, "subscription" | "role"> = { name: "John", email: "john@example.com" };

  switch (persona) {
    case "visitor":
      await clearSession();
      break;
    case "free":
      await setSession({ ...base, role: "member", subscription: null });
      break;
    case "premium":
      await setSession({
        ...base,
        role: "member",
        subscription: { interval: "annual", status: "active", periodEnd: inDays(214) },
      });
      break;
    case "premium-cancelled":
      await setSession({
        ...base,
        role: "member",
        subscription: { interval: "monthly", status: "cancelled", periodEnd: inDays(12) },
      });
      break;
    case "premium-past-due":
      await setSession({
        ...base,
        role: "member",
        subscription: { interval: "monthly", status: "past_due", periodEnd: inDays(3) },
      });
      break;
    case "admin":
      await setSession({ name: "Admin", email: "admin@knowhiswords.com", role: "admin", subscription: null });
      break;
  }
  redirect(back);
}
