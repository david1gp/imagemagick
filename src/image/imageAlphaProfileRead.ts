import { createResult, createResultError, type PromiseResult } from "@adaptive-ds/result"
import { alphaMaskArgs } from "../args/alphaMaskArgs.js"
import { magickRun } from "../magick/magickRun.js"
import type { ImageAlphaProfileReadOptions } from "./ImageAlphaProfileReadOptions.js"

/**
 * Coverage profile of visible pixels along one axis: each value is the 0..1 share of
 * opaque pixels in that column (or row). Useful for finding gaps between sprites.
 */
export async function imageAlphaProfileRead(
  input: string,
  options: ImageAlphaProfileReadOptions,
): PromiseResult<number[]> {
  const op = "imageAlphaProfileRead"
  const box = options.axis === "columns" ? `${options.samples}x1!` : `1x${options.samples}!`
  const mask = alphaMaskArgs(options.alphaThresholdPercent ?? 10)
  const args = [`${input}[0]`, ...mask, "-scale", box, "-depth", "16", "-endian", "MSB", "gray:-"]
  const run = await magickRun(op, args, options)
  if (!run.success) return run
  const bytes = run.data.stdout
  if (bytes.length !== options.samples * 2) {
    return createResultError(op, `expected ${options.samples * 2} bytes, got ${bytes.length}`)
  }
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  const profile = Array.from({ length: options.samples }, (_, index) => view.getUint16(index * 2) / 65535)
  return createResult(profile)
}
