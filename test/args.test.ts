import { describe, expect, test } from "bun:test"
import {
  annotateArgs,
  cropArgs,
  drawArgs,
  encodeArgs,
  extentArgs,
  geometryFormat,
  geometryParse,
  imageSizeParse,
  magickCommandFormat,
  resizeArgs,
  trimArgs,
} from "../src/index.js"

describe("argument builders", () => {
  test("resize modes map to ImageMagick geometry flags", () => {
    expect(resizeArgs({ width: 256, mode: "shrink" })).toEqual(["-resize", "256x>"])
    expect(resizeArgs({ width: 64, height: 64, mode: "exact", filter: "Lanczos" })).toEqual([
      "-filter",
      "Lanczos",
      "-resize",
      "64x64!",
    ])
    expect(resizeArgs({ width: 800, height: 400, mode: "cover" })).toEqual(["-resize", "800x400^"])
  })

  test("crop writes a geometry with signed offsets and resets the page", () => {
    expect(cropArgs({ width: 10, height: 20, x: 3, y: -4 })).toEqual(["-crop", "10x20+3-4", "+repage"])
  })

  test("trim and extent default to a transparent background", () => {
    expect(trimArgs({ fuzzPercent: 5 })).toEqual(["-background", "none", "-fuzz", "5%", "-trim", "+repage"])
    expect(extentArgs({ width: 32, height: 32 })).toContain("32x32")
  })

  test("encode options only emit requested flags", () => {
    expect(encodeArgs()).toEqual([])
    expect(encodeArgs({ quality: 90, webpAlphaQuality: 100, strip: true })).toEqual([
      "-strip",
      "-quality",
      "90",
      "-define",
      "webp:alpha-quality=100",
    ])
  })

  test("draw and annotate keep text and shapes as single arguments", () => {
    const draw = drawArgs([{ kind: "circle", cx: 10, cy: 10, radius: 5 }], { fill: "red" })
    expect(draw).toContain("circle 10,10 10,15")
    expect(annotateArgs({ text: "hello world", x: 2, y: 3 })).toContain("hello world")
  })
})

describe("geometry text", () => {
  test("geometry round-trips through format and parse", () => {
    const geometry = { width: 12, height: 7, x: 0, y: -3 }
    const parsed = geometryParse(geometryFormat(geometry))
    expect(parsed.success && parsed.data).toEqual(geometry)
  })

  test("unparseable text is an error result, not an exception", () => {
    expect(geometryParse("garbage").success).toBe(false)
    expect(imageSizeParse("12x").success).toBe(false)
  })

  test("command format quotes every argument so spaces stay visible", () => {
    expect(magickCommandFormat(["a b.png", ""])).toBe('magick "a b.png" ""')
  })
})
