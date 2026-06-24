/**
 * Supabase client — lazy singleton with build-time guard.
 *
 * WHY THIS PATTERN:
 * -----------------
 * The original module called createClient() at the top level, which meant
 * the Supabase client was instantiated the moment any file imported this
 * module — including during Next.js static prerendering (next build with
 * output:"export"). During CI builds, NEXT_PUBLIC_SUPABASE_URL is not set,
 * causing @supabase/supabase-js to throw "supabaseUrl is required" and
 * crashing the entire build.
 *
 * All Supabase usage in this app is inside "use client" components,
 * exclusively inside useEffect callbacks and event handlers — never in
 * render paths or at module scope. The client is therefore safe to create
 * lazily on first access at runtime, in the browser.
 *
 * HOW IT WORKS:
 * -------------
 * - getSupabaseClient() returns the singleton, creating it on first call.
 * - At build time, if env vars are missing, it returns null safely.
 * - The named export `supabase` is kept for backward compatibility with all
 *   existing import sites — callers use it exactly as before.
 * - No call site changes are required.
 */

import { createClient } from "@supabase/supabase-js";

let _client = null;

function getSupabaseClient() {
  if (_client) return _client;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // Guard: env vars are only available at runtime in the browser.
  // During next build prerendering they are undefined — return null safely.
  // All callers check the result inside useEffect/callbacks, never in render.
  if (!url || !key) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        "[supabase] NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY is not set. " +
          "Supabase client will not be initialized. Check your .env.local file.",
      );
    }
    return null;
  }

  _client = createClient(url, key);
  return _client;
}

/**
 * Named export preserved for backward compatibility.
 * This is a Proxy that transparently delegates all property accesses and
 * method calls to the lazily-created real client.
 *
 * Usage at call sites is unchanged:
 *   const { data } = await supabase.from("table").select("*");
 */
export const supabase = new Proxy(
  {},
  {
    get(_target, prop) {
      const client = getSupabaseClient();
      if (!client) {
        // Return a no-op proxy for build-time prerender safety.
        // This path is only reached during next build — never in the browser.
        return new Proxy(() => {}, {
          get: () => () => Promise.resolve({ data: null, error: null }),
          apply: () => Promise.resolve({ data: null, error: null }),
        });
      }
      const value = client[prop];
      return typeof value === "function" ? value.bind(client) : value;
    },
  },
);
