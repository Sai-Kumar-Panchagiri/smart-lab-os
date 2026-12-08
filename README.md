# SMART LAB OS

**Smart Laboratory Operating System** — *One Platform. Every Experiment.*

A cross-platform virtual laboratory ecosystem built with TypeScript, Next.js, React Native (Expo), Three.js / React Three Fiber, deterministic scientific simulation packages, and Supabase.

## Monorepo Structure

```text
apps/
  mobile/          # Expo + React Native (Android & iOS)
  web/             # Next.js + React + Three.js / React Three Fiber
packages/
  core/            # Shared domain types, roles, physical quantities, brand constants
  simulation/      # Deterministic scientific simulation engine contracts & seeded RNG
  experiments/     # Experiment manifest and virtual instrument contracts
  validation/      # Zod schemas for domain and environment validation
  api-client/      # Public Supabase client factory
  ai/              # Server-side AI tutoring service boundaries
  visualisation/   # Platform-agnostic 2D/3D rendering adapter contracts
  design-tokens/   # Shared colors, spacing, and radii tokens
supabase/
  migrations/      # Versioned PostgreSQL migrations
  functions/       # Supabase Edge Functions
  seed.sql         # Database seed placeholder
assets/            # Shared 3D models, textures, and icons
tests/             # Unit, integration, and E2E test suites
docs/              # Product, architecture, simulation, and testing docs
```

## Prerequisites

- Node.js `>= 22`
- `pnpm` `>= 10`
- Git

## Setup

1. Install dependencies from the repository root:

   ```powershell
   pnpm install
   ```

2. Configure environment variables (never commit `.env` or `.env.local`):
   - **Web**: edit `apps/web/.env.local` and set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
   - **Mobile**: edit `apps/mobile/.env` and set `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.

3. Build shared packages and run checks:

   ```powershell
   pnpm build
   pnpm typecheck
   pnpm lint
   pnpm test
   ```

## Development Commands

- **Run Web (Next.js)**: `pnpm dev:web`
- **Run Mobile (Expo)**: `pnpm dev:mobile`
- **Run All Dev Servers**: `pnpm dev`
- **Initialize / Manage Supabase CLI**:
  - `pnpm supabase:status`
  - `pnpm supabase:migration:new <migration_name>`
