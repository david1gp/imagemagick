/**
 * How `resizeArgs` treats the target box:
 * - `fit`: fit inside, keep aspect ratio (default)
 * - `shrink`: like fit, but only ever shrink (`>`)
 * - `enlarge`: like fit, but only ever enlarge (`<`)
 * - `exact`: force exact size, ignoring aspect ratio (`!`)
 * - `cover`: fill the box, overflowing one edge (`^`); pair with `extentArgs` to centre-crop
 */
export type ResizeMode = "fit" | "shrink" | "enlarge" | "exact" | "cover"
