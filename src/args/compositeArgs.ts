import type { CompositeArgsOptions } from "./CompositeArgsOptions.js"

/** Layers another image onto the current one (`( overlay ... ) -geometry +x+y -composite`). */
export function compositeArgs(options: CompositeArgsOptions): string[] {
  return [
    "(",
    options.overlay,
    ...(options.overlayArgs ?? []),
    ")",
    "-gravity",
    options.gravity ?? "NorthWest",
    "-geometry",
    `+${options.x ?? 0}+${options.y ?? 0}`,
    "-compose",
    options.compose ?? "Over",
    "-composite",
    "-gravity",
    "NorthWest",
  ]
}
