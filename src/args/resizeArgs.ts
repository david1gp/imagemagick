import type { ResizeArgsOptions } from "./ResizeArgsOptions.js"
import type { ResizeMode } from "./ResizeMode.js"

const modeFlag: Record<ResizeMode, string> = { fit: "", shrink: ">", enlarge: "<", exact: "!", cover: "^" }

/** `-resize` arguments, e.g. `{ width: 256, mode: "shrink" }` → `-resize 256x>`. */
export function resizeArgs(options: ResizeArgsOptions): string[] {
  const box = `${options.width ?? ""}x${options.height ?? ""}${modeFlag[options.mode ?? "fit"]}`
  const filter = options.filter ? ["-filter", options.filter] : []
  return [...filter, "-resize", box]
}
