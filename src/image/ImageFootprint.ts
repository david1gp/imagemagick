import type { Geometry } from "../geometry/Geometry.js"

/** Canvas size plus the bounding box of visible pixels; `bbox` is null for fully transparent images. */
export type ImageFootprint = {
  path: string
  width: number
  height: number
  bbox: Geometry | null
}
