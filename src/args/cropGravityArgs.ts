import type { CropGravityArgsOptions } from "./CropGravityArgsOptions.js"

/** Crops a box anchored by gravity, e.g. the centre 25% of an image. */
export function cropGravityArgs(options: CropGravityArgsOptions): string[] {
  const unit = options.percent ? "%" : ""
  const box = `${options.width}${unit}x${options.height}${unit}+0+0`
  return ["-gravity", options.gravity ?? "Center", "-crop", box, "+repage", "-gravity", "NorthWest"]
}
