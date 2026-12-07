#!/usr/bin/env node
/* Fabrique public/point-bust/head.webp (le buste en points) à partir de TA photo.

   1. Prends une photo de face, tête + épaules, bien éclairée.
   2. Retire le fond (remove.bg, ou « Supprimer l'arrière-plan » dans Canva) et exporte en PNG transparent.
   3. npm run make-head -- chemin/vers/ta-photo.png   (ajoute --sculpture pour l'ancien ombrage calculé)
   4. Relance npm run dev : le site utilise automatiquement ton buste.

   Le template lit l'image ainsi : rouge = profondeur, vert = ombrage, alpha = masque.
   Le rendu imite le buste du template : portrait vertical, la tête remplit l'image (cou et
   naissance des épaules en bas), relief bombé dans les deux sens, ombrage « sculpture »
   calculé à partir du relief (lumière en haut à droite) + les détails de la photo. */

import sharp from "sharp"
import { mkdirSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const args = process.argv.slice(2)
// par défaut : ombrage = la photo telle quelle (noir et blanc, netteté d'origine, sans flou)
// --sculpture : ancien rendu (lumière calculée sur le relief + détails adoucis)
const sculpture = args.includes("--sculpture")
const [input, outArg] = args.filter((a) => !a.startsWith("--"))
if (!input) {
  console.error("Usage : npm run make-head -- ta-photo-detouree.png")
  process.exit(1)
}
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const output = outArg || resolve(root, "public/point-bust/head.webp")

// image de sortie verticale, mêmes proportions que le buste du template (520 x 640)
const W = 832
const H = 1024
const N = W * H

// 1. lecture + masque
const src = sharp(input).ensureAlpha()
const meta = await src.metadata()
const { data: raw, info } = await src.raw().toBuffer({ resolveWithObject: true })
const w0 = info.width
const h0 = info.height
let minX = w0, minY = h0, maxX = 0, maxY = 0, opaque = 0
for (let y = 0; y < h0; y++)
  for (let x = 0; x < w0; x++)
    if (raw[(y * w0 + x) * 4 + 3] > 127) {
      opaque++
      if (x < minX) minX = x
      if (x > maxX) maxX = x
      if (y < minY) minY = y
      if (y > maxY) maxY = y
    }
if (!opaque || opaque > w0 * h0 * 0.97) {
  console.error("La photo doit avoir un fond transparent (PNG détouré). Retire d'abord l'arrière-plan.")
  process.exit(1)
}

// 2. cadrage : on cherche le cou (la ligne la plus étroite sous la tête)
const rowW = (y) => {
  let l = -1, r = -1
  for (let x = minX; x <= maxX; x++) if (raw[(y * w0 + x) * 4 + 3] > 127) { if (l < 0) l = x; r = x }
  return l < 0 ? 0 : r - l + 1
}
const full = maxY - minY + 1
let neckY = -1
{
  let wideY = minY, wide = 0
  for (let y = minY; y < minY + full * 0.3; y++) { const v = rowW(y); if (v > wide) { wide = v; wideY = y } }
  let neck = Infinity
  for (let y = wideY; y < minY + full * 0.5; y++) { const v = rowW(y); if (v < neck) { neck = v; neckY = y } }
  if (!(neckY > 0 && neck < wide * 0.85 && neckY - minY > 10)) neckY = -1
}
// sans cou détecté, on suppose que la tête fait ~40 % de la silhouette
const headH = neckY > 0 ? neckY - minY : full * 0.4
// centre de la tête (moyenne des pixels du masque au-dessus du cou)
let sx = 0, n = 0
for (let y = minY; y < minY + headH; y++)
  for (let x = minX; x <= maxX; x++)
    if (raw[(y * w0 + x) * 4 + 3] > 127) {
      sx += x
      n++
    }
const headCx = sx / Math.max(1, n)

// haut du crâne à 10 % du haut, cou à 76 % : le bas montre le cou et le début des épaules
const top = H * 0.1
const scale = (H * 0.66) / headH
const x0 = headCx - W / 2 / scale
const y0 = minY - top / scale
const ex0 = Math.max(0, Math.round(x0))
const ey0 = Math.max(0, Math.round(y0))
const ex1 = Math.min(w0, Math.round(x0 + W / scale))
const ey1 = Math.min(h0, Math.round(y0 + H / scale))
const pl = Math.max(0, Math.round((ex0 - x0) * scale))
const pt = Math.max(0, Math.round((ey0 - y0) * scale))
const pw = Math.min(W - pl, Math.round((ex1 - ex0) * scale))
const ph = Math.min(H - pt, Math.round((ey1 - ey0) * scale))
const placed = await sharp(input)
  .ensureAlpha()
  .extract({ left: ex0, top: ey0, width: ex1 - ex0, height: ey1 - ey0 })
  .resize(pw, ph, { fit: "fill", kernel: "lanczos3" })
  .png()
  .toBuffer()
const fitted = await sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite([{ input: placed, left: pl, top: pt }])
  .raw()
  .toBuffer()

// ligne du cou dans l'image de sortie : au-dessus c'est le visage, en dessous les vêtements
const neckOut = top + headH * scale

const gray = (buf, sigma) => {
  let s = sharp(Buffer.from(buf), { raw: { width: W, height: H, channels: 1 } })
  if (sigma) s = s.blur(sigma)
  return s.extractChannel(0).raw().toBuffer()
}

// 3. luminance (contraste étiré sur le VISAGE, pour qu'il ressorte même sur peau foncée)
const lum = new Float32Array(N)
const mask = new Uint8Array(N)
const vals = []
for (let i = 0; i < N; i++) {
  mask[i] = fitted[i * 4 + 3] > 127 ? 1 : 0
  lum[i] = (0.2126 * fitted[i * 4] + 0.7152 * fitted[i * 4 + 1] + 0.0722 * fitted[i * 4 + 2]) / 255
  if (mask[i] && i % 3 === 0 && Math.floor(i / W) < neckOut) vals.push(lum[i])
}
vals.sort((a, b) => a - b)
const lo = vals[Math.floor(vals.length * 0.02)] ?? 0
const hi = vals[Math.floor(vals.length * 0.98)] ?? 1
const norm = (v) => Math.min(1, Math.max(0, (v - lo) / Math.max(0.02, hi - lo)))
const lumImg = Uint8Array.from(lum, (v) => Math.round(norm(v) * 255))
const relief = await gray(lumImg, 10)
// contraste local (CLAHE) : yeux, nez, bouche et barbe ressortent mieux en points
const local = await sharp(Buffer.from(lumImg), { raw: { width: W, height: H, channels: 1 } })
  .clahe({ width: 80, height: 80, maxSlope: 3 })
  .blur(0.8)
  .extractChannel(0)
  .raw()
  .toBuffer()
// forme de visage générique (nez, orbites, arcade, lèvres, menton) : une seule photo de face
// ne donne pas le profil, on le pose sur les proportions du visage.
// u, v en hauteurs de tête : v = 0 au sommet du crâne, v = 1 au cou ; u = 0 au milieu du visage.
// Repères : yeux FACE.eyeV, bout du nez FACE.noseV, bouche FACE.mouthV (à ajuster pour une autre photo).
const FACE = { dx: 0.022, eyeV: 0.56, eyeU: 0.153, noseV: 0.73, mouthV: 0.87, chinV: 0.97 }
const headPx = headH * scale
const g2 = (a, b) => Math.exp(-(a * a + b * b) / 2)
const ss = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t) }
const faceShape = (x, y) => {
  const u = (x - W / 2) / headPx - FACE.dx
  const v = (y - top) / headPx
  const grow = ss(FACE.eyeV - 0.04, FACE.noseV, v) * (1 - ss(FACE.noseV, FACE.noseV + 0.05, v))
  const noseW = 0.03 + 0.035 * ss(FACE.eyeV, FACE.noseV, v)
  let s = 0.27 * grow * Math.exp(-(u * u) / (2 * noseW * noseW))
  s -= 0.12 * (g2((u - FACE.eyeU) / 0.075, (v - FACE.eyeV) / 0.05) + g2((u + FACE.eyeU) / 0.075, (v - FACE.eyeV) / 0.05))
  s += 0.05 * g2(u / 0.26, (v - FACE.eyeV + 0.08) / 0.03)
  s += 0.045 * g2(u / 0.1, (v - FACE.mouthV) / 0.03)
  s += 0.045 * g2(u / 0.12, (v - FACE.chinV) / 0.045)
  return s
}

// flou gaussien en flottants (pas d'arrondi sur 8 bits, sinon l'ombrage fait des courbes de niveau) ;
// inMask : ne mélange que les pixels du masque (sinon le fond transparent compte pour 0)
const blurF = (src, sigma, inMask = true) => {
  const r = Math.ceil(sigma * 3)
  const k = Array.from({ length: 2 * r + 1 }, (_, j) => Math.exp(-((j - r) ** 2) / (2 * sigma * sigma)))
  const tmp = new Float32Array(N)
  const dst = new Float32Array(N)
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      let s = 0, w = 0
      for (let j = -r; j <= r; j++) {
        const xx = x + j
        if (xx < 0 || xx >= W) continue
        const m = inMask ? mask[y * W + xx] : 1
        s += src[y * W + xx] * k[j + r] * m
        w += k[j + r] * m
      }
      tmp[y * W + x] = w ? s / w : 0
    }
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      let s = 0, w = 0
      for (let j = -r; j <= r; j++) {
        const yy = y + j
        if (yy < 0 || yy >= H) continue
        const m = inMask ? mask[yy * W + x] : 1
        s += tmp[yy * W + x] * k[j + r] * m
        w += k[j + r] * m
      }
      dst[y * W + x] = w ? s / w : 0
    }
  return dst
}

// 4. profondeur : la silhouette est « gonflée » (masque flouté à deux échelles : la forme
//    générale, puis l'arrondi des bords), lisse dans toutes les directions, puis on ajoute
//    la forme du visage et un peu de relief tiré de la photo
const maskF = Float32Array.from(mask)
const big = blurF(maskF, W * 0.13, false)
const small = blurF(maskF, W * 0.025, false)
const inflate = (b) => Math.pow(Math.min(1, Math.max(0, 2 * b - 1)), 0.7)
const depthMap = new Float32Array(N)
for (let y = 0; y < H; y++) {
  // le visage porte tout le relief ; le cou et les épaules reculent derrière lui
  const face = y < neckOut ? 1 : Math.max(0, 1 - (y - neckOut) / (H * 0.08))
  const back = 0.16 * ss(neckOut - H * 0.02, neckOut + H * 0.12, y)
  for (let x = 0; x < W; x++) {
    const i = y * W + x
    if (!mask[i]) continue
    const dome = 0.72 * inflate(big[i]) + 0.28 * inflate(small[i])
    depthMap[i] = 0.04 + 0.66 * dome - back + (0.14 * (relief[i] / 255) * dome + (sculpture ? faceShape(x, y) : 0)) * face
  }
}
const depthF = blurF(depthMap, 2.5)
const depth = Float32Array.from(depthF, (v) => Math.min(1, Math.max(0, v)) * 255)

// luminance de la photo, pixel pour pixel (aucun flou) : contraste étiré sur toute la silhouette
const allVals = []
for (let i = 0; i < N; i += 3) if (mask[i]) allVals.push(lum[i])
allVals.sort((a, b) => a - b)
const plo = allVals[Math.floor(allVals.length * 0.01)] ?? 0
const phi = allVals[Math.floor(allVals.length * 0.995)] ?? 1
const photoLum = Float32Array.from(lum, (v) => Math.min(1, Math.max(0, (v - plo) / Math.max(0.02, phi - plo))))

// 5. ombrage « sculpture » : lumière venant d'en haut à droite sur les normales du relief,
//    mélangée aux détails de la photo
const lx = 0.45, ly = 0.5, lz = 0.74
const ll = Math.hypot(lx, ly, lz)
const slope = (1.05 / 255) * (H / 2) // pente monde par unité de profondeur et par pixel
const out = Buffer.alloc(N * 4)
for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++) {
    const i = y * W + x
    if (!mask[i]) continue
    const dl = x > 0 && mask[i - 1] ? depth[i - 1] : depth[i]
    const dr = x < W - 1 && mask[i + 1] ? depth[i + 1] : depth[i]
    const du = y > 0 && mask[i - W] ? depth[i - W] : depth[i]
    const dd = y < H - 1 && mask[i + W] ? depth[i + W] : depth[i]
    const nx = (-(dr - dl) / 2) * slope
    const ny = ((dd - du) / 2) * slope // y de l'image vers le bas, y du monde vers le haut
    const nl = Math.hypot(nx, ny, 1)
    const lambert = Math.max(0, (nx * lx + ny * ly + lz) / (nl * ll))
    // les vêtements sont atténués : c'est le visage qui doit attirer l'œil
    const body = Math.min(1, Math.max(0, (y - neckOut) / (H * 0.14)))
    const detail = 0.6 * (local[i] / 255) + 0.4 * norm(lum[i])
    const shade = sculpture
      ? (0.14 + 0.36 * Math.pow(lambert, 1.4) + 0.42 * detail) * (1 - 0.4 * body)
      : photoLum[i]
    out[i * 4] = Math.max(Math.round(depth[i]), 14)
    out[i * 4 + 1] = Math.round(Math.min(1, Math.max(0, shade)) * 255)
    out[i * 4 + 2] = 0
    out[i * 4 + 3] = 255
  }

mkdirSync(dirname(output), { recursive: true })
await sharp(out, { raw: { width: W, height: H, channels: 4 } }).webp({ lossless: true }).toFile(output)
console.log("Buste créé :", output, `(${meta.width}x${meta.height} → ${W}x${H})`)
