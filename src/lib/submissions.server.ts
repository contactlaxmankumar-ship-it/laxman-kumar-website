import { getRequestIP } from "@tanstack/react-start/server";

export async function admin() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}

export async function allow(kind: string, max: number, windowSeconds: number) {
  const ip = getRequestIP({ xForwardedFor: true }) ?? "unknown";
  const db = await admin();
  const { data, error } = await db.rpc("take_request_slot", {
    slot_key: `${kind}:${ip}`,
    max_attempts: max,
    window_seconds: windowSeconds,
  });
  if (error) {
    console.error("rate limit check failed; rejecting request safely", error.message);
    return false;
  }
  return data === true;
}

export const TOO_MANY = { ok: false as const, error: "Too many attempts. Please try again in a few minutes." };
export const FAILED = { ok: false as const, error: "Something went wrong. Please try again." };