"use server";

import { z } from "zod";
import { emailSchema, fieldErrors, type FormState } from "../auth/validation";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(80),
  email: emailSchema,
  message: z
    .string()
    .trim()
    .min(10, "Write at least 10 characters.")
    .max(4000, "Keep your message under 4,000 characters."),
});

export async function sendContactMessage(_prev: FormState, formData: FormData): Promise<FormState> {
  if (formData.get("company")) return { status: "success", message: "Thanks, we'll be in touch." };
  const values = Object.fromEntries(["name", "email", "message"].map((k) => [k, String(formData.get(k) ?? "")]));
  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) return { status: "error", errors: fieldErrors(parsed.error), values };
  // TODO: send via the transactional email provider once chosen.
  return {
    status: "success",
    message: `Thanks, ${parsed.data.name}. We'll reply to ${parsed.data.email} within two working days.`,
  };
}
