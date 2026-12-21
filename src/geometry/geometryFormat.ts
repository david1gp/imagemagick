import type { Geometry } from "./Geometry.js"

function offsetFormat(value: number): string {
  return value < 0 ? String(value) : `+${value}`
}

/** Formats a rectangle as an ImageMagick geometry string, e.g. `64x32+10-4`. */
export function geometryFormat(geometry: Geometry): string {
  return `${geometry.width}x${geometry.height}${offsetFormat(geometry.x)}${offsetFormat(geometry.y)}`
}
