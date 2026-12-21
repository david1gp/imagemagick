import { mkdtempSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

/** Fresh per-run temp directory (inside the user's $TMPDIR) for generated fixture images. */
export function fixtureDirCreate(): string {
  return mkdtempSync(join(tmpdir(), "adaptive-ds-imagemagick-"))
}
