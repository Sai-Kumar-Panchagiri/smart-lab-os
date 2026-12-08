# SMART LAB OS — Architecture Overview

- **Monorepo**: `pnpm` workspaces + Turborepo (`apps/web`, `apps/mobile`, `packages/*`).
- **Deterministic Simulation**: `@smart-lab-os/simulation` isolates scientific calculations from UI and AI layers.
- **Platform-Specific Rendering**: `@smart-lab-os/visualisation` defines renderer adapter contracts; `apps/web` uses Three.js / React Three Fiber / SVG / Canvas, while `apps/mobile` uses React Native / SVG / native adapters.
- **Backend & Auth**: Supabase PostgreSQL, Auth, Storage, Realtime, and Edge Functions with Row Level Security (RLS).
- **AI Boundary**: `@smart-lab-os/ai` defines server-side tutoring boundaries so AI explains deterministic results without fabricating readings.
