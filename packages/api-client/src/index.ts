import { createClient, type SupabaseClient, type SupabaseClientOptions } from "@supabase/supabase-js";
import { supabasePublicEnvSchema, type SupabasePublicEnv } from "@smart-lab-os/validation";
import type { Database } from "./types.js";

export type { Database } from "./types.js";
export { createAuthService, type AuthService, type AuthState } from "./auth.js";
export {
  verifySupabaseConnectivity,
  type SupabaseConnectivityReport
} from "./connectivity.js";

export interface CreatePublicSupabaseClientOptions {
  readonly auth?: SupabaseClientOptions<"public">["auth"];
}

/**
 * Creates a typed public-key Supabase client for browser or mobile environments.
 * Never pass service-role or secret keys to this factory.
 */
export function createPublicSupabaseClient(
  config: SupabasePublicEnv,
  options?: CreatePublicSupabaseClientOptions
): SupabaseClient<Database> {
  const parsed = supabasePublicEnvSchema.parse(config);
  return createClient<Database>(parsed.url, parsed.publishableKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      ...options?.auth
    }
  });
}
