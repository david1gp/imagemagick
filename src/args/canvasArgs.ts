/** Starts a new solid canvas, e.g. `canvasArgs(64, 64)` → `-size 64x64 xc:none`. */
export function canvasArgs(width: number, height: number, color: string = "none"): string[] {
  return ["-size", `${width}x${height}`, `xc:${color}`]
}
