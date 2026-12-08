import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "@smart-lab-os/api-client";
import { getWebSupabaseEnv } from "./env";

let browserClient: ReturnType<typeof createBrowserClient<Database>> | null = null;

export function getWebBrowserSupabaseClient() {
  if (browserClient) return browserClient;
  const { url, publishableKey } = getWebSupabaseEnv();
  browserClient = createBrowserClient<Database>(url, publishableKey);
  return browserClient;
}
