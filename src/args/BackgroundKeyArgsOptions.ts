export type BackgroundKeyArgsOptions = {
  /** Seed points for the flood fill; usually the four corners. */
  points: readonly { x: number; y: number }[]
  /** Colour distance tolerance in percent. */
  fuzzPercent: number
  /** Colour used to flatten existing transparency before keying; defaults to white. */
  flattenColor?: string
}
