/** Shell-readable command line, each argument quoted so spaces and empty arguments are unambiguous. */
export function magickCommandFormat(args: readonly string[], bin: string = "magick"): string {
  return [bin, ...args.map((arg) => JSON.stringify(arg))].join(" ")
}
