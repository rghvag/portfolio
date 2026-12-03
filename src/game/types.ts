export type GameState = "ready" | "playing" | "dead";

export interface Pipe {
  x: number;
  gapY: number; // center of gap
  gap: number; // gap height
  scored: boolean;
  label: string; // milestone tag shown when cleared
}

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}
