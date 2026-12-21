import type { MagickOptions } from "../magick/MagickOptions.js"

export type ImageAlphaProfileReadOptions = MagickOptions & {
  /** `columns` averages each column (length = width), `rows` each row (length = height). */
  axis: "columns" | "rows"
  /** Number of samples; the image is scaled to this many columns/rows. */
  samples: number
  /** Alpha below this percentage counts as empty. Defaults to 10. */
  alphaThresholdPercent?: number
}
