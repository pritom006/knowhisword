"use client";

import { useActionState, useRef } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { changePassword, deleteAccount, updateProfile } from "@/lib/auth/actions";
import { initialFormState } from "@/lib/auth/validation";

export function ProfileForm({ name, email }: { name: string; email: string }) {
  const [state, action] = useActionState(updateProfile, initialFormState);
  return (
    <form action={action} noValidate className="max-w-md space-y-5">
      {state.status === "success" && <Alert tone="success">{state.message}</Alert>}
      <Field
        label="Name"
        name="name"
        autoComplete="name"
        defaultValue={state.values?.name ?? name}
        error={state.errors?.name}
      />
      <Field
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        defaultValue={state.values?.email ?? email}
        error={state.errors?.email}
      />
      <SubmitButton pendingLabel="Saving…">Save changes</SubmitButton>
    </form>
  );
}

export function PasswordForm() {
  const [state, action] = useActionState(changePassword, initialFormState);
  return (
    <form action={action} noValidate className="max-w-md space-y-5" key={state.status === "success" ? "done" : "form"}>
      {state.status === "success" && <Alert tone="success">{state.message}</Alert>}
      <Field
        label="Current password"
        name="current"
        type="password"
        autoComplete="current-password"
        error={state.errors?.current}
      />
      <Field
        label="New password"
        name="password"
        type="password"
        autoComplete="new-password"
        hint="At least 8 characters"
        error={state.errors?.password}
      />
      <Field
        label="Confirm new password"
        name="confirm"
        type="password"
        autoComplete="new-password"
        error={state.errors?.confirm}
      />
      <SubmitButton pendingLabel="Saving…">Change password</SubmitButton>
    </form>
  );
}

/** Confirm-before-acting dialog built on the native <dialog> element. */
export function ConfirmDialog({
  trigger,
  title,
  body,
  confirmLabel,
  action,
  tone = "danger",
}: {
  trigger: string;
  title: string;
  body: React.ReactNode;
  confirmLabel: string;
  action: () => Promise<void>;
  tone?: "danger" | "primary";
}) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <Button
        type="button"
        variant={tone === "danger" ? "secondary" : "primary"}
        onClick={() => ref.current?.showModal()}
        className={tone === "danger" ? "text-danger" : ""}
      >
        {trigger}
      </Button>
      <dialog
        ref={ref}
        aria-labelledby="confirm-title"
        className="m-auto w-[min(28rem,calc(100vw-2rem))] rounded-[var(--radius-sheet)] bg-sheet p-0 text-ink shadow-lift backdrop:bg-night/60 backdrop:backdrop-blur-sm open:animate-[picker-in_200ms_var(--ease-out-quint)]"
      >
        <form action={action} className="p-7">
          <h2 id="confirm-title" className="text-2xl font-medium">
            {title}
          </h2>
          <div className="mt-3 leading-relaxed text-slate">{body}</div>
          <div className="mt-7 flex flex-wrap justify-end gap-2">
            <Button type="button" variant="secondary" onClick={() => ref.current?.close()} autoFocus>
              Keep it
            </Button>
            <SubmitButton variant={tone === "danger" ? "danger" : "primary"}>{confirmLabel}</SubmitButton>
          </div>
        </form>
      </dialog>
    </>
  );
}

export function DeleteAccount() {
  return (
    <ConfirmDialog
      trigger="Delete account"
      title="Delete your account?"
      body="Your profile and reading preferences will be deleted. If you have premium, cancel it first so you aren't charged again."
      confirmLabel="Delete account"
      action={deleteAccount}
    />
  );
}
