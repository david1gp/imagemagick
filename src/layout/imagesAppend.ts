import { createResult, createResultError, type PromiseResult } from "@adaptive-ds/result"
import { magickRun } from "../magick/magickRun.js"
import type { ImagesAppendOptions } from "./ImagesAppendOptions.js"

/** Joins images side by side or stacked into one output. */
export async function imagesAppend(
  inputs: readonly string[],
  output: string,
  options: ImagesAppendOptions,
): PromiseResult<Uint8Array> {
  const op = "imagesAppend"
  if (inputs.length === 0) return createResultError(op, "no input images")
  const join = options.direction === "horizontal" ? "+append" : "-append"
  const args = [
    ...inputs,
    "-background",
    options.background ?? "none",
    "-gravity",
    options.gravity ?? "Center",
    join,
    "-gravity",
    "NorthWest",
    ...(options.steps ?? []).flat(),
    output,
  ]
  const run = await magickRun(op, args, options)
  if (!run.success) return run
  return createResult(run.data.stdout)
}
