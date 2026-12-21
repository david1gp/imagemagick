/** Adds a solid border of `size` pixels on every side. */
export function borderArgs(size: number, color: string = "none"): string[] {
  return ["-bordercolor", color, "-border", String(size)]
}
