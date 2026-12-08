export interface GraphDataPoint {
  readonly x: number;
  readonly y: number;
}

export interface GraphSeries {
  readonly id: string;
  readonly label: string;
  readonly xUnit: string;
  readonly yUnit: string;
  readonly points: readonly GraphDataPoint[];
}

export interface ViewportConfig {
  readonly width: number;
  readonly height: number;
  readonly devicePixelRatio: number;
}

/**
 * Platform-specific rendering adapters (Web: Three.js/R3F/SVG/Canvas;
 * Mobile: React Native SVG/Skia/GL) implement this contract to render
 * deterministic simulation states without coupling physics to UI frameworks.
 */
export interface SceneRendererAdapter<TState> {
  readonly platform: "web" | "mobile";
  readonly mode: "2d" | "3d";
  renderFrame(state: TState, viewport: ViewportConfig): void;
  dispose(): void;
}
