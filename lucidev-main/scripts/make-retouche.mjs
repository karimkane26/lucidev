#!/usr/bin/env node
/* Retouche « ciné » d'une photo non détourée (gros plan, portrait de trois quarts…).
   npm run make-retouche -- scripts/photo/karim-profil.jpg [nom]
   → public/images/<nom>.jpg     couleur : dominante jaune corrigée, peau chaude, ombres
                                  légèrement froides, reflets adoucis, fond assombri par vignette
   → public/images/<nom>-nb.jpg  noir et blanc contrasté (la peau ressort, le fond s'efface)
   Cadrage 4:5 (1080 x 1350), grain fin. */

import sharp from "sharp"
import { basename, dirname, extname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const input = process.argv[2]
if (!input) {
  console.error("Usage : npm run make-retouche -- ta-photo.jpg [nom-de-sortie]")
  process.exit(1)
}
const name = process.argv[3] || basename(input, extname(input))
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const OW = 1080
const OH = 1350

// cadrage 4:5 centré, on garde le haut (les cheveux)
const meta = await sharp(input).rotate().metadata()
let cw = meta.width
let ch = Math.round(cw * (OH / OW))
if (ch > meta.height) {
  ch = meta.height
  cw = Math.round(ch * (OW / OH))
}
const cl = Math.round((meta.width - cw) / 2)
const ct = Math.round((meta.height - ch) * 0.35)
const px = await sharp(input)
  .rotate()
  .extract({ left: cl, top: ct, width: cw, height: ch })
  .resize(OW, OH, { kernel: "lanczos3" })
  .removeAlpha()
  .raw()
  .toBuffer()

// balance des blancs : on neutralise la moyenne des tons clairs (le mur beige)
let sr = 0, sg = 0, sb = 0, n = 0
for (let i = 0; i < px.length; i += 3) {
  const l = (px[i] + px[i + 1] + px[i + 2]) / 3
  if (l > 140 && l < 235) { sr += px[i]; sg += px[i + 1]; sb += px[i + 2]; n++ }
}
const avg = (sr + sg + sb) / (3 * Math.max(1, n))
// correction partielle : on garde un peu de chaleur
const wb = [0.75 + 0.25 * (avg / (sr / n)), 0.75 + 0.25 * (avg / (sg / n)), 0.75 + 0.25 * (avg / (sb / n))]

const smooth = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t) }
// courbe : noirs profonds, tons moyens doux, hautes lumières compressées (reflets du front)
const tone = (x) => {
  x = Math.pow(x, 1.12) // tons moyens un peu plus denses
  const s = x < 0.5 ? 0.5 * Math.pow(2 * x, 1.25) : 1 - 0.5 * Math.pow(2 * (1 - x), 1.15)
  return s > 0.86 ? 0.86 + (s - 0.86) * 0.7 : s
}
// vignette centrée sur le visage, plus forte côté gauche et en haut (là où il n'y a que le mur)
const vig = (x, y) => {
  const fx = x / OW - 0.72
  const dx = fx / (fx < 0 ? 0.55 : 0.9)
  const dy = (y / OH - 0.6) / (y / OH < 0.6 ? 0.7 : 1)
  return 1 - 0.72 * smooth(0.3, 1.1, Math.hypot(dx, dy))
}

const color = Buffer.alloc(OW * OH * 3)
const mono = Buffer.alloc(OW * OH * 3)
let seed = 11
for (let y = 0; y < OH; y++)
  for (let x = 0; x < OW; x++) {
    const i = (y * OW + x) * 3
    let r = Math.min(1, (px[i] / 255) * wb[0])
    let g = Math.min(1, (px[i + 1] / 255) * wb[1])
    let b = Math.min(1, (px[i + 2] / 255) * wb[2])
    const v = vig(x, y)
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
    // couleur : courbe par canal, ombres un peu bleutées, lumières légèrement chaudes
    const sh = 1 - smooth(0, 0.45, lum)
    const hi = smooth(0.55, 1, lum)
    r = tone(r) * (1 + 0.04 * hi - 0.03 * sh)
    g = tone(g) * (1 + 0.01 * sh)
    b = tone(b) * (1 - 0.05 * hi + 0.06 * sh)
    // saturation un peu réduite (peau moins orange)
    const l2 = 0.2126 * r + 0.7152 * g + 0.0722 * b
    r = l2 + (r - l2) * 0.96
    g = l2 + (g - l2) * 0.96
    b = l2 + (b - l2) * 0.96
    // noir et blanc : mélange équilibré pour garder la profondeur de la peau
    const m = tone(Math.min(1, 0.34 * (px[i] / 255) + 0.52 * (px[i + 1] / 255) + 0.14 * (px[i + 2] / 255)))
    seed = (seed * 1103515245 + 12345) & 0x7fffffff
    const grain = (((seed >> 8) % 9) - 4) / 255
    for (let c = 0; c < 3; c++) {
      color[i + c] = Math.round(Math.min(1, Math.max(0, [r, g, b][c] * v + grain)) * 255)
      mono[i + c] = Math.round(Math.min(1, Math.max(0, Math.pow(m, 1.3) * v * (c === 2 ? 0.99 : 1) + grain)) * 255)
    }
  }

for (const [buf, file] of [[color, `${name}.jpg`], [mono, `${name}-nb.jpg`]]) {
  const out = resolve(root, "public/images", file)
  await sharp(buf, { raw: { width: OW, height: OH, channels: 3 } })
    .sharpen({ sigma: 0.7, m1: 0.5, m2: 1 })
    .jpeg({ quality: 90, mozjpeg: true, chromaSubsampling: "4:4:4" })
    .toFile(out)
  console.log("Photo retouchée :", out)
}
