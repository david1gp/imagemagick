/** Outcome of `imageCompare`; `distortion` is the metric value (pixel count for `AE`). */
export type ImageComparison = {
  distortion: number
  equal: boolean
}
