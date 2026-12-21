import { magickCommandFormat } from "./magickCommandFormat.js"

/** Uniform error text: caller op, quoted command, exit code and stderr. */
export function magickErrorMessage(
  op: string,
  args: readonly string[],
  bin: string,
  exitCode: number | null,
  detail: string,
): string {
  const code = exitCode === null ? "unavailable" : String(exitCode)
  return `${op}: ${magickCommandFormat(args, bin)}: exit code ${code}; stderr: ${detail.trim()}`
}
