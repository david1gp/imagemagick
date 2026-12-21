/** Decoded 8-bit RGBA pixels, row-major, `data.length === width * height * 4`. */
export type ImageRgba = {
  width: number
  height: number
  data: Uint8Array
}
