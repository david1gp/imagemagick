import { describe, expect, test } from "bun:test"
import { magickRun, magickRunSync, magickVersionRead } from "../src/index.js"

const decoder = new TextDecoder()

describe("magick runners", () => {
  test("ImageMagick 7 is installed and its version is parsed", async () => {
    const version = await magickVersionRead()
    expect(version.success && version.data.major).toBeGreaterThanOrEqual(7)
  })

  test("binary stdout of one run can be piped as stdin into the next", async () => {
    const source = magickRunSync("source", ["-size", "3x2", "xc:red", "png:-"])
    expect(source.success).toBe(true)
    if (!source.success) return
    const size = await magickRun("read", ["png:-", "-format", "%wx%h", "info:"], { stdin: source.data.stdout })
    expect(size.success && decoder.decode(size.data.stdout)).toBe("3x2")
  })

  test("compare exit code 1 fails by default and succeeds when accepted", async () => {
    const args = ["compare", "-metric", "AE", "xc:red", "xc:blue", "null:"]
    expect((await magickRun("compare", args)).success).toBe(false)
    const accepted = magickRunSync("compare", args, { acceptExitCodes: [1] })
    expect(accepted.success && accepted.data.exitCode).toBe(1)
  })

  test("errors carry the caller op, quoted command, exit code and stderr", async () => {
    for (const result of [
      await magickRun("badAsync", ["/no/such/input.png", "null:"]),
      magickRunSync("badSync", ["/no/such/input.png", "null:"]),
    ]) {
      expect(result.success).toBe(false)
      if (result.success) continue
      expect(result.op).toMatch(/^bad/)
      expect(result.errorMessage).toContain('"/no/such/input.png"')
      expect(result.errorMessage).toContain("exit code 1")
      expect(result.errorMessage).toContain("stderr:")
    }
  })

  test("a missing executable is reported instead of thrown", async () => {
    const result = await magickRun("missing", ["-version"], { bin: "magick-does-not-exist" })
    expect(result.success === false && result.errorMessage).toContain("not found on PATH")
    const sync = magickRunSync("missing", ["-version"], { bin: "magick-does-not-exist" })
    expect(sync.success === false && sync.errorMessage).toContain("not found on PATH")
  })
})
