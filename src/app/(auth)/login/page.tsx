import { LoginForm } from "@/components/auth/login-form";

interface LoginPageProps {
  searchParams: Promise<{ error?: string | string[] }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { error } = await searchParams;
  const errorCode = Array.isArray(error) ? error[0] : error;
  const notice =
    errorCode === "confirmation"
      ? "That confirmation link is invalid or expired. Sign in or request a new registration email."
      : undefined;

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
        Welcome back
      </h1>
      <p className="mt-2 mb-7 text-sm leading-6 text-slate-500">
        Sign in to continue to your tasks.
      </p>
      <LoginForm notice={notice} />
    </>
  );
}
