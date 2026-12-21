/** Output encoding options; the format itself follows the output file extension. */
export type EncodeArgsOptions = {
  /** Encoder quality 1..100 (`-quality`). */
  quality?: number
  /** WebP alpha plane quality 0..100 (`-define webp:alpha-quality=N`). */
  webpAlphaQuality?: number
  /** WebP lossless encoding (`-define webp:lossless=true`). */
  webpLossless?: boolean
  /** Remove profiles and comments (`-strip`). */
  strip?: boolean
}
