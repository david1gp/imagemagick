import { createResult, createResultError, type Result } from "@adaptive-ds/result"
import type { Geometry } from "./Geometry.js"

const geometryPattern = /^(\d+)x(\d+)([+-]\d+)([+-]\d+)$/

/** Parses `WxH+X+Y` (as printed by `-format %@`) into a rectangle. */
export function geometryParse(text: string): Result<Geometry> {
  const op = "geometryParse"
  const match = geometryPattern.exec(text.trim())
  if (!match) return createResultError(op, `not an ImageMagick geometry: ${JSON.stringify(text)}`, text)
  const [, width, height, x, y] = match
  return createResult({ width: Number(width), height: Number(height), x: Number(x), y: Number(y) })
}
