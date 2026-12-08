import { createServerClient, type CookieOptions } from "@supabase/ssr";
import type { Database } from "@smart-lab-os/api-client";
import { cookies } from "next/headers";
import { getWebSupabaseEnv } from "./env";

export async function createWebServerSupabaseClient() {
  const cookieStore = await cookies();
  const { url, publishableKey } = getWebSupabaseEnv();

  return createServerClient<Database>(url, publishableKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet: { name: string; value: string; options: CookieOptions }[]) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Called from a Server Component where setting cookies is a no-op;
          // middleware handles session refresh.
        }
      }
    }
  });
}
