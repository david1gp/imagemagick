import type { Gravity } from "../args/Gravity.js"
import type { MagickOptions } from "../magick/MagickOptions.js"

export type ImagesAppendOptions = MagickOptions & {
  /** `horizontal` places images side by side (`+append`), `vertical` stacks them (`-append`). */
  direction: "horizontal" | "vertical"
  /** Fill for gaps between differently sized images; defaults to `none`. */
  background?: string
  /** Alignment of smaller images; defaults to `Center`. */
  gravity?: Gravity
  /** Steps applied to the joined image before writing, e.g. `resizeArgs(...)`. */
  steps?: readonly (readonly string[])[]
}
