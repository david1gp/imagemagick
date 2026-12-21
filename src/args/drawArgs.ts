import type { DrawArgsOptions } from "./DrawArgsOptions.js"
import type { DrawShape } from "./DrawShape.js"
import { drawShapeFormat } from "./drawShapeFormat.js"

/** Draws vector shapes with one shared stroke and fill. */
export function drawArgs(shapes: readonly DrawShape[], options: DrawArgsOptions = {}): string[] {
  const width = options.strokeWidth === undefined ? [] : ["-strokewidth", String(options.strokeWidth)]
  const draws = shapes.flatMap((shape) => ["-draw", drawShapeFormat(shape)])
  return ["-stroke", options.stroke ?? "none", ...width, "-fill", options.fill ?? "none", ...draws]
}
