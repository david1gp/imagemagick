import type { MagickOptions } from "../magick/MagickOptions.js"

export type MontageWriteOptions = MagickOptions & {
  /** Number of columns; rows follow from the tile count. */
  columns: number
  /** Max cell size; tiles are only shrunk (`WxH>`). */
  cellWidth: number
  cellHeight: number
  /** Spacing around each tile in pixels. Defaults to 4. */
  gap?: number
  background?: string
  /** Label text colour. */
  fill?: string
  pointsize?: number
  font?: string
}
