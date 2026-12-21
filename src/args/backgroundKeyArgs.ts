import type { BackgroundKeyArgsOptions } from "./BackgroundKeyArgsOptions.js"
/** Makes a solid background transparent by flood-filling from seed points. */
export function backgroundKeyArgs(options: BackgroundKeyArgsOptions): string[] {
  const draws = options.points.flatMap((point) => ["-draw", `color ${point.x},${point.y} floodfill`])
  return [
    "-background",
    options.flattenColor ?? "white",
    "-alpha",
    "remove",
    "-alpha",
    "off",
    "-alpha",
    "set",
    "-fuzz",
    `${options.fuzzPercent}%`,
    "-fill",
    "none",
    ...draws,
  ]
}
