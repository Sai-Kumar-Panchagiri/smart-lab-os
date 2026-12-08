import type { PhysicalQuantity } from "@smart-lab-os/core";

export interface TutorExplanationRequest {
  readonly experimentId: string;
  readonly sessionId: string;
  readonly studentQuestion: string;
  readonly observedReadings: Record<string, PhysicalQuantity>;
}

export interface TutorServiceBoundary {
  /**
   * Explains deterministic simulation readings or physical measurements.
   * Server-side implementations (e.g., Gemini via Edge Functions) must never
   * fabricate or alter scientific readings.
   */
  explainResults(request: TutorExplanationRequest): Promise<{
    readonly explanation: string;
    readonly referencedQuantities: readonly string[];
  }>;
}
