import { createResult, createResultError, type PromiseResult } from "@adaptive-ds/result"
import type { MagickOptions } from "../magick/MagickOptions.js"
import { imageTextRead } from "./imageTextRead.js"

/**
 * Evaluates an fx expression on the (optionally pre-processed) first frame,
 * e.g. `imageFxRead("a.png", "mean", ["-alpha", "extract"])` → mean alpha 0..1.
 */
export async function imageFxRead(
  input: string,
  expression: string,
  args: readonly string[] = [],
  options: MagickOptions = {},
): PromiseResult<number> {
  const op = "imageFxRead"
  const text = await imageTextRead(`${input}[0]`, `%[fx:${expression}]`, args, options)
  if (!text.success) return text
  const value = Number(text.data.trim())
  if (!Number.isFinite(value)) return createResultError(op, `fx ${expression} is not a number`, text.data)
  return createResult(value)
}
