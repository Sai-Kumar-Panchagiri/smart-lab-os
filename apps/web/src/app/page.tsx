import { PLATFORM_BRAND } from "@smart-lab-os/core";
import { colors, radii, spacing } from "@smart-lab-os/design-tokens";
import { getWebSupabaseConfigStatus } from "@/lib/supabase";

export default function HomePage() {
  const supabaseStatus = getWebSupabaseConfigStatus();

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: spacing.lg
      }}
    >
      <section
        style={{
          maxWidth: 640,
          width: "100%",
          backgroundColor: colors.background.surface,
          border: `1px solid ${colors.border.subtle}`,
          borderRadius: radii.lg,
          padding: spacing.xl
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: 12,
            letterSpacing: 1.5,
            textTransform: "uppercase",
            color: colors.accent.primary
          }}
        >
          {PLATFORM_BRAND.fullForm}
        </p>
        <h1 style={{ margin: `${spacing.sm}px 0`, fontSize: 32 }}>{PLATFORM_BRAND.name}</h1>
        <p style={{ margin: 0, color: colors.text.secondary }}>{PLATFORM_BRAND.tagline}</p>

        <div
          style={{
            marginTop: spacing.lg,
            padding: spacing.md,
            backgroundColor: colors.background.elevated,
            borderRadius: radii.md,
            border: `1px solid ${colors.border.subtle}`
          }}
        >
          <strong style={{ display: "block", marginBottom: spacing.xs }}>
            Foundation Status
          </strong>
          <p style={{ margin: 0, fontSize: 14, color: colors.text.secondary }}>
            Supabase environment:{" "}
            <span
              style={{
                color: supabaseStatus.configured ? colors.accent.success : colors.accent.warning
              }}
            >
              {supabaseStatus.configured ? "Configured" : "Awaiting credentials in .env.local"}
            </span>
          </p>
        </div>
      </section>
    </main>
  );
}
