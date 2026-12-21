import { createResult, type Result } from "@adaptive-ds/result"
import type { MagickOptions } from "../magick/MagickOptions.js"
import { magickRunSync } from "../magick/magickRunSync.js"

/** Synchronous counterpart of `imageTransform`. */
export function imageTransformSync(
  input: string,
  output: string,
  steps: readonly (readonly string[])[],
  options: MagickOptions = {},
): Result<Uint8Array> {
  const op = "imageTransformSync"
  const run = magickRunSync(op, [input, ...steps.flat(), output], options)
  if (!run.success) return run
  return createResult(run.data.stdout)
}
