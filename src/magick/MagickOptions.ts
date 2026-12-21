/** Options shared by the async and sync ImageMagick runners. */
export type MagickOptions = {
  /** Bytes written to `magick`'s stdin, e.g. for `png:-` inputs. */
  stdin?: Uint8Array
  /** Exit codes treated as success in addition to zero (`compare` exits 1 for differing images). */
  acceptExitCodes?: readonly number[]
  /** Kill the process after this many milliseconds. Defaults to 120 000. */
  timeoutMs?: number
  /** Executable to run. Defaults to `magick` (ImageMagick 7). */
  bin?: string
  /** Working directory for relative paths. */
  cwd?: string
}
