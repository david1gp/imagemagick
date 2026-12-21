import { createResult, createResultError, type Result } from "@adaptive-ds/result"
import type { ImageSize } from "./ImageSize.js"

const sizePattern = /^(\d+)x(\d+)$/

/** Parses `WxH` (as printed by `-format %wx%h`) into a size. */
export function imageSizeParse(text: string): Result<ImageSize> {
  const op = "imageSizeParse"
  const match = sizePattern.exec(text.trim())
  if (!match) return createResultError(op, `not an image size: ${JSON.stringify(text)}`, text)
  return createResult({ width: Number(match[1]), height: Number(match[2]) })
}
