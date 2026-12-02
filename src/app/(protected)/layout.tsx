import type { ReactNode } from "react";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getVerifiedClaims } from "@/lib/auth/get-verified-claims";

export default function ProtectedLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <Suspense
      fallback={
        <main
          role="status"
          className="flex min-h-screen items-center justify-center text-sm text-slate-500"
        >
          Checking your session...
        </main>
      }
    >
      <RequireAuthentication>{children}</RequireAuthentication>
    </Suspense>
  );
}

async function RequireAuthentication({
  children,
}: Readonly<{ children: ReactNode }>) {
  const claims = await getVerifiedClaims();

  if (!claims?.sub) {
    redirect("/login");
  }

  return children;
}
