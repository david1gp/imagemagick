import { createResultError, type PromiseResult } from "@adaptive-ds/result"
import { alphaMaskArgs } from "../args/alphaMaskArgs.js"
import type { Geometry } from "../geometry/Geometry.js"
import { geometryParse } from "../geometry/geometryParse.js"
import type { ImageBboxReadOptions } from "./ImageBboxReadOptions.js"
import { imageTextRead } from "./imageTextRead.js"

/**
 * Bounding box of the visible (alpha above threshold) pixels.
 * Fails when the image is fully transparent.
 */
export async function imageBboxRead(input: string, options: ImageBboxReadOptions = {}): PromiseResult<Geometry> {
  const op = "imageBboxRead"
  const mask = alphaMaskArgs(options.alphaThresholdPercent ?? 10)
  const text = await imageTextRead(`${input}[0]`, "%@", mask, options)
  if (!text.success) return text
  const box = geometryParse(text.data)
  if (!box.success) return box
  if (box.data.width === 0 || box.data.height === 0) return createResultError(op, `${input} has no visible pixels`)
  return box
}
