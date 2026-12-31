import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { SUPABASE_PROJECT_URL } from "./types";

function readEnv(key: string): string | undefined {
  try {
    const metaEnv = (import.meta as any)?.env;
    if (metaEnv && typeof metaEnv[key] === "string" && metaEnv[key]) {
      return metaEnv[key];
    }
  } catch {
    // ignore
  }

  try {
    if (typeof process !== "undefined" && process.env && process.env[key]) {
      return process.env[key];
    }
  } catch {
    // ignore
  }

  return undefined;
}

export function getSupabaseUrl(): string {
  return (
    readEnv("VITE_SUPABASE_URL") ||
    readEnv("SUPABASE_URL") ||
    SUPABASE_PROJECT_URL
  );
}

export function getSupabaseAnonKey(): string {
  return (
    readEnv("VITE_SUPABASE_ANON_KEY") || readEnv("SUPABASE_ANON_KEY") || ""
  );
}

let cachedClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (cachedClient) return cachedClient;

  const url = getSupabaseUrl();
  const key = getSupabaseAnonKey();

  if (!url || !key) {
    return null;
  }

  cachedClient = createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });

  return cachedClient;
}
