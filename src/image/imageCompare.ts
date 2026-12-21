import { createResult, createResultError, type PromiseResult } from "@adaptive-ds/result"
import { magickRun } from "../magick/magickRun.js"
import type { ImageCompareOptions } from "./ImageCompareOptions.js"
import type { ImageComparison } from "./ImageComparison.js"

/** Compares two images of equal size; differing images are a successful result with `equal: false`. */
export async function imageCompare(
  a: string,
  b: string,
  options: ImageCompareOptions = {},
): PromiseResult<ImageComparison> {
  const op = "imageCompare"
  const fuzz = options.fuzzPercent === undefined ? [] : ["-fuzz", `${options.fuzzPercent}%`]
  const args = ["compare", "-metric", options.metric ?? "AE", ...fuzz, a, b, options.diffPath ?? "null:"]
  const run = await magickRun(op, args, { ...options, acceptExitCodes: [1] })
  if (!run.success) return run
  const distortion = Number.parseFloat(run.data.stderr.trim())
  if (Number.isNaN(distortion)) return createResultError(op, "cannot parse compare metric", run.data.stderr)
  return createResult({ distortion, equal: run.data.exitCode === 0 })
}
