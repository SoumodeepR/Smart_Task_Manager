"use server";

import { redirect } from "next/navigation";
import { getSiteUrl } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { AuthActionState } from "@/types/auth";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readFormValue(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

function logAuthFailure(
  operation: "sign-in" | "sign-up",
  error: { code?: string; status?: number },
) {
  console.error(`Supabase ${operation} failed`, {
    code: error.code ?? "unknown",
    status: error.status ?? "unknown",
  });
}

function getSignInErrorMessage(code: string | undefined, status?: number) {
  if (status === 401) {
    return "Supabase rejected the configured key. Verify your project URL and publishable key.";
  }

  switch (code) {
    case "invalid_credentials":
      return "Email or password is incorrect.";
    case "email_not_confirmed":
      return "Confirm your email before signing in. Check your inbox for the confirmation link.";
    case "over_request_rate_limit":
      return "Too many sign-in attempts. Wait a few minutes, then try again.";
    default:
      return "Unable to sign in right now. Check the server terminal for the Supabase error code.";
  }
}

function getSignUpErrorMessage(code: string | undefined, status?: number) {
  if (status === 401) {
    return "Supabase rejected the configured key. Verify your project URL and publishable key.";
  }

  switch (code) {
    case "email_address_not_authorized":
      return "Supabase's default email service only sends to project team members. Use an authorized address or configure custom SMTP.";
    case "email_provider_disabled":
    case "signup_disabled":
      return "Email registration is disabled in Supabase Auth. Enable the Email provider and allow new signups.";
    case "email_address_invalid":
      return "Supabase rejected this email address. Use a valid email address.";
    case "weak_password":
      return "Supabase rejected this password. Choose a stronger password and try again.";
    case "over_email_send_rate_limit":
    case "over_request_rate_limit":
      return "Supabase rate-limited registration. Wait a few minutes before trying again.";
    case "validation_failed":
      return "Supabase rejected the signup settings. Check the Auth redirect URL allow list.";
    default:
      return "Unable to create your account. Check the server terminal for the Supabase error code.";
  }
}

export async function signInAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const email = readFormValue(formData, "email").trim().toLowerCase();
  const password = readFormValue(formData, "password");

  if (!emailPattern.test(email) || password.length === 0) {
    return { error: "Enter a valid email address and password." };
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    logAuthFailure("sign-in", error);
    return { error: getSignInErrorMessage(error.code, error.status) };
  }

  redirect("/");
}

export async function signUpAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const email = readFormValue(formData, "email").trim().toLowerCase();
  const password = readFormValue(formData, "password");
  const passwordConfirmation = readFormValue(formData, "password-confirmation");

  if (!emailPattern.test(email)) {
    return { error: "Enter a valid email address." };
  }

  if (password.length < 8) {
    return { error: "Your password must be at least 8 characters." };
  }

  if (password !== passwordConfirmation) {
    return { error: "The passwords do not match." };
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: new URL("/auth/callback", getSiteUrl()).toString(),
    },
  });

  if (error) {
    logAuthFailure("sign-up", error);
    return { error: getSignUpErrorMessage(error.code, error.status) };
  }

  if (data.session) {
    redirect("/");
  }

  return {
    message: "Account created. Check your email to confirm it, then sign in.",
  };
}

export async function signOutAction() {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signOut();

  if (error) {
    throw new Error("Unable to sign out. Please try again.", { cause: error });
  }

  redirect("/login");
}
