import { createResult, createResultError, type PromiseResult } from "@adaptive-ds/result"
import { magickRun } from "../magick/magickRun.js"
import type { ImageCompareOptions } from "./ImageCompareOptions.js"
import type { ImageComparison } from "./ImageComparison.js"

/** `60` (IM 7.1.1) or `30 (0.0375)` (IM 7.1.2+). */
const metricPattern = /^([-+\d.eE]+|inf|nan)(?:\s+\(([-+\d.eE]+)\))?/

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
  const match = metricPattern.exec(run.data.stderr.trim())
  if (!match) return createResultError(op, "cannot parse compare metric", run.data.stderr)
  const normalized = match[2] === undefined ? null : Number(match[2])
  return createResult({ distortion: Number(match[1]), normalized, equal: run.data.exitCode === 0 })
}
