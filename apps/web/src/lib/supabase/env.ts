import {
  SupabaseConfigError,
  validateSupabasePublicEnv,
  type SupabasePublicEnv
} from "@smart-lab-os/validation";

export function getWebSupabaseEnv(): SupabasePublicEnv {
  return validateSupabasePublicEnv(
    {
      url: process.env.NEXT_PUBLIC_SUPABASE_URL,
      publishableKey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
    },
    {
      urlVarName: "NEXT_PUBLIC_SUPABASE_URL",
      keyVarName: "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"
    }
  );
}

export function getWebSupabaseConfigStatus(): {
  readonly configured: boolean;
  readonly error?: string;
} {
  try {
    getWebSupabaseEnv();
    return { configured: true };
  } catch (err) {
    return {
      configured: false,
      error: err instanceof SupabaseConfigError ? err.message : "Invalid Supabase configuration"
    };
  }
}
