import type { Gravity } from "./Gravity.js"

export type AnnotateArgsOptions = {
  text: string
  x?: number
  y?: number
  gravity?: Gravity
  fill?: string
  font?: string
  pointsize?: number
  /** Text outline colour. */
  stroke?: string
}
