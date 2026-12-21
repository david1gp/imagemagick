/** Composites transparency onto a solid colour and drops the alpha channel. */
export function flattenArgs(background: string): string[] {
  return ["-background", background, "-alpha", "remove", "-alpha", "off"]
}
