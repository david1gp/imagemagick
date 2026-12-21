import { createResult, createResultError, type PromiseResult } from "@adaptive-ds/result"
import { magickRun } from "../magick/magickRun.js"
import type { MontageTile } from "./MontageTile.js"
import type { MontageWriteOptions } from "./MontageWriteOptions.js"

/** Builds a labelled contact sheet (`magick montage`). */
export async function montageWrite(
  tiles: readonly MontageTile[],
  output: string,
  options: MontageWriteOptions,
): PromiseResult<Uint8Array> {
  const op = "montageWrite"
  if (tiles.length === 0) return createResultError(op, "no montage tiles")
  const gap = options.gap ?? 4
  const font = options.font ? ["-font", options.font] : []
  const tileArgs = tiles.flatMap((tile) => [
    "-label",
    tile.label ?? "",
    ...(tile.path ? [tile.path] : ["-size", "4x4", "xc:none"]),
  ])
  const args = [
    "montage",
    "-background",
    options.background ?? "none",
    "-fill",
    options.fill ?? "black",
    "-pointsize",
    String(options.pointsize ?? 12),
    ...font,
    "-tile",
    `${options.columns}x`,
    "-geometry",
    `${options.cellWidth}x${options.cellHeight}>+${gap}+${gap}`,
    ...tileArgs,
    output,
  ]
  const run = await magickRun(op, args, options)
  if (!run.success) return run
  return createResult(run.data.stdout)
}
