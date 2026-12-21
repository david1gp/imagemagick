import type { ResizeMode } from "./ResizeMode.js"

export type ResizeArgsOptions = {
  /** Target width; omit to scale by height only. */
  width?: number
  /** Target height; omit to scale by width only. */
  height?: number
  mode?: ResizeMode
  /** Resampling filter, e.g. `Lanczos`, `Point` (pixel art), `Mitchell`. */
  filter?: string
}
