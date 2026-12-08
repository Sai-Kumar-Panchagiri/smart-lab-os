import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PLATFORM_BRAND } from "@smart-lab-os/core";
import { colors } from "@smart-lab-os/design-tokens";
import { WebAuthProvider } from "@/lib/supabase";

export const metadata: Metadata = {
  title: `${PLATFORM_BRAND.name} — ${PLATFORM_BRAND.fullForm}`,
  description: PLATFORM_BRAND.tagline
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          backgroundColor: colors.background.canvas,
          color: colors.text.primary,
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
        }}
      >
        <WebAuthProvider>{children}</WebAuthProvider>
      </body>
    </html>
  );
}
