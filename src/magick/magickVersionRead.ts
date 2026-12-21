import { createResult, createResultError, type PromiseResult } from "@adaptive-ds/result"
import type { MagickOptions } from "./MagickOptions.js"
import type { MagickVersion } from "./MagickVersion.js"
import { magickRun } from "./magickRun.js"

const versionPattern = /ImageMagick (\d+)\.(\d+)\.(\d+)(-\d+)?\s+(Q\d+)/

/** Reads the installed ImageMagick version; fails if `magick` is missing or not IM7+. */
export async function magickVersionRead(options: MagickOptions = {}): PromiseResult<MagickVersion> {
  const op = "magickVersionRead"
  const run = await magickRun(op, ["-version"], options)
  if (!run.success) return run
  const text = new TextDecoder().decode(run.data.stdout)
  const match = versionPattern.exec(text)
  if (!match) return createResultError(op, "cannot parse `magick -version`", text)
  const [, major, minor, patch, build, quantum] = match
  const version = `${major}.${minor}.${patch}${build ?? ""}`
  if (Number(major) < 7) return createResultError(op, `ImageMagick 7+ required, found ${version}`)
  return createResult({
    version,
    major: Number(major),
    minor: Number(minor),
    patch: Number(patch),
    quantum: quantum ?? "",
  })
}
