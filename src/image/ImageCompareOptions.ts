import type { MagickOptions } from "../magick/MagickOptions.js"

export type ImageCompareOptions = MagickOptions & {
  /** Distortion metric; defaults to `AE` (count of differing pixels). */
  metric?: "AE" | "MAE" | "MSE" | "RMSE" | "PSNR" | "NCC" | "PAE"
  /** Colour distance in percent tolerated as equal. */
  fuzzPercent?: number
  /** Write a visual diff image here; omitted → no file. */
  diffPath?: string
}
