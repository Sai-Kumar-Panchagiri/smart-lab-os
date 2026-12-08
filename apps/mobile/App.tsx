import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { PLATFORM_BRAND } from "@smart-lab-os/core";
import { colors, radii, spacing } from "@smart-lab-os/design-tokens";
import { MobileAuthProvider, getMobileSupabaseConfigStatus } from "./src/lib/supabase";

function FoundationScreen() {
  const supabaseStatus = getMobileSupabaseConfigStatus();

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.card}>
        <Text style={styles.eyebrow}>{PLATFORM_BRAND.fullForm}</Text>
        <Text style={styles.title}>{PLATFORM_BRAND.name}</Text>
        <Text style={styles.tagline}>{PLATFORM_BRAND.tagline}</Text>

        <View style={styles.statusBox}>
          <Text style={styles.statusHeading}>Foundation Status</Text>
          <Text style={styles.statusText}>
            Supabase environment:{" "}
            <Text
              style={{
                color: supabaseStatus.configured ? colors.accent.success : colors.accent.warning
              }}
            >
              {supabaseStatus.configured ? "Configured" : "Awaiting credentials in .env"}
            </Text>
          </Text>
        </View>
      </View>
    </View>
  );
}

export default function App() {
  return (
    <MobileAuthProvider>
      <FoundationScreen />
    </MobileAuthProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.canvas,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.lg
  },
  card: {
    width: "100%",
    maxWidth: 480,
    backgroundColor: colors.background.surface,
    borderColor: colors.border.subtle,
    borderWidth: 1,
    borderRadius: radii.lg,
    padding: spacing.xl
  },
  eyebrow: {
    fontSize: 12,
    letterSpacing: 1.5,
    textTransform: "uppercase",
    color: colors.accent.primary
  },
  title: {
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
    fontSize: 28,
    fontWeight: "700",
    color: colors.text.primary
  },
  tagline: {
    fontSize: 15,
    color: colors.text.secondary
  },
  statusBox: {
    marginTop: spacing.lg,
    padding: spacing.md,
    backgroundColor: colors.background.elevated,
    borderRadius: radii.md,
    borderColor: colors.border.subtle,
    borderWidth: 1
  },
  statusHeading: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text.primary,
    marginBottom: spacing.xs
  },
  statusText: {
    fontSize: 13,
    color: colors.text.secondary
  }
});
