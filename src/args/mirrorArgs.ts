/** Mirrors the image: `horizontal` swaps left/right (`-flop`), `vertical` swaps top/bottom (`-flip`). */
export function mirrorArgs(direction: "horizontal" | "vertical"): string[] {
  return [direction === "horizontal" ? "-flop" : "-flip"]
}
