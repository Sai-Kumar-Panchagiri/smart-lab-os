import { describe, expect, it } from "vitest";
import {
  SupabaseConfigError,
  physicalQuantitySchema,
  supabasePublicEnvSchema,
  userRoleSchema,
  validateSupabasePublicEnv
} from "@smart-lab-os/validation";

describe("validation schemas", () => {
  it("accepts valid user roles", () => {
    expect(userRoleSchema.parse("student")).toBe("student");
    expect(userRoleSchema.parse("faculty")).toBe("faculty");
    expect(userRoleSchema.parse("institution_admin")).toBe("institution_admin");
    expect(userRoleSchema.parse("platform_admin")).toBe("platform_admin");
  });

  it("rejects unknown roles", () => {
    expect(() => userRoleSchema.parse("guest")).toThrow();
  });

  it("validates finite physical quantities", () => {
    const result = physicalQuantitySchema.parse({
      value: 9.81,
      unit: "m/s^2",
      uncertainty: 0.01
    });
    expect(result.value).toBe(9.81);
    expect(() => physicalQuantitySchema.parse({ value: Number.NaN, unit: "m" })).toThrow();
  });

  it("validates public Supabase configuration", () => {
    const parsed = supabasePublicEnvSchema.parse({
      url: "https://example.supabase.co",
      publishableKey: "sb_publishable_example"
    });
    expect(parsed.url).toBe("https://example.supabase.co");
  });

  it("rejects placeholder or secret keys in validateSupabasePublicEnv", () => {
    expect(() =>
      validateSupabasePublicEnv(
        { url: "YOUR_SUPABASE_PROJECT_URL", publishableKey: "sb_publishable_example" },
        { urlVarName: "NEXT_PUBLIC_SUPABASE_URL", keyVarName: "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY" }
      )
    ).toThrow(SupabaseConfigError);

    expect(() =>
      validateSupabasePublicEnv(
        { url: "https://example.supabase.co", publishableKey: "sb_secret_not_allowed" },
        { urlVarName: "NEXT_PUBLIC_SUPABASE_URL", keyVarName: "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY" }
      )
    ).toThrow(SupabaseConfigError);
  });
});
