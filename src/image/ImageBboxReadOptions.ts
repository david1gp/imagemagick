import type { MagickOptions } from "../magick/MagickOptions.js"

export type ImageBboxReadOptions = MagickOptions & {
  /** Alpha below this percentage counts as empty. Defaults to 10. */
  alphaThresholdPercent?: number
}
