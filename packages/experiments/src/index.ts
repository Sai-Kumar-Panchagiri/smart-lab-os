import type { DisciplineSlug, ExperimentRenderMode } from "@smart-lab-os/core";

export interface VirtualInstrumentDescriptor {
  readonly id: string;
  readonly name: string;
  readonly quantityMeasured: string;
  readonly unit: string;
  readonly resolution: number;
}

export interface ExperimentManifest {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly discipline: DisciplineSlug;
  readonly version: string;
  readonly renderMode: ExperimentRenderMode;
  readonly instruments: readonly VirtualInstrumentDescriptor[];
  readonly supportsOffline: boolean;
}
