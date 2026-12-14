"use client";

import { useActionState } from "react";
import { Alert } from "@/components/ui/alert";
import { Field, inputClass } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { sendContactMessage } from "@/lib/contact/actions";
import { initialFormState } from "@/lib/auth/validation";
import { cn } from "@/lib/utils";

export function ContactForm() {
  const [state, action] = useActionState(sendContactMessage, initialFormState);
  if (state.status === "success") {
    return (
      <Alert tone="success" title="Message sent">
        {state.message}
      </Alert>
    );
  }
  return (
    <form action={action} noValidate className="space-y-5">
      <Field
        label="Your name"
        name="name"
        autoComplete="name"
        defaultValue={state.values?.name}
        error={state.errors?.name}
      />
      <Field
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        defaultValue={state.values?.email}
        error={state.errors?.email}
      />
      <div className="space-y-1.5">
        <label htmlFor="message" className="block text-sm font-medium text-ink">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          defaultValue={state.values?.message}
          aria-invalid={state.errors?.message ? true : undefined}
          aria-describedby={state.errors?.message ? "message-error" : undefined}
          className={cn(inputClass, "h-auto py-3")}
        />
        {state.errors?.message && (
          <p id="message-error" className="text-sm font-medium text-danger">
            {state.errors.message}
          </p>
        )}
      </div>
      {/* Honeypot: hidden from people, filled in by bots */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <SubmitButton size="lg" className="w-full" pendingLabel="Sending…">
        Send message
      </SubmitButton>
    </form>
  );
}
