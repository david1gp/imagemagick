/** Captured output of one `magick` invocation. */
export type MagickOutput = {
  /** Raw stdout bytes; decode with `TextDecoder` for text formats. */
  stdout: Uint8Array
  stderr: string
  exitCode: number
}
