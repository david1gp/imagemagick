/**
 * Outcome of `imageCompare`.
 * `distortion` is ImageMagick's raw metric value; its scale depends on the metric and version
 * (ImageMagick 7.1.2 averages `AE` over channels, 7.1.1 counts differing pixels).
 * `normalized` is the 0..1 value printed in parentheses by newer versions, otherwise null.
 */
export type ImageComparison = {
  distortion: number
  normalized: number | null
  equal: boolean
}
