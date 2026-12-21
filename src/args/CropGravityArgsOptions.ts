import type { Gravity } from "./Gravity.js"

export type CropGravityArgsOptions = {
  width: number
  height: number
  /** Treat width/height as percentages of the source (`25%x25%`). */
  percent?: boolean
  gravity?: Gravity
}
