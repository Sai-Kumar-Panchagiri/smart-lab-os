import { z } from "zod";
import { USER_ROLES } from "@smart-lab-os/core";

export const userRoleSchema = z.enum(USER_ROLES);

export const physicalQuantitySchema = z.object({
  value: z.number().finite(),
  unit: z.string().min(1),
  uncertainty: z.number().nonnegative().finite().optional()
});

const PLACEHOLDER_URLS = new Set(["YOUR_SUPABASE_PROJECT_URL", ""]);
const PLACEHOLDER_KEYS = new Set(["YOUR_PUBLISHABLE_KEY", ""]);

export class SupabaseConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SupabaseConfigError";
  }
}

export const supabasePublicEnvSchema = z.object({
  url: z
    .string()
    .trim()
    .url("Supabase project URL must be a valid https:// URL")
    .refine((val) => val.startsWith("https://") || val.startsWith("http://localhost") || val.startsWith("http://127.0.0.1"), {
      message: "Supabase project URL must use https:// (or localhost for local development)"
    }),
  publishableKey: z
    .string()
    .trim()
    .min(1, "Supabase publishable key is required")
    .refine((val) => !val.startsWith("sb_secret_"), {
      message: "Secret/service-role keys must never be used in frontend public environment variables"
    })
});

export type SupabasePublicEnv = z.infer<typeof supabasePublicEnvSchema>;

/**
 * Validates public Supabase environment variables and throws a clear,
 * credential-safe error if configuration is missing, placeholder, or invalid.
 */
export function validateSupabasePublicEnv(
  raw: { readonly url?: string; readonly publishableKey?: string },
  options: { readonly urlVarName: string; readonly keyVarName: string }
): SupabasePublicEnv {
  const url = raw.url?.trim() ?? "";
  const publishableKey = raw.publishableKey?.trim() ?? "";

  if (PLACEHOLDER_URLS.has(url)) {
    throw new SupabaseConfigError(
      `Missing ${options.urlVarName}. Set a valid Supabase project URL in your local environment file.`
    );
  }

  if (PLACEHOLDER_KEYS.has(publishableKey)) {
    throw new SupabaseConfigError(
      `Missing ${options.keyVarName}. Set your Supabase publishable key in your local environment file.`
    );
  }

  const parsed = supabasePublicEnvSchema.safeParse({ url, publishableKey });
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? "Invalid Supabase configuration";
    throw new SupabaseConfigError(
      `Invalid Supabase configuration (${options.urlVarName} / ${options.keyVarName}): ${firstIssue}`
    );
  }

  return parsed.data;
}
