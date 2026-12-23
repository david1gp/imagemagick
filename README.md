# @adaptive-ds/imagemagick

[![npm](https://img.shields.io/npm/v/@adaptive-ds/imagemagick)](https://www.npmjs.com/package/@adaptive-ds/imagemagick)
[![license](https://img.shields.io/github/license/david1gp/imagemagick)](./LICENSE)

A **Result-based Bun wrapper for the ImageMagick 7 CLI**. It covers the image chores that keep getting rewritten in
every project: sprite trimming, bounding boxes, raw pixel reads, WebP export, contact sheets, GIFs and favicons. Each
is written once, typed and tested.

- **Never throws.** Every fallible call returns a `Result` from `@adaptive-ds/result`. A missing `magick`, a non-zero
  exit, a timeout or unparseable output all come back as `{ success: false, op, errorMessage }`. The error message
  includes the quoted command and stderr.
- **Composable.** Argument builders (`trimArgs`, `resizeArgs`, `extentArgs`, …) are pure functions that return
  `string[]`. Chain any number of them into a single `magick` process.
- **Typed readers.** Readers return parsed data instead of text: size, alpha bounding box, batched footprints,
  RGBA pixels, alpha coverage profiles, fx values and image comparisons.
- **Bun-native.** Uses `Bun.spawn` / `Bun.spawnSync` and pipes binary stdin and stdout (`png:-`, `rgba:-`).
- **Thin.** Only your installed `magick` binary is required: no native addons, no WASM.

## Contents

- [Requirements](#requirements)
- [Install](#install)
- [Quick start](#quick-start)
- [Argument builders](#argument-builders)
- [Readers](#readers)
- [Writers](#writers)
- [Low-level runner](#low-level-runner)
- [Errors](#errors)
- [Development](#development)

## Requirements

- [Bun](https://bun.sh) ≥ 1.2
- [ImageMagick 7](https://imagemagick.org/script/download.php) with `magick` on `PATH`. Use `magickVersionRead()` to
  check it.

## Install

```sh
bun add @adaptive-ds/imagemagick @adaptive-ds/result
```

`@adaptive-ds/result` is a peer dependency.

## Quick start

Trim a sprite, clean its alpha halo, pad it to a square and export it as WebP, all in one `magick` call:

```ts
import { alphaLevelArgs, encodeArgs, extentArgs, imageTransform, resizeArgs, trimArgs } from "@adaptive-ds/imagemagick"

const written = await imageTransform("ship.png", "ship.webp", [
  trimArgs(),
  alphaLevelArgs(8),
  resizeArgs({ width: 256, height: 256, mode: "shrink" }),
  extentArgs({ width: 256, height: 256 }),
  encodeArgs({ quality: 90, webpAlphaQuality: 100 }),
])
if (!written.success) console.error(written.errorMessage) // imageTransform: magick "ship.png" … exit code 1; stderr: …
```

Read where the visible pixels are:

```ts
import { imageBboxRead } from "@adaptive-ds/imagemagick"

const box = await imageBboxRead("ship.png", { alphaThresholdPercent: 10 })
if (box.success) console.log(box.data) // { width: 180, height: 96, x: 38, y: 80 }
```

## Argument builders

Pure functions that return `string[]`. Pass them as `steps` to `imageTransform`, `imagesAppend` or `gifWrite`, or
spread them into your own `magickRun` call.

| Builder                                              | Produces                                                                            |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `resizeArgs({ width, height, mode, filter })`        | `-resize` with `fit`, `shrink` (`>`), `enlarge` (`<`), `exact` (`!`), `cover` (`^`) |
| `cropArgs({ width, height, x, y })`                  | `-crop WxH+X+Y +repage`                                                             |
| `cropGravityArgs({ width, height, percent })`        | gravity-anchored crop, e.g. the centre 25 %                                         |
| `trimArgs({ background, fuzzPercent })`              | `-trim +repage` against transparent or a given colour                               |
| `extentArgs({ width, height, background, gravity })` | pad or cut to an exact canvas                                                       |
| `borderArgs(size, color)`                            | solid border                                                                        |
| `flattenArgs(color)`                                 | composite alpha onto a colour and drop the alpha channel                            |
| `alphaLevelArgs(black, white)`                       | stretch alpha to remove faint halos                                                 |
| `alphaThresholdArgs(t)`                              | zero alpha below `t` (0..1)                                                         |
| `alphaMaskArgs(percent)`                             | binary alpha mask                                                                   |
| `backgroundKeyArgs({ points, fuzzPercent })`         | flood-fill a solid background to transparent                                        |
| `mirrorArgs("horizontal" \| "vertical")`             | `-flop` / `-flip`                                                                   |
| `compositeArgs({ overlay, x, y, gravity })`          | layer another image on top                                                          |
| `drawArgs(shapes, { stroke, fill })`                 | lines, rectangles, circles, ellipses, polygons                                      |
| `annotateArgs({ text, x, y, font, pointsize })`      | text labels                                                                         |
| `canvasArgs(width, height, color)`                   | new solid canvas (`-size WxH xc:color`)                                             |
| `encodeArgs({ quality, webpAlphaQuality, strip })`   | encoder options; the format follows the output extension                            |

## Readers

| Function                                                | Returns                                                                           |
| ------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `imageSizeRead(path)`                                   | `{ width, height }`                                                               |
| `imageBboxRead(path, { alphaThresholdPercent })`        | bounding box of visible pixels; an error result if fully transparent              |
| `imageFootprintsRead(paths)`                            | size and bounding box for many images in **one** process                          |
| `imageRgbaRead(path)`                                   | `{ width, height, data: Uint8Array }` of raw 8-bit RGBA                           |
| `imageAlphaProfileRead(path, { axis, samples })`        | 0..1 alpha coverage per column or row; use it to find gaps between sprites        |
| `imageFxRead(path, expression, preArgs)`                | any `%[fx:…]` value as a number, e.g. mean alpha                                  |
| `imageCompare(a, b, { metric, fuzzPercent, diffPath })` | `{ distortion, normalized, equal }`; differing images are a success, not an error |
| `imageTextRead(path, format, args)`                     | raw `-format … info:` text for anything else                                      |

> `distortion` is ImageMagick's raw metric value. For `AE`, ImageMagick 7.1.1 counts differing pixels, while 7.1.2+
> averages the differences across channels. Use `equal` to check for a match, or compare `normalized` (0..1, 7.1.2+).

## Writers

```ts
import {
  cropArgs,
  flattenArgs,
  gifWrite,
  icoWrite,
  imagesAppend,
  montageWrite,
  resizeArgs,
} from "@adaptive-ds/imagemagick"

await imagesAppend(["left.png", "right.png"], "pair.png", { direction: "horizontal" })

await montageWrite(
  [
    { path: "a.png", label: "Alpha" },
    { path: null, label: "missing" },
  ],
  "sheet.png",
  { columns: 4, cellWidth: 256, cellHeight: 256, background: "#111", fill: "white" },
)

await gifWrite(["frames/f*.png"], "fx.gif", {
  delayCentiseconds: 4,
  steps: [
    cropArgs({ width: 400, height: 300, x: 0, y: 0 }),
    resizeArgs({ width: 320, mode: "shrink" }),
    flattenArgs("black"),
  ],
})

await icoWrite("logo.png", "favicon.ico", [16, 32, 48])
```

For one-off pipelines, `imageTransform(input, output, steps)` and `imageTransformSync(...)` run any chain of builders.
Write to `png:-` to get the encoded bytes back.

## Low-level runner

```ts
import { magickRun, magickRunSync } from "@adaptive-ds/imagemagick"

const out = await magickRun("myOp", ["in.png", "-alpha", "extract", "pgm:-"], {
  stdin: undefined, // Uint8Array piped to stdin (for `png:-` inputs)
  acceptExitCodes: [], // extra exit codes counted as success, e.g. [1] for `compare`
  timeoutMs: 120_000,
  bin: "magick",
  cwd: process.cwd(),
})
if (out.success) out.data.stdout // Uint8Array; out.data.stderr: string; out.data.exitCode: number
```

## Errors

Every failure is a `ResultErr`:

```ts
{
  success: false,
  op: "imageTextRead", // the operation that actually failed
  errorMessage: 'imageTextRead: magick "missing.png[0]" "-alpha" "extract" … exit code 1; stderr: magick: unable to open image …',
}
```

Propagate errors with an early return: `if (!r.success) return r`.

## Development

```sh
bun install
bun run dev      # tests in watch mode
bun run test     # bun test (needs `magick` on PATH)
bun run format   # bun fmt
bun run lint     # bun lint
bun run build    # tsc → dist/
bun run release  # changelog (git-cliff), version bump, tag, GitHub release → npm publish via CI
```

Each export has its own subject-first file (`imageBboxRead.ts`, `resizeArgs.ts`). The files are grouped by context:
`magick/` (process), `args/` (builders), `geometry/`, `image/` (readers and transforms), `layout/` (append and
montage), `animation/` (GIF) and `icon/` (ICO).

## License

[MIT](./LICENSE) © David Siewert
