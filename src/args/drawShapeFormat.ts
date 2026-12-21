import type { DrawShape } from "./DrawShape.js"

/** `-draw` primitive string for one shape, e.g. `circle 10,10 10,15`. */
export function drawShapeFormat(shape: DrawShape): string {
  if (shape.kind === "line") return `line ${shape.x1},${shape.y1} ${shape.x2},${shape.y2}`
  if (shape.kind === "rectangle") return `rectangle ${shape.x1},${shape.y1} ${shape.x2},${shape.y2}`
  if (shape.kind === "circle") return `circle ${shape.cx},${shape.cy} ${shape.cx},${shape.cy + shape.radius}`
  if (shape.kind === "ellipse") return `ellipse ${shape.cx},${shape.cy} ${shape.rx},${shape.ry} 0,360`
  return `polygon ${shape.points.map((point) => `${point.x},${point.y}`).join(" ")}`
}
