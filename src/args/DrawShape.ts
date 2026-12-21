/** Vector primitive for `drawArgs`. Coordinates are in pixels. */
export type DrawShape =
  | { kind: "line"; x1: number; y1: number; x2: number; y2: number }
  | { kind: "rectangle"; x1: number; y1: number; x2: number; y2: number }
  | { kind: "circle"; cx: number; cy: number; radius: number }
  | { kind: "ellipse"; cx: number; cy: number; rx: number; ry: number }
  | { kind: "polygon"; points: readonly { x: number; y: number }[] }
