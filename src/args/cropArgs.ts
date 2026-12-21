import type { Geometry } from "../geometry/Geometry.js"
import { geometryFormat } from "../geometry/geometryFormat.js"

/** Crops to a rectangle and resets the virtual canvas (`-crop WxH+X+Y +repage`). */
export function cropArgs(geometry: Geometry): string[] {
  return ["-crop", geometryFormat(geometry), "+repage"]
}
