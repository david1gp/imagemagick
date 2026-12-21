import { createResult, type PromiseResult } from "@adaptive-ds/result"
import type { MagickOptions } from "../magick/MagickOptions.js"
import { magickRun } from "../magick/magickRun.js"

/** Runs `magick <input> <args> -format <format> info:` and returns the printed text. */
export async function imageTextRead(
  input: string,
  format: string,
  args: readonly string[] = [],
  options: MagickOptions = {},
): PromiseResult<string> {
  const op = "imageTextRead"
  const run = await magickRun(op, [input, ...args, "-format", format, "info:"], options)
  if (!run.success) return run
  return createResult(new TextDecoder().decode(run.data.stdout))
}
