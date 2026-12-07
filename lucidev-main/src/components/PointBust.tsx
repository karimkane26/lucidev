"use client"

import * as React from "react"
import * as THREE from "three"
import { CardDeal, type DealCard } from "./ui/card-deal"
import { ExperienceFlow } from "./ui/experience-flow"

/* Portfolio de Abdoul Karim Kane (Lucidev), adapté du template Point Bust (MIT, Kedhareswer Naidu).
   Tout le texte à modifier est dans CONTENT juste en dessous : pas besoin de toucher au reste.

   Template d'origine — a one-page portfolio built around a bust made of ~60,000 points.
   The head turns to look at your pointer, and the points part around it like water. A giant
   pixel headline sits behind the bust and dithers away where the head crosses it.
   Scrolling drives one sticky stage:
     1. the headline blurs out and the screen pulls back into a dark frame on a pale page, while
        seven glass cards fly in from the camera (a brief composer types itself);
     2. the cards fly back past the camera, the frame opens up again and the camera dollies into
        an extreme close-up of the face on the left, with the Process section beside it;
     3. the head bursts into dust and re-forms on the right, beside the Build section.
   Scrolling back scrubs everything in reverse. The point cloud comes from one depth image
   (depth in red, shading in green, mask in alpha) served next to the two project pictures. */

/* Le buste (head.webp) est chargé depuis le site du template. Pour l'héberger toi-même,
   télécharge https://kedhar-components.pages.dev/point-bust-template/head.webp dans
   public/point-bust/ et remplace la ligne par : const BASE = "/point-bust/" */
const BASE = "https://kedhar-components.pages.dev/point-bust-template/"
/* Ton propre buste : lance `npm run make-head -- ta-photo.png` (voir scripts/make-head.mjs).
   Tant que public/point-bust/head.webp n'existe pas, le site prend celui du template. */
const LOCAL = "/point-bust/"

export type Project = { title: string; tag: string; image: string; link: string; stack: string[] }

/* ═══════════════════════════════ CONTENU DU SITE ═══════════════════════════════ */
export const CONTENT = {
  // Lettres, chiffres et , . ' ! ? - & seulement (pas d'accents). "\n" choisit la coupure.
  headline: "SALUT, JE\nSUIS KARIM",
  name: "Karim",
  fullName: "Abdoul Karim Kane",
  role: "Développeur Web & Mobile",
  email: "lucidev97@gmail.com",
  phone: "+221 77 162 78 21",
  phoneHref: "tel:+221771627821",
  location: "Médina Gounass, Dakar",
  city: "Dakar",
  timeZone: "Africa/Dakar",
  cv: "/cv/Abdoul Karim Kane cv.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/karimkane26" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/abdoul-karim-kane-516396209" },
    { label: "Twitter X", href: "https://x.com/Abdoulk82109408" },
    { label: "CodePen", href: "https://codepen.io/Abdoul-karim-Kane" },
  ],
  // Les deux premiers apparaissent sur les cartes photo de la scène « Réalisations ».
  projects: [
    { title: "API Sénégal", tag: "WordPress", image: "/images/apisenegal.jpg", link: "https://apisenegal.sn/", stack: ["WordPress", "E-commerce"] },
    { title: "Global Prime Partner", tag: "Corporate", image: "/images/globalprime.jpg", link: "https://globalprimepartner.fr/", stack: ["Corporate", "France"] },
    { title: "Daroul Houda Academy", tag: "React", image: "/images/daroulhouda.jpg", link: "https://www.daroulhoudaacademy.com/", stack: ["React", "Vite", "École en ligne"] },
    { title: "Application e-commerce fullstack", tag: "React", image: "/images/jayma.jpg", link: "https://ecommerce-frontend-tau-ten.vercel.app/", stack: ["API", "Express", "React"] },
    { title: "TaskMaster — Gestion de tâches", tag: "Next.js", image: "/images/taskmaster.jpg", link: "https://task-master-frontend-six.vercel.app/", stack: ["Next.js", "NestJS"] },
    { title: "Darou Khadim Trading — BTP", tag: "Corporate", image: "/images/daroukhadim.jpg", link: "https://daroukhadimtrading.com/", stack: ["BTP", "Corporate", "Web"] },
    { title: "Gestion de budget", tag: "JavaScript", image: "/images/budjet.jpg", link: "https://zingy-unicorn-2d95c9.netlify.app/", stack: ["JavaScript", "Vanilla"] },
  ] as Project[],
  // Le texte qui se tape tout seul dans la carte « composer ».
  typed: "Créer le site vitrine de ma boutique, en ligne avant vendredi.",
  experience: [
    { year: "2025", role: "Professeur PHP", org: "ICAGI — Institut Amadou Mahtar MBOW" },
    { year: "2024 – 25", role: "Professeur Développement Web", org: "IFES" },
    { year: "2024", role: "Assistant formateur Python", org: "FORCE-N, Guédiawaye" },
    { year: "2023", role: "Développeur web (stage)", org: "SANKOFA — Ecobank, Yoff" },
    { year: "2021", role: "Design graphique (stage)", org: "GRAPHLUX" },
    { year: "2021", role: "Technicien réseau (stage)", org: "INFOCOM, Almadies" },
  ],
  education: [
    { year: "2024", title: "Bootcamp JavaScript Fullstack", org: "Xarala Academy" },
    { year: "2019 – 22", title: "Licence Génie Informatique", org: "UNIPRO" },
  ],
  stack: ["React.js", "Next.js", "Node.js", "Express", "PHP", "WordPress", "MongoDB", "TailwindCSS", "Figma", "Django REST", "Git"],
  // Formulaire de contact (même endpoint Getform que l'ancien site)
  formAction: "https://getform.io/f/apjjewwa",
  skills: [
    { icon: "/images/react.svg", label: "React", desc: "Framework UI" },
    { icon: "/images/javascript.svg", label: "JavaScript", desc: "Interactivité" },
    { icon: "/images/nodejs.svg", label: "NodeJS", desc: "Serveur web" },
    { icon: "/images/expressjs.svg", label: "ExpressJS", desc: "Framework Node" },
    { icon: "/images/mongodb.svg", label: "MongoDB", desc: "Base de données" },
    { icon: "/images/tailwindcss.svg", label: "TailwindCSS", desc: "Styles utilitaires" },
    { icon: "/images/css3.svg", label: "CSS", desc: "Styles & animations" },
    { icon: "/images/figma.svg", label: "Figma", desc: "Design UI/UX" },
  ],
  stats: [
    { n: "7+", label: "Projets livrés" },
    { n: "2+", label: "Ans d'expérience" },
    { n: "3", label: "Certifications" },
  ],
}

export type PointBustTemplateProps = {
  /** Height of the sticky stage. A definite length, never a percentage. */
  height?: string
  /** Points in the bust on a 900 px tall stage. */
  points?: number
  assetBase?: string
  className?: string
  style?: React.CSSProperties
}

const TYPED = CONTENT.typed

const useIso = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect

// #region scenes
/* Pure scroll choreography, lifted out and run by tests/point-bust-template.test.mjs.
   u is the scroll position in stage heights; the track is TRACK stage heights tall. */

export const TRACK = 9

export function clamp01(x: number): number {
  return x < 0 ? 0 : x > 1 ? 1 : x
}

/** Progress of u through [a, b], eased in and out. */
export function seg(u: number, a: number, b: number): number {
  const t = clamp01((u - a) / (b - a))
  return t * t * (3 - 2 * t)
}

export type SceneState = {
  heroOut: number
  pull: number
  cards: number[]
  title: number
  dolly: number
  memory: number
  burst: number
  build: number
}

/** Everything the stage needs at scroll position u. */
export function scene(u: number): SceneState {
  const cards: number[] = []
  for (let i = 0; i < 7; i++) cards.push(seg(u, 0.9 + i * 0.07, 1.38 + i * 0.07) * (1 - seg(u, 2.3 + i * 0.035, 2.8 + i * 0.035)))
  return {
    heroOut: seg(u, 0.18, 0.7),
    pull: seg(u, 0.45, 1.15) * (1 - seg(u, 2.5, 3.1)),
    cards,
    title: seg(u, 0.85, 1.25) * (1 - seg(u, 2.25, 2.6)),
    dolly: seg(u, 2.65, 3.45),
    memory: clamp01((u - 3.05) / (5.55 - 3.05)),
    burst: clamp01((u - 5.3) / (6.25 - 5.3)),
    build: clamp01((u - 5.95) / (7.7 - 5.95)),
  }
}

/** Where a nav link sends the scroll, in stage heights. */
export const ANCHORS = { work: 1.95, process: 4.1, build: 7.8 } as const

/** A 4x4 ordered-dither threshold in [0, 1). */
export function bayer(x: number, y: number): number {
  const m = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
  return (m[(y & 3) * 4 + (x & 3)] + 0.5) / 16
}

/** Split a headline into balanced lines: an explicit "\n" wins, else break at the space nearest the middle. */
export function headLines(text: string, narrow: boolean): string[] {
  if (!narrow) return [text.replace(/\n/g, " ")]
  if (text.includes("\n")) return text.split("\n")
  const mid = text.length / 2
  let best = -1
  for (let i = 0; i < text.length; i++) if (text[i] === " " && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i
  return best < 0 ? [text] : [text.slice(0, best), text.slice(best + 1)]
}

/** Grid stride that leaves about `target` points out of `masked` lit pixels. */
export function stride(masked: number, target: number): number {
  return Math.max(1, Math.sqrt(masked / Math.max(1, target)))
}

/** Translate for a scrolling text pane. It enters from below and settles with its top in view, then reads
    through any overflow. The last pane rests there; the others then leave at the top. */
export function paneY(t: number, paneH: number, contentH: number, rest: boolean): number {
  const from = paneH * 0.92
  const settle = contentH <= paneH ? (paneH - contentH) / 2 : 0
  const end = contentH <= paneH ? settle : paneH - contentH
  const gone = -contentH - 24
  const ease = (x: number) => x * x * (3 - 2 * x)
  const inEnd = rest ? 0.45 : 0.32
  const readEnd = rest ? 1 : 0.72
  if (t <= inEnd) return from + (settle - from) * (1 - Math.pow(1 - t / inEnd, 3))
  if (t <= readEnd) return settle + (end - settle) * ease((t - inEnd) / (readEnd - inEnd))
  return end + (gone - end) * Math.pow((t - readEnd) / (1 - readEnd), 2)
}
// #endregion

type HeadPose = { x: number; y: number; z: number; yaw: number; far: number }

function poses(size: string): { hero: HeadPose; left: HeadPose; right: HeadPose } {
  if (size === "s")
    return {
      hero: { x: 0, y: -0.4, z: 9, yaw: 0, far: 1 },
      left: { x: 0, y: 0.5, z: 8, yaw: 0, far: 0.6 },
      right: { x: 0, y: 0.5, z: 8, yaw: 0, far: 0.6 },
    }
  // tête plus petite, jamais tournée de côté (sinon le relief étire la photo), toujours entière à l'écran
  return {
    hero: { x: 0, y: -0.2, z: 6.8, yaw: 0, far: 1 },
    left: { x: -1.05, y: 0, z: 4.8, yaw: 0, far: 0.4 },
    right: { x: 1.05, y: 0, z: 4.8, yaw: 0, far: 0.4 },
  }
}

const VERT =
  "uniform mat4 uA;uniform mat4 uB;uniform float uBurst;uniform float uIntro;uniform float uTime;uniform float uRipple;" +
  "uniform float uSize;uniform float uAspect;uniform vec2 uView;uniform vec2 uPtr;attribute vec3 aRand;attribute float aShade;" +
  "varying float vA;varying float vS;varying float vM;" +
  "void main(){vec3 p=position;vec3 a=(uA*vec4(p,1.)).xyz;vec3 b=(uB*vec4(p,1.)).xyz;" +
  // la tête glisse d'un bloc vers sa nouvelle place, sans se disperser en poussière
  "float t=smoothstep(0.,1.,uBurst);float k=0.;" +
  "vec3 mid=mix(a,b,.5);" +
  "vec3 w=mix(mix(a,mid,t),mix(mid,b,t),t);" +
  "w+=vec3(sin(uTime*.8+aRand.y*40.),cos(uTime*.7+aRand.z*40.),0.)*.06*k;" +
  "float intro=smoothstep(aRand.y*.55,.45+aRand.y*.55,uIntro);" +
  "w+=(aRand-.5)*vec3(1.6,1.6,3.)*(1.-intro);" +
  "vec4 mv=viewMatrix*vec4(w,1.);vec4 cp=projectionMatrix*mv;" +
  "vec2 nd=cp.xy/cp.w;vec2 dd=(nd-uPtr)*vec2(uAspect,1.);float d=length(dd);" +
  "float push=uRipple*exp(-d*d/.02)*(1.-k);float wave=1.+.45*sin(d*48.-uTime*6.5);" +
  "if(d>.0001){nd+=dd/d*vec2(1./uAspect,1.)*push*.075*wave;}" +
  "float pitch=uSize/-mv.z/.74;nd+=(aRand.zx-.5)*.35*pitch*(1.-smoothstep(1.5,2.4,pitch))/uView;" +
  "cp.xy=nd*cp.w;gl_Position=cp;" +
  "gl_PointSize=max(1.,pitch*mix(.86,.74,smoothstep(1.5,2.4,pitch))*(1.-.5*k));" +
  "vA=smoothstep(-1.,-.62,p.y)*intro*(1.-.45*k)*(1.-push*.55)*mix(.6,1.,smoothstep(1.5,2.4,pitch));vS=aShade;" +
  "vM=.5+.5*sin(uTime*.5+p.y*1.7+p.x*.9);}"

const FRAG =
  "uniform vec3 uC1;uniform vec3 uC2;varying float vA;varying float vS;varying float vM;" +
  "void main(){gl_FragColor=vec4(vec3(vS),vA);}" // vrais gris de la photo, sans teinte

type Cells = { cols: number; rows: number; on: Uint8Array }

// #region glyphs
/* A hand-drawn bitmap face for the headline: condensed capitals, one cell per stroke, ten rows tall
   (the comma drops one row below). An unknown character becomes a narrow gap. */
const GLYPHS: Record<string, string> = { "A": "..##../.#..#./.#..#./#....#/#....#/######/#....#/#....#/#....#/#....#", "B": "#####./#....#/#....#/#....#/#####./#....#/#....#/#....#/#....#/#####.", "C": ".####./#....#/#...../#...../#...../#...../#...../#...../#....#/.####.", "D": "####../#...#./#....#/#....#/#....#/#....#/#....#/#....#/#...#./####..", "E": "######/#...../#...../#...../#####./#...../#...../#...../#...../######", "F": "######/#...../#...../#...../#####./#...../#...../#...../#...../#.....", "G": ".####./#....#/#...../#...../#..###/#....#/#....#/#....#/#....#/.####.", "H": "#....#/#....#/#....#/#....#/######/#....#/#....#/#....#/#....#/#....#", "I": "#/#/#/#/#/#/#/#/#/#", "J": ".....#/.....#/.....#/.....#/.....#/.....#/.....#/#....#/#....#/.####.", "K": "#....#/#...#./#..#../#.#.../##..../##..../#.#.../#..#../#...#./#....#", "L": "#...../#...../#...../#...../#...../#...../#...../#...../#...../######", "M": "#....#/##..##/#.##.#/#.##.#/#....#/#....#/#....#/#....#/#....#/#....#", "N": "#....#/##...#/##...#/#.#..#/#.#..#/#..#.#/#..#.#/#...##/#...##/#....#", "O": ".####./#....#/#....#/#....#/#....#/#....#/#....#/#....#/#....#/.####.", "P": "#####./#....#/#....#/#....#/#####./#...../#...../#...../#...../#.....", "Q": ".####./#....#/#....#/#....#/#....#/#....#/#....#/#..#.#/#...#./.###.#", "R": "#####./#....#/#....#/#....#/#####./#.#.../#..#../#...#./#....#/#....#", "S": ".####./#....#/#...../#...../.####./.....#/.....#/.....#/#....#/.####.", "T": "#####/..#../..#../..#../..#../..#../..#../..#../..#../..#..", "U": "#....#/#....#/#....#/#....#/#....#/#....#/#....#/#....#/#....#/.####.", "V": "#....#/#....#/#....#/#....#/#....#/.#..#./.#..#./.#..#./..##../..##..", "W": "#....#/#....#/#....#/#....#/#....#/#.##.#/#.##.#/##..##/##..##/#....#", "X": "#....#/#....#/.#..#./.#..#./..##../..##../.#..#./.#..#./#....#/#....#", "Y": "#...#/#...#/.#.#./.#.#./..#../..#../..#../..#../..#../..#..", "Z": "######/.....#/....#./....#./...#../..#.../.#..../.#..../#...../######", "0": ".####./#....#/#...##/#..#.#/#..#.#/#.#..#/#.#..#/##...#/#....#/.####.", "1": ".#./##./.#./.#./.#./.#./.#./.#./.#./###", "2": ".####./#....#/.....#/.....#/....#./...#../..#.../.#..../#...../######", "3": ".####./#....#/.....#/.....#/..###./.....#/.....#/.....#/#....#/.####.", "4": "....#./...##./..#.#./.#..#./#...#./######/....#./....#./....#./....#.", "5": "######/#...../#...../#####./.....#/.....#/.....#/.....#/#....#/.####.", "6": ".####./#...../#...../#####./#....#/#....#/#....#/#....#/#....#/.####.", "7": "######/.....#/....#./....#./...#../...#../..#.../..#.../..#.../..#...", "8": ".####./#....#/#....#/#....#/.####./#....#/#....#/#....#/#....#/.####.", "9": ".####./#....#/#....#/#....#/#....#/.#####/.....#/.....#/.....#/.####.", ",": "../../../../../../../../.#/.#/#.", ".": "./././././././././#", "'": "#/#/#", "!": "#/#/#/#/#/#/#/./#/#", "?": ".####./#....#/.....#/....#./...#../..#.../..#.../....../..#.../..#...", "-": "..../..../..../..../..../####", "&": ".##.../#..#../#..#../.##.../.##..#/#..#.#/#...#./#...#./#..#.#/.##..#" }

/** Lays a line of text out as cells: two cells between glyphs, three for a space. */
function layoutLine(text: string): Cells {
  const rows = 11
  const parts: string[][] = []
  for (const ch of text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase()) parts.push(ch === " " ? ["..."] : (GLYPHS[ch] || "..").split("/"))
  const cols = Math.max(1, parts.reduce((n, g, i) => n + g[0].length + (i ? 2 : 0), 0))
  const on = new Uint8Array(cols * rows)
  let x0 = 0
  parts.forEach((g, i) => {
    if (i) x0 += 2
    g.forEach((row, y) => {
      for (let x = 0; x < row.length; x++) if (row[x] === "#") on[y * cols + x0 + x] = 1
    })
    x0 += g[0].length
  })
  return { cols, rows, on }
}
// #endregion

function cell(i: number): number {
  const s = Math.sin(i * 12.9898) * 43758.5453
  return s - Math.floor(s)
}

const SECTIONS = [
  { id: "work", label: "Réalisations", note: "Des sites livrés de A à Z" },
  { id: "process", label: "Parcours", note: "Expériences et formations" },
  { id: "build", label: "Stack", note: "Mes outils, et comment on avance" },
] as const

/* Une carte projet pour CardDeal : capture en haut, titre + stack en bas.
   Les couleurs passent par --deal-* : en vol, la copie « lumière » devient jaune avec texte foncé et image grisée. */
function ProjectFace({ p }: { p: Project }) {
  return (
    <div
      className="flex h-full w-full flex-col [container-type:size]"
      style={{ background: "var(--deal-bg, #1c1c21)", color: "var(--deal-ink, #f4f3f7)" }}
    >
      <div className="relative m-[2.6cqw] mb-0 flex-1 overflow-hidden rounded-[2.6cqw]">
        <img
          src={p.image}
          alt=""
          loading="lazy"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          style={{ filter: "grayscale(var(--deal-on, 0))", opacity: "calc(1 - var(--deal-on, 0) * 0.45)" }}
        />
        <span
          className="absolute left-[3cqw] top-[3cqw] rounded-full px-[3cqw] py-[1.2cqw] text-[3.4cqw] font-medium leading-none"
          style={{ background: "rgba(10,10,12,.72)", color: "#f4f3f7", backdropFilter: "blur(8px)" }}
        >
          {p.tag}
        </span>
      </div>
      <div className="flex flex-col gap-[2cqw] px-[4.5cqw] pb-[4cqw] pt-[3.4cqw]">
        <div className="flex items-start justify-between gap-[3cqw]">
          <span className="text-[5.4cqw] font-medium leading-[1.15] tracking-[-0.02em]">{p.title}</span>
          <b aria-hidden="true" className="text-[5cqw] font-normal transition-transform duration-300 group-hover:-translate-y-[0.6cqw] group-hover:translate-x-[0.6cqw]" style={{ color: "var(--deal-mute, #8f8e98)" }}>
            ↗
          </b>
        </div>
        <div className="flex flex-wrap gap-[1.6cqw]">
          {p.stack.map((t) => (
            <span
              key={t}
              className="rounded-[1.6cqw] px-[2.2cqw] py-[1cqw] text-[3.2cqw] leading-none"
              style={{ background: "color-mix(in srgb, var(--deal-ink, #f4f3f7) 9%, transparent)", color: "var(--deal-mute, #8f8e98)" }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

const dealCards: DealCard[] = CONTENT.projects.map((p) => ({
  label: p.title + " — " + p.stack.join(", "),
  href: p.link,
  content: <ProjectFace p={p} />,
}))

function Key({ k }: { k: string }) {
  return <span className="pb-key">{k}</span>
}

export default function PointBustTemplate({
  height = "100svh",
  points = 120000,
  assetBase = LOCAL,
  className,
  style,
}: PointBustTemplateProps) {
  const { headline, name, email, timeZone, projects } = CONTENT
  const rootRef = React.useRef(null as HTMLDivElement | null)
  const trackRef = React.useRef(null as HTMLDivElement | null)
  const stageRef = React.useRef(null as HTMLDivElement | null)
  const glRef = React.useRef(null as HTMLCanvasElement | null)
  const clipRef = React.useRef(null as HTMLDivElement | null)
  const headRef = React.useRef(null as HTMLCanvasElement | null)
  const heroRef = React.useRef(null as HTMLDivElement | null)
  const frameRef = React.useRef(null as HTMLDivElement | null)
  const memRef = React.useRef(null as HTMLDivElement | null)
  const buildRef = React.useRef(null as HTMLDivElement | null)
  const [clock, setClock] = React.useState("--:--:--")
  const [typed, setTyped] = React.useState(0)
  const [menu, setMenu] = React.useState(false)
  const menuRef = React.useRef(null as HTMLDivElement | null)
  const menuBtnRef = React.useRef(null as HTMLButtonElement | null)
  const menuId = "pb-menu-" + React.useId().replace(/:/g, "")
  const typingRef = React.useRef({ on: false, timer: 0 })
  const mailto = "mailto:" + email

  React.useEffect(() => {
    let f: Intl.DateTimeFormat
    try {
      f = new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })
    } catch {
      f = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })
    }
    const tick = () => setClock(f.format(new Date()))
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [timeZone])

  const startTyping = React.useCallback((on: boolean) => {
    const t = typingRef.current
    if (t.on === on) return
    t.on = on
    window.clearInterval(t.timer)
    if (!on) {
      setTyped(0)
      return
    }
    let n = 0
    t.timer = window.setInterval(() => {
      n++
      setTyped(n)
      if (n >= TYPED.length) window.clearInterval(t.timer)
    }, 38)
  }, [])

  useIso(() => {
    const root = rootRef.current!
    const track = trackRef.current!
    const stage = stageRef.current!
    const canvas = glRef.current!
    const clip = clipRef.current!
    const hcan = headRef.current!
    const hero = heroRef.current!
    const frame = frameRef.current!
    const mem = memRef.current!
    const build = buildRef.current!
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    let W = 1
    let H = 1
    let sz = "l"
    let k = 1
    let disposed = false

    // ---- WebGL -----------------------------------------------------------------------------------
    let renderer: THREE.WebGLRenderer | null = null
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "high-performance" })
    } catch {
      renderer = null
    }
    const scene3 = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(28, 1, 0.05, 60)
    const uniforms = {
      uA: { value: new THREE.Matrix4() },
      uB: { value: new THREE.Matrix4() },
      uBurst: { value: 0 },
      uIntro: { value: reduce ? 1 : 0 },
      uTime: { value: 0 },
      uRipple: { value: 0 },
      uSize: { value: 4 },
      uAspect: { value: 1 },
      uView: { value: new THREE.Vector2(1, 1) },
      uPtr: { value: new THREE.Vector2(9, 9) },
      uC1: { value: new THREE.Color("#e3ea8c") },
      uC2: { value: new THREE.Color("#d6c6fb") },
    }
    const material = new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending })
    const geometry = new THREE.BufferGeometry()
    const cloud = new THREE.Points(geometry, material)
    cloud.frustumCulled = false
    scene3.add(cloud)
    let spacing = 0.01
    let loaded = false
    let introAt = 0

    const img = new Image()
    img.crossOrigin = "anonymous"
    img.onload = () => {
      if (disposed) return
      const c = document.createElement("canvas")
      c.width = img.naturalWidth
      c.height = img.naturalHeight
      const g = c.getContext("2d", { willReadFrequently: true })!
      g.drawImage(img, 0, 0)
      const d = g.getImageData(0, 0, c.width, c.height).data
      let lit = 0
      for (let i = 3; i < d.length; i += 4) if (d[i] > 127) lit++
      // the count follows the stage height, so the hero's points sit about 2.5 px apart at any size
      const sh = stage.getBoundingClientRect().height || window.innerHeight
      const want = Math.round(points * Math.max(0.3, Math.min(1.6, (sh / 900) ** 2)) * (window.innerWidth < 700 ? 0.8 : 1))
      const st = stride(lit, want)
      const pos: number[] = []
      const rnd: number[] = []
      const shade: number[] = []
      const ih = c.height
      let n = 0
      let cid = 0
      for (let gy0 = 0; gy0 < c.height; gy0 += st)
        for (let gx0 = 0; gx0 < c.width; gx0 += st) {
          // chaque point est placé au hasard dans sa case : pas de grille régulière, donc pas de quadrillage
          cid++
          const gx = Math.min(c.width - 1, gx0 + cell(cid * 7 + 0.31) * st)
          const gy = Math.min(c.height - 1, gy0 + cell(cid * 7 + 0.67) * st)
          const i = (Math.floor(gy) * c.width + Math.floor(gx)) * 4
          if (d[i + 3] < 128) continue
          // photo à plat (z = 0) : aucun relief, donc rien ne la fait pivoter quand elle se déplace
          pos.push(((gx - c.width / 2) / ih) * 2, (-(gy - ih / 2) / ih) * 2, 0)
          rnd.push(cell(n * 3 + 1), cell(n * 3 + 2), cell(n * 3 + 3))
          shade.push(d[i + 1] / 255)
          n++
        }
      spacing = (st / ih) * 2
      geometry.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3))
      geometry.setAttribute("aRand", new THREE.Float32BufferAttribute(rnd, 3))
      geometry.setAttribute("aShade", new THREE.Float32BufferAttribute(shade, 1))
      loaded = true
      introAt = performance.now()
      root.dataset.points = String(n)
      root.dataset.ready = ""
    }
    // ton buste à toi (public/point-bust/head.webp, voir scripts/make-head.mjs) sinon celui du template
    let fellBack = assetBase === BASE
    img.onerror = () => {
      if (disposed) return
      if (!fellBack) {
        fellBack = true
        img.src = BASE + "head.webp"
      } else root.dataset.ready = ""
    }
    img.src = assetBase + "head.webp"
    // the chrome fades in after the points start to gather, or after a moment if the bust is slow
    const readyTimer = window.setTimeout(() => (root.dataset.ready = ""), 2600)

    // ---- pixel headline -------------------------------------------------------------------------------
    const hg = hcan.getContext("2d")!
    let lines: Cells[] = []
    let narrow = false
    let split = false
    const rest = { x: 0, y: 0, r: 0 }
    const buildLines = () => {
      narrow = sz === "s"
      // on wide screens the line parts around the face: the first words to its left, the rest to its right
      const parts = headLines(headline, true)
      split = !narrow && parts.length === 2
      lines = parts.map(layoutLine)
    }

    // ---- layout ------------------------------------------------------------------------------------------
    const resize = () => {
      const r = stage.getBoundingClientRect()
      W = Math.max(1, r.width)
      H = Math.max(1, r.height)
      sz = W < 700 && H > W * 0.9 ? "s" : W < 1100 ? "m" : "l"
      k = Math.max(0.6, Math.min(1.15, Math.min(W / 1440, H / 900)))
      root.style.setProperty("--pb-k", k.toFixed(3))
      root.dataset.size = sz
      if (H < 560) root.dataset.short = ""
      else delete root.dataset.short
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      renderer?.setPixelRatio(dpr)
      renderer?.setSize(W, H, false)
      hcan.width = Math.round(W * dpr)
      hcan.height = Math.round(H * dpr)
      buildLines()
    }

    // ---- pointer -----------------------------------------------------------------------------------
    const ptr = { x: 0, y: 0, inside: false, energy: 0, lx: 0, ly: 0 }
    const look = { yaw: 0, pitch: 0 }
    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      ptr.energy = Math.min(1.6, ptr.energy + Math.hypot(x - ptr.lx, y - ptr.ly) / 260)
      ptr.lx = x
      ptr.ly = y
      ptr.x = x
      ptr.y = y
      ptr.inside = true
    }
    const onLeave = () => {
      ptr.inside = false
    }
    stage.addEventListener("pointermove", onMove)
    stage.addEventListener("pointerleave", onLeave)

    // ---- frame loop ----------------------------------------------------------------------------------
    let uS = -1
    let last = performance.now()
    let raf = 0
    let visible = true
    const tmp = { m: new THREE.Matrix4(), r: new THREE.Matrix4(), e: new THREE.Euler(), v: new THREE.Vector3() }
    const headMatrix = (p: HeadPose, out: THREE.Matrix4) => {
      // la photo reste toujours de face : on la déplace seulement, sans jamais la tourner
      out.makeTranslation(p.x, p.y, 0)
    }
    const mix = (a: HeadPose, b: HeadPose, t: number): HeadPose => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: a.z + (b.z - a.z) * t, yaw: a.yaw + (b.yaw - a.yaw) * t, far: a.far + (b.far - a.far) * t })
    const cards = Array.from(frame.querySelectorAll<HTMLElement>("[data-card]"))
    const titleEl = frame.querySelector<HTMLElement>(".pb-ftitle")
    const memInner = mem.firstElementChild as HTMLElement
    const buildInner = build.firstElementChild as HTMLElement

    const drawHeadline = (fade: number, hx: number, hy: number, hr: number, intro: number) => {
      hg.setTransform(1, 0, 0, 1, 0, 0)
      hg.clearRect(0, 0, hcan.width, hcan.height)
      if (fade <= 0.001 || !lines.length) return
      const dpr = hcan.width / W
      hg.setTransform(dpr, 0, 0, dpr, 0, 0)
      const margin = W * (narrow ? 0.05 : 0.03)
      const maxCols = Math.max(...lines.map((l) => l.cols))
      let cw = (W - 2 * margin) / maxCols
      let lefts: number[] = []
      if (split) {
        // the face sits in the gap; each half sizes to its own side so neither runs off the page
        const half = rest.r * 0.98
        cw = Math.min((rest.x - half - margin) / lines[0].cols, (W - margin - rest.x - half) / lines[1].cols, W / 90)
        lefts = [rest.x - half - lines[0].cols * cw, rest.x + half]
      }
      const ch = cw
      const gap = Math.max(0.6, cw * 0.18)
      const lineGap = ch * 3
      const totalH = split ? lines[0].rows * ch : lines.reduce((s, l) => s + l.rows * ch, 0) + lineGap * (lines.length - 1)
      let top = split ? rest.y - totalH / 2 : narrow ? H * 0.115 : H * 0.4 - totalH / 2
      {
        const a = (0.95 * fade).toFixed(3)
        const grad = hg.createLinearGradient(0, 0, W, 0)
        grad.addColorStop(0.08, "rgba(62,198,245," + a + ")")
        grad.addColorStop(0.92, "rgba(75,227,138," + a + ")")
        hg.fillStyle = grad
      }
      let idx = 0
      let inkL = W
      let inkR = 0
      lines.forEach((l, li) => {
        const left = split ? lefts[li] : (W - l.cols * cw) / 2
        inkL = Math.min(inkL, left)
        inkR = Math.max(inkR, left + l.cols * cw - gap)
        for (let y = 0; y < l.rows; y++)
          for (let x = 0; x < l.cols; x++) {
            if (!l.on[y * l.cols + x]) continue
            idx++
            if (intro < 1 && cell(idx * 7 + 3) * 0.85 > intro) continue
            const px = left + x * cw
            const py = top + y * ch
            const dx = (px - hx) / hr
            const dy = (py - hy) / (hr * 1.35)
            const f = clamp01((Math.sqrt(dx * dx + dy * dy) - 0.62) / 0.55)
            if (!narrow && f < 1 && f <= bayer(x, y)) continue
            hg.fillRect(px, py, cw - gap, ch - gap)
          }
        if (!split) top += l.rows * ch + lineGap
      })
      root.dataset.headline = Math.round(inkL) + "," + Math.round(inkR)
    }

    const frameRect = (pull: number) => {
      let fw: number
      let fh: number
      let fy: number
      if (sz === "s") {
        fw = W - 32
        fh = H * 0.4
        fy = H * 0.27
      } else {
        fw = Math.min(W * (sz === "m" ? 0.6 : 0.56), 1060)
        fh = H * 0.58
        fy = H * 0.235
      }
      const fx = (W - fw) / 2
      return { x: fx * pull, y: fy * pull, w: W + (fw - W) * pull, h: H + (fh - H) * pull, r: 26 * k * pull }
    }

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      if (!visible) return
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const tr = track.getBoundingClientRect()
      const u = Math.max(0, Math.min(TRACK - 1, -tr.top / H))
      uS = uS < 0 || reduce ? u : uS + (u - uS) * (1 - Math.exp(-dt * 7))
      const s = scene(uS)
      const P = poses(sz)

      // frame + background
      const fr = frameRect(s.pull)
      root.style.setProperty("--pb-pull", s.pull.toFixed(3))
      clip.style.clipPath = "inset(" + fr.y.toFixed(1) + "px " + (W - fr.x - fr.w).toFixed(1) + "px " + (H - fr.y - fr.h).toFixed(1) + "px " + fr.x.toFixed(1) + "px round " + fr.r.toFixed(1) + "px)"
      frame.style.transform = "translate(" + fr.x.toFixed(1) + "px," + fr.y.toFixed(1) + "px)"
      frame.style.width = fr.w.toFixed(1) + "px"
      frame.style.height = fr.h.toFixed(1) + "px"
      frame.style.visibility = s.pull > 0.02 ? "visible" : "hidden"
      cards.forEach((c, i) => {
        const v = s.cards[i]
        const o = 1 - v
        c.style.opacity = Math.min(1, v * 1.6).toFixed(3)
        c.style.filter = o > 0.002 ? "blur(" + (16 * o).toFixed(2) + "px)" : "none"
        const dx = Number(c.dataset.dx || 0) * o * 220 * k
        const dy = Number(c.dataset.dy || 0) * o * 160 * k
        c.style.translate = dx.toFixed(1) + "px " + dy.toFixed(1) + "px"
        c.style.scale = (1 + 0.9 * o * o).toFixed(3)
        c.style.visibility = v > 0.003 ? "visible" : "hidden"
      })
      if (titleEl) {
        titleEl.style.opacity = s.title.toFixed(3)
        titleEl.style.translate = "0 " + ((1 - s.title) * 14).toFixed(1) + "px"
      }
      startTyping(s.cards[5] > 0.9)

      // hero copy
      hero.style.opacity = (1 - s.heroOut).toFixed(3)
      hero.style.filter = s.heroOut > 0.002 ? "blur(" + (10 * s.heroOut).toFixed(2) + "px)" : "none"
      hero.style.visibility = s.heroOut < 0.995 ? "visible" : "hidden"

      // panes
      memInner.style.transform = "translateY(" + paneY(s.memory, mem.clientHeight, memInner.offsetHeight, false).toFixed(1) + "px)"
      buildInner.style.transform = "translateY(" + paneY(s.build, build.clientHeight, buildInner.offsetHeight, true).toFixed(1) + "px)"
      mem.style.visibility = s.memory > 0 && s.memory < 1 ? "visible" : "hidden"
      build.style.visibility = s.build > 0 ? "visible" : "hidden"

      // pointer + head
      const time = now / 1000
      ptr.energy *= Math.exp(-dt * 2.2)
      const vx = fr.w
      const vy = fr.h
      const tx = ptr.inside ? ((ptr.x - fr.x) / vx) * 2 - 1 : 9
      const ty = ptr.inside ? -(((ptr.y - fr.y) / vy) * 2 - 1) : 9
      uniforms.uPtr.value.set(tx, ty)
      const ripT = reduce || !ptr.inside ? 0 : Math.min(1.2, 0.55 + ptr.energy)
      uniforms.uRipple.value += (ripT - uniforms.uRipple.value) * (1 - Math.exp(-dt * 5))
      const ly = ptr.inside ? Math.max(-1, Math.min(1, (ptr.x / W) * 2 - 1)) : 0
      const lp = ptr.inside ? Math.max(-1, Math.min(1, (ptr.y / H) * 2 - 1)) : 0
      const ease = reduce ? 1 : 1 - Math.exp(-dt * 3.2)
      look.yaw += (ly * 0.12 - look.yaw) * ease
      look.pitch += (lp * 0.06 - look.pitch) * ease
      const A = mix(P.hero, P.left, s.dolly)
      headMatrix(A, uniforms.uA.value)
      headMatrix(P.right, uniforms.uB.value)
      uniforms.uBurst.value = reduce ? (s.burst > 0.5 ? 1 : 0) : s.burst
      const z = A.z + (P.right.z - A.z) * s.burst
      camera.position.set(0, 0, z)
      camera.aspect = vx / vy
      camera.updateProjectionMatrix()
      uniforms.uAspect.value = vx / vy
      // small points are jittered by up to one pitch: the regular grid would beat against the pixel grid
      uniforms.uView.value.set(vx * (renderer ? renderer.getPixelRatio() : 1), vy * (renderer ? renderer.getPixelRatio() : 1))
      uniforms.uTime.value = time
      if (loaded && !reduce) uniforms.uIntro.value = clamp01((now - introAt) / 1400)
      const intro = uniforms.uIntro.value
      const focal = vy / (2 * Math.tan((camera.fov * Math.PI) / 360))
      uniforms.uSize.value = focal * spacing * 0.74 * (renderer ? renderer.getPixelRatio() : 1)

      // the headline dithers away around the head's projected position
      tmp.v.set(0, 0.42, 0).applyMatrix4(uniforms.uA.value).project(camera)
      const hx = fr.x + (tmp.v.x * 0.5 + 0.5) * vx
      const hy = fr.y + (-tmp.v.y * 0.5 + 0.5) * vy
      const hr = (0.62 * focal) / Math.max(0.5, z)
      if (s.heroOut < 0.001 || !rest.r) {
        // the split headline is laid out around the resting head, so it holds still while it blurs out
        rest.x = hx
        rest.y = hy + 0.55 * hr // eye level
        rest.r = hr
      }
      drawHeadline((1 - s.heroOut) * (loaded ? 1 : 0), hx, hy, hr, reduce ? 1 : clamp01((intro - 0.25) / 0.6))
      hcan.style.filter = s.heroOut > 0.002 ? "blur(" + (14 * s.heroOut).toFixed(2) + "px)" : "none"

      if (renderer && loaded) {
        renderer.setScissorTest(true)
        renderer.setViewport(0, 0, W, H)
        renderer.setScissor(0, 0, W, H)
        renderer.setClearColor(0x000000, 0)
        renderer.clear()
        renderer.setViewport(fr.x, H - fr.y - fr.h, fr.w, fr.h)
        renderer.setScissor(fr.x, H - fr.y - fr.h, fr.w, fr.h)
        renderer.render(scene3, camera)
      }
      root.dataset.u = uS.toFixed(3)
      root.dataset.pitch = (uniforms.uSize.value / z / 0.74).toFixed(2)
      const sec = uS < 1.2 ? "" : uS < 3.1 ? "work" : uS < 5.9 ? "process" : "build"
      if (root.dataset.sec !== sec) {
        root.dataset.sec = sec
        root.querySelectorAll<HTMLElement>("a[data-sec]").forEach((a) => {
          if (a.dataset.sec === sec) a.setAttribute("aria-current", "location")
          else a.removeAttribute("aria-current")
        })
      }
      tmp.v.set(0, 0.42, 0).applyMatrix4(s.burst > 0.5 ? uniforms.uB.value : uniforms.uA.value).project(camera)
      root.dataset.head = Math.round(fr.x + (tmp.v.x * 0.5 + 0.5) * vx) + "," + Math.round(fr.y + (-tmp.v.y * 0.5 + 0.5) * vy) + "," + Math.round(hr)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(stage)
    const io = new IntersectionObserver((es) => {
      visible = es[0]?.isIntersecting ?? true
      last = performance.now()
    })
    io.observe(track)
    raf = requestAnimationFrame(loop)

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      stage.removeEventListener("pointermove", onMove)
      stage.removeEventListener("pointerleave", onLeave)
      window.clearInterval(typingRef.current.timer)
      window.clearTimeout(readyTimer)
      typingRef.current.on = false
      geometry.dispose()
      material.dispose()
      renderer?.dispose()
    }
  }, [headline, points, assetBase, startTyping])

  React.useEffect(() => {
    // closed, the menu is out of the tab order and the accessibility tree (React 18 has no inert prop)
    menuRef.current?.toggleAttribute("inert", !menu)
    if (!menu) return
    const first = menuRef.current?.querySelector("a")
    const t = window.setTimeout(() => first?.focus({ preventScroll: true }), 60)
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setMenu(false)
      menuBtnRef.current?.focus({ preventScroll: true })
    }
    const onDown = (e: PointerEvent) => {
      const n = e.target as Node
      if (menuRef.current?.contains(n) || menuBtnRef.current?.contains(n)) return
      setMenu(false)
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onDown)
    return () => {
      window.clearTimeout(t)
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onDown)
    }
  }, [menu])

  const goto = (u: number) => (e: React.MouseEvent) => {
    e.preventDefault()
    const t = trackRef.current
    if (!t) return
    const top = t.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + (u * t.clientHeight) / TRACK, behavior: "smooth" })
  }


  return (
    <div ref={rootRef} className={"pb-root" + (className ? " " + className : "")} style={style}>
      <style>{CSS}</style>
      <div ref={trackRef} className="pb-track" style={{ height: "calc(" + TRACK + " * " + height + ")" }}>
        <div ref={stageRef} className="pb-stage" style={{ height }}>
          <div className="pb-page" aria-hidden="true" />
          <div ref={clipRef} className="pb-clip">
            <div className="pb-ink" />
            <canvas ref={headRef} className="pb-headline" aria-hidden="true" />
            <canvas ref={glRef} className="pb-gl" aria-hidden="true" />
          </div>

          <header className="pb-nav">
            <nav className="pb-pill" aria-label="Navigation principale">
              <a className="pb-logo" href="#top" onClick={goto(0)} aria-label="Lucidev — retour en haut">
                <img src="/images/logo-icon.png" alt="" width={28} height={28} />
              </a>
              <button ref={menuBtnRef} type="button" className="pb-grid" aria-label={menu ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={menu} aria-controls={menuId} onClick={() => setMenu((m) => !m)}>
                <span className="pb-dots" aria-hidden="true">
                  {Array.from({ length: 9 }, (_, i) => <i key={i} />)}
                </span>
              </button>
              <span className="pb-clock" aria-label="Heure à Dakar">{clock}</span>
              <span className="pb-sep" />
              <span className="pb-status">
                <i />
                {name} est disponible
              </span>
              <span className="pb-sep pb-wide" />
              {SECTIONS.map((x) => (
                <a key={x.id} className="pb-link pb-wide" data-sec={x.id} href={"#" + x.id} onClick={goto(ANCHORS[x.id])}>{x.label}</a>
              ))}
              <a className="pb-cta" href="#contact">Démarrer un projet</a>
            </nav>
            <div id={menuId} ref={menuRef} className="pb-menu" role="dialog" aria-modal="false" aria-label="Menu" data-open={menu ? "" : undefined}>
              <ol>
                {SECTIONS.map((x, i) => (
                  <li key={x.id} style={{ transitionDelay: menu ? 60 + i * 45 + "ms" : "0ms" }}>
                    <a data-sec={x.id} href={"#" + x.id} onClick={(e) => { setMenu(false); goto(ANCHORS[x.id])(e) }}>
                      <small>{"0" + (i + 1)}</small>
                      {x.label}
                      <span>{x.note}</span>
                    </a>
                  </li>
                ))}
                <li style={{ transitionDelay: menu ? 60 + SECTIONS.length * 45 + "ms" : "0ms" }}>
                  <a href="#projets" onClick={() => setMenu(false)}>
                    <small>04</small>
                    Tous les projets
                    <span>La liste complète, avec les liens</span>
                  </a>
                </li>
                <li style={{ transitionDelay: menu ? 60 + (SECTIONS.length + 1) * 45 + "ms" : "0ms" }}>
                  <a href="#contact" onClick={() => setMenu(false)}>
                    <small>05</small>
                    Contact
                    <span>Formulaire, email, téléphone</span>
                  </a>
                </li>
              </ol>
              <div className="pb-menu-foot" style={{ transitionDelay: menu ? "240ms" : "0ms" }}>
                <a href={mailto}>{email}</a>
                <span>{clock} · {CONTENT.city}</span>
              </div>
            </div>
          </header>

          <div ref={heroRef} className="pb-hero">
            <h1 className="pb-sr">{CONTENT.fullName} — {CONTENT.role}</h1>
            <div className="pb-badges">
              <span className="pb-chip"><i />Disponible pour des projets</span>
              <span className="pb-meta">Portfolio 26 · {CONTENT.city}, SN</span>
            </div>
            <p className="pb-tag">
              {CONTENT.role} à {CONTENT.city}.
              <br />
              <span>Je transforme vos idées en produits numériques.</span>
            </p>
          </div>

          <div ref={frameRef} className="pb-frame" id="work">
            <div className="pb-ftitle">
              <span className="pb-chip"><i />Réalisations</span>
              <h2>
                Des sites pensés pour vos clients,
                <br />
                <span>livrés de A à Z.</span>
              </h2>
            </div>
            <a className="pb-card pb-photo pb-c1" data-card data-dx="-1.2" data-dy="-0.6" href={projects[0].link} target="_blank" rel="noreferrer">
              <img src={projects[0].image} alt={projects[0].title} width={360} height={300} loading="lazy" />
              <span className="pb-cap"><span>{projects[0].title}</span><span>{projects[0].tag}</span></span>
            </a>
            <a className="pb-card pb-photo pb-c2" data-card data-dx="-1" data-dy="0.7" href={projects[1].link} target="_blank" rel="noreferrer">
              <img src={projects[1].image} alt={projects[1].title} width={300} height={250} loading="lazy" />
              <span className="pb-cap"><span>{projects[1].title}</span><span>{projects[1].tag}</span></span>
            </a>
            <a className="pb-card pb-add pb-c3" data-card data-dx="-1.5" data-dy="0.2" href={mailto}>
              Envoyer un brief <b aria-hidden="true">+</b>
            </a>
            <div className="pb-card pb-tools pb-c4" data-card data-dx="1" data-dy="-0.9">
              <span>Maquette <Key k="1" /></span>
              <span>Développement <Key k="2" /></span>
              <span>En ligne <Key k="3" /></span>
            </div>
            <div className="pb-card pb-focus pb-c5" data-card data-dx="1.4" data-dy="-0.2">
              <div className="pb-ch"><span>Ma stack</span><em>au quotidien</em></div>
              <div className="pb-mini">
                {CONTENT.stack.slice(0, 8).map((t) => <span key={t}>{t}</span>)}
              </div>
            </div>
            <div className="pb-card pb-compose pb-c6" data-card data-dx="0" data-dy="1.2">
              <span>{TYPED.slice(0, typed)}</span>
              <i className="pb-caret" aria-hidden="true" />
            </div>
            <div className="pb-card pb-toast pb-c7" data-card data-dx="1.2" data-dy="0.8">
              <b aria-hidden="true">
                <svg viewBox="0 0 12 12" width="10" height="10"><path d="M2.5 6.2l2.3 2.3 4.7-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </b>
              Envoyé. {name} a reçu votre brief.
            </div>
          </div>

          <div ref={memRef} className="pb-pane pb-right" id="process">
            <div className="pb-flow">
              <div className="pb-pills"><span className="pb-chip"><i />Développeur et formateur</span><span className="pb-meta">Parcours</span></div>
              <h2 className="pb-h2">
                Je construis des sites,
                <br />
                <span>et j'apprends aux autres à le faire.</span>
              </h2>
              <p className="pb-p">Licence en génie informatique, bootcamp JavaScript fullstack, puis des stages et des postes de formateur en PHP, Python et développement web. Polyvalent front-end et back-end.</p>
              <div className="pb-tags">
                {["Front-end", "Back-end", "WordPress", "Formation"].map((t) => <span key={t}>{t}</span>)}
              </div>
              <div className="pb-box">
                <div className="pb-ch"><span>Expériences</span><span className="pb-badge">{CONTENT.experience.length} postes</span></div>
                <ol className="pb-list">
                  {CONTENT.experience.map((x, i) => (
                    <li key={i}><em>{x.year}</em><span>{x.role}<small>{x.org}</small></span></li>
                  ))}
                </ol>
              </div>
              <div className="pb-box">
                <div className="pb-ch"><span>Formations</span><span className="pb-badge">Certifié</span></div>
                <ol className="pb-list">
                  {CONTENT.education.map((x, i) => (
                    <li key={i}><em>{x.year}</em><span>{x.title}<small>{x.org}</small></span></li>
                  ))}
                </ol>
                <div className="pb-keys">
                  <a href={CONTENT.cv} download>Télécharger le CV <Key k="PDF" /></a>
                </div>
              </div>
            </div>
          </div>

          <div ref={buildRef} className="pb-pane pb-left" id="build">
            <div className="pb-flow">
              <div className="pb-pills"><span className="pb-chip"><i className="pb-live" />En ligne</span><span className="pb-meta">Stack</span></div>
              <h2 className="pb-h2">
                On construit ensemble.
                <br />
                <span>Vous validez avant la mise en ligne.</span>
              </h2>
              <p className="pb-p">Sites vitrines, e-commerce, applications web et plateformes de gestion. React et Next.js côté interface, Node.js, PHP ou WordPress côté serveur, selon ce dont votre projet a besoin.</p>
              <div className="pb-keys">
                <a href={mailto}>Envoyer un brief <Key k="✉" /></a>
                <a href={CONTENT.phoneHref}>Appeler <Key k="☎" /></a>
                <a href={CONTENT.socials[0].href} target="_blank" rel="noreferrer">GitHub <Key k="↗" /></a>
              </div>
              <div className="pb-box">
                <div className="pb-ch"><span>Technologies</span><span className="pb-badge">{CONTENT.stack.length} outils</span></div>
                <div className="pb-tags">
                  {CONTENT.stack.map((t) => <span key={t}>{t}</span>)}
                </div>
              </div>
              <div className="pb-box">
                <div className="pb-ch"><span>En chiffres</span><span className="pb-badge pb-lime">Disponible</span></div>
                <div className="pb-stats">
                  {CONTENT.stats.map((s) => (
                    <div key={s.label}><div className="pb-big-n">{s.n}</div><div className="pb-foot">{s.label}</div></div>
                  ))}
                </div>
                <div className="pb-ticks" aria-hidden="true">
                  {Array.from({ length: 44 }, (_, i) => <i key={i} className={i >= 34 ? "pb-y" : ""} />)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Projets : les cartes sont distribuées une à une au scroll, puis cliquables une fois posées */}
      <CardDeal
        id="projets"
        aria-label="Tous les projets"
        cards={dealCards}
        columns={3}
        aspect={0.78}
        radius={18}
        length={4}
        tint="#ffc93c"
        tintInk="#121208"
        shade="#0a0a0c"
        curl={90}
        headroom={0.25}
        footroom={0.08}
      >
        <div className="absolute inset-0" style={{ background: "#0a0a0c" }} />
        {/* halo jaune et orange qui monte à mesure que les cartes se posent */}
        <div
          className="absolute inset-x-[-20%] bottom-0 h-[110svh]"
          style={{ opacity: "calc(0.05 + var(--form) * 0.35)", translate: "0 calc((1 - var(--form)) * 18svh)" }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(55%_62%_at_50%_100%,rgba(255,201,60,.55)_0%,rgba(245,166,35,.22)_30%,rgba(62,198,245,.10)_55%,transparent_80%)]" />
        </div>
        {/* titre : visible au départ, puis il remonte en haut quand les cartes arrivent */}
        <div
          className="pb-more-head pointer-events-none absolute inset-x-0 flex items-center text-center"
          style={{
            top: "calc(50% - (50% - 7svh) * clamp(0, var(--p) * 8, 1))",
            translate: "0 calc(-50% * (1 - clamp(0, var(--p) * 8, 1)))",
            alignItems: "center",
            margin: 0,
            // sur téléphone la pile de cartes remonte : le titre s'efface pour ne pas passer dessous
            opacity: "clamp(0, 1 - var(--pan) / 60, 1)",
          }}
        >
          <span className="pb-chip"><i />Portfolio</span>
          <h2 className="pb-h2" style={{ fontSize: "clamp(26px, 3.4vw, 44px)" }}>
            Tous les projets.
            <br />
            <span>Conçus et développés de A à Z.</span>
          </h2>
        </div>
      </CardDeal>

      {/* Parcours en timeline : la ligne jaune se remplit au scroll, formations en branche cyan */}
      <ExperienceFlow experience={CONTENT.experience} education={CONTENT.education} />

      <section className="pb-more pb-skills" id="competences" aria-labelledby="pb-skills-title">
        <div className="pb-more-head">
          <span className="pb-chip"><i />Technologies</span>
          <h2 className="pb-h2" id="pb-skills-title">
            Mes outils essentiels.
            <br />
            <span>Pour des sites modernes et performants.</span>
          </h2>
        </div>
        <div className="pb-sgrid">
          {CONTENT.skills.map((x) => (
            <div key={x.label} className="pb-scard">
              <span className="pb-sicon"><img src={x.icon} alt="" width={28} height={28} loading="lazy" /></span>
              <span>{x.label}<small>{x.desc}</small></span>
            </div>
          ))}
        </div>
      </section>

      <section className="pb-more pb-contact" id="contact" aria-labelledby="pb-contact-title">
        <div className="pb-cwrap">
          <div className="pb-more-head">
            <span className="pb-chip"><i />Contact</span>
            <h2 className="pb-h2" id="pb-contact-title">
              Parlons de votre projet.
              <br />
              <span>Un site, une app, une formation.</span>
            </h2>
            <p className="pb-p">Décrivez ce que vous voulez construire, je vous réponds avec une proposition. Vous pouvez aussi m'écrire ou m'appeler directement.</p>
            <div className="pb-keys">
              <a href={mailto}>{email} <Key k="✉" /></a>
              <a href={CONTENT.phoneHref}>{CONTENT.phone} <Key k="☎" /></a>
            </div>
          </div>
          <form className="pb-form" action={CONTENT.formAction} method="POST">
            <div className="pb-frow">
              <label>Nom<input type="text" name="name" required autoComplete="name" placeholder="Votre nom" /></label>
              <label>Email<input type="email" name="email" required autoComplete="email" placeholder="vous@exemple.com" /></label>
            </div>
            <label>Message<textarea name="message" required rows={6} placeholder="Bonjour, j'aimerais discuter d'un projet..." /></label>
            <button type="submit" className="pb-cta pb-fcta">Envoyer le message <b aria-hidden="true">→</b></button>
          </form>
        </div>
      </section>

      <footer className="pb-footer">
        <div className="pb-fmain">
          <div className="pb-fcall">
            <span className="pb-chip"><i />Disponible pour de nouveaux projets</span>
            <h2 className="pb-h2">
              Un projet à construire ?
              <br />
              <span>{name} vous répond sous 24 h.</span>
            </h2>
            <a className="pb-cta pb-fcta" href="#contact">Écrire un message <b aria-hidden="true">→</b></a>
          </div>
          <nav className="pb-fcols" aria-label="Pied de page">
            <div>
              <h3>Sections</h3>
              {SECTIONS.map((x) => <a key={x.id} href={"#" + x.id} onClick={goto(ANCHORS[x.id])}>{x.label}</a>)}
              <a href="#projets">Tous les projets</a>
              <a href="#competences">Compétences</a>
              <a href="#contact">Contact</a>
              <a href={CONTENT.cv} download>CV (PDF)</a>
            </div>
            <div>
              <h3>Contact</h3>
              <a href={mailto}>{email}</a>
              <a href={CONTENT.phoneHref}>{CONTENT.phone}</a>
              <span>{CONTENT.location} · {clock}</span>
            </div>
            <div>
              <h3>Réseaux</h3>
              {CONTENT.socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>)}
            </div>
          </nav>
        </div>
        <div className="pb-fbar">
          <span className="pb-fbrand">
            <img src="/images/logo.png" alt="Lucidev" width={70} height={49} loading="lazy" />
            <span>© 2026 {CONTENT.fullName} · Lucidev</span>
          </span>
          <a href="#top" onClick={goto(0)}>Retour en haut <b aria-hidden="true">↑</b></a>
        </div>
      </footer>
    </div>
  )
}

const SANS = "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"

const CSS =
  ".pb-root{--pb-ink:#0a0a0c;--pb-page:#e4e3e9;--pb-text:#f1f0f4;--pb-mute:#8f8e98;--pb-card:rgba(40,40,46,.74);--pb-line:rgba(255,255,255,.08);--pb-cyan:#3ec6f5;--pb-yellow:#ffc93c;--pb-green:#4be38a;--pb-orange:#f5a623;--pb-k:1;--pb-pull:0;" +
  "position:relative;width:100%;background:var(--pb-ink);color:var(--pb-text);font-family:" + SANS + ";-webkit-font-smoothing:antialiased;overflow-x:clip}" +
  ":where(.dark) .pb-root{--pb-page:#1b1b21}" +
  ".pb-root *{box-sizing:border-box}" +
  ".pb-root img{max-width:none;display:block}" +
  ".pb-root :where(a,button){color:inherit;text-decoration:none;font:inherit;background:none;border:0;padding:0;cursor:pointer}" +
  ".pb-root :where(h1,h2,h3,p,figure,ol){margin:0;padding:0}" +
  ".pb-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}" +
  ".pb-track{position:relative}" +
  ".pb-stage{position:sticky;top:0;overflow:hidden;width:100%}" +
  ".pb-page{position:absolute;inset:0;background:var(--pb-page);opacity:var(--pb-pull)}" +
  ".pb-clip{position:absolute;inset:0}" +
  ".pb-root ::selection{background:rgba(62,198,245,.35);color:#fff}" +
  ".pb-ink{position:absolute;inset:0;background:radial-gradient(45% 40% at 22% 80%,rgba(62,198,245,.07),transparent 70%),radial-gradient(40% 36% at 80% 85%,rgba(245,166,35,.06),transparent 70%),radial-gradient(120% 90% at 50% 70%,#11151a 0%,var(--pb-ink) 60%)}" +
  ".pb-headline,.pb-gl{position:absolute;inset:0;width:100%;height:100%;display:block}" +
  /* nav */
  ".pb-nav{position:absolute;top:calc(18px * var(--pb-k));left:0;right:0;display:flex;justify-content:center;z-index:5;pointer-events:none}" +
  ".pb-pill{pointer-events:auto;display:flex;align-items:center;gap:calc(14px * var(--pb-k));height:calc(46px * var(--pb-k));padding:0 calc(6px * var(--pb-k));border-radius:calc(14px * var(--pb-k));background:rgba(30,30,35,.82);border:1px solid var(--pb-line);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);font-size:calc(13px * var(--pb-k));white-space:nowrap}" +
  ".pb-grid{display:grid;place-items:center;width:calc(34px * var(--pb-k));height:calc(34px * var(--pb-k));border-radius:calc(9px * var(--pb-k));background:rgba(255,255,255,.07);color:#bdbcc6;transition:background .3s,color .3s}" +
  ".pb-grid[aria-expanded=true]{background:var(--pb-yellow);color:#121208}" +
  ".pb-grid:focus-visible,.pb-root a:focus-visible,.pb-root button:focus-visible{outline:2px solid var(--pb-cyan);outline-offset:2px}" +
  /* the nine dots fold into a cross: the corners slide in to the centre line, the edges fade */
  ".pb-dots{position:relative;display:block;width:14px;height:14px}" +
  ".pb-dots i{position:absolute;width:2.6px;height:2.6px;border-radius:.7px;background:currentColor;transition:transform .45s cubic-bezier(.65,0,.35,1),opacity .3s}" +
  ".pb-dots i:nth-child(3n+1){left:.2px}.pb-dots i:nth-child(3n+2){left:5.7px}.pb-dots i:nth-child(3n){left:11.2px}" +
  ".pb-dots i:nth-child(-n+3){top:.2px}.pb-dots i:nth-child(n+4):nth-child(-n+6){top:5.7px}.pb-dots i:nth-child(n+7){top:11.2px}" +
  ".pb-grid[aria-expanded=true] .pb-dots i:nth-child(1){transform:translate(2.75px,2.75px)}" +
  ".pb-grid[aria-expanded=true] .pb-dots i:nth-child(3){transform:translate(-2.75px,2.75px)}" +
  ".pb-grid[aria-expanded=true] .pb-dots i:nth-child(7){transform:translate(2.75px,-2.75px)}" +
  ".pb-grid[aria-expanded=true] .pb-dots i:nth-child(9){transform:translate(-2.75px,-2.75px)}" +
  ".pb-grid[aria-expanded=true] .pb-dots i:nth-child(2n){opacity:0;transform:scale(.3)}" +
  /* menu: drops out of the pill, rows follow one beat apart */
  ".pb-menu{position:absolute;top:calc(54px * var(--pb-k));left:50%;width:min(calc(100% - 32px),calc(360px * var(--pb-k)));transform:translate(-50%,-8px) scale(.97);transform-origin:50% 0;opacity:0;visibility:hidden;pointer-events:auto;padding:calc(8px * var(--pb-k));border-radius:calc(16px * var(--pb-k));background:rgba(26,26,31,.92);border:1px solid var(--pb-line);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);box-shadow:0 24px 60px -20px rgba(0,0,0,.7);transition:transform .45s cubic-bezier(.2,.8,.2,1),opacity .3s,visibility 0s .45s}" +
  ".pb-menu[data-open]{transform:translate(-50%,0) scale(1);opacity:1;visibility:visible;transition:transform .45s cubic-bezier(.2,.8,.2,1),opacity .3s,visibility 0s}" +
  ".pb-menu ol{list-style:none;margin:0;padding:0}" +
  ".pb-menu li{opacity:0;transform:translateY(6px);transition:opacity .35s,transform .45s cubic-bezier(.2,.8,.2,1)}" +
  ".pb-menu[data-open] li,.pb-menu[data-open] .pb-menu-foot{opacity:1;transform:none}" +
  ".pb-menu li a{display:grid;grid-template-columns:calc(30px * var(--pb-k)) 1fr;align-items:baseline;column-gap:4px;padding:calc(12px * var(--pb-k)) calc(12px * var(--pb-k));border-radius:calc(10px * var(--pb-k));font-size:calc(22px * var(--pb-k));letter-spacing:-.01em;color:#f1f0f4;transition:background .25s}" +
  ".pb-menu li a small{font-size:calc(11px * var(--pb-k));color:var(--pb-mute);font-variant-numeric:tabular-nums}" +
  ".pb-menu li a span{grid-column:2;font-size:calc(12px * var(--pb-k));color:var(--pb-mute);letter-spacing:0;margin-top:2px}" +
  ".pb-menu li a[aria-current]{background:rgba(255,255,255,.06)}" +
  ".pb-menu li a[aria-current] small{color:var(--pb-yellow)}" +
  ".pb-menu-foot{display:flex;justify-content:space-between;gap:12px;margin-top:calc(6px * var(--pb-k));padding:calc(12px * var(--pb-k)) calc(12px * var(--pb-k)) calc(6px * var(--pb-k));border-top:1px solid var(--pb-line);font-size:calc(12px * var(--pb-k));color:var(--pb-mute);opacity:0;transform:translateY(6px);transition:opacity .35s,transform .45s cubic-bezier(.2,.8,.2,1)}" +
  ".pb-menu-foot a{color:#e9e8ee}" +
  ".pb-clock{font-variant-numeric:tabular-nums;color:#e9e8ee}" +
  ".pb-sep{width:1px;height:calc(16px * var(--pb-k));background:var(--pb-line)}" +
  ".pb-status{display:inline-flex;align-items:center;gap:8px;color:#bcbbc5}" +
  ".pb-status i,.pb-chip i{width:6px;height:6px;border-radius:50%;background:#4be38a;box-shadow:0 0 0 3px rgba(75,227,138,.14);animation:pb-blink 2.4s ease-in-out infinite}" +
  ".pb-link{position:relative;color:#c9c8d1;transition:color .25s}" +
  ".pb-link::after{content:'';position:absolute;left:50%;bottom:calc(-9px * var(--pb-k));width:4px;height:4px;margin-left:-2px;border-radius:50%;background:var(--pb-yellow);transform:scale(0);transition:transform .35s cubic-bezier(.2,.8,.2,1)}" +
  ".pb-link[aria-current]{color:var(--pb-cyan)}" +
  ".pb-link[aria-current]::after{transform:scale(1)}" +
  ".pb-cta{display:inline-flex;align-items:center;height:calc(34px * var(--pb-k));padding:0 calc(15px * var(--pb-k));border-radius:calc(9px * var(--pb-k));background:var(--pb-yellow);color:#121208;font-weight:600}" +
  ".pb-root[data-size=m] .pb-wide{display:none}" +
  ".pb-root[data-size=s] .pb-wide,.pb-root[data-size=s] .pb-status,.pb-root[data-size=s] .pb-sep{display:none}" +
  /* intro: the chrome arrives in beats once the points begin to gather */
  ".pb-pill,.pb-badges,.pb-tag{opacity:0;transform:translateY(10px);filter:blur(6px);transition:opacity .8s cubic-bezier(.2,.8,.2,1),transform .9s cubic-bezier(.2,.8,.2,1),filter .8s}" +
  ".pb-pill{transform:translateY(-10px)}" +
  ".pb-root[data-ready] .pb-pill,.pb-root[data-ready] .pb-badges,.pb-root[data-ready] .pb-tag{opacity:1;transform:none;filter:none}" +
  ".pb-root[data-ready] .pb-pill{transition-delay:.35s}" +
  ".pb-root[data-ready] .pb-badges{transition-delay:.75s}" +
  ".pb-root[data-ready] .pb-tag{transition-delay:1.05s}" +
  /* hero */
  ".pb-hero{position:absolute;left:calc(40px * var(--pb-k));bottom:calc(40px * var(--pb-k));width:min(30%,calc(380px * var(--pb-k)));z-index:3}" +
  ".pb-badges,.pb-pills{display:flex;align-items:center;gap:12px;margin-bottom:calc(14px * var(--pb-k))}" +
  ".pb-chip{display:inline-flex;align-items:center;gap:8px;height:calc(28px * var(--pb-k));padding:0 calc(11px * var(--pb-k));border-radius:calc(8px * var(--pb-k));background:rgba(62,198,245,.08);border:1px solid rgba(62,198,245,.22);font-size:calc(12px * var(--pb-k));color:#d8f2fc;white-space:nowrap}" +
  ".pb-meta{font-size:calc(12px * var(--pb-k));color:var(--pb-mute);white-space:nowrap}" +
  ".pb-tag{font-size:calc(22px * var(--pb-k));line-height:1.22;letter-spacing:-.01em;color:#f3f2f6}" +
  ".pb-tag span,.pb-h2 span,.pb-ftitle h2 span{color:var(--pb-cyan);background:linear-gradient(90deg,var(--pb-cyan),var(--pb-green));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}" +
  ".pb-root[data-size=s] .pb-hero{left:16px;right:auto;bottom:22px;width:min(calc(100% - 32px),420px)}" +
  ".pb-root[data-size=s] .pb-tag{font-size:20px}" +
  /* frame scene */
  ".pb-frame{position:absolute;left:0;top:0;z-index:4;pointer-events:none}" +
  ".pb-frame>*{pointer-events:auto}" +
  ".pb-ftitle{position:absolute;left:0;right:0;top:calc(22px * var(--pb-k));display:flex;flex-direction:column;align-items:center;gap:calc(12px * var(--pb-k));text-align:center}" +
  ".pb-ftitle h2{font-size:calc(27px * var(--pb-k));line-height:1.22;font-weight:400;letter-spacing:-.015em;color:#f4f3f7}" +
  ".pb-card{position:absolute;border-radius:calc(16px * var(--pb-k));background:var(--pb-card);border:1px solid var(--pb-line);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:0 24px 60px -20px rgba(10,10,20,.55);color:#ecebf1;font-size:calc(13px * var(--pb-k))}" +
  ".pb-photo{padding:calc(6px * var(--pb-k)) calc(6px * var(--pb-k)) 0}" +
  ".pb-photo img{width:100%;height:calc(100% - 30px * var(--pb-k));object-fit:cover;border-radius:calc(11px * var(--pb-k))}" +
  ".pb-photo .pb-cap{display:flex;justify-content:space-between;align-items:center;gap:8px;height:calc(30px * var(--pb-k));padding:0 calc(6px * var(--pb-k));color:#d7d6de}" +
  ".pb-cap span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pb-cap span:last-child{flex:none;color:var(--pb-mute);font-size:calc(11px * var(--pb-k))}" +
  ".pb-mini{display:flex;flex-wrap:wrap;align-content:flex-start;gap:calc(5px * var(--pb-k))}" +
  ".pb-mini span{display:inline-flex;align-items:center;height:calc(24px * var(--pb-k));padding:0 calc(9px * var(--pb-k));border-radius:calc(7px * var(--pb-k));background:rgba(62,198,245,.14);color:#c9eefc;font-size:calc(12px * var(--pb-k))}" +
  ".pb-mini span:first-child{background:rgba(255,201,60,.16);color:var(--pb-yellow)}" +
  ".pb-c1{left:calc(-135px * var(--pb-k));top:calc(30px * var(--pb-k));width:calc(180px * var(--pb-k));height:calc(166px * var(--pb-k))}" +
  ".pb-c2{left:calc(-82px * var(--pb-k));top:calc(232px * var(--pb-k));width:calc(150px * var(--pb-k));height:calc(132px * var(--pb-k))}" +
  ".pb-add{left:calc(-235px * var(--pb-k));top:calc(214px * var(--pb-k));display:flex;align-items:center;gap:calc(10px * var(--pb-k));height:calc(42px * var(--pb-k));padding:0 calc(8px * var(--pb-k)) 0 calc(14px * var(--pb-k));white-space:nowrap}" +
  ".pb-add b{display:grid;place-items:center;width:calc(26px * var(--pb-k));height:calc(26px * var(--pb-k));border-radius:calc(7px * var(--pb-k));background:rgba(255,255,255,.1);font-weight:400}" +
  ".pb-tools{right:calc(-92px * var(--pb-k));top:calc(22px * var(--pb-k));display:flex;gap:calc(6px * var(--pb-k));padding:calc(6px * var(--pb-k));white-space:nowrap}" +
  ".pb-tools span{display:inline-flex;align-items:center;gap:calc(8px * var(--pb-k));height:calc(30px * var(--pb-k));padding:0 calc(8px * var(--pb-k)) 0 calc(11px * var(--pb-k));border-radius:calc(9px * var(--pb-k));background:rgba(255,255,255,.06)}" +
  ".pb-key{display:inline-grid;place-items:center;min-width:calc(22px * var(--pb-k));height:calc(20px * var(--pb-k));padding:0 calc(5px * var(--pb-k));border-radius:calc(5px * var(--pb-k));background:rgba(255,255,255,.09);color:#b9b8c2;font-size:calc(11px * var(--pb-k))}" +
  ".pb-focus{right:calc(-196px * var(--pb-k));top:calc(86px * var(--pb-k));width:calc(250px * var(--pb-k));height:calc(168px * var(--pb-k));padding:calc(14px * var(--pb-k));display:flex;flex-direction:column;gap:calc(10px * var(--pb-k))}" +
  ".pb-ch{display:flex;justify-content:space-between;align-items:center;gap:12px;font-size:calc(13px * var(--pb-k));color:#ecebf1}" +
  ".pb-ch em{font-style:normal;color:var(--pb-mute);font-size:calc(12px * var(--pb-k))}" +
  ".pb-bars{flex:1;display:flex;align-items:flex-end;gap:calc(6px * var(--pb-k));min-height:0}" +
  ".pb-bars i{flex:1;background:var(--pb-cyan);border-radius:2px 2px 0 0;transform-origin:50% 100%;animation:pb-grow .7s cubic-bezier(.2,.8,.2,1) both}" +
  ".pb-bars i.pb-now{background:var(--pb-yellow)}" +
  ".pb-axis{display:flex;justify-content:space-between;font-size:calc(11px * var(--pb-k));color:var(--pb-mute)}" +
  ".pb-compose{left:calc(50% - 270px * var(--pb-k));bottom:calc(-34px * var(--pb-k));width:calc(540px * var(--pb-k));height:calc(58px * var(--pb-k));display:flex;align-items:center;padding:0 calc(18px * var(--pb-k));font-size:calc(14px * var(--pb-k));color:#f1f0f4;white-space:nowrap;overflow:hidden}" +
  ".pb-caret{display:inline-block;width:1.5px;height:1.1em;margin-left:2px;background:#f1f0f4;animation:pb-blink 1s steps(1) infinite}" +
  ".pb-toast{right:calc(-120px * var(--pb-k));bottom:calc(34px * var(--pb-k));display:flex;align-items:center;gap:calc(10px * var(--pb-k));height:calc(44px * var(--pb-k));padding:0 calc(16px * var(--pb-k)) 0 calc(10px * var(--pb-k));border-radius:calc(13px * var(--pb-k));white-space:nowrap}" +
  ".pb-toast b{display:grid;place-items:center;width:calc(22px * var(--pb-k));height:calc(22px * var(--pb-k));border-radius:50%;background:var(--pb-cyan);color:#06222e}" +
  /* phone layout of the frame scene */
  ".pb-root[data-size=s] .pb-ftitle h2{font-size:18px}" +
  ".pb-root[data-size=s] .pb-c1{left:0;top:-128px;width:112px;height:112px}" +
  ".pb-root[data-size=s] .pb-c2{left:0;top:auto;bottom:-152px;width:112px;height:104px}" +
  ".pb-root[data-size=s] .pb-add{left:124px;top:auto;bottom:-152px;height:36px}" +
  ".pb-root[data-size=s] .pb-tools{display:none}" +
  ".pb-root[data-size=s] .pb-focus{right:0;top:-128px;width:calc(100% - 124px);height:112px;padding:10px;gap:6px}" +
  ".pb-root[data-size=s] .pb-compose{left:12px;right:12px;width:auto;bottom:-26px;height:48px;font-size:12px;padding:0 12px}" +
  ".pb-root[data-size=s] .pb-toast{right:0;bottom:-104px;height:38px;font-size:12px}" +
  /* panes */
  ".pb-pane{position:absolute;top:calc(90px * var(--pb-k));bottom:0;z-index:3;overflow:hidden;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 calc(28px * var(--pb-k)),#000 calc(100% - 28px * var(--pb-k)),transparent 100%);mask-image:linear-gradient(180deg,transparent 0,#000 calc(28px * var(--pb-k)),#000 calc(100% - 28px * var(--pb-k)),transparent 100%)}" +
  ".pb-right{left:54%;right:calc(40px * var(--pb-k))}" +
  ".pb-left{left:calc(40px * var(--pb-k));right:54%}" +
  ".pb-flow{position:absolute;left:0;right:0;top:0;display:flex;flex-direction:column;gap:calc(18px * var(--pb-k));padding-bottom:calc(28px * var(--pb-k))}" +
  ".pb-flow .pb-pills{margin:0}" +
  ".pb-h2{font-size:calc(30px * var(--pb-k));line-height:1.22;font-weight:400;letter-spacing:-.018em;color:#f4f3f7;text-wrap:balance}" +
  ".pb-p{max-width:calc(440px * var(--pb-k));font-size:calc(15px * var(--pb-k));line-height:1.55;color:#a9a8b2}" +
  ".pb-tags,.pb-keys{display:flex;flex-wrap:wrap;gap:calc(8px * var(--pb-k))}" +
  ".pb-tags span,.pb-keys>*{display:inline-flex;align-items:center;gap:calc(8px * var(--pb-k));height:calc(34px * var(--pb-k));padding:0 calc(12px * var(--pb-k));border-radius:calc(9px * var(--pb-k));background:rgba(255,255,255,.07);border:1px solid var(--pb-line);font-size:calc(13px * var(--pb-k));color:#dedde4;white-space:nowrap}" +
  ".pb-keys>*{padding-right:calc(6px * var(--pb-k))}" +
  ".pb-box{display:flex;flex-direction:column;gap:calc(12px * var(--pb-k));padding:calc(18px * var(--pb-k));border-radius:calc(18px * var(--pb-k));background:rgba(28,28,33,.86);border:1px solid var(--pb-line)}" +
  ".pb-seg{display:flex;gap:2px;padding:3px;border-radius:calc(9px * var(--pb-k));background:rgba(255,255,255,.05)}" +
  ".pb-seg button{height:calc(28px * var(--pb-k));padding:0 calc(12px * var(--pb-k));border-radius:calc(7px * var(--pb-k));font-size:calc(12px * var(--pb-k));color:var(--pb-mute);transition:background .3s,color .3s}" +
  ".pb-seg button.pb-on{background:rgba(255,255,255,.1);color:#f1f0f4}" +
  ".pb-big{height:calc(116px * var(--pb-k));flex:none}" +
  ".pb-thin{gap:calc(3px * var(--pb-k))}" +
  ".pb-hours{height:calc(100px * var(--pb-k));flex:none;gap:calc(4px * var(--pb-k))}" +
  ".pb-hours i.pb-idle{height:calc(9px * var(--pb-k));background:rgba(255,255,255,.07)}" +
  ".pb-axis5 span{flex:1;text-align:center}.pb-axis5 span:first-child{text-align:left}.pb-axis5 span:last-child{text-align:right}" +
  ".pb-foot{font-size:calc(12px * var(--pb-k));color:var(--pb-mute)}" +
  ".pb-tight{margin-top:calc(-12px * var(--pb-k))}" +
  ".pb-badge{display:inline-flex;align-items:center;height:calc(26px * var(--pb-k));padding:0 calc(10px * var(--pb-k));border-radius:calc(8px * var(--pb-k));background:rgba(255,255,255,.08);font-size:calc(12px * var(--pb-k));color:#d5d4dc;white-space:nowrap}" +
  ".pb-lime{color:var(--pb-yellow)}" +
  ".pb-meter{height:calc(22px * var(--pb-k));border-radius:99px;background:rgba(255,255,255,.06);overflow:hidden}" +
  ".pb-meter i{display:block;height:100%;width:100%;border-radius:99px;background:var(--pb-cyan)}" +
  ".pb-legend{display:flex;flex-wrap:wrap;gap:calc(8px * var(--pb-k)) calc(22px * var(--pb-k));font-size:calc(12px * var(--pb-k));color:#c2c1ca}" +
  ".pb-legend span{display:inline-flex;align-items:center;gap:7px}" +
  ".pb-dot{width:7px;height:7px;border-radius:50%;background:var(--pb-cyan)}.pb-dot.pb-off{background:#4a4952}" +
  ".pb-big-n{font-size:calc(34px * var(--pb-k));line-height:1;color:var(--pb-yellow);background:linear-gradient(180deg,var(--pb-yellow),var(--pb-orange));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}.pb-big-n small{font-size:.45em;color:var(--pb-mute);margin-left:2px}" +
  ".pb-ticks{display:flex;justify-content:space-between;height:calc(26px * var(--pb-k))}" +
  ".pb-ticks i{width:2px;border-radius:1px;background:var(--pb-cyan);opacity:.85}.pb-ticks i.pb-y{background:var(--pb-yellow)}" +
  ".pb-chip i.pb-live{background:var(--pb-yellow);box-shadow:0 0 0 3px rgba(255,201,60,.14)}" +
  ".pb-root[data-size=s] .pb-pane{top:53%;left:16px;right:16px}" +
  ".pb-root[data-short] .pb-pane{bottom:56px}" +
  ".pb-root[data-size=m] .pb-add{left:calc(-110px * var(--pb-k));top:calc(378px * var(--pb-k))}" +
  ".pb-root[data-size=m] .pb-tools{top:calc(-58px * var(--pb-k))}" +
  ".pb-root[data-size=s] .pb-h2{font-size:22px}" +
  /* listes du parcours */
  ".pb-list{list-style:none;display:flex;flex-direction:column}" +
  ".pb-list li{display:grid;grid-template-columns:calc(78px * var(--pb-k)) 1fr;gap:calc(10px * var(--pb-k));padding:calc(10px * var(--pb-k)) 0;border-top:1px solid var(--pb-line);font-size:calc(14px * var(--pb-k));color:#ecebf1}" +
  ".pb-list li:first-child{border-top:0;padding-top:0}" +
  ".pb-list em{font-style:normal;font-variant-numeric:tabular-nums;font-size:calc(12px * var(--pb-k));color:var(--pb-yellow);padding-top:2px}" +
  ".pb-list small{display:block;margin-top:2px;font-size:calc(12px * var(--pb-k));color:var(--pb-mute)}" +
  ".pb-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:calc(12px * var(--pb-k))}" +
  ".pb-stats .pb-foot{margin-top:6px}" +
  /* tous les projets */
  ".pb-more{position:relative;padding:calc(96px * var(--pb-k)) calc(40px * var(--pb-k)) calc(80px * var(--pb-k));background:var(--pb-ink)}" +
  ".pb-more-head{display:flex;flex-direction:column;align-items:flex-start;gap:calc(16px * var(--pb-k));margin-bottom:calc(40px * var(--pb-k))}" +
  ".pb-more-head .pb-h2{font-size:calc(40px * var(--pb-k))}" +
  ".pb-grid-p{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:calc(18px * var(--pb-k))}" +
  ".pb-pcard{display:flex;flex-direction:column;gap:calc(12px * var(--pb-k));padding:calc(8px * var(--pb-k)) calc(8px * var(--pb-k)) calc(16px * var(--pb-k));border-radius:calc(18px * var(--pb-k));background:rgba(28,28,33,.86);border:1px solid var(--pb-line);transition:border-color .3s,transform .45s cubic-bezier(.2,.8,.2,1)}" +
  ".pb-pcard img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:calc(12px * var(--pb-k));filter:saturate(.9)}" +
  ".pb-pmeta{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:0 calc(8px * var(--pb-k));font-size:calc(16px * var(--pb-k));color:#f4f3f7}" +
  ".pb-pmeta b{font-weight:400;color:var(--pb-mute);transition:transform .35s cubic-bezier(.2,.8,.2,1),color .3s}" +
  ".pb-ptags{display:flex;flex-wrap:wrap;gap:6px;padding:0 calc(8px * var(--pb-k))}" +
  ".pb-ptags span{height:calc(24px * var(--pb-k));display:inline-flex;align-items:center;padding:0 calc(9px * var(--pb-k));border-radius:calc(7px * var(--pb-k));background:rgba(255,255,255,.06);font-size:calc(12px * var(--pb-k));color:#c2c1ca}" +
  ".pb-root[data-size=s] .pb-more,.pb-root[data-size=m] .pb-more{padding:64px 16px}" +
  ".pb-root[data-size=s] .pb-more-head .pb-h2{font-size:28px}" +
  ".pb-root[data-size=m] .pb-grid-p{grid-template-columns:repeat(2,minmax(0,1fr))}.pb-root[data-size=s] .pb-grid-p{grid-template-columns:1fr}" +
  /* compétences */
  ".pb-skills{padding-top:0}" +
  ".pb-sgrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:calc(12px * var(--pb-k))}" +
  ".pb-scard{display:flex;align-items:center;gap:calc(14px * var(--pb-k));padding:calc(14px * var(--pb-k));border-radius:calc(16px * var(--pb-k));background:rgba(28,28,33,.86);border:1px solid var(--pb-line);font-size:calc(15px * var(--pb-k));color:#f4f3f7;transition:border-color .3s,transform .45s cubic-bezier(.2,.8,.2,1)}" +
  ".pb-scard small{display:block;margin-top:2px;font-size:calc(12px * var(--pb-k));color:var(--pb-mute)}" +
  ".pb-sicon{display:grid;place-items:center;flex:none;width:calc(48px * var(--pb-k));height:calc(48px * var(--pb-k));border-radius:calc(12px * var(--pb-k));background:rgba(62,198,245,.08);box-shadow:inset 0 0 0 1px rgba(62,198,245,.16)}" +
  ".pb-sicon img{width:calc(26px * var(--pb-k));height:calc(26px * var(--pb-k))}" +
  ".pb-root[data-size=m] .pb-sgrid{grid-template-columns:repeat(2,minmax(0,1fr))}.pb-root[data-size=s] .pb-sgrid{grid-template-columns:1fr}" +
  /* contact */
  ".pb-contact{border-top:1px solid var(--pb-line);background:radial-gradient(60% 100% at 100% 0%,rgba(255,201,60,.05),transparent 60%),var(--pb-ink)}" +
  ".pb-cwrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:calc(48px * var(--pb-k));align-items:start}" +
  ".pb-cwrap .pb-more-head{margin:0}" +
  ".pb-form{display:flex;flex-direction:column;gap:calc(14px * var(--pb-k));padding:calc(22px * var(--pb-k));border-radius:calc(20px * var(--pb-k));background:rgba(28,28,33,.86);border:1px solid var(--pb-line)}" +
  ".pb-frow{display:grid;grid-template-columns:1fr 1fr;gap:calc(14px * var(--pb-k))}" +
  ".pb-form label{display:flex;flex-direction:column;gap:8px;font-size:calc(13px * var(--pb-k));color:#c2c1ca}" +
  ".pb-form :where(input,textarea){width:100%;font:inherit;font-size:calc(15px * var(--pb-k));color:#f4f3f7;background:rgba(255,255,255,.05);border:1px solid var(--pb-line);border-radius:calc(11px * var(--pb-k));padding:calc(12px * var(--pb-k)) calc(14px * var(--pb-k));outline:none;transition:border-color .25s,background .25s}" +
  ".pb-form textarea{resize:vertical;min-height:calc(140px * var(--pb-k))}" +
  ".pb-form :where(input,textarea)::placeholder{color:#64636c}" +
  ".pb-form :where(input,textarea):focus{border-color:var(--pb-cyan);background:rgba(255,255,255,.07)}" +
  ".pb-form .pb-fcta{align-self:flex-start}" +
  ".pb-root[data-size=s] .pb-cwrap,.pb-root[data-size=m] .pb-cwrap{grid-template-columns:1fr}.pb-root[data-size=s] .pb-frow{grid-template-columns:1fr}" +
  /* footer */
  ".pb-footer{position:relative;padding:calc(72px * var(--pb-k)) calc(40px * var(--pb-k)) calc(28px * var(--pb-k));border-top:1px solid var(--pb-line);background:radial-gradient(70% 120% at 0% 0%,rgba(62,198,245,.07),transparent 60%),var(--pb-ink);font-size:calc(13px * var(--pb-k));color:var(--pb-mute)}" +
  ".pb-fmain{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:calc(48px * var(--pb-k));align-items:end}" +
  ".pb-fcall{display:flex;flex-direction:column;align-items:flex-start;gap:calc(20px * var(--pb-k))}" +
  ".pb-fcall .pb-h2{font-size:calc(40px * var(--pb-k))}" +
  ".pb-fcta{height:calc(46px * var(--pb-k));padding:0 calc(20px * var(--pb-k));border-radius:calc(12px * var(--pb-k));gap:10px;font-size:calc(15px * var(--pb-k))}" +
  ".pb-fcta b{display:inline-block;transition:transform .35s cubic-bezier(.2,.8,.2,1)}" +
  ".pb-fcols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:calc(24px * var(--pb-k))}" +
  ".pb-fcols div{display:flex;flex-direction:column;align-items:flex-start;gap:calc(10px * var(--pb-k));min-width:0}" +
  ".pb-fcols h3{font-size:calc(11px * var(--pb-k));font-weight:500;letter-spacing:.02em;color:var(--pb-mute);margin-bottom:calc(4px * var(--pb-k))}" +
  ".pb-fcols a{color:#f1f0f4;overflow-wrap:anywhere;transition:color .25s}" +
  ".pb-fbar{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:calc(64px * var(--pb-k));padding-top:calc(20px * var(--pb-k));border-top:1px solid var(--pb-line)}" +
  ".pb-fbar a{color:#e9e8ee}" +
  ".pb-fbrand{display:inline-flex;align-items:center;gap:14px}.pb-fbrand img{height:calc(44px * var(--pb-k));width:auto;display:block}" +
  ".pb-logo{display:grid;place-items:center;width:calc(34px * var(--pb-k));height:calc(34px * var(--pb-k));border-radius:calc(9px * var(--pb-k));background:rgba(255,255,255,.05);transition:background .3s}" +
  ".pb-logo img{width:calc(26px * var(--pb-k));height:calc(26px * var(--pb-k));display:block;filter:drop-shadow(0 0 6px rgba(62,198,245,.35))}" +
  ".pb-logo:hover{background:rgba(255,255,255,.1)}" +
  ".pb-fbar a b{display:inline-block;transition:transform .35s cubic-bezier(.2,.8,.2,1)}" +
  ".pb-root[data-size=s] .pb-footer,.pb-root[data-size=m] .pb-footer{padding:48px 16px 72px}" +
  ".pb-root[data-size=s] .pb-fmain,.pb-root[data-size=m] .pb-fmain{grid-template-columns:1fr;gap:40px}" +
  ".pb-root[data-size=s] .pb-fcols{grid-template-columns:repeat(2,minmax(0,1fr))}" +
  ".pb-root[data-size=s] .pb-fcall .pb-h2{font-size:28px}" +
  /* the bar's right end sits in 21st's preview-button corner on small frames, so it stacks to the left there */
  ".pb-root[data-size=s] .pb-fbar,.pb-root[data-size=m] .pb-fbar{flex-direction:column;align-items:flex-start;margin-top:40px}" +
  "@keyframes pb-blink{0%,100%{opacity:1}50%{opacity:.35}}" +
  "@keyframes pb-grow{from{transform:scaleY(.04)}to{transform:scaleY(1)}}" +
  "@media (hover:hover) and (pointer:fine){.pb-link:hover{color:#fff}.pb-cta:hover{filter:brightness(1.06)}.pb-fcta:hover b{transform:translateX(4px)}.pb-fbar a:hover b{transform:translateY(-3px)}.pb-fcols a:hover{color:var(--pb-yellow)}.pb-scard:hover{border-color:rgba(62,198,245,.35);transform:translateY(-3px)}.pb-pcard:hover{border-color:rgba(255,201,60,.35);transform:translateY(-4px)}.pb-pcard:hover .pb-pmeta b{color:var(--pb-yellow);transform:translate(3px,-3px)}.pb-photo:hover img{filter:brightness(1.08)}.pb-menu li a:hover{background:rgba(255,255,255,.06)}.pb-grid:hover{color:#fff}.pb-tags span:hover,.pb-keys>*:hover{background:rgba(255,255,255,.12)}.pb-seg button:hover{color:#f1f0f4}}" +
  "@media (prefers-reduced-motion:reduce){.pb-bars i,.pb-status i,.pb-chip i,.pb-caret{animation:none}.pb-pill,.pb-badges,.pb-tag,.pb-menu,.pb-menu li,.pb-menu-foot,.pb-dots i{transition:none;filter:none}}"
