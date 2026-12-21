import { createResult, createResultError, type PromiseResult } from "@adaptive-ds/result"
import { alphaMaskArgs } from "../args/alphaMaskArgs.js"
import { geometryParse } from "../geometry/geometryParse.js"
import { magickRun } from "../magick/magickRun.js"
import type { ImageBboxReadOptions } from "./ImageBboxReadOptions.js"
import type { ImageFootprint } from "./ImageFootprint.js"

/** Size and visible bounding box of many images in a single `magick` process. */
export async function imageFootprintsRead(
  inputs: readonly string[],
  options: ImageBboxReadOptions = {},
): PromiseResult<ImageFootprint[]> {
  const op = "imageFootprintsRead"
  if (inputs.length === 0) return createResult([])
  const mask = alphaMaskArgs(options.alphaThresholdPercent ?? 10)
  const args = [...inputs.map((input) => `${input}[0]`), ...mask, "-format", "%w|%h|%@\n", "info:"]
  const run = await magickRun(op, args, options)
  if (!run.success) return run
  const lines = new TextDecoder().decode(run.data.stdout).trim().split("\n")
  if (lines.length !== inputs.length) {
    return createResultError(op, `expected ${inputs.length} lines, got ${lines.length}`, lines.join("\n"))
  }
  const footprints: ImageFootprint[] = []
  for (const [index, line] of lines.entries()) {
    const [width, height, box] = line.split("|")
    const parsed = geometryParse(box ?? "")
    if (!parsed.success) return parsed
    const empty = parsed.data.width === 0 || parsed.data.height === 0
    footprints.push({
      path: inputs[index] ?? "",
      width: Number(width),
      height: Number(height),
      bbox: empty ? null : parsed.data,
    })
  }
  return createResult(footprints)
}
