#!/usr/bin/env node
/* Fabrique une photo portrait retouchée à partir de ta photo détourée (PNG transparent).
   npm run make-portrait -- scripts/photo/karim-detoure.png [nom]
   → public/images/<nom>.jpg (fond sombre, couleurs du site)        nom par défaut : karim-portrait
   → public/images/<nom>-clair.jpg (fond studio clair)
   Cadrage tête + épaules en 4:5 ; si la tête touche un bord de la photo (gros plan),
   on garde le cadrage d'origine.
   Par défaut : rendu NATUREL (couleurs et lumière de la photo d'origine, fond studio neutre).
   Avec --retouche : exposition ajustée, contraste, contour lumineux, fond aux couleurs du site. */

import sharp from "sharp"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const args = process.argv.slice(2)
const retouche = args.includes("--retouche")
const [input, outName] = args.filter((a) => !a.startsWith("--"))
if (!input) {
  console.error("Usage : npm run make-portrait -- ta-photo-detouree.png")
  process.exit(1)
}
const name = outName || "karim-portrait"
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const OW = 1080
const OH = 1350

// 1. silhouette : haut de la tête et centre du visage
const { data: raw, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
const w0 = info.width
const h0 = info.height
let topY = -1
for (let y = 0; y < h0 && topY < 0; y++)
  for (let x = 0; x < w0; x++) if (raw[(y * w0 + x) * 4 + 3] > 127) { topY = y; break }
// largeur de la tête : on mesure la ligne la plus large dans les 250 px sous le sommet
let sx = 0, n = 0, headW = 0
for (let y = topY; y < Math.min(h0, topY + h0 * 0.2); y++) {
  let l = -1, r = -1
  for (let x = 0; x < w0; x++) if (raw[(y * w0 + x) * 4 + 3] > 127) { if (l < 0) l = x; r = x }
  if (l >= 0) { sx += (l + r) / 2; n++; headW = Math.max(headW, r - l) }
}
const cx = sx / Math.max(1, n)

// gros plan ? la tête touche le bord gauche ou droit de la photo
let touches = 0
for (let y = topY; y < Math.min(h0, topY + h0 * 0.4); y++)
  if (raw[(y * w0) * 4 + 3] > 127 || raw[(y * w0 + w0 - 1) * 4 + 3] > 127) touches++
const closeUp = touches > h0 * 0.05

// 2. cadrage 4:5 : la tête occupe ~40 % de la largeur, le sommet à 12 % du haut ;
//    en gros plan on garde toute la largeur de la photo (sinon le visage coupé flotterait dans le vide)
let cropW, cropH, left, top
if (closeUp) {
  cropW = w0
  cropH = Math.round(cropW * (OH / OW))
  if (cropH > h0) { cropH = h0; cropW = Math.round(cropH * (OW / OH)) }
  left = Math.round((w0 - cropW) / 2)
  top = Math.round(Math.min(h0 - cropH, Math.max(0, topY - cropH * 0.06)))
} else {
  cropW = Math.round(headW / 0.4)
  cropH = Math.round(cropW * (OH / OW))
  left = Math.round(cx - cropW / 2)
  top = Math.round(topY - cropH * 0.12)
}
const ex = { left: Math.max(0, left), top: Math.max(0, top) }
ex.width = Math.min(w0, left + cropW) - ex.left
ex.height = Math.min(h0, top + cropH) - ex.top
const k = OW / cropW
const pw = Math.round(ex.width * k)
const ph = Math.min(OH - Math.round((ex.top - top) * k), Math.round(ex.height * k))
const pos = { left: Math.round((ex.left - left) * k), top: Math.round((ex.top - top) * k) }

// 3. retouche du sujet : exposition ajustée (luminance médiane du sujet ramenée vers 0,42),
//    un peu de contraste et de netteté
const subjRaw = await sharp(input)
  .ensureAlpha()
  .extract(ex)
  .resize(pw, ph, { fit: "fill", kernel: "lanczos3" })
  .raw()
  .toBuffer()
const lums = []
for (let i = 0; i < pw * ph; i += 7)
  if (subjRaw[i * 4 + 3] > 200) lums.push((0.2126 * subjRaw[i * 4] + 0.7152 * subjRaw[i * 4 + 1] + 0.0722 * subjRaw[i * 4 + 2]) / 255)
lums.sort((a, b) => a - b)
const med = Math.min(0.9, Math.max(0.05, lums[Math.floor(lums.length / 2)] ?? 0.42))
const gam = Math.min(1.15, Math.max(0.72, Math.log(0.42) / Math.log(med)))
const curve = new Uint8Array(256)
for (let v = 0; v < 256; v++) {
  const x = v / 255
  const lifted = Math.pow(x, gam)
  const s = lifted + 0.08 * Math.sin(Math.PI * (lifted - 0.5)) * lifted // un peu de contraste
  // hautes lumières compressées : les reflets de la peau (front, nez) ne sont plus brûlés
  const knee = 0.72
  const c = s > knee ? knee + (1 - knee) * (1 - Math.exp(-(s - knee) / (1 - knee) * 1.3)) / (1 - Math.exp(-1.3)) * 0.92 : s
  curve[v] = retouche ? Math.round(Math.min(1, Math.max(0, c)) * 255) : v
}
for (let i = 0; i < pw * ph; i++) {
  const r = curve[subjRaw[i * 4]], g = curve[subjRaw[i * 4 + 1]], b = curve[subjRaw[i * 4 + 2]]
  subjRaw[i * 4] = r
  subjRaw[i * 4 + 1] = g
  subjRaw[i * 4 + 2] = retouche ? Math.min(255, Math.round(b * 1.02)) : b
}
const alpha = await sharp(subjRaw, { raw: { width: pw, height: ph, channels: 4 } }).extractChannel(3).blur(0.7).raw().toBuffer()
for (let i = 0; i < pw * ph; i++) subjRaw[i * 4 + 3] = alpha[i]
const subject = await sharp(subjRaw, { raw: { width: pw, height: ph, channels: 4 } })
  .modulate({ saturation: retouche ? 0.94 : 1 })
  .sharpen(retouche ? { sigma: 0.8, m1: 0.6, m2: 1.2 } : { sigma: 0.5, m1: 0.3, m2: 0.5 })
  .png()
  .toBuffer()

// silhouette pleine taille pour le contour lumineux
const sil = await sharp({ create: { width: OW, height: OH, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite([{ input: subject, ...pos }])
  .extractChannel(3)
  .raw()
  .toBuffer()
const glow = async (rgb, sigma, strength) => {
  const blurred = await sharp(sil, { raw: { width: OW, height: OH, channels: 1 } }).blur(sigma).raw().toBuffer()
  const out = Buffer.alloc(OW * OH * 4)
  for (let i = 0; i < OW * OH; i++) {
    out[i * 4] = rgb[0]
    out[i * 4 + 1] = rgb[1]
    out[i * 4 + 2] = rgb[2]
    out[i * 4 + 3] = Math.round(blurred[i] * strength)
  }
  return sharp(out, { raw: { width: OW, height: OH, channels: 4 } }).png().toBuffer()
}

const svg = (body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${OW}" height="${OH}">${body}</svg>`)

const natural = [
  {
    file: `${name}.jpg`,
    bg: svg(`<defs><radialGradient id="a" cx="55%" cy="35%" r="80%"><stop offset="0" stop-color="#4a4a4d"/><stop offset="1" stop-color="#232325"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#a)"/>`),
    glows: [],
    vignette: 0.18,
  },
  {
    file: `${name}-clair.jpg`,
    bg: svg(`<defs><radialGradient id="a" cx="55%" cy="35%" r="80%"><stop offset="0" stop-color="#d9d7d3"/><stop offset="1" stop-color="#aeaba6"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#a)"/>`),
    glows: [],
    vignette: 0.12,
  },
]

const retouched = [
  {
    file: `${name}.jpg`,
    bg: svg(`<defs>
      <radialGradient id="a" cx="50%" cy="34%" r="70%"><stop offset="0" stop-color="#3a374a"/><stop offset=".55" stop-color="#1b1a23"/><stop offset="1" stop-color="#0b0b0e"/></radialGradient>
      <radialGradient id="b" cx="85%" cy="12%" r="45%"><stop offset="0" stop-color="#d6c6fb" stop-opacity=".16"/><stop offset="1" stop-color="#d6c6fb" stop-opacity="0"/></radialGradient>
      <radialGradient id="c" cx="10%" cy="92%" r="50%"><stop offset="0" stop-color="#e3ea8c" stop-opacity=".10"/><stop offset="1" stop-color="#e3ea8c" stop-opacity="0"/></radialGradient>
    </defs><rect width="100%" height="100%" fill="url(#a)"/><rect width="100%" height="100%" fill="url(#b)"/><rect width="100%" height="100%" fill="url(#c)"/>`),
    glows: [[[214, 198, 251], 45, 0.45], [[214, 198, 251], 8, 0.3]],
    vignette: 0.55,
  },
  {
    file: `${name}-clair.jpg`,
    bg: svg(`<defs>
      <radialGradient id="a" cx="50%" cy="32%" r="75%"><stop offset="0" stop-color="#f4f2ee"/><stop offset=".6" stop-color="#dcd9d3"/><stop offset="1" stop-color="#b9b5ae"/></radialGradient>
    </defs><rect width="100%" height="100%" fill="url(#a)"/>`),
    glows: [[[255, 255, 255], 40, 0.5]],
    vignette: 0.25,
  },
]

for (const v of retouche ? retouched : natural) {
  const layers = []
  for (const [rgb, sigma, strength] of v.glows) layers.push({ input: await glow(rgb, sigma, strength) })
  layers.push({ input: subject, ...pos })
  layers.push({
    input: svg(`<defs><radialGradient id="v" cx="50%" cy="42%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${v.vignette}"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#v)"/>`),
  })
  const out = resolve(root, "public/images", v.file)
  // grain très fin : évite les bandes dans les dégradés du fond
  const flat = await sharp(v.bg).composite(layers).removeAlpha().raw().toBuffer()
  let seed = 7
  for (let i = 0; i < flat.length; i += 3) {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff
    const d = ((seed >> 8) % 7) - 3
    for (let c = 0; c < 3; c++) flat[i + c] = Math.min(255, Math.max(0, flat[i + c] + d))
  }
  await sharp(flat, { raw: { width: OW, height: OH, channels: 3 } }).jpeg({ quality: 90, mozjpeg: true, chromaSubsampling: "4:4:4" }).toFile(out)
  console.log("Portrait créé :", out, closeUp ? "(gros plan, cadrage d'origine)" : "", retouche ? `retouche (gamma ${gam.toFixed(2)})` : "naturel")
}
