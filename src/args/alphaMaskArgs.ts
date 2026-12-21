/** Replaces the image by its binary alpha mask (`-alpha extract -threshold N%`). */
export function alphaMaskArgs(thresholdPercent: number): string[] {
  return ["-alpha", "extract", "-threshold", `${thresholdPercent}%`]
}
