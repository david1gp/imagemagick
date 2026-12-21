/** Zeroes alpha below `threshold` (0..1) while keeping other alpha values untouched. */
export function alphaThresholdArgs(threshold: number): string[] {
  return ["-alpha", "set", "-channel", "A", "-fx", `a<${threshold}?0:a`, "+channel"]
}
