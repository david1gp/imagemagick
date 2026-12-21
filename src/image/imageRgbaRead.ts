import { createResult, createResultError, type PromiseResult } from "@adaptive-ds/result"
import type { MagickOptions } from "../magick/MagickOptions.js"
import { magickRun } from "../magick/magickRun.js"
import type { ImageRgba } from "./ImageRgba.js"
import { imageSizeRead } from "./imageSizeRead.js"

/** Decodes the first frame into raw 8-bit RGBA pixels. */
export async function imageRgbaRead(input: string, options: MagickOptions = {}): PromiseResult<ImageRgba> {
  const op = "imageRgbaRead"
  const size = await imageSizeRead(input, options)
  if (!size.success) return size
  const run = await magickRun(op, [`${input}[0]`, "-alpha", "on", "-depth", "8", "rgba:-"], options)
  if (!run.success) return run
  const expected = size.data.width * size.data.height * 4
  if (run.data.stdout.length !== expected) {
    return createResultError(op, `${input}: expected ${expected} RGBA bytes, got ${run.data.stdout.length}`)
  }
  return createResult({ ...size.data, data: run.data.stdout })
}
