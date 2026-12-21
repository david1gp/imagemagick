/**
 * Stretches the alpha channel so alpha below `blackPercent` becomes fully transparent
 * (`-channel A -level 8%,100% +channel`); cleans faint halos around cut-outs.
 */
export function alphaLevelArgs(blackPercent: number, whitePercent: number = 100): string[] {
  return ["-channel", "A", "-level", `${blackPercent}%,${whitePercent}%`, "+channel"]
}
