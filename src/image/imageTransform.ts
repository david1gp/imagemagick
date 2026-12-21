import { createResult, type PromiseResult } from "@adaptive-ds/result"
import type { MagickOptions } from "../magick/MagickOptions.js"
import { magickRun } from "../magick/magickRun.js"

/**
 * Reads `input`, applies argument steps in order and writes `output`; the format follows
 * the output extension (`png:-` writes to stdout). Returns stdout bytes (empty for files).
 *
 * ```ts
 * await imageTransform("in.png", "out.webp", [trimArgs(), resizeArgs({ width: 256, mode: "shrink" }), encodeArgs({ quality: 90 })])
 * ```
 */
export async function imageTransform(
  input: string,
  output: string,
  steps: readonly (readonly string[])[],
  options: MagickOptions = {},
): PromiseResult<Uint8Array> {
  const op = "imageTransform"
  const run = await magickRun(op, [input, ...steps.flat(), output], options)
  if (!run.success) return run
  return createResult(run.data.stdout)
}
