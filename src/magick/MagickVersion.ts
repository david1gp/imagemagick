/** Parsed `magick -version` header. */
export type MagickVersion = {
  /** e.g. `7.1.1-43` */
  version: string
  major: number
  minor: number
  patch: number
  /** e.g. `Q16` */
  quantum: string
}
