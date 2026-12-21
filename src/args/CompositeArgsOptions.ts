import type { Gravity } from "./Gravity.js"

export type CompositeArgsOptions = {
  /** Image layered on top of the current image. */
  overlay: string
  /** Arguments applied to the overlay only (e.g. `resizeArgs(...)`). */
  overlayArgs?: readonly string[]
  x?: number
  y?: number
  gravity?: Gravity
  /** Compose operator, defaults to `Over`. */
  compose?: string
}
