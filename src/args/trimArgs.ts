import type { TrimArgsOptions } from "./TrimArgsOptions.js"
/** Trims uniform borders and resets the virtual canvas. */
export function trimArgs(options: TrimArgsOptions = {}): string[] {
  const fuzz = options.fuzzPercent === undefined ? [] : ["-fuzz", `${options.fuzzPercent}%`]
  return ["-background", options.background ?? "none", ...fuzz, "-trim", "+repage"]
}
