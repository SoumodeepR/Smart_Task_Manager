import type { ReactNode } from "react";
import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { BrandMark } from "@/components/ui/brand-mark";
import { getVerifiedClaims } from "@/lib/auth/get-verified-claims";

export default function AuthLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="mb-7 flex items-center justify-center gap-3"
          aria-label="Smart Task Manager home"
        >
          <BrandMark />
          <span className="text-lg font-semibold tracking-tight text-slate-900">
            Smart Task Manager
          </span>
        </Link>
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/40 sm:p-8">
          <Suspense
            fallback={
              <p
                role="status"
                className="py-10 text-center text-sm text-slate-500"
              >
                Checking your session...
              </p>
            }
          >
            <RedirectAuthenticatedUser>{children}</RedirectAuthenticatedUser>
          </Suspense>
        </section>
        <p className="mt-5 text-center text-xs text-slate-400">
          Your tasks are private to your account.
        </p>
      </div>
    </main>
  );
}

async function RedirectAuthenticatedUser({
  children,
}: Readonly<{ children: ReactNode }>) {
  const claims = await getVerifiedClaims();

  if (claims?.sub) {
    redirect("/");
  }

  return children;
}
