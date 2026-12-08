export const colors = {
  background: {
    canvas: "#0B0F17",
    surface: "#121824",
    elevated: "#1A2233"
  },
  text: {
    primary: "#F3F6FC",
    secondary: "#9AA7BD",
    muted: "#64728A"
  },
  accent: {
    primary: "#38BDF8",
    secondary: "#22D3EE",
    success: "#34D399",
    warning: "#FBBF24",
    danger: "#F87171"
  },
  border: {
    subtle: "#222D42"
  }
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32
} as const;

export const radii = {
  sm: 6,
  md: 10,
  lg: 14
} as const;
