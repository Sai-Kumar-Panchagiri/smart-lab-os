import { supabasePublicEnvSchema, type SupabasePublicEnv } from "@smart-lab-os/validation";
import type { SupabaseAuthCapableClient } from "./auth.js";

export interface SupabaseConnectivityReport {
  readonly reachable: boolean;
  readonly authHealthy: boolean;
  readonly apiKeyAccepted: boolean;
  readonly authClientReady: boolean;
  readonly error?: string;
}

/**
 * Verifies live network reachability to the configured Supabase project
 * without querying any application tables or exposing credentials.
 */
export async function verifySupabaseConnectivity(
  config: SupabasePublicEnv,
  client: SupabaseAuthCapableClient
): Promise<SupabaseConnectivityReport> {
  const parsed = supabasePublicEnvSchema.safeParse(config);
  if (!parsed.success) {
    return {
      reachable: false,
      authHealthy: false,
      apiKeyAccepted: false,
      authClientReady: false,
      error: "Invalid Supabase public environment configuration"
    };
  }

  const baseUrl = parsed.data.url.replace(/\/+$/, "");
  const headers = {
    apikey: parsed.data.publishableKey
  };

  try {
    const [authResponse, settingsResponse, sessionResult] = await Promise.all([
      fetch(`${baseUrl}/auth/v1/health`, { method: "GET", headers }),
      fetch(`${baseUrl}/auth/v1/settings`, { method: "GET", headers }),
      client.auth.getSession()
    ]);

    const authHealthy = authResponse.ok;
    const apiKeyAccepted = settingsResponse.ok;
    const authClientReady = !sessionResult.error;
    const reachable = authHealthy && apiKeyAccepted;

    return {
      reachable,
      authHealthy,
      apiKeyAccepted,
      authClientReady,
      ...(reachable
        ? {}
        : {
            error: `Health check status: auth=${authResponse.status}, settings=${settingsResponse.status}`
          })
    };
  } catch (err) {
    return {
      reachable: false,
      authHealthy: false,
      apiKeyAccepted: false,
      authClientReady: false,
      error: err instanceof Error ? err.message : "Network error reaching Supabase"
    };
  }
}
