#!/usr/bin/env node
/* Fabrique les logos PNG (fond transparent) à partir du logo néon public/images/logo.jpg.
   node scripts/make-logo.mjs
   → public/images/logo.png        emblème + « LUCIDEV » (sans le cadre jaune)
   → public/images/logo-icon.png   emblème seul, carré (nav, favicon)
   → public/favicon.png            emblème 64 px
   Le fond sombre est retiré en gardant la lumière du néon : alpha = intensité au-dessus du fond. */

import sharp from "sharp"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const src = resolve(root, "public/images/logo.jpg")

const cut = async (box, out, size) => {
  const { data, info } = await sharp(src).extract(box).raw().toBuffer({ resolveWithObject: true })
  const px = Buffer.alloc(info.width * info.height * 4)
  // niveau du fond (brun très sombre) : le 20e percentile de la luminosité max
  const mx = []
  for (let i = 0; i < data.length; i += 3) mx.push(Math.max(data[i], data[i + 1], data[i + 2]))
  const bg = [...mx].sort((a, b) => a - b)[Math.floor(mx.length * 0.6)] + 18
  for (let p = 0, i = 0; i < data.length; i += 3, p += 4) {
    const m = Math.max(data[i], data[i + 1], data[i + 2])
    const a = Math.min(1, Math.max(0, (m - bg) / (200 - bg)))
    const k = a > 0 ? 255 / Math.max(m, 1) : 0 // couleur pleine, la transparence fait le dégradé du halo
    px[p] = Math.min(255, data[i] * k)
    px[p + 1] = Math.min(255, data[i + 1] * k)
    px[p + 2] = Math.min(255, data[i + 2] * k)
    px[p + 3] = Math.round(Math.pow(a, 0.8) * 255)
  }
  let img = sharp(px, { raw: { width: info.width, height: info.height, channels: 4 } }).trim({ threshold: 4 })
  if (size) img = img.resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 }, kernel: "lanczos3" })
  await img.png({ compressionLevel: 9 }).toFile(out)
  console.log("Logo créé :", out)
}

await cut({ left: 262, top: 306, width: 506, height: 362 }, resolve(root, "public/images/logo.png"))
await cut({ left: 395, top: 290, width: 270, height: 260 }, resolve(root, "public/images/logo-icon.png"), 256)
await cut({ left: 395, top: 290, width: 270, height: 260 }, resolve(root, "public/favicon.png"), 64)
