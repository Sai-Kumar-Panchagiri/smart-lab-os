import {
  SupabaseConfigError,
  validateSupabasePublicEnv,
  type SupabasePublicEnv
} from "@smart-lab-os/validation";

export function getMobileSupabaseEnv(): SupabasePublicEnv {
  return validateSupabasePublicEnv(
    {
      url: process.env.EXPO_PUBLIC_SUPABASE_URL,
      publishableKey: process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY
    },
    {
      urlVarName: "EXPO_PUBLIC_SUPABASE_URL",
      keyVarName: "EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY"
    }
  );
}

export function getMobileSupabaseConfigStatus(): {
  readonly configured: boolean;
  readonly error?: string;
} {
  try {
    getMobileSupabaseEnv();
    return { configured: true };
  } catch (err) {
    return {
      configured: false,
      error: err instanceof SupabaseConfigError ? err.message : "Invalid Supabase configuration"
    };
  }
}
