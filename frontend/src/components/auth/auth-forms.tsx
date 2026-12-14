"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Alert } from "@/components/ui/alert";
import { Field } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { register, requestPasswordReset, resetPassword, signIn } from "@/lib/auth/actions";
import { initialFormState } from "@/lib/auth/validation";
import { withNext } from "@/lib/navigation";

export function SignInForm({ next, notice }: { next: string; notice?: string }) {
  const [state, action] = useActionState(signIn, initialFormState);
  return (
    <form action={action} noValidate className="space-y-5">
      {notice && <Alert tone="success">{notice}</Alert>}
      <input type="hidden" name="next" value={next} />
      <Field
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
        defaultValue={state.values?.email}
        error={state.errors?.email}
      />
      <div className="space-y-1.5">
        <Field
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          error={state.errors?.password}
        />
        <p className="text-right text-sm">
          <Link href="/forgot-password" className="font-medium text-navy-500 hover:text-navy">
            Forgot your password?
          </Link>
        </p>
      </div>
      <SubmitButton size="lg" className="w-full" pendingLabel="Signing in…">
        Sign in
      </SubmitButton>
      <p className="text-center text-sm text-slate">
        New here?{" "}
        <Link href={withNext("/register", next)} className="font-medium text-navy hover:underline">
          Create a free account
        </Link>
      </p>
    </form>
  );
}

export function RegisterForm({ next }: { next: string }) {
  const [state, action] = useActionState(register, initialFormState);
  return (
    <form action={action} noValidate className="space-y-5">
      <input type="hidden" name="next" value={next} />
      <Field
        label="Your name"
        name="name"
        autoComplete="given-name"
        required
        defaultValue={state.values?.name}
        error={state.errors?.name}
      />
      <Field
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
        defaultValue={state.values?.email}
        error={state.errors?.email}
      />
      <Field
        label="Password"
        name="password"
        type="password"
        autoComplete="new-password"
        required
        hint="At least 8 characters"
        error={state.errors?.password}
      />
      <div className="space-y-1.5">
        <label className="flex items-start gap-3 text-sm text-ink">
          <input
            type="checkbox"
            name="terms"
            aria-invalid={state.errors?.terms ? true : undefined}
            aria-describedby={state.errors?.terms ? "terms-error" : undefined}
            className="mt-0.5 size-5 shrink-0 rounded border-rule-strong accent-navy"
          />
          <span>
            I agree to the{" "}
            <Link href="/terms" className="font-medium text-navy underline underline-offset-2">
              terms
            </Link>{" "}
            and have read the{" "}
            <Link href="/privacy" className="font-medium text-navy underline underline-offset-2">
              privacy policy
            </Link>
            .
          </span>
        </label>
        {state.errors?.terms && (
          <p id="terms-error" className="text-sm font-medium text-danger">
            {state.errors.terms}
          </p>
        )}
      </div>
      <SubmitButton size="lg" className="w-full" pendingLabel="Creating your account…">
        Create free account
      </SubmitButton>
      <p className="text-center text-sm text-slate">
        Already have an account?{" "}
        <Link href={withNext("/sign-in", next)} className="font-medium text-navy hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}

export function ForgotPasswordForm() {
  const [state, action] = useActionState(requestPasswordReset, initialFormState);
  return (
    <form action={action} noValidate className="space-y-5">
      <Field
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
        defaultValue={state.values?.email}
        error={state.errors?.email}
      />
      <SubmitButton size="lg" className="w-full" pendingLabel="Sending…">
        Send reset link
      </SubmitButton>
      <p className="text-center text-sm">
        <Link href="/sign-in" className="font-medium text-navy-500 hover:text-navy">
          Back to sign in
        </Link>
      </p>
    </form>
  );
}

export function ResetPasswordForm() {
  const [state, action] = useActionState(resetPassword, initialFormState);
  return (
    <form action={action} noValidate className="space-y-5">
      <Field
        label="New password"
        name="password"
        type="password"
        autoComplete="new-password"
        hint="At least 8 characters"
        required
        error={state.errors?.password}
      />
      <Field
        label="Confirm new password"
        name="confirm"
        type="password"
        autoComplete="new-password"
        required
        error={state.errors?.confirm}
      />
      <SubmitButton size="lg" className="w-full" pendingLabel="Saving…">
        Set new password
      </SubmitButton>
    </form>
  );
}
