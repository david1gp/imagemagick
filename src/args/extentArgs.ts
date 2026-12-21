import type { ExtentArgsOptions } from "./ExtentArgsOptions.js"

/** Pads or crops the canvas to an exact size around the gravity anchor (centre by default). */
export function extentArgs(options: ExtentArgsOptions): string[] {
  return [
    "-background",
    options.background ?? "none",
    "-gravity",
    options.gravity ?? "Center",
    "-extent",
    `${options.width}x${options.height}`,
    "-gravity",
    "NorthWest",
  ]
}
