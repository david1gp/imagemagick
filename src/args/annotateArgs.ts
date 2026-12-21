import type { AnnotateArgsOptions } from "./AnnotateArgsOptions.js"

/** Writes text onto the image at an offset relative to the gravity anchor. */
export function annotateArgs(options: AnnotateArgsOptions): string[] {
  const font = options.font ? ["-font", options.font] : []
  const size = options.pointsize === undefined ? [] : ["-pointsize", String(options.pointsize)]
  const stroke = options.stroke ? ["-stroke", options.stroke] : ["-stroke", "none"]
  const offset = `+${options.x ?? 0}+${options.y ?? 0}`
  return [
    ...font,
    ...size,
    "-gravity",
    options.gravity ?? "NorthWest",
    "-fill",
    options.fill ?? "black",
    ...stroke,
    "-annotate",
    offset,
    options.text,
    "-gravity",
    "NorthWest",
  ]
}
