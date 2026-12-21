import type { PromiseResult } from "@adaptive-ds/result"
import type { ImageSize } from "../geometry/ImageSize.js"
import { imageSizeParse } from "../geometry/imageSizeParse.js"
import type { MagickOptions } from "../magick/MagickOptions.js"
import { imageTextRead } from "./imageTextRead.js"

/** Reads the width and height of an image (first frame for animations). */
export async function imageSizeRead(input: string, options: MagickOptions = {}): PromiseResult<ImageSize> {
  const text = await imageTextRead(`${input}[0]`, "%wx%h", [], options)
  if (!text.success) return text
  return imageSizeParse(text.data)
}
