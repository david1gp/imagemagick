import { createResult, createResultError, type Result } from "@adaptive-ds/result"
import type { MagickOptions } from "./MagickOptions.js"
import type { MagickOutput } from "./MagickOutput.js"
import { magickErrorMessage } from "./magickErrorMessage.js"
import { magickSpawnErrorDetail } from "./magickSpawnErrorDetail.js"
import { magickTimeoutMsDefault } from "./magickTimeoutMsDefault.js"

/** Synchronous counterpart of `magickRun`, built on Bun.spawnSync. */
export function magickRunSync(op: string, args: readonly string[], options: MagickOptions = {}): Result<MagickOutput> {
  const bin = options.bin ?? "magick"
  let proc: ReturnType<typeof Bun.spawnSync>
  try {
    proc = Bun.spawnSync([bin, ...args], {
      cwd: options.cwd,
      stdin: options.stdin,
      stdout: "pipe",
      stderr: "pipe",
      timeout: options.timeoutMs ?? magickTimeoutMsDefault,
    })
  } catch (error) {
    return createResultError(op, magickErrorMessage(op, args, bin, null, magickSpawnErrorDetail(error, bin)))
  }
  const stderr = proc.stderr?.toString() ?? ""
  if (proc.exitedDueToTimeout) {
    return createResultError(op, magickErrorMessage(op, args, bin, proc.exitCode, `(timed out) ${stderr}`))
  }
  const exitCode = proc.exitCode
  if (exitCode === null) return createResultError(op, magickErrorMessage(op, args, bin, null, `(killed) ${stderr}`))
  if (exitCode !== 0 && !options.acceptExitCodes?.includes(exitCode)) {
    return createResultError(op, magickErrorMessage(op, args, bin, exitCode, stderr))
  }
  return createResult({ stdout: new Uint8Array(proc.stdout ?? new Uint8Array()), stderr, exitCode })
}
