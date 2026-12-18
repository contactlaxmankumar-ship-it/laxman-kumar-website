import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";

const SERVER_ENV = typeof process !== "undefined" ? process.env : {};
const SUPABASE_URL = import.meta.env["VITE_SUPABASE_URL"] || SERVER_ENV["SUPABASE_URL"];
const SUPABASE_PUBLISHABLE_KEY = import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] || SERVER_ENV["SUPABASE_PUBLISHABLE_KEY"];

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY);

function isNewSupabaseApiKey(value: string): boolean {
  return value.startsWith("sb_publishable_") || value.startsWith("sb_secret_");
}

function serverSupabaseUrl(publicUrl: string, supabaseKey: string): string | undefined {
  if (typeof window !== "undefined" || typeof process === "undefined") return undefined;
  const serverUrl = process.env["SUPABASE_URL"]?.replace(/\/+$/, "");
  if (!serverUrl || serverUrl === publicUrl || process.env["SUPABASE_PUBLISHABLE_KEY"] !== supabaseKey) return undefined;
  return serverUrl;
}

function createSupabaseFetch(supabaseUrl: string, supabaseKey: string): typeof fetch {
  const publicUrl = supabaseUrl.replace(/\/+$/, "");
  const serverUrl = serverSupabaseUrl(publicUrl, supabaseKey);
  return (input, init) => {
    const headers = new Headers(typeof Request !== "undefined" && input instanceof Request ? input.headers : undefined);
    if (init?.headers) new Headers(init.headers).forEach((value, key) => headers.set(key, value));
    if (isNewSupabaseApiKey(supabaseKey) && headers.get("Authorization") === `Bearer ${supabaseKey}`) headers.delete("Authorization");
    headers.set("apikey", supabaseKey);
    if (serverUrl) {
      const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
      if (url.startsWith(`${publicUrl}/`)) {
        const target = serverUrl + url.slice(publicUrl.length);
        const request = typeof input === "string" || input instanceof URL ? target : new Request(target, input);
        return fetch(request, { ...init, headers });
      }
    }
    return fetch(input, { ...init, headers });
  };
}

const unavailableError = () => new Error("Database services are not configured. Copy .env.example to .env and add your Supabase project URL and publishable key.");
const noSession = { data: { session: null, user: null }, error: null };
const unavailableAuth = {
  onAuthStateChange: (_callback?: (...args: unknown[]) => void) => ({ data: { subscription: { unsubscribe() {} } } }),
  getSession: async () => noSession,
  getUser: async () => noSession,
  signOut: async () => ({ error: unavailableError() }),
  signInWithPassword: async () => ({ data: { user: null, session: null }, error: unavailableError() }),
  signUp: async () => ({ data: { user: null, session: null }, error: unavailableError() }),
};
const unavailableClient = {
  auth: unavailableAuth,
  rpc: async () => ({ data: false, error: unavailableError() }),
  from: () => { throw unavailableError(); },
  storage: { from: () => ({ upload: async () => ({ data: null, error: unavailableError() }), createSignedUrl: async () => ({ data: null, error: unavailableError() }) }) },
};

const client = isSupabaseConfigured
  ? createClient<Database>(SUPABASE_URL!, SUPABASE_PUBLISHABLE_KEY!, {
      global: { fetch: createSupabaseFetch(SUPABASE_URL!, SUPABASE_PUBLISHABLE_KEY!) },
      auth: { storage: typeof window !== "undefined" ? window.localStorage : undefined, persistSession: true, autoRefreshToken: true },
    })
  : unavailableClient;

// The public pages remain viewable without credentials; database-backed features display their
// own empty/configuration states until a real Supabase project is connected.
export const supabase = client as unknown as ReturnType<typeof createClient<Database>>;
