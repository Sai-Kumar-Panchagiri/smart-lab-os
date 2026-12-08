export const USER_ROLES = [
  "student",
  "faculty",
  "institution_admin",
  "platform_admin"
] as const;

export type UserRole = (typeof USER_ROLES)[number];

export type DisciplineSlug = "physics" | "chemistry" | "biology" | "electronics" | "engineering";

export type ExperimentRenderMode = "2d" | "3d" | "hybrid";

export interface PhysicalQuantity {
  readonly value: number;
  readonly unit: string;
  readonly uncertainty?: number;
}

export type SessionStatus = "draft" | "in_progress" | "completed" | "submitted" | "graded";

export interface ExperimentSessionSummary {
  readonly id: string;
  readonly experimentId: string;
  readonly experimentVersionId: string;
  readonly userId: string;
  readonly status: SessionStatus;
  readonly startedAt: string;
  readonly updatedAt: string;
}

export const PLATFORM_BRAND = {
  name: "SMART LAB OS",
  fullForm: "Smart Laboratory Operating System",
  tagline: "One Platform. Every Experiment."
} as const;
