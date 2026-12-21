import { createResult, createResultError, type PromiseResult } from "@adaptive-ds/result"
import { magickRun } from "../magick/magickRun.js"
import type { GifWriteOptions } from "./GifWriteOptions.js"

/** Assembles frames (paths or globs like `frames/f*.png`) into an animated GIF. */
export async function gifWrite(
  frames: readonly string[],
  output: string,
  options: GifWriteOptions = {},
): PromiseResult<true> {
  const op = "gifWrite"
  if (frames.length === 0) return createResultError(op, "no frames")
  const optimize = options.optimize === false ? [] : ["-fuzz", `${options.fuzzPercent ?? 3}%`, "-layers", "Optimize"]
  const args = [
    "-delay",
    String(options.delayCentiseconds ?? 10),
    "-loop",
    String(options.loop ?? 0),
    "-dispose",
    "Background",
    ...frames,
    ...(options.steps ?? []).flat(),
    ...optimize,
    output,
  ]
  const run = await magickRun(op, args, options)
  if (!run.success) return run
  return createResult(true)
}
