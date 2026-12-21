import type { EncodeArgsOptions } from "./EncodeArgsOptions.js"

/** Encoder arguments; place them right before the output path. */
export function encodeArgs(options: EncodeArgsOptions = {}): string[] {
  const args: string[] = []
  if (options.strip) args.push("-strip")
  if (options.quality !== undefined) args.push("-quality", String(options.quality))
  if (options.webpAlphaQuality !== undefined) args.push("-define", `webp:alpha-quality=${options.webpAlphaQuality}`)
  if (options.webpLossless) args.push("-define", "webp:lossless=true")
  return args
}
