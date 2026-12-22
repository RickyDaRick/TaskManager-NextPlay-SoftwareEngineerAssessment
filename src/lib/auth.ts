import { supabase } from "./supabase";
export async function ensureGuestSession() {
  const { data: sessionData, error: sessionError } =
    await supabase.auth.getSession();
  if (sessionError) throw sessionError;
  if (sessionData.session?.user) return sessionData.session.user;
  const { data: anonData, error: anonError } =
    await supabase.auth.signInAnonymously();
  if (anonError) throw anonError;
  if (!anonData.user)
    throw new Error("Anonymous sign-in succeeded without returning a user.");
  return anonData.user;
}
