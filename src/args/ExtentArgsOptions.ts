import type { Gravity } from "./Gravity.js"

export type ExtentArgsOptions = {
  width: number
  height: number
  /** Fill for added area; defaults to `none` (transparent). */
  background?: string
  gravity?: Gravity
}
