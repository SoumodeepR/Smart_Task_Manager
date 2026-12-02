import { connection } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function getVerifiedClaims() {
  await connection();
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error && error.name !== "AuthSessionMissingError") {
    throw new Error("Unable to verify the Supabase session.", {
      cause: error,
    });
  }

  return data?.claims ?? null;
}
