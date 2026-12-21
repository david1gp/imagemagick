import type { MagickOptions } from "../magick/MagickOptions.js"

export type GifWriteOptions = MagickOptions & {
  /** Frame delay in 1/100 s. Defaults to 10 (10 fps). */
  delayCentiseconds?: number
  /** Number of loops, 0 = forever (default). */
  loop?: number
  /** Steps applied to every frame, e.g. `cropArgs`, `resizeArgs`, `flattenArgs`. */
  steps?: readonly (readonly string[])[]
  /** Colour tolerance used while optimising layers. Defaults to 3. */
  fuzzPercent?: number
  /** Optimise frame differences (`-layers Optimize`). Defaults to true. */
  optimize?: boolean
}
