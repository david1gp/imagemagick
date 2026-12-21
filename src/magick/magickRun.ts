import { createResult, createResultError, type PromiseResult } from "@adaptive-ds/result"
import type { MagickOptions } from "./MagickOptions.js"
import type { MagickOutput } from "./MagickOutput.js"
import { magickErrorMessage } from "./magickErrorMessage.js"
import { magickSpawnErrorDetail } from "./magickSpawnErrorDetail.js"
import { magickTimeoutMsDefault } from "./magickTimeoutMsDefault.js"

/**
 * Runs `magick <args>` with Bun.spawn, capturing binary stdout and text stderr.
 * `op` names the calling operation and is used as the error's `op`.
 */
export async function magickRun(
  op: string,
  args: readonly string[],
  options: MagickOptions = {},
): PromiseResult<MagickOutput> {
  const bin = options.bin ?? "magick"
  let proc: ReturnType<typeof Bun.spawn<"pipe" | "ignore", "pipe", "pipe">>
  try {
    proc = Bun.spawn([bin, ...args], {
      cwd: options.cwd,
      stdin: options.stdin ? "pipe" : "ignore",
      stdout: "pipe",
      stderr: "pipe",
    })
  } catch (error) {
    return createResultError(op, magickErrorMessage(op, args, bin, null, magickSpawnErrorDetail(error, bin)))
  }
  if (options.stdin && proc.stdin) {
    proc.stdin.write(options.stdin)
    proc.stdin.end()
  }
  let timedOut = false
  const timer = setTimeout(() => {
    timedOut = true
    proc.kill()
  }, options.timeoutMs ?? magickTimeoutMsDefault)
  try {
    const [stdout, stderr, exitCode] = await Promise.all([
      new Response(proc.stdout).arrayBuffer(),
      new Response(proc.stderr).text(),
      proc.exited,
    ])
    if (timedOut) return createResultError(op, magickErrorMessage(op, args, bin, exitCode, `(timed out) ${stderr}`))
    if (exitCode !== 0 && !options.acceptExitCodes?.includes(exitCode)) {
      return createResultError(op, magickErrorMessage(op, args, bin, exitCode, stderr))
    }
    return createResult({ stdout: new Uint8Array(stdout), stderr, exitCode })
  } catch (error) {
    return createResultError(op, magickErrorMessage(op, args, bin, null, magickSpawnErrorDetail(error, bin)))
  } finally {
    clearTimeout(timer)
  }
}
