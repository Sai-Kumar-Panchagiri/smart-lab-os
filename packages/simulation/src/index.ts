import type { PhysicalQuantity } from "@smart-lab-os/core";

export interface SimulationInput<TParams extends Record<string, number | string | boolean>> {
  readonly elapsedTimeSeconds: number;
  readonly dtSeconds: number;
  readonly parameters: TParams;
}

export interface SimulationOutput<TState extends Record<string, unknown>> {
  readonly nextState: TState;
  readonly readings: Record<string, PhysicalQuantity>;
}

export interface DeterministicSimulationModel<
  TParams extends Record<string, number | string | boolean>,
  TState extends Record<string, unknown>
> {
  readonly id: string;
  readonly version: string;
  createInitialState(parameters: TParams): TState;
  step(state: TState, input: SimulationInput<TParams>): SimulationOutput<TState>;
}

/**
 * Mulberry32 seeded PRNG for reproducible, deterministic instrument noise
 * when an experiment explicitly models measurement uncertainty.
 */
export function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
