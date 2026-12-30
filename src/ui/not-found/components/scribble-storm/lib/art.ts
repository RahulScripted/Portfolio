import mascotSvg from "@/asset/svgs/mascot-flower.svg"
// Loaded as text (see turbopack.rules in next.config.ts); paths are pulled out of it by id below.
const MASCOT: string = mascotSvg
function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const INK = "#252a37"
const RED = "#b4412f"
const PAPER = "#fbf7ee"
const SHADE = "#e9e1cf"
const HAND = "'Segoe Print','Comic Sans MS',cursive"
const MONO = "ui-monospace,Menlo,Consolas,monospace"

const n = (v: number) => v.toFixed(1)
const url = (svg: string) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg)

function crack(w: number, h: number, R: () => number) {
  let x = w * (0.15 + R() * 0.3)
  let y = 0
  let d = "M " + n(x) + " " + n(y)
  while (y < h) {
    x += (R() - 0.5) * w * 0.22
    y += h * (0.12 + R() * 0.12)
    d += " L " + n(x) + " " + n(Math.min(y, h))
  }
  return `<path d="${d}" fill="none" stroke="${RED}" stroke-width="${n(Math.max(1.5, w * 0.012))}" stroke-linecap="round" stroke-linejoin="round"/>`
}

function lines(x: number, y: number, w: number, gap: number, count: number, R: () => number, sw: number) {
  let out = ""
  for (let i = 0; i < count; i++) out += `<path d="M ${n(x)} ${n(y + i * gap)} h ${n(w * (0.55 + R() * 0.45))}" stroke="${INK}" stroke-opacity=".55" stroke-width="${n(sw)}" stroke-linecap="round"/>`
  return out
}

function browser(w: number, h: number, R: () => number) {
  const sw = Math.max(1.2, w * 0.008)
  const bar = h * 0.13
  const mode = Math.floor(R() * 4)
  let body = `<rect x="${n(w * 0.06)}" y="${n(bar + h * 0.07)}" width="${n(w * 0.88)}" height="${n(h * 0.3)}" rx="${n(w * 0.02)}" fill="${SHADE}" stroke="${INK}" stroke-width="${n(sw)}"/>`
  body += lines(w * 0.06, bar + h * 0.48, w * 0.8, h * 0.08, 4, R, sw * 1.6)
  if (mode === 0) body += `<text x="${n(w / 2)}" y="${n(bar + h * 0.3)}" text-anchor="middle" font-family="${HAND}" font-weight="700" font-size="${n(h * 0.2)}" fill="${RED}">500</text>`
  if (mode === 1) body += `<path d="M ${n(w * 0.3)} ${n(bar + h * 0.12)} L ${n(w * 0.7)} ${n(bar + h * 0.33)} M ${n(w * 0.7)} ${n(bar + h * 0.12)} L ${n(w * 0.3)} ${n(bar + h * 0.33)}" stroke="${RED}" stroke-width="${n(sw * 2.2)}" stroke-linecap="round"/>`
  if (mode === 2) body += `<path d="M ${n(w / 2)} ${n(bar + h * 0.1)} L ${n(w * 0.62)} ${n(bar + h * 0.33)} L ${n(w * 0.38)} ${n(bar + h * 0.33)} Z" fill="none" stroke="${RED}" stroke-width="${n(sw * 2)}" stroke-linejoin="round"/><path d="M ${n(w / 2)} ${n(bar + h * 0.17)} v ${n(h * 0.08)}" stroke="${RED}" stroke-width="${n(sw * 2)}" stroke-linecap="round"/>`
  if (mode === 3) body += `<rect x="${n(w * 0.5)}" y="${n(h * 0.8)}" width="${n(w * 0.44)}" height="${n(h * 0.12)}" rx="${n(h * 0.03)}" fill="${RED}"/><text x="${n(w * 0.72)}" y="${n(h * 0.885)}" text-anchor="middle" font-family="${MONO}" font-weight="700" font-size="${n(h * 0.065)}" fill="#fff">Error</text>`
  return (
    `<rect x="${n(sw)}" y="${n(sw)}" width="${n(w - sw * 2)}" height="${n(h - sw * 2)}" rx="${n(w * 0.035)}" fill="${PAPER}" stroke="${INK}" stroke-width="${n(sw * 1.4)}"/>` +
    `<path d="M ${n(sw)} ${n(bar)} H ${n(w - sw)}" stroke="${INK}" stroke-width="${n(sw)}"/>` +
    [0, 1, 2].map((i) => `<circle cx="${n(w * (0.06 + i * 0.045))}" cy="${n(bar / 2)}" r="${n(bar * 0.17)}" fill="${i === 0 ? RED : "none"}" stroke="${INK}" stroke-width="${n(sw)}"/>`).join("") +
    `<rect x="${n(w * 0.24)}" y="${n(bar * 0.28)}" width="${n(w * 0.6)}" height="${n(bar * 0.44)}" rx="${n(bar * 0.22)}" fill="${SHADE}" stroke="${INK}" stroke-opacity=".6" stroke-width="${n(sw * 0.8)}"/>` +
    body +
    (R() < 0.6 ? crack(w, h, R) : "")
  )
}

function phone(w: number, h: number, R: () => number) {
  const sw = Math.max(1.2, w * 0.012)
  const sx = w * 0.08
  const sy = h * 0.07
  let screen = `<rect x="${n(sx + w * 0.06)}" y="${n(sy + h * 0.06)}" width="${n(w - sx * 2 - w * 0.12)}" height="${n(h * 0.2)}" rx="${n(w * 0.04)}" fill="${SHADE}" stroke="${INK}" stroke-width="${n(sw)}"/>`
  screen += lines(sx + w * 0.06, sy + h * 0.36, w * 0.66, h * 0.065, 5, R, sw * 1.4)
  if (R() < 0.5) screen += `<circle cx="${n(w / 2)}" cy="${n(h * 0.78)}" r="${n(w * 0.12)}" fill="none" stroke="${INK}" stroke-opacity=".35" stroke-width="${n(sw * 1.6)}"/><path d="M ${n(w / 2)} ${n(h * 0.78 - w * 0.12)} A ${n(w * 0.12)} ${n(w * 0.12)} 0 0 1 ${n(w / 2 + w * 0.12)} ${n(h * 0.78)}" fill="none" stroke="${RED}" stroke-width="${n(sw * 1.6)}" stroke-linecap="round"/>`
  else screen += `<text x="${n(w / 2)}" y="${n(h * 0.82)}" text-anchor="middle" font-family="${HAND}" font-weight="700" font-size="${n(w * 0.2)}" fill="${RED}">!</text>`
  return (
    `<rect x="${n(sw)}" y="${n(sw)}" width="${n(w - sw * 2)}" height="${n(h - sw * 2)}" rx="${n(w * 0.16)}" fill="${INK}"/>` +
    `<rect x="${n(sx)}" y="${n(sy)}" width="${n(w - sx * 2)}" height="${n(h - sy * 2)}" rx="${n(w * 0.1)}" fill="${PAPER}"/>` +
    `<rect x="${n(w * 0.38)}" y="${n(sy * 0.6)}" width="${n(w * 0.24)}" height="${n(h * 0.025)}" rx="${n(h * 0.0125)}" fill="${INK}"/>` +
    screen +
    (R() < 0.7 ? crack(w, h, R) : "")
  )
}

const CALLS = ["GET /api/users", "POST /checkout", "GET /page", "PUT /cart", "GET /api/auth", "POST /login"]
const CODES = ["500", "404", "502", "503", "ERR"]

function api(w: number, h: number, R: () => number) {
  const sw = Math.max(1.2, w * 0.008)
  const call = CALLS[Math.floor(R() * CALLS.length)]
  const code = CODES[Math.floor(R() * CODES.length)]
  return (
    `<rect x="${n(sw)}" y="${n(sw)}" width="${n(w - sw * 2)}" height="${n(h - sw * 2)}" rx="${n(w * 0.04)}" fill="${PAPER}" stroke="${INK}" stroke-width="${n(sw * 1.4)}"/>` +
    `<text x="${n(w * 0.07)}" y="${n(h * 0.24)}" font-family="${MONO}" font-weight="700" font-size="${n(h * 0.12)}" fill="${INK}">${call}</text>` +
    `<rect x="${n(w * 0.07)}" y="${n(h * 0.36)}" width="${n(w * 0.26)}" height="${n(h * 0.16)}" rx="${n(h * 0.04)}" fill="${RED}"/>` +
    `<text x="${n(w * 0.2)}" y="${n(h * 0.475)}" text-anchor="middle" font-family="${MONO}" font-weight="700" font-size="${n(h * 0.11)}" fill="#fff">${code}</text>` +
    `<text x="${n(w * 0.38)}" y="${n(h * 0.475)}" font-family="${HAND}" font-size="${n(h * 0.11)}" fill="${INK}">timeout</text>` +
    `<text x="${n(w * 0.07)}" y="${n(h * 0.68)}" font-family="${MONO}" font-size="${n(h * 0.1)}" fill="${INK}" fill-opacity=".6">{ "error": null }</text>` +
    lines(w * 0.07, h * 0.82, w * 0.7, h * 0.09, 2, R, sw * 1.4)
  )
}

function database(w: number, h: number, R: () => number) {
  const sw = Math.max(1.4, w * 0.012)
  const rx = w * 0.42
  const ry = h * 0.1
  const cx = w / 2
  let disks = ""
  for (let i = 0; i < 3; i++) {
    const y = h * (0.18 + i * 0.25)
    disks += `<path d="M ${n(cx - rx)} ${n(y)} V ${n(y + h * 0.2)} A ${n(rx)} ${n(ry)} 0 0 0 ${n(cx + rx)} ${n(y + h * 0.2)} V ${n(y)}" fill="${i % 2 ? SHADE : PAPER}" stroke="${INK}" stroke-width="${n(sw)}"/>`
  }
  return (
    disks +
    `<ellipse cx="${n(cx)}" cy="${n(h * 0.18)}" rx="${n(rx)}" ry="${n(ry)}" fill="${PAPER}" stroke="${INK}" stroke-width="${n(sw)}"/>` +
    `<path d="M ${n(cx + w * 0.05)} ${n(h * 0.3)} L ${n(cx - w * 0.12)} ${n(h * 0.58)} H ${n(cx + w * 0.06)} L ${n(cx - w * 0.08)} ${n(h * 0.88)}" fill="none" stroke="${RED}" stroke-width="${n(sw * 2)}" stroke-linejoin="round" stroke-linecap="round"/>` +
    (R() < 0.5 ? `<text x="${n(cx)}" y="${n(h * 0.99)}" text-anchor="middle" font-family="${MONO}" font-weight="700" font-size="${n(h * 0.09)}" fill="${INK}">0 rows</text>` : "")
  )
}

type Kind = "browser" | "phone" | "api" | "db"
const DRAW: Record<Kind, (w: number, h: number, R: () => number) => string> = { browser, phone, api, db: database }
const RATIO: Record<Kind, number> = { browser: 0.72, phone: 1.9, api: 0.5, db: 1.15 }
const TOKENS = ["&lt;/&gt;", "{ }", "404", "500", "null", "ERR", "GET", "POST", "SQL", "200?", "timeout", "undefined", "NaN", "() =&gt;", "&lt;div&gt;", "fetch()", "502", "CORS", "SELECT *", "await"]

function rack(x: number, y: number, w: number, h: number, R: () => number) {
  const sw = Math.max(2, w * 0.012)
  let units = ""
  for (let i = 0; i < 6; i++) {
    const uy = y + h * (0.06 + i * 0.15)
    units += `<rect x="${n(x + w * 0.08)}" y="${n(uy)}" width="${n(w * 0.84)}" height="${n(h * 0.12)}" rx="${n(w * 0.02)}" fill="${i % 2 ? "#3a4256" : "#2f3647"}" stroke="${INK}" stroke-width="${n(sw * 0.6)}"/>`
    for (let k = 0; k < 4; k++) units += `<circle cx="${n(x + w * (0.18 + k * 0.07))}" cy="${n(uy + h * 0.06)}" r="${n(w * 0.018)}" fill="${R() < 0.4 ? RED : "#7fc29b"}"/>`
    units += `<path d="M ${n(x + w * 0.5)} ${n(uy + h * 0.04)} h ${n(w * 0.34)} M ${n(x + w * 0.5)} ${n(uy + h * 0.08)} h ${n(w * 0.26)}" stroke="#8a93a8" stroke-width="${n(sw * 0.6)}"/>`
  }
  let sparks = ""
  for (let k = 0; k < 9; k++) {
    const a = -Math.PI * (0.1 + R() * 0.8)
    const r0 = w * 0.08
    const r1 = r0 + w * (0.12 + R() * 0.2)
    const sx = x + w * 0.86
    const sy = y + h * 0.22
    sparks += `<path d="M ${n(sx + Math.cos(a) * r0)} ${n(sy + Math.sin(a) * r0)} L ${n(sx + Math.cos(a) * r1)} ${n(sy + Math.sin(a) * r1)}" stroke="#f2b33d" stroke-width="${n(sw)}" stroke-linecap="round"/>`
  }
  return (
    `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(w * 0.04)}" fill="#20252f" stroke="${INK}" stroke-width="${n(sw * 1.5)}"/>` +
    units +
    sparks +
    `<path d="M ${n(x + w * 0.3)} ${n(y - h * 0.02)} C ${n(x + w * 0.2)} ${n(y - h * 0.18)} ${n(x + w * 0.5)} ${n(y - h * 0.2)} ${n(x + w * 0.42)} ${n(y - h * 0.34)}" fill="none" stroke="#8a93a8" stroke-opacity=".6" stroke-width="${n(w * 0.06)}" stroke-linecap="round"/>`
  )
}

const plates = new Map<string, string>()

export function plateArt(kind: "wide" | "tall") {
  const hit = plates.get(kind)
  if (hit) return hit
  const W = kind === "wide" ? 1536 : 1024
  const H = kind === "wide" ? 1024 : 1536
  const cx = W / 2
  const cy = H * (kind === "wide" ? 0.46 : 0.36)
  const m = Math.min(W, H)
  const R = rng(kind === "wide" ? 404 : 405)
  let streaks = ""
  for (let i = 0; i < 140; i++) {
    const a = R() * Math.PI * 2
    const r0 = m * (0.3 + R() * 0.25)
    const r1 = r0 + m * (0.2 + R() * 0.6)
    const wd = m * (0.002 + R() * 0.008)
    const nx = -Math.sin(a) * wd
    const ny = Math.cos(a) * wd
    const x0 = cx + Math.cos(a) * r0
    const y0 = cy + Math.sin(a) * r0
    const x1 = cx + Math.cos(a) * r1
    const y1 = cy + Math.sin(a) * r1
    streaks += `<path d="M ${n(x0)} ${n(y0)} L ${n(x1 + nx)} ${n(y1 + ny)} L ${n(x1 - nx)} ${n(y1 - ny)} Z" fill="#2b3550" fill-opacity="${(0.25 + R() * 0.45).toFixed(2)}"/>`
  }
  let tokens = ""
  for (let i = 0; i < 46; i++) {
    const a = R() * Math.PI * 2
    const r = m * (0.34 + R() * 0.55)
    const fs = m * (0.016 + R() * 0.018) * (0.6 + r / m)
    const t = TOKENS[i % TOKENS.length]
    const red = /404|500|502|ERR|NaN/.test(t)
    tokens += `<text x="${n(cx + Math.cos(a) * r * 1.25)}" y="${n(cy + Math.sin(a) * r)}" transform="rotate(${n((a * 180) / Math.PI + 90)} ${n(cx + Math.cos(a) * r * 1.25)} ${n(cy + Math.sin(a) * r)})" text-anchor="middle" font-family="${HAND}" font-weight="700" font-size="${n(fs)}" fill="${red ? RED : INK}" fill-opacity="${red ? 0.75 : 0.45}">${t}</text>`
  }
  const kinds: Kind[] = ["browser", "phone", "api", "db", "browser", "phone", "api", "browser"]
  const cards: string[] = []
  const N = 64
  for (let i = 0; i < N; i++) {
    const t = i / N
    const a = i * 2.399 + t * 1.4
    const r = m * (0.36 + 0.62 * Math.pow(t, 0.85))
    const kind = kinds[i % kinds.length]
    const w = m * (0.05 + 0.13 * t) * (kind === "phone" ? 0.62 : kind === "db" ? 0.7 : 1) * (0.85 + R() * 0.3)
    const h = w * RATIO[kind]
    const x = cx + Math.cos(a) * r * 1.3
    const y = cy + Math.sin(a) * r
    const rot = (a * 180) / Math.PI + 90 + (R() - 0.5) * 50
    cards.push(
      `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(rot)}) translate(${n(-w / 2)} ${n(-h / 2)})"><rect x="${n(w * 0.04)}" y="${n(h * 0.06)}" width="${n(w)}" height="${n(h)}" rx="${n(w * 0.06)}" fill="#1c2233" fill-opacity=".22"/>${DRAW[kind](w, h, R)}</g>`,
    )
  }
  const box = kind === "wide" ? [20, 720, 320, 290] : [16, 1180, 300, 340]
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">` +
    `<defs><radialGradient id="g" cx="${n(cx / W)}" cy="${n(cy / H)}" r="0.75"><stop offset="0" stop-color="#fbf3e2"/><stop offset=".3" stop-color="#f1e4c9"/><stop offset=".62" stop-color="#b9bfcc"/><stop offset="1" stop-color="#55627f"/></radialGradient></defs>` +
    `<rect width="${W}" height="${H}" fill="url(#g)"/>` +
    streaks +
    tokens +
    cards.join("") +
    rack(box[0], box[1], box[2], box[3], R) +
    `</svg>`
  const out = url(svg)
  plates.set(kind, out)
  return out
}

export const SHEET_SIZES: [number, number][] = [
  [520, 380],
  [300, 560],
  [500, 260],
  [300, 560],
  [520, 380],
  [420, 480],
]
const SHEET_KIND: Kind[] = ["browser", "phone", "api", "phone", "browser", "db"]
const sheets = new Map<number, string>()

export function sheetArt(i: number) {
  const hit = sheets.get(i)
  if (hit) return hit
  const [w, h] = SHEET_SIZES[i]
  const out = url(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${DRAW[SHEET_KIND[i]](w, h, rng(900 + i))}</svg>`)
  sheets.set(i, out)
  return out
}

type Eyes = "up" | "side" | "wide" | "shut" | "happy"
type Mouth = "o" | "wave" | "scream" | "smile" | "grin"
type Look = { eyes: Eyes; mouth: Mouth; cheeks?: boolean; big?: boolean }
const part = (id: string) => MASCOT.match(new RegExp('id="' + id + '"[^>]*d="([^"]+)"'))?.[1] ?? ""
const BODY = part("body")
const WHITE = [part("wL"), part("wR")]
const PUPIL = [part("pL"), part("pR")]
const SMILE = part("mouth")
const EYE: [number, number][] = [[431.6, 368.5], [327, 384]]
const LOOKS: Look[] = [
  { eyes: "up", mouth: "o" },
  { eyes: "side", mouth: "wave" },
  { eyes: "wide", mouth: "scream" },
  { eyes: "shut", mouth: "scream" },
  { eyes: "wide", mouth: "scream", big: true },
  { eyes: "happy", mouth: "smile", cheeks: true },
  { eyes: "happy", mouth: "grin", cheeks: true },
]
function eyes(kind: Eyes, big?: boolean) {
  return EYE.map(([x, y], k) => {
    if (kind === "shut") {
      const s = k === 0 ? -1 : 1
      return `<path d="M ${x - 14 * s} ${y - 16} L ${x + 13 * s} ${y} L ${x - 14 * s} ${y + 16}" fill="none" stroke="#000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`
    }
    if (kind === "happy") return `<path d="M ${x - 20} ${y + 8} Q ${x} ${y - 20} ${x + 20} ${y + 8}" fill="none" stroke="#000" stroke-width="8" stroke-linecap="round"/>`
    const white = `<path d="${WHITE[k]}" fill="#fff"${big ? ` transform="translate(${x} ${y}) scale(1.14) translate(${-x} ${-y})"` : ""}/>`
    if (kind === "up") return white + `<g clip-path="url(#e${k})"><path d="${PUPIL[k]}"/></g>`
    const [dx, dy, r] = kind === "side" ? [13, -3, 15] : [0, 2, 8]
    return white + `<g clip-path="url(#e${k})"><circle cx="${x + dx}" cy="${y + dy}" r="${r}"/></g>`
  }).join("")
}
function mouth(kind: Mouth) {
  if (kind === "smile") return `<path d="${SMILE}"/>`
  if (kind === "o") return `<circle cx="383" cy="397" r="8" fill="none" stroke="#000" stroke-width="5"/>`
  if (kind === "wave") return `<path d="M 365 397 q 6 -7 12 0 t 12 0 t 12 0" fill="none" stroke="#000" stroke-width="5" stroke-linecap="round"/>`
  if (kind === "scream") return `<ellipse cx="383" cy="403" rx="13" ry="16"/><ellipse cx="383" cy="411" rx="8" ry="6" fill="#ff8fa3"/>`
  return `<path d="M 364 391 Q 383 426 402 391 Z" stroke="#000" stroke-width="3" stroke-linejoin="round"/><ellipse cx="383" cy="406" rx="7" ry="4" fill="#ff8fa3"/>`
}
const faces = new Map<number, string>()
export function faceArt(i: number) {
  const hit = faces.get(i)
  if (hit) return hit
  const l = LOOKS[i]
  const cheeks = l.cheeks ? `<ellipse cx="462" cy="398" rx="13" ry="8" fill="#ff8fa3" fill-opacity=".7"/><ellipse cx="296" cy="414" rx="13" ry="8" fill="#ff8fa3" fill-opacity=".7"/>` : ""
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="259" height="268" viewBox="135 122 480 497">` +
    `<defs>${WHITE.map((d, k) => `<clipPath id="e${k}"><path d="${d}"/></clipPath>`).join("")}</defs>` +
    `<path d="${BODY}" fill="#FE713B"/>` +
    cheeks +
    eyes(l.eyes, l.big) +
    mouth(l.mouth) +
    `</svg>`
  const out = url(svg)
  faces.set(i, out)
  return out
}
let pencil = ""
export function pencilArt() {
  if (pencil) return pencil
  const ang = (-Math.atan2(760, 1272) * 180) / Math.PI
  const T = 34
  const hex = `<rect x="-560" y="${-T}" width="1120" height="${2 * T}" fill="#f6c443"/><rect x="-560" y="${-T}" width="1120" height="${T * 0.55}" fill="#fbd96a"/><rect x="-560" y="${T * 0.35}" width="1120" height="${T * 0.65}" fill="#d99a1e"/><path d="M -560 ${-T * 0.45} H 560 M -560 ${T * 0.35} H 560" stroke="#b97f12" stroke-width="3" stroke-opacity=".55"/>`
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="1272" height="760" viewBox="0 0 1272 760"><g transform="translate(636 380) rotate(${n(ang)})">` +
    `<ellipse cx="20" cy="${T + 26}" rx="700" ry="18" fill="#1c2233" fill-opacity=".18"/>` +
    `<path d="M -560 ${-T} L -700 0 L -560 ${T} Z" fill="#eccfa0" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
    `<path d="M -660 -10 L -718 0 L -660 10 Z" fill="${INK}"/>` +
    hex +
    `<rect x="560" y="${-T - 2}" width="70" height="${2 * T + 4}" fill="#b9bfcc"/><path d="M 578 ${-T} V ${T} M 596 ${-T} V ${T} M 614 ${-T} V ${T}" stroke="#7b8396" stroke-width="5"/>` +
    `<path d="M 630 ${-T} H 690 Q 718 ${-T} 718 0 Q 718 ${T} 690 ${T} H 630 Z" fill="#ef8b8b"/>` +
    `<path d="M -560 ${-T} H 690 Q 718 ${-T} 718 0 Q 718 ${T} 690 ${T} H -560" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
    `</g></svg>`
  pencil = url(svg)
  return pencil
}
