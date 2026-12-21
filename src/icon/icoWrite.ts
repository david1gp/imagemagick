import { createResult, createResultError, type PromiseResult } from "@adaptive-ds/result"
import type { MagickOptions } from "../magick/MagickOptions.js"
import { magickRun } from "../magick/magickRun.js"
import { icoSizesDefault } from "./icoSizesDefault.js"

/** Writes a multi-resolution `.ico` (favicon) from one square source image. */
export async function icoWrite(
  input: string,
  output: string,
  sizes: readonly number[] = icoSizesDefault,
  options: MagickOptions = {},
): PromiseResult<true> {
  const op = "icoWrite"
  if (sizes.length === 0) return createResultError(op, "no icon sizes")
  const layers = sizes.flatMap((size) => ["(", "-clone", "0", "-filter", "Lanczos", "-resize", `${size}x${size}!`, ")"])
  const run = await magickRun(op, [input, "-background", "none", ...layers, "-delete", "0", "-strip", output], options)
  if (!run.success) return run
  return createResult(true)
}
