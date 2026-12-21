/** Turns a spawn exception into readable detail, flagging a missing executable. */
export function magickSpawnErrorDetail(error: unknown, bin: string): string {
  const detail = error instanceof Error ? error.message : String(error)
  const code = (error as { code?: unknown } | null)?.code
  if (code === "ENOENT" || detail.includes("Executable not found")) return `ImageMagick \`${bin}\` not found on PATH`
  return detail
}
