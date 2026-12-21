import { afterAll, beforeAll, describe, expect, test } from "bun:test"
import { rmSync } from "node:fs"
import { join } from "node:path"
import {
  alphaLevelArgs,
  canvasArgs,
  drawArgs,
  encodeArgs,
  extentArgs,
  flattenArgs,
  gifWrite,
  icoWrite,
  imageAlphaProfileRead,
  imageBboxRead,
  imageCompare,
  imageFootprintsRead,
  imageFxRead,
  imageRgbaRead,
  imagesAppend,
  imageSizeRead,
  imageTransform,
  imageTransformSync,
  magickRunSync,
  montageWrite,
  trimArgs,
} from "../src/index.js"
import { fixtureDirCreate } from "./fixtureDirCreate.js"

let dir = ""
/** 40x20 transparent canvas with an opaque red 10x6 block at x=5, y=4. */
let sprite = ""
/** 8x8 fully transparent canvas. */
let empty = ""

beforeAll(() => {
  dir = fixtureDirCreate()
  sprite = join(dir, "sprite.png")
  empty = join(dir, "empty.png")
  const shapes = drawArgs([{ kind: "rectangle", x1: 5, y1: 4, x2: 14, y2: 9 }], { fill: "red" })
  expect(magickRunSync("fixture", [...canvasArgs(40, 20), ...shapes, sprite]).success).toBe(true)
  expect(magickRunSync("fixture", [...canvasArgs(8, 8), empty]).success).toBe(true)
})

afterAll(() => rmSync(dir, { recursive: true, force: true }))

describe("reading images", () => {
  test("size is read as width and height", async () => {
    const size = await imageSizeRead(sprite)
    expect(size.success && size.data).toEqual({ width: 40, height: 20 })
  })

  test("bounding box covers exactly the visible block", async () => {
    const box = await imageBboxRead(sprite)
    expect(box.success && box.data).toEqual({ width: 10, height: 6, x: 5, y: 4 })
  })

  test("a fully transparent image has no bounding box", async () => {
    expect((await imageBboxRead(empty)).success).toBe(false)
  })

  test("footprints of many images are read in one call, empty ones with bbox null", async () => {
    const footprints = await imageFootprintsRead([sprite, empty])
    expect(footprints.success && footprints.data.map((footprint) => footprint.bbox)).toEqual([
      { width: 10, height: 6, x: 5, y: 4 },
      null,
    ])
  })

  test("RGBA pixels are decoded with the expected length and colours", async () => {
    const rgba = await imageRgbaRead(sprite)
    expect(rgba.success).toBe(true)
    if (!rgba.success) return
    expect(rgba.data.data.length).toBe(40 * 20 * 4)
    const inside = (4 * 40 + 5) * 4
    expect([...rgba.data.data.slice(inside, inside + 4)]).toEqual([255, 0, 0, 255])
    expect(rgba.data.data[3]).toBe(0)
  })

  test("column profile marks only the block's columns as covered", async () => {
    const profile = await imageAlphaProfileRead(sprite, { axis: "columns", samples: 40 })
    expect(profile.success).toBe(true)
    if (!profile.success) return
    const covered = profile.data.flatMap((value, index) => (value > 0 ? [index] : []))
    expect(covered).toEqual([5, 6, 7, 8, 9, 10, 11, 12, 13, 14])
  })

  test("fx expressions return numbers, e.g. the share of opaque pixels", async () => {
    const mean = await imageFxRead(sprite, "mean", ["-alpha", "extract"])
    expect(mean.success && mean.data).toBeCloseTo(60 / 800, 4)
  })

  test("comparing reports equal images as equal and differing images with a positive distortion", async () => {
    const same = await imageCompare(sprite, sprite)
    expect(same.success && same.data.equal && same.data.distortion).toBe(0)
    const blank = join(dir, "blank.png")
    magickRunSync("fixture", [...canvasArgs(40, 20), blank])
    const different = await imageCompare(sprite, blank)
    expect(different.success && different.data.equal).toBe(false)
    expect(different.success && different.data.distortion).toBeGreaterThan(0)
  })
})

describe("writing images", () => {
  test("transform chains trim, pad and webp encode into one output", async () => {
    const out = join(dir, "trimmed.webp")
    const steps = [trimArgs(), alphaLevelArgs(8), extentArgs({ width: 16, height: 16 }), encodeArgs({ quality: 90 })]
    expect((await imageTransform(sprite, out, steps)).success).toBe(true)
    const box = await imageBboxRead(out)
    expect(box.success && box.data).toEqual({ width: 10, height: 6, x: 3, y: 5 })
  })

  test("transform to png:- returns the encoded bytes, also synchronously", () => {
    const bytes = imageTransformSync(sprite, "png:-", [flattenArgs("white")])
    expect(bytes.success && [...bytes.data.slice(1, 4)]).toEqual([0x50, 0x4e, 0x47])
  })

  test("append joins images horizontally", async () => {
    const out = join(dir, "row.png")
    expect((await imagesAppend([sprite, sprite], out, { direction: "horizontal" })).success).toBe(true)
    const size = await imageSizeRead(out)
    expect(size.success && size.data).toEqual({ width: 80, height: 20 })
  })

  test("montage builds a contact sheet including empty placeholders", async () => {
    const out = join(dir, "sheet.png")
    const tiles = [
      { path: sprite, label: "sprite" },
      { path: null, label: "missing" },
    ]
    const sheet = await montageWrite(tiles, out, { columns: 2, cellWidth: 40, cellHeight: 20, gap: 0 })
    expect(sheet.success ? "" : sheet.errorMessage).toBe("")
    const size = await imageSizeRead(out)
    expect(size.success && size.data.width).toBe(80)
  })

  test("gif animation contains one frame per input", async () => {
    const out = join(dir, "anim.gif")
    expect(
      (
        await gifWrite([sprite, empty, sprite], out, {
          optimize: false,
          steps: [extentArgs({ width: 40, height: 20 })],
        })
      ).success,
    ).toBe(true)
    const frames = magickRunSync("frames", [out, "-format", "%n\n", "info:"])
    expect(frames.success && new TextDecoder().decode(frames.data.stdout).trim().split("\n")[0]).toBe("3")
  })

  test("ico contains every requested size", async () => {
    const out = join(dir, "favicon.ico")
    expect((await icoWrite(sprite, out, [16, 32])).success).toBe(true)
    const sizes = magickRunSync("sizes", [out, "-format", "%wx%h\n", "info:"])
    expect(sizes.success && new TextDecoder().decode(sizes.data.stdout).trim().split("\n")).toEqual(["16x16", "32x32"])
  })
})
