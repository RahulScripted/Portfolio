"use client"
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react"
import type { CSSProperties, MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from "react"
import { SHEET_SIZES, faceArt, pencilArt, plateArt, sheetArt } from "./lib/art"
import CAVEAT_WOFF2 from "@fontsource/caveat/files/caveat-latin-600-normal.woff2?url"

// #region logic
const STORY = {
  tries: 2.1,
  cross: 4.65,
  converge: 6.2,
  reveal: 8.35,
  note: 9.3,
  end: 11.1,
}

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a), 0, 1)
const smooth = (t: number) => {
  const x = clamp(t, 0, 1)
  return x * x * (3 - 2 * x)
}
const easeOut = (t: number) => 1 - Math.pow(1 - clamp(t, 0, 1), 3)
const easeOutBack = (t: number) => {
  const x = clamp(t, 0, 1) - 1
  return 1 + 2.70158 * x * x * x + 1.70158 * x * x
}
const bump = (t: number, a: number, b: number) => Math.sin(Math.PI * seg(t, a, b))

// Caveat SemiBold advance widths, hundredths of an em, for U+0020..U+007E.
const ADV = [
  24, 21, 24, 56, 45, 60, 56, 12, 33, 33, 36, 45, 20, 33, 20, 33, 45, 45, 45, 45, 45, 44, 46, 45, 45, 44, 20, 20,
  45, 45, 45, 37, 64, 51, 52, 48, 58, 53, 46, 49, 57, 41, 31, 50, 43, 73, 61, 50, 47, 50, 54, 49, 46, 48, 49, 72,
  52, 50, 52, 33, 33, 33, 45, 45, 35, 44, 44, 36, 40, 33, 30, 36, 47, 19, 21, 37, 18, 57, 46, 36, 38, 38, 36, 35,
  33, 37, 33, 52, 34, 34, 32, 33, 33, 33, 45,
]
function textWidth(s: string, size: number) {
  let w = 0
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i)
    w += c >= 32 && c <= 126 ? ADV[c - 32] : 48
  }
  return (w * size) / 100
}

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

// Hand-drawn digit strokes in a unit box. Only M and C with absolute pairs, so
// mapping them into a real box is a pairwise affine map.
const FOUR = [
  "M .66 .03 C .52 .21 .28 .46 .05 .67 C .36 .655 .68 .64 .99 .615",
  "M .74 .27 C .73 .5 .72 .76 .735 .99",
]
const ZERO = [
  "M .53 .04 C .2 .0 .03 .3 .05 .61 C .07 .92 .36 1.0 .6 .975 C .9 .94 1.0 .62 .965 .36 C .93 .12 .74 .01 .5 .045 C .44 .055 .39 .08 .35 .115",
]

export type Box = { x: number; y: number; w: number; h: number }
function mapPath(d: string, b: Box, deg = 0) {
  const nums = (d.match(/-?\d*\.?\d+/g) || []).map(Number)
  const c = Math.cos((deg * Math.PI) / 180)
  const sn = Math.sin((deg * Math.PI) / 180)
  const out: string[] = []
  for (let i = 0; i < nums.length; i += 2) {
    const x = (nums[i] - 0.5) * b.w
    const y = (nums[i + 1] - 0.5) * b.h
    out.push((b.x + b.w / 2 + x * c - y * sn).toFixed(1) + " " + (b.y + b.h / 2 + x * sn + y * c).toFixed(1))
  }
  let k = 0
  return d.replace(/-?\d*\.?\d+\s+-?\d*\.?\d+/g, () => out[k++])
}

// Each digit leans its own way, and the last 4 sits a little high.
const TILT = [-5, 0, 4]

// The painted scene: two plates (wide, tall) drawn in code. Where their
// server rack and pencil sit, in plate pixels, so the note can keep clear of them.
const PLATES = {
  wide: { src: "plate-wide.webp", w: 1536, h: 1024, props: [[0, 700, 360, 1024]] },
  tall: { src: "plate-tall.webp", w: 1024, h: 1536, props: [[0, 1160, 340, 1536]] },
}
// The pencil is its own sprite so it can twitch: its image size, the pencil's
// length along its diagonal, and the turn that lays it tip-left on the floor.
const PENCIL = { w: 1272, h: 760, len: 1437, rot: 49 }
// Loose sheets in the foreground, cut from a second sheet of the same art.
const SPRITES: [number, number][] = SHEET_SIZES

export type Fly = { i: number; x: number; y: number; r: number; w: number; h: number }
export type Sum = { text: string; x: number; y: number; size: number; rot: number; strike: boolean }
export type Layout = {
  W: number
  H: number
  portrait: boolean
  cx: number
  cy: number
  TW: number
  DH: number
  sw: number
  digits: Box[]
  ch: { x: number; y: number; s: number }
  note: { x: number; y: number; w: number; h: number; r: number }
  plate: { src: string; x: number; y: number; w: number; h: number }
  props: Box[]
  pencil: { x: number; y: number; w: number; h: number }
  fly: Fly[]
  sums: Sum[]
}

// Foreground sheets: [fx, fy, rotation, width as a fraction of the frame width, sprite]
type Spot = [number, number, number, number, number]
const LAND: Spot[] = [
  [0.02, 0.12, -22, 0.15, 0],
  [0.985, 0.15, 20, 0.15, 1],
  [-0.025, 0.56, -74, 0.135, 3],
  [1.03, 0.6, 76, 0.135, 4],
  [0.62, -0.1, 184, 0.13, 5],
]
const PORT: Spot[] = [
  [-0.04, 0.04, -20, 0.34, 0],
  [1.06, 0.03, 22, 0.34, 1],
  [-0.1, 0.6, -76, 0.32, 3],
  [1.1, 0.6, 76, 0.32, 4],
]

// Note type scale, as fractions of the note's width.
const NOTE = { pad: 0.085, padX: 0.09, padB: 0.07, title: 0.12, msg: 0.068, link: 0.09, gap1: 0.03, gap2: 0.045 }

function wrapLines(text: string, size: number, width: number) {
  let lines = 1
  let line = 0
  for (const word of text.split(/\s+/)) {
    const w = textWidth(word, size)
    const sp = line > 0 ? textWidth(" ", size) : 0
    if (line > 0 && line + sp + w > width) {
      lines++
      line = w
    } else line += sp + w
  }
  return lines
}

function noteHeight(w: number, copy: { title: string; message: string; link: string }) {
  const inner = w * (1 - NOTE.padX * 2) - 2
  return (
    w * NOTE.pad +
    wrapLines(copy.title, w * NOTE.title, inner) * w * NOTE.title * 1.05 +
    w * NOTE.gap1 +
    wrapLines(copy.message, w * NOTE.msg, inner) * w * NOTE.msg * 1.2 +
    w * NOTE.gap2 +
    wrapLines(copy.link + "   ", w * NOTE.link, inner) * w * NOTE.link * 1.1 +
    w * 0.03 +
    w * NOTE.padB
  )
}

const DEFAULT_COPY = { title: "Page not found", message: "We ran the numbers twice. This page doesn’t add up.", link: "take me home" }

function layout(W: number, H: number, copy = DEFAULT_COPY): Layout {
  const portrait = W / H < 0.9
  const cx = W / 2
  let cy: number, TW: number, DH: number, f4: number, f0: number, gap: number
  if (portrait) {
    cy = H * 0.31
    TW = W * 0.86
    DH = Math.min(H * 0.36, TW * 0.72)
    f4 = 0.27
    f0 = 0.4
    gap = 0.03
  } else {
    cy = H * 0.445
    TW = Math.min(W * 0.68, H * 1.7)
    DH = Math.min(H * 0.47, TW * 0.45)
    f4 = 0.27
    f0 = 0.36
    gap = 0.05
  }
  const w4 = TW * f4
  const w0 = TW * f0
  const top = cy - DH / 2
  const x0 = cx - TW / 2
  const digits: Box[] = [
    { x: x0, y: top, w: w4, h: DH },
    { x: x0 + w4 + TW * gap, y: top, w: w0, h: DH },
    { x: x0 + w4 + TW * gap * 2 + w0, y: top - DH * 0.035, w: w4, h: DH },
  ]
  const sw = DH * 0.068
  const chH = DH * (portrait ? 0.52 : 0.62)
  const ch = { x: cx, y: cy + DH * (portrait ? 0.44 : 0.42), s: chH / 232 }

  // The plate covers the frame with a little bleed for pointer parallax.
  const P = portrait ? PLATES.tall : PLATES.wide
  const k = Math.max(W / P.w, H / P.h) * 1.04
  const plate = { src: P.src, w: P.w * k, h: P.h * k, x: (W - P.w * k) / 2, y: (H - P.h * k) / 2 }
  const props: Box[] = P.props.map(([x0, y0, x1, y1]) => ({ x: plate.x + x0 * k, y: plate.y + y0 * k, w: (x1 - x0) * k, h: (y1 - y0) * k }))
  const plen = portrait ? W * 0.38 : clamp(W * 0.17, 170, 300)
  const pencil = { x: portrait ? W * 0.8 : W * 0.905, y: portrait ? H * 0.94 : H * 0.905, w: (PENCIL.w * plen) / PENCIL.len, h: (PENCIL.h * plen) / PENCIL.len }
  const pa = (19 * Math.PI) / 180
  const pbw = plen * Math.cos(pa) + plen * 0.06
  const pbh = plen * Math.sin(pa) + plen * 0.08
  props.push({ x: pencil.x - pbw / 2, y: pencil.y - pbh / 2, w: pbw, h: pbh })

  const fly: Fly[] = (portrait ? PORT : LAND).map(([fx, fy, r, fw, i]) => {
    const w = W * fw
    return { i, x: fx * W, y: fy * H, r, w, h: (w * SPRITES[i][1]) / SPRITES[i][0] }
  })

  // The sums the face tries, written straight onto the floor around it. Their ink
  // later runs off to become the 404.
  const fa = DH * (portrait ? 0.11 : 0.135)
  const sums: Sum[] = [
    // on a phone the character fills the 0, so the sums go in two rows above its head
    { text: "GET /page ?", x: cx - TW * (portrait ? 0.25 : 0.3), y: cy - DH * (portrait ? 0.33 : 0.1), size: fa, rot: -7, strike: true },
    { text: "db.find() = ?", x: cx, y: cy - DH * (portrait ? 0.17 : 0.36), size: fa * 1.05, rot: 2, strike: false },
    { text: "API = 500 ?", x: cx + TW * (portrait ? 0.25 : 0.3), y: portrait ? cy - DH * 0.33 : cy + DH * 0.02, size: fa, rot: 6, strike: true },
  ]

  const hit = (a: Box, b: Box) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h
  let note
  if (portrait) {
    const nw = Math.min(W * 0.8, 300)
    const nh = noteHeight(nw, copy)
    const floor = Math.min(...props.map((p) => p.y)) - H * 0.015
    note = { x: cx - nw / 2, y: Math.max(cy + DH / 2 + H * 0.004, Math.min(cy + DH / 2 + H * 0.05, floor - nh)), w: nw, h: nh, r: -2 }
  } else {
    const nw = clamp(W * 0.21, 240, 330)
    const nh = noteHeight(nw, copy)
    note = { x: Math.min(cx + TW * 0.25 - nw / 2, W * 0.86 - nw), y: Math.min(cy + DH / 2 + H * 0.03, H - nh - H * 0.03), w: nw, h: nh, r: -3 }
    // keep clear of the painted pencil
    for (const p of props) while (hit({ x: note.x, y: note.y, w: note.w, h: note.h }, p) && note.x > cx) note.x -= 4
  }

  return { W, H, portrait, cx, cy, TW, DH, sw, digits, ch, note, plate, props, pencil, fly, sums }
}

// Body acting for the face (lean, squash, timing), as plain numbers so every change is a tween:
// arms (degrees, outward from hanging down), lid closure, eye scale, brows
// (tilt degrees, lift), mouth (half-width, upper and lower control, tilt),
// squash (+ squashed, - stretched), lean degrees, blush.
export type Pose = {
  aL: number
  aR: number
  lid: number
  eye: number
  brL: number
  brR: number
  brY: number
  mw: number
  mu: number
  ml: number
  mt: number
  sq: number
  lean: number
  blush: number
}

const P0: Pose = { aL: 18, aR: 18, lid: 0, eye: 1, brL: -10, brR: 10, brY: 0, mw: 7, mu: 1, ml: 3.5, mt: 0, sq: 0, lean: 0, blush: 0.3 }
const pose = (o: Partial<Pose>, from: Pose = P0): Pose => ({ ...from, ...o })
const SCRATCH = pose({ aR: 192, aL: 22, lean: -3, brL: -4, brR: 16, mt: 3, mw: 9, mu: 0.5, ml: 3 })
const OVER = pose({ aL: 183, aR: 183, lid: 0.45, sq: 0.06, brL: -20, brR: 20, mw: 10, mu: -4, ml: -1 })
const WATCH = pose({ aL: 40, aR: 40, eye: 1.12, brL: -6, brR: 6, brY: -5, mw: 6, mu: -5, ml: 5 })
const PUZZLED = pose({ aL: 30, aR: 190, lean: 6, brL: 8, brR: 20, brY: -3, mw: 9, mt: 4, mu: 0, ml: 3 })
const EUREKA = pose({ aL: 150, aR: 150, eye: 1.22, brL: -10, brR: 10, brY: -10, mw: 8, mu: -9, ml: 9, sq: -0.07, blush: 0.5 })
// Lost and scared: hands clamped on its head, eyes wide with tiny pupils,
// brows pulled up, a small gasping mouth.
const FEAR = pose({ aL: 186, aR: 186, eye: 1.2, brL: -22, brR: 22, brY: -12, mw: 5.5, mu: -7, ml: 7, sq: 0.03, blush: 0.15 })
const PERK = pose({ aL: 140, aR: 58, eye: 1.2, brL: -4, brR: 4, brY: -8, mw: 15, mu: -1, ml: 13, sq: -0.05, blush: 0.7, lean: 5 })

const KEYS: [number, Pose][] = [
  [0, P0],
  [1.55, P0],
  [STORY.tries + 0.05, SCRATCH],
  [STORY.cross - 0.5, SCRATCH],
  [STORY.cross + 0.1, OVER],
  [STORY.converge - 0.5, OVER],
  [STORY.converge + 0.05, WATCH],
  [STORY.reveal - 0.35, WATCH],
  [STORY.reveal + 0.2, PUZZLED],
  [STORY.reveal + 0.38, PUZZLED],
  [STORY.reveal + 0.72, EUREKA],
  [STORY.reveal + 1.15, EUREKA],
  [STORY.reveal + 1.8, FEAR],
]

function mixPose(a: Pose, b: Pose, k: number): Pose {
  const o = { ...a }
  for (const key of Object.keys(a) as (keyof Pose)[]) o[key] = lerp(a[key], b[key], k)
  return o
}

function poseAt(t: number): Pose {
  if (t <= KEYS[0][0]) return KEYS[0][1]
  for (let i = 1; i < KEYS.length; i++) {
    const [tb, pb] = KEYS[i]
    if (t <= tb) {
      const [ta, pa] = KEYS[i - 1]
      return mixPose(pa, pb, smooth((t - ta) / (tb - ta)))
    }
  }
  return KEYS[KEYS.length - 1][1]
}

// The beats above are authored on a roomy 11 s storyboard. Playback runs
// through this warp, [storyboard s, real s], which squeezes the slack between
// beats harder than the moves themselves: the 404 is written by about 4 s,
// the way home is readable at about 5.3 s, and the story settles at 5.45 s.
const WARP: [number, number][] = [
  [0, 0],
  [2.1, 1.1],
  [4.65, 2.3],
  [6.2, 2.95],
  [8.35, 3.95],
  [9.3, 4.35],
  [11.1, 5.45],
]
const REAL_END = WARP[WARP.length - 1][1]
function storyTime(real: number) {
  if (real <= 0) return 0
  for (let i = 1; i < WARP.length; i++) {
    const [a0, r0] = WARP[i - 1]
    const [a1, r1] = WARP[i]
    if (real <= r1) return a0 + ((real - r0) / (r1 - r0)) * (a1 - a0)
  }
  return STORY.end + (real - REAL_END)
}

// A brush stroke as a filled outline whose width follows pressure: a pressed
// start, a heavier belly, a little wobble, more weight across the grain of a
// slanted brush, and a tail that thins to a point.
function brushOutline(d: string, maxW: number, seed: number) {
  const n = (d.match(/-?\d*\.?\d+/g) || []).map(Number)
  const raw: number[][] = [[n[0], n[1]]]
  for (let i = 2; i + 5 < n.length; i += 6) {
    const p0 = raw[raw.length - 1]
    for (let k = 1; k <= 40; k++) {
      const t = k / 40
      const u = 1 - t
      raw.push([
        u * u * u * p0[0] + 3 * u * u * t * n[i] + 3 * u * t * t * n[i + 2] + t * t * t * n[i + 4],
        u * u * u * p0[1] + 3 * u * u * t * n[i + 1] + 3 * u * t * t * n[i + 3] + t * t * t * n[i + 5],
      ])
    }
  }
  const cum = [0]
  for (let i = 1; i < raw.length; i++) cum.push(cum[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]))
  const total = cum[cum.length - 1] || 1
  const N = 140
  const pts: number[][] = []
  let j = 1
  for (let s = 0; s <= N; s++) {
    const target = (s / N) * total
    while (j < cum.length - 1 && cum[j] < target) j++
    const f = (target - cum[j - 1]) / (cum[j] - cum[j - 1] || 1)
    pts.push([lerp(raw[j - 1][0], raw[j][0], f), lerp(raw[j - 1][1], raw[j][1], f)])
  }
  const L: string[] = []
  const Rt: string[] = []
  const nib = (-38 * Math.PI) / 180
  let w0 = 0
  for (let s = 0; s <= N; s++) {
    const u = s / N
    const a = pts[Math.max(0, s - 1)]
    const b = pts[Math.min(N, s + 1)]
    const tx = b[0] - a[0]
    const ty = b[1] - a[1]
    const tl = Math.hypot(tx, ty) || 1
    const th = Math.atan2(ty, tx)
    let w = 0.62 + 0.38 * smooth(u / 0.08)
    w *= 1 - 0.88 * Math.pow(smooth((u - 0.74) / 0.26), 1.2)
    w *= 1 + 0.09 * Math.sin(u * 11 + seed) + 0.05 * Math.sin(u * 27 + seed * 2)
    w *= 0.74 + 0.34 * Math.abs(Math.sin(th - nib))
    const hw = (maxW * w) / 2
    if (s === 0) w0 = hw
    const nx = -ty / tl
    const ny = tx / tl
    L.push((pts[s][0] + nx * hw).toFixed(1) + " " + (pts[s][1] + ny * hw).toFixed(1))
    Rt.push((pts[s][0] - nx * hw).toFixed(1) + " " + (pts[s][1] - ny * hw).toFixed(1))
  }
  Rt.reverse()
  return "M " + L.join(" L ") + " L " + Rt.join(" L ") + " A " + w0.toFixed(1) + " " + w0.toFixed(1) + " 0 0 0 " + L[0] + " Z"
}

// Width of a written sum; the division sign is drawn, about as wide as a plus.
function sumWidth(s: { text: string; size: number }) {
  return textWidth(s.text.replace("÷", "+"), s.size)
}

// The character: the orange flower mascot, drawn in seven poses that are
// swapped like animation drawings. Per pose: image size, the feet's centre and
// the lowest opaque row (the anchor that keeps it sitting on one spot).
const FLOWER = { w: 259, h: 268, fx: 131, bottom: 263 }
const FACES = [
  FLOWER, // 0 curious, looking up
  FLOWER, // 1 puzzled, eyes to the side
  FLOWER, // 2 scared, mouth open
  FLOWER, // 3 the same, eyes squeezed shut
  FLOWER, // 4 startled, eyes wide
  FLOWER, // 5 an idea, happy
  FLOWER, // 6 relieved, grinning
]
const FACE_K = 232 / 310

// Which drawing shows: story beats first, then the fear loop with its
// squeezed-shut blinks and flinches, and relief while the way home is hovered.
function facePose(t: number, perk: number, gust: number, live: boolean) {
  if (perk > 0.5) return 6
  if (gust > 0.25) return 4
  if (t < STORY.tries) return 0
  if (t < STORY.cross - 0.2) return 1
  if (t < STORY.converge) return t < STORY.cross + 0.55 ? 3 : 2
  if (t < STORY.reveal) return 0
  if (t < STORY.reveal + 0.6) return 1
  if (t < STORY.reveal + 1.3) return 5
  if (live && (t % 2.3) < 0.22) return 3
  return 2
}

// Digit stroke windows: [digit, stroke, start, end].
const STROKES: [number, number, number, number][] = [
  [0, 0, 6.35, 6.8],
  [0, 1, 6.76, 7.04],
  [1, 0, 7.0, 7.8],
  [2, 0, 7.72, 8.12],
  [2, 1, 8.08, 8.34],
]
// #endregion

const FONT_FAMILY = "'S4 Hand', 'Segoe Print', 'Comic Sans MS', cursive"
const INK = "#252a37"
const GRAPHITE = "#363c4c"
const PEN = "#1f2337"
const RED = "#b4412f"

// Caveat SemiBold (SIL OFL 1.1), self-hosted via @fontsource/caveat instead of an inline base64 subset.
const FONT_CSS = "@font-face{font-family:'S4 Hand';font-style:normal;font-weight:600;font-display:block;src:local('Caveat SemiBold'),local('Caveat-SemiBold'),url(" + CAVEAT_WOFF2 + ") format('woff2')}"

const CSS =
  FONT_CSS +
  ".s4-link{color:inherit;text-decoration:none;outline:none;display:inline-flex;align-items:center;gap:.3em;position:relative;border-radius:6px}" +
  ".s4-link:focus-visible{box-shadow:0 0 0 2px var(--s4-paper),0 0 0 4px var(--s4-red)}" +
  ".s4-link .s4-ul{transition:stroke-width .2s}" +
  ".s4-link:hover .s4-ul,.s4-link:focus-visible .s4-ul{stroke-width:3.4}" +
  ".s4-link .s4-arrow{transition:transform .25s cubic-bezier(.3,1.6,.5,1)}" +
  ".s4-link:hover .s4-arrow,.s4-link:focus-visible .s4-arrow{transform:translateX(5px)}" +
  "@media (prefers-reduced-motion: reduce){.s4-link .s4-arrow,.s4-link .s4-ul{transition:none}}"

export type ScribbleStorm404Props = {
  /** Where "take me home" goes. */
  homeHref?: string
  /** Called on click; call e.preventDefault() for client-side routing. */
  onHome?: (e: ReactMouseEvent<HTMLAnchorElement>) => void
  /** Note heading. */
  title?: string
  /** Note body. */
  message?: string
  /** Link text. */
  linkLabel?: string
  /** A definite length; the scene never inherits its height. */
  height?: number | string
  className?: string
  style?: CSSProperties
}

type Live = { px: number; py: number; tx: number; ty: number; pin: number; on: number; perk: number; perkT: number; focus: boolean; face: number; faceAt: number }

// Paper fibre, drawn once into a small tile instead of a live SVG filter.
function paperGrain() {
  const c = document.createElement("canvas")
  c.width = c.height = 180
  const g = c.getContext("2d")
  if (!g) return ""
  const img = g.createImageData(180, 180)
  const R = rng(7)
  for (let i = 0; i < img.data.length; i += 4) {
    const v = R()
    const fibre = R() < 0.012 ? 70 : 0
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v < 0.5 ? 60 : 255
    img.data[i + 3] = Math.round(v < 0.5 ? 9 + v * 10 + fibre : 10 + (v - 0.5) * 12)
  }
  g.putImageData(img, 0, 0)
  return "url(" + c.toDataURL() + ")"
}

export default function ScribbleStorm404({
  homeHref = "/",
  onHome,
  title = "Page not found",
  message = "We ran the numbers twice. This page doesn’t add up.",
  linkLabel = "take me home",
  height = "100svh",
  className = "",
  style,
}: ScribbleStorm404Props) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "")
  const rootRef = useRef<HTMLDivElement | null>(null)
  const [els] = useState(() => new Map<string, Element>())
  const reg = (k: string) => (n: Element | null) => {
    if (n) els.set(k, n)
    else els.delete(k)
  }
  const [size, setSize] = useState<[number, number]>([0, 0])
  const [grain] = useState(paperGrain)
  const live = useRef<Live>({ px: 0, py: 0, tx: 0, ty: 0, pin: 0, on: 0, perk: 0, perkT: 0, focus: false, face: 0, faceAt: -1 })
  const clock = useRef<Animation | null>(null)
  const reduced = useRef(false)
  const drawRef = useRef<() => void>(() => {})

  const [W, H] = size
  const L = useMemo(() => (W > 0 && H > 0 ? layout(W, H, { title, message, link: linkLabel }) : null), [W, H, title, message, linkLabel])

  useLayoutEffect(() => {
    const el = rootRef.current
    if (!el) return
    const measure = () => {
      const r = el.getBoundingClientRect()
      const w = Math.round(r.width)
      const h = Math.round(r.height)
      setSize((p) => (p[0] === w && p[1] === h ? p : [w, h]))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Static geometry for the current size.
  const geo = useMemo(() => {
    if (!L) return null
    const { cx, cy, TW, DH, W: w, H: h } = L
    const R = rng(11)
    const ex = TW * 0.53
    const ey = DH * 0.58
    const rim = (a: number) => 1 / Math.sqrt((Math.cos(a) / ex) ** 2 + (Math.sin(a) / ey) ** 2)
    const m = Math.min(w, h)

    const guides = Array.from({ length: 18 }, (_, i) => {
      const a = (i / 18) * Math.PI * 2 + R() * 0.2
      const r0 = rim(a) * 1.03
      const r1 = r0 + m * (0.25 + R() * 0.3)
      return { a, r0, r1 }
    })

    // Splats at uneven angles and lengths: some solid flicks with a blob and a
    // spray of drops off the end, some broken into a trail of droplets.
    let ang = R() * Math.PI * 2
    const streaks = Array.from({ length: 13 }, (_, i) => {
      ang += ((Math.PI * 2) / 13) * (0.45 + R() * 1.1)
      const a = ang
      const trail = R() < 0.35
      const r0 = rim(a) * (1.02 + R() * 0.1)
      const len = m * (trail ? 0.1 + R() * 0.12 : 0.1 + R() * 0.22)
      const wd = m * (R() < 0.3 ? 0.007 + R() * 0.004 : 0.012 + R() * 0.012)
      const blob = blobPath(rng(100 + i), wd * (trail ? 0.9 : 1.2 + R() * 0.7))
      const drops: { x: number; y: number; r: number; dt: number; fly: boolean }[] = []
      if (trail) {
        const k = 4 + Math.floor(R() * 4)
        for (let q = 0; q < k; q++) {
          const f = (q + 0.5) / k
          drops.push({ x: len * f, y: (R() - 0.5) * wd * 1.4, r: wd * (0.18 + 0.42 * f) * (0.75 + R() * 0.5), dt: f * 0.2, fly: false })
        }
      }
      const spray = 3 + Math.floor(R() * 4)
      for (let q = 0; q < spray; q++) {
        const sa = (R() - 0.5) * 2.2
        const sd = wd * (1.6 + R() * 4)
        drops.push({ x: len + Math.cos(sa) * sd, y: Math.sin(sa) * sd, r: wd * (0.12 + R() * 0.3), dt: 0.2 + R() * 0.12, fly: true })
      }
      const wob = (R() - 0.5) * wd * 1.2
      const body =
        "M 0 " + (-wd * 0.12).toFixed(1) +
        " C " + (len * 0.35).toFixed(1) + " " + (-wd * 0.2 + wob).toFixed(1) + " " + (len * 0.7).toFixed(1) + " " + (-wd * 0.42 - wob).toFixed(1) + " " + len.toFixed(1) + " " + (-wd * 0.5).toFixed(1) +
        " L " + len.toFixed(1) + " " + (wd * 0.5).toFixed(1) +
        " C " + (len * 0.7).toFixed(1) + " " + (wd * 0.42 - wob).toFixed(1) + " " + (len * 0.35).toFixed(1) + " " + (wd * 0.2 + wob).toFixed(1) + " 0 " + (wd * 0.12).toFixed(1) + " Z"
      return { a, r0, len, wd, blob, drops, body, trail, at: STORY.cross + 0.1 + R() * 0.4 }
    })

    const digitPaths = L.digits.map((b, i) => (i === 1 ? ZERO : FOUR).map((d) => mapPath(d, b, TILT[i] * (L.portrait ? 0.5 : 1))))
    const bw = L.sw * 1.3
    const brush = digitPaths.map((ps, di) => ps.map((d, si) => brushOutline(d, bw, di * 3 + si * 1.7)))
    const speck = Array.from({ length: 16 }, (_, i) => {
      const di = i % 3
      const b = L.digits[di]
      return { x: b.x + b.w * (0.05 + R() * 0.9), y: b.y + b.h * (0.05 + R() * 0.95), r: L.sw * (0.06 + R() * 0.12), di }
    })

    // Ink droplets that run in from the sheets just before each stroke starts.
    const drops = STROKES.flatMap(([di, si, t0], k) =>
      [0, 1].map((j) => {
        const src = L.sums[(k + j) % L.sums.length]
        return { di, si, sx: clamp(src.x + (j - 0.5) * src.size * 1.6, 20, w - 20), sy: clamp(src.y - src.size * 0.35, 20, h - 20), t0: t0 - 0.42 + j * 0.07, bend: (R() - 0.5) * 0.6 }
      }),
    )
    void cy

    // Speed lines: dozens of flicks at every distance, heavier toward the viewer.
    const speed = Array.from({ length: L.portrait ? 22 : 40 }, () => {
      const a = R() * Math.PI * 2
      const edgeD = Math.min(w / 2 / Math.abs(Math.cos(a) || 1e-6), h / 2 / Math.abs(Math.sin(a) || 1e-6))
      const r0 = Math.max(rim(a) * 0.85, edgeD * (0.2 + R() * 0.7))
      const len = edgeD * (0.08 + R() * 0.26)
      const wd = m * (0.003 + R() * 0.009) * (0.45 + r0 / edgeD)
      const head = R() < 0.4
      const d =
        "M 0 0 Q " + (len * 0.55).toFixed(1) + " " + (-wd * 0.45).toFixed(1) + " " + len.toFixed(1) + " " + (-wd * 0.5).toFixed(1) +
        (head ? " A " + (wd * 0.6).toFixed(1) + " " + (wd * 0.6).toFixed(1) + " 0 1 1 " : " L ") + len.toFixed(1) + " " + (wd * 0.5).toFixed(1) +
        " Q " + (len * 0.55).toFixed(1) + " " + (wd * 0.45).toFixed(1) + " 0 0 Z"
      return { a, r0, len, d, op: 0.38 + R() * 0.32, at: STORY.cross + R() * 0.55 }
    })
    void guides

    return { streaks, digitPaths, brush, bw, speck, drops, cx, speed }
  }, [L])

  // The frame: every moving part is a pure function of story time t, plus the
  // eased pointer and hover values in `live`.
  useLayoutEffect(() => {
    drawRef.current = () => {
      if (!L || !geo) return
      const a = clock.current
      const t = reduced.current ? STORY.end + 0.6 : storyTime(a && a.currentTime != null ? Number(a.currentTime) / 1000 : 0)
      const lv = live.current
      const E = els
      const set = (k: string, attr: string, v: string | number) => {
        const n = E.get(k)
        if (n) n.setAttribute(attr, String(v))
      }
      const css = (k: string, prop: string, v: string) => {
        const n = E.get(k) as HTMLElement | SVGElement | undefined
        if (n) n.style.setProperty(prop, v)
      }
      const { cx, cy, W: w, H: h } = L
      const idle = t > STORY.end ? t - STORY.end : 0
      const m = Math.min(w, h)

      // The paper storm swirls into place: the painted plate turns and settles
      // around the face. It is laid out at its on-screen size each frame, never
      // scaled up with a transform.
      const jolt = bump(t, STORY.cross + 0.1, STORY.cross + 0.9)
      // After the bulb fizzles out the face is lost and scared, and stays that way
      // (a loop, like a preloader) until someone offers it the way home.
      const fearBase = smooth(seg(t, STORY.reveal + 1.25, STORY.reveal + 1.85))
      const live1 = !reduced.current
      // Every 3.8 s a gust shoves the storm and the face flinches.
      const fph = (t - STORY.reveal - 2.6 + 38) % 3.8
      const gust = live1 && t > STORY.reveal + 2.6 ? bump(fph, 0, 0.55) * fearBase : 0
      const settle = easeOut(seg(t, 0, 2.0))
      {
        const zoom = 1 + (1 - settle) * 0.4
        const pvx = L.ch.x
        const pvy = L.ch.y - L.DH * 0.25
        const par = lv.on > 0.001 && !reduced.current ? lv.on : 0
        const ox = ((lv.px / w) - 0.5) * -w * 0.016 * par + Math.sin(t * 53) * m * 0.004 * jolt
        const oy = ((lv.py / h) - 0.5) * -h * 0.016 * par
        const left = pvx - (pvx - L.plate.x) * zoom + ox
        const top = pvy - (pvy - L.plate.y) * zoom + oy
        css("plate", "left", left.toFixed(1) + "px")
        css("plate", "top", top.toFixed(1) + "px")
        css("plate", "width", (L.plate.w * zoom).toFixed(1) + "px")
        css("plate", "height", (L.plate.h * zoom).toFixed(1) + "px")
        css("plate", "transform-origin", (pvx - left).toFixed(1) + "px " + (pvy - top).toFixed(1) + "px")
        css("plate", "transform", "rotate(" + (-(1 - settle) * 24).toFixed(2) + "deg)")
        css("plate", "opacity", smooth(seg(t, 0, 0.45)).toFixed(3))
      }

      geo.speed.forEach((s, i) => {
        const p = easeOut(seg(t, s.at, s.at + 0.32))
        set("sl" + i, "transform", "scale(" + Math.max(p, 0.0001).toFixed(3) + " 1)")
      })

      geo.streaks.forEach((s, i) => {
        const p = easeOut(seg(t, s.at, s.at + 0.3))
        const q = easeOutBack(seg(t, s.at + 0.18, s.at + 0.5))
        set("st" + i, "transform", "scale(" + Math.max(p, 0.0001).toFixed(3) + " 1)")
        set("sb" + i, "transform", "translate(" + s.len.toFixed(1) + " 0) scale(" + Math.max(q, 0.0001).toFixed(3) + ")")
        s.drops.forEach((d, j) => {
          const k = easeOut(seg(t, s.at + d.dt, s.at + d.dt + (d.fly ? 0.35 : 0.18)))
          const x = d.fly ? lerp(s.len, d.x, k) : d.x
          const y = d.fly ? d.y * k : d.y
          set("sd" + i + "_" + j, "transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") scale(" + Math.max(d.fly ? Math.min(1, k * 1.6) : easeOutBack(k), 0.0001).toFixed(3) + ")")
        })
      })

      // Big 404
      STROKES.forEach(([di, si, t0, t1]) => {
        const p = seg(t, t0, t1)
        const pe = p < 1 ? 1 - Math.pow(1 - p, 1.6) : 1
        set("d" + di + "_" + si, "stroke-dashoffset", (1 - pe).toFixed(4))
        set("dm" + di + "_" + si, "stroke-dashoffset", (1 - pe).toFixed(4))
      })
      geo.speck.forEach((s, i) => {
        const st = STROKES.find((x) => x[0] === s.di)
        const p = st ? easeOutBack(seg(t, st[3] - 0.1, st[3] + 0.2)) : 1
        set("sp" + i, "r", (s.r * p).toFixed(2))
      })
      geo.drops.forEach((d, i) => {
        const path = E.get("d" + d.di + "_" + d.si) as SVGPathElement | undefined
        const p = seg(t, d.t0, d.t0 + 0.42)
        const node = E.get("dr" + i)
        if (!node || !path) return
        if (p <= 0 || p >= 1) {
          node.setAttribute("opacity", "0")
          return
        }
        const end = path.getPointAtLength(0)
        const k = smooth(p)
        const mx = (d.sx + end.x) / 2 + (end.y - d.sy) * d.bend
        const my = (d.sy + end.y) / 2 - (end.x - d.sx) * d.bend
        const x = (1 - k) * (1 - k) * d.sx + 2 * (1 - k) * k * mx + k * k * end.x
        const y = (1 - k) * (1 - k) * d.sy + 2 * (1 - k) * k * my + k * k * end.y
        node.setAttribute("opacity", (Math.min(1, p * 5) * (1 - seg(p, 0.85, 1))).toFixed(3))
        node.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")")
      })

      // Loose sheets in the foreground whirl in, drift, and lean away from the pointer
      L.fly.forEach((s, i) => {
        const d0 = 0.12 + i * 0.13
        const p = easeOut(seg(t, d0, d0 + 1.45))
        const ang = (1 - p) * -1.7
        const rad = 1 + (1 - p) * 1.0 + jolt * 0.03 + gust * 0.035
        const dx = s.x - cx
        const dy = s.y - cy
        let x = cx + (dx * Math.cos(ang) - dy * Math.sin(ang)) * rad
        let y = cy + (dx * Math.sin(ang) + dy * Math.cos(ang)) * rad
        let r = s.r - (1 - p) * 200
        if (!reduced.current) {
          x += Math.sin(t * 0.55 + i * 1.3) * m * 0.006
          y += Math.cos(t * 0.47 + i * 1.7) * m * 0.006
          r += Math.sin(t * 0.37 + i) * 1.6 + gust * 7 * (i % 2 ? 1 : -1)
        }
        if (lv.pin > 0.001) {
          const vx = x - lv.px
          const vy = y - lv.py
          const dd = Math.hypot(vx, vy) || 1
          const f = Math.pow(Math.max(0, 1 - dd / (Math.max(w, h) * 0.32)), 2) * lv.pin
          x += (vx / dd) * f * m * 0.06
          y += (vy / dd) * f * m * 0.06
          r += f * 12 * (vx > 0 ? 1 : -1)
        }
        css("fly" + i, "transform", "translate(" + (x - s.w / 2).toFixed(1) + "px, " + (y - s.h / 2).toFixed(1) + "px) rotate(" + r.toFixed(2) + "deg)")
        css("fly" + i, "opacity", smooth(p * 4).toFixed(3))
      })

      // The pencil twitches while the sums are tried, and now and again after
      {
        const ph = (idle + 3) % 4.3
        const tw =
          Math.sin(t * 30) * 3 * bump(t, STORY.tries + 0.2, STORY.tries + 0.9) +
          (idle > 0 && !reduced.current ? Math.sin(ph * 26) * 4.5 * Math.exp(-ph * 5) : 0)
        const pc = L.pencil
        css("pencil", "transform", "translate(" + (pc.x - pc.w / 2 + tw * 0.6).toFixed(1) + "px, " + (pc.y - pc.h / 2).toFixed(1) + "px) rotate(" + (PENCIL.rot + tw).toFixed(2) + "deg)")
        css("pencil", "opacity", smooth(seg(t, 0.2, 0.7)).toFixed(3))
      }

      // The sums: written on, two crossed out in red, then their ink runs off
      const write = (k: string, t0: number, t1: number, wd: number) => set(k, "width", (wd * smooth(seg(t, t0, t1)) + 0.01).toFixed(1))
      const dash = (k: string, t0: number, t1: number) => set(k, "stroke-dashoffset", (1 - easeOut(seg(t, t0, t1))).toFixed(3))
      L.sums.forEach((sm, i) => {
        const t0 = STORY.tries + 0.1 + i * 0.8
        write("sw" + i, t0, t0 + 0.65, sumWidth(sm) + sm.size * 0.4)
        if (sm.strike) dash("sx" + i, STORY.cross + (i ? 0.3 : 0), STORY.cross + (i ? 0.6 : 0.3))
        set("sg" + i, "opacity", (1 - smooth(seg(t, STORY.converge - 0.2 + i * 0.25, STORY.converge + 0.6 + i * 0.25))).toFixed(3))
      })

      // The face
      lv.perk = lerp(lv.perk, lv.perkT, reduced.current ? 1 : 0.14)
      let P = poseAt(t)
      const perk = lv.perk
      if (perk > 0.001) P = mixPose(P, PERK, perk)
      const ch = L.ch
      const note = L.note
      const fear = fearBase * (1 - perk)
      // Idle: blink, sigh
      let blink = 0
      let sigh = 0
      if (idle > 0 && !reduced.current) {
        const ph = (idle + 1.2) % 3.9
        blink = ph < 0.16 ? Math.sin((ph / 0.16) * Math.PI) : 0
        const ph2 = (idle - 2.4 + 8.6 * 10) % 8.6
        sigh = ph2 < 1.8 ? Math.sin((ph2 / 1.8) * Math.PI) : 0
        sigh *= (1 - perk) * (1 - fearBase)
      }
      // Blinks during the story too, so the face never stares
      const sb = [1.3, 3.6, 6.9, 10.4].reduce((acc, b) => Math.max(acc, bump(t, b, b + 0.16)), 0)
      blink = Math.max(blink, sb * (1 - perk))

      const scratch = (bump(t, STORY.tries, STORY.cross - 0.1) > 0 ? 1 : 0) * Math.min(1, seg(t, STORY.tries, STORY.tries + 0.3)) * (1 - seg(t, STORY.cross - 0.35, STORY.cross - 0.1))
      const scratch2 = bump(t, STORY.reveal + 0.15, STORY.reveal + 0.6)
      const aR = P.aR + Math.sin(t * 27) * 8 * Math.max(scratch, scratch2)

      const shake = Math.sin(t * 57) * 2.2 * bump(t, STORY.cross + 0.15, STORY.converge - 0.3) + (live1 ? (Math.sin(t * 41) * 1.5 + Math.sin(t * 67) * 0.7) * fear : 0)
      const hop = -Math.sin(Math.PI * seg(t, STORY.reveal + 0.62, STORY.reveal + 1.02)) * 20 - perk * 6 - gust * 12 * (1 - perk)
      const breathe = idle > 0 && !reduced.current ? Math.sin(idle * 1.6) * 0.012 : 0
      const swapSq = bump(t - lv.faceAt, 0, 0.2) * 0.07
      const sq = P.sq + sigh * 0.06 + breathe + swapSq + (live1 ? Math.sin(t * 23) * 0.012 * fear : 0) - gust * 0.07 * (1 - perk)
      const intro = easeOutBack(seg(t, 0, 0.7))
      set("blot", "transform", "translate(" + (ch.x + shake * ch.s).toFixed(1) + " " + ch.y.toFixed(1) + ") scale(" + (ch.s * (0.6 + 0.4 * intro)).toFixed(4) + ")")
      const lean = P.lean + (live1 ? Math.sin(t * 1.7) * 5 : 0) * fear - gust * 6 * (1 - perk)
      set("blot-body", "transform", "translate(0 " + hop.toFixed(1) + ") rotate(" + lean.toFixed(2) + ") scale(" + (1 + sq * 0.6).toFixed(4) + " " + (1 - sq).toFixed(4) + ")")
      set("shadow", "transform", "scale(" + (1 + hop / 220).toFixed(3) + " 1)")

      // swap the drawing; every swap lands on a quick squash, like hand-drawn animation
      const fi = reduced.current ? 2 : facePose(t, perk, gust * (1 - perk), live1)
      if (fi !== lv.face || t < lv.faceAt) {
        lv.face = fi
        lv.faceAt = t
      }
      for (let i = 0; i < FACES.length; i++) set("face" + i, "opacity", i === fi ? "1" : "0")
      void aR
      void blink

      const sweat = bump(t, STORY.cross + 0.2, STORY.converge + 0.1)
      for (let k = 0; k < 2; k++) {
        const ph = live1 ? (t * 0.55 + k * 0.5) % 1 : 0.3 + k * 0.3
        const on = Math.max(k === 0 ? sweat : 0, fear * bump(ph, 0, 1))
        const sx = k === 0 ? 78 : -84
        const y0 = k === 0 ? -172 : -150
        const travel = k === 0 && sweat > fear ? seg(t, STORY.cross + 0.2, STORY.converge + 0.1) : ph
        set("sweat" + k, "opacity", Math.min(1, on * 1.4).toFixed(3))
        set("sweat" + k, "transform", "translate(" + sx + " " + (y0 + travel * 34).toFixed(1) + ") scale(" + (0.75 + 0.35 * Math.min(1, travel * 2)).toFixed(3) + ")")
      }

      const qs = [STORY.tries + 1.15, STORY.tries + 1.9, STORY.reveal + 0.15]
      const QP = [[-118, -206, -14], [112, -232, 12], [-52, -286, -4]]
      qs.forEach((q0, i) => {
        const p = easeOutBack(seg(t, q0, q0 + 0.3))
        const out = seg(t, q0 + 0.85, q0 + 1.1)
        const pop = Math.min(1, p) * (1 - out)
        // orbit: three ? circling above the head, nearer ones bigger
        const th = (live1 ? t * 1.9 : 0.6) + (i * Math.PI * 2) / 3
        const ox = Math.cos(th) * 128
        const oy = -262 + Math.sin(th) * 30
        const depth = 1.05 + 0.32 * Math.sin(th)
        const wob = live1 ? Math.sin(t * 6 + i) * 12 : 0
        const x = lerp(QP[i][0], ox, fear)
        const y = lerp(QP[i][1] - out * 14, oy, fear)
        const sc = lerp(Math.max(0.0001, p), depth, fear)
        const rot = lerp(QP[i][2], wob, fear)
        set("q" + i, "opacity", Math.max(pop, fear * (0.55 + 0.45 * depth)).toFixed(3))
        set("q" + i, "transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + rot.toFixed(1) + ") scale(" + sc.toFixed(3) + ")")
      })

      // a tangle of confusion drawn and rubbed out over and over beside the head
      {
        const cyc = live1 ? (t * 0.7) % 1 : 0.5
        const drawn = cyc < 0.5 ? easeOut(cyc / 0.5) : 1
        const gone = cyc < 0.5 ? 0 : easeOut((cyc - 0.5) / 0.5)
        set("tangle", "stroke-dashoffset", (gone > 0 ? -gone : 1 - drawn).toFixed(3))
        set("tangleG", "opacity", (fear * 0.95).toFixed(3))
        set("tangleG", "transform", "translate(-118 -262) rotate(" + (live1 ? t * 40 : 0).toFixed(1) + ") scale(1.5)")
      }
      // the flinch "!"
      set("bang", "opacity", Math.min(1, gust * 2.2 * (1 - perk)).toFixed(3))
      set("bang", "transform", "translate(104 -250) rotate(12) scale(" + (0.6 + 0.6 * easeOutBack(Math.min(1, gust * 2))).toFixed(3) + ")")

      const fizz = seg(t, STORY.reveal + 1.1, STORY.reveal + 1.5)
      const flick = fizz > 0 && fizz < 1 ? (Math.sin(fizz * 38) > 0 ? 1 : 0.25) : 1
      const bulbOn = Math.max(easeOutBack(seg(t, STORY.reveal + 0.62, STORY.reveal + 0.95)) * flick * (1 - seg(t, STORY.reveal + 1.45, STORY.reveal + 1.7)), perk)
      set("bulb", "transform", "translate(70 -262) scale(" + Math.max(0.0001, bulbOn).toFixed(3) + ")")
      set("bulb", "opacity", clamp(bulbOn * 2, 0, 1).toFixed(3))

      const puff = sigh > 0 ? seg((idle - 2.4 + 86) % 8.6, 0.3, 1.8) : 0
      set("puff", "opacity", (bump(puff, 0, 1) * 0.9).toFixed(3))
      set("puff", "transform", "translate(" + (26 + puff * 40).toFixed(1) + " " + (-66 - puff * 36).toFixed(1) + ") scale(" + (0.5 + puff * 0.6).toFixed(3) + ")")

      // The note drops in and the copy is written on
      const np = lv.focus ? 1 : easeOutBack(seg(t, STORY.note, STORY.note + 0.45))
      // opaque within two frames, so nothing shows through it while it lands
      const nIn = lv.focus ? 1 : seg(t, STORY.note, STORY.note + 0.035)
      css("note", "transform", "translateY(" + ((1 - np) * -26).toFixed(1) + "px) rotate(" + (note.r + (1 - np) * -6).toFixed(2) + "deg)")
      css("note", "opacity", nIn.toFixed(3))
      css("note", "pointer-events", nIn > 0.5 ? "auto" : "none")
      const reveal = (k: string, t0: number, t1: number) => {
        const p = lv.focus ? 1 : smooth(seg(t, t0, t1))
        css(k, "clip-path", "inset(-30% " + ((1 - p) * 102).toFixed(1) + "% -30% -4%)")
      }
      reveal("nt", STORY.note + 0.3, STORY.note + 0.8)
      reveal("nm", STORY.note + 0.7, STORY.note + 1.25)
      reveal("nl", STORY.note + 1.15, STORY.note + 1.5)
      set("nu", "stroke-dashoffset", (1 - (lv.focus ? 1 : easeOut(seg(t, STORY.note + 1.45, STORY.note + 1.75)))).toFixed(3))
    }
  })

  // Clock, visibility, reduced motion, pointer easing
  useEffect(() => {
    const el = rootRef.current
    if (!el || !L) return
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    reduced.current = mq.matches
    if (!clock.current) {
      const a = el.animate([], { duration: 1e9, id: "scribble-storm-404-clock" })
      a.pause()
      a.currentTime = 0
      clock.current = a
    }
    const a = clock.current
    let raf = 0
    let visible = false
    let started = false
    const tick = () => {
      raf = 0
      const lv = live.current
      lv.on = lerp(lv.on, lv.pin > 0 ? 1 : 0, 0.08)
      lv.px = lerp(lv.px, lv.tx, 0.12)
      lv.py = lerp(lv.py, lv.ty, 0.12)
      drawRef.current()
      if (visible && !reduced.current && !document.hidden) raf = requestAnimationFrame(tick)
    }
    const run = () => {
      if (reduced.current) {
        a.pause()
        drawRef.current()
        return
      }
      if (visible && !document.hidden) {
        if (!started) started = true
        if (a.playState !== "running") a.play()
        if (!raf) raf = requestAnimationFrame(tick)
      } else {
        a.pause()
        if (raf) cancelAnimationFrame(raf)
        raf = 0
      }
    }
    const io = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting)
      run()
    })
    io.observe(el)
    const onVis = () => run()
    const onMq = () => {
      reduced.current = mq.matches
      run()
    }
    document.addEventListener("visibilitychange", onVis)
    mq.addEventListener("change", onMq)
    drawRef.current()
    return () => {
      io.disconnect()
      document.removeEventListener("visibilitychange", onVis)
      mq.removeEventListener("change", onMq)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [L])

  useEffect(() => () => clock.current?.cancel(), [])

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const lv = live.current
    lv.tx = e.clientX - r.left
    lv.ty = e.clientY - r.top
    if (lv.pin === 0) {
      lv.px = lv.tx
      lv.py = lv.ty
    }
    lv.pin = e.pointerType === "touch" ? 0 : 1
  }
  const perkOn = (v: number, focus?: boolean) => {
    live.current.perkT = v
    if (focus !== undefined) live.current.focus = focus
    if (reduced.current) drawRef.current()
  }

  const vars = {
    "--s4-paper": "#f1ebdf",
    "--s4-ink": INK,
    "--s4-graphite": GRAPHITE,
    "--s4-pen": PEN,
    "--s4-red": RED,
  } as CSSProperties

  const spot = L ? ((L.ch.x / L.W) * 100).toFixed(1) + "% " + (((L.ch.y - L.DH * 0.3) / L.H) * 100).toFixed(1) + "%" : "50% 45%"
  const bg =
    (grain ? grain + " repeat, " : "") +
    "radial-gradient(ellipse 42% 46% at " + spot + ", rgba(255,252,240,.95), rgba(255,252,240,0) 70%), " +
    "radial-gradient(ellipse 85% 80% at 50% 48%, rgba(0,0,0,0) 55%, rgba(52,60,78,.2) 100%), " +
    "linear-gradient(160deg, #f5f3ed, #e6e2d8)"

  return (
    <div
      ref={rootRef}
      className={"relative w-full overflow-hidden select-none " + className}
      style={{ ...vars, height, background: bg, color: "var(--s4-ink)", touchAction: "pan-y", ...style }}
      onPointerMove={onMove}
      onPointerLeave={() => {
        live.current.pin = 0
      }}
    >
      <style>{CSS}</style>
      {L && (
        <img
          ref={reg("plate") as (n: HTMLImageElement | null) => void}
          data-part="plate"
          src={plateArt(L.portrait ? "tall" : "wide")}
          alt=""
          aria-hidden="true"
          draggable={false}
          decoding="async"
          className="absolute block select-none"
          style={{ left: L.plate.x, top: L.plate.y, width: L.plate.w, height: L.plate.h, maxWidth: "none", opacity: 0, pointerEvents: "none" }}
        />
      )}
      {L && geo && (
        <svg
          aria-hidden="true"
          className="absolute left-0 top-0 block"
          width={L.W}
          height={L.H}
          viewBox={"0 0 " + L.W + " " + L.H}
          style={{ maxWidth: "none", overflow: "hidden" }}
        >
          <defs>
            <radialGradient id={uid + "body"} cx="0.36" cy="0.32" r="0.8">
              <stop offset="0" stopColor="#56608f" />
              <stop offset="0.45" stopColor="#2f3555" />
              <stop offset="1" stopColor="#191c30" />
            </radialGradient>
            <radialGradient id={uid + "arm"} cx="0.3" cy="0.2" r="1">
              <stop offset="0" stopColor="#4a5382" />
              <stop offset="1" stopColor="#23284a" />
            </radialGradient>
            <radialGradient id={uid + "cast"} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#252c3f" stopOpacity="0.55" />
              <stop offset="0.45" stopColor="#252c3f" stopOpacity="0.28" />
              <stop offset="1" stopColor="#252c3f" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={uid + "glow"} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#fff4c4" stopOpacity="0.95" />
              <stop offset="1" stopColor="#fff4c4" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={uid + "wood"} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#7d5434" />
              <stop offset="0.5" stopColor="#5c3a20" />
              <stop offset="1" stopColor="#3b2412" />
            </linearGradient>
            <radialGradient id={uid + "beadA"} cx="0.35" cy="0.3" r="0.75">
              <stop offset="0" stopColor="#c9946a" />
              <stop offset="0.5" stopColor="#7d4f2c" />
              <stop offset="1" stopColor="#3a2213" />
            </radialGradient>
            <radialGradient id={uid + "beadB"} cx="0.35" cy="0.3" r="0.75">
              <stop offset="0" stopColor="#e8d4b4" />
              <stop offset="0.55" stopColor="#a9865e" />
              <stop offset="1" stopColor="#5a4026" />
            </radialGradient>
            <linearGradient id={uid + "pen"} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#6a6974" />
              <stop offset="0.33" stopColor="#4a4954" />
              <stop offset="0.34" stopColor="#3a3942" />
              <stop offset="0.66" stopColor="#2e2d35" />
              <stop offset="0.67" stopColor="#25242b" />
              <stop offset="1" stopColor="#1c1b21" />
            </linearGradient>
            <linearGradient id={uid + "metal"} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#e3e0d6" />
              <stop offset="0.5" stopColor="#a8a497" />
              <stop offset="1" stopColor="#6f6b60" />
            </linearGradient>
            <radialGradient id={uid + "ball"} cx="0.35" cy="0.3" r="0.8">
              <stop offset="0" stopColor="#fbf8f0" />
              <stop offset="0.6" stopColor="#e6ddc9" />
              <stop offset="1" stopColor="#b8ad96" />
            </radialGradient>
            <radialGradient id={uid + "vig"} gradientUnits="userSpaceOnUse" cx={L.ch.x} cy={L.ch.y - L.DH * 0.25} r={Math.hypot(L.W, L.H) * 0.62}>
              <stop offset="0" stopColor="#fffdf6" stopOpacity="0.32" />
              <stop offset="0.22" stopColor="#fffdf6" stopOpacity="0" />
              <stop offset="0.5" stopColor="#5a6478" stopOpacity="0.14" />
              <stop offset="0.8" stopColor="#424b62" stopOpacity="0.4" />
              <stop offset="1" stopColor="#2f3649" stopOpacity="0.62" />
            </radialGradient>
            <linearGradient id={uid + "curl"} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#d9cfbb" stopOpacity="0.6" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          {/* ink streaks and splats thrown out when the sums are crossed out */}
          <g fill={INK}>
            {geo.streaks.map((s, i) => (
              <g key={i} data-part="streak" transform={"translate(" + (L.cx + Math.cos(s.a) * s.r0).toFixed(1) + " " + (L.cy + Math.sin(s.a) * s.r0).toFixed(1) + ") rotate(" + ((s.a * 180) / Math.PI).toFixed(2) + ")"}>
                {!s.trail && <path ref={reg("st" + i)} transform="scale(0.0001 1)" opacity={0.86} d={s.body} />}
                <path ref={reg("sb" + i)} transform="scale(0.0001)" d={s.blob} />
                {s.drops.map((d, j) => (
                  <circle key={j} ref={reg("sd" + i + "_" + j)} r={d.r} transform="scale(0.0001)" />
                ))}
              </g>
            ))}
          </g>

          {/* speed lines: ink flung outward when the face loses it */}
          <g fill={INK} style={{ pointerEvents: "none" }}>
            {geo.speed.map((s, i) => (
              <g key={i} transform={"translate(" + (L.cx + Math.cos(s.a) * s.r0).toFixed(1) + " " + (L.cy + Math.sin(s.a) * s.r0).toFixed(1) + ") rotate(" + ((s.a * 180) / Math.PI).toFixed(2) + ")"}>
                <path ref={reg("sl" + i)} transform="scale(0.0001 1)" opacity={s.op} d={s.d} />
              </g>
            ))}
          </g>

          {/* the sums the face tries, written on the floor */}
          <g data-part="sums" fontFamily={FONT_FAMILY} fontWeight={600} fill={PEN}>
            {L.sums.map((sm, i) => {
              const wd = sumWidth(sm)
              const x0 = -wd / 2
              const clip = uid + "sw" + i
              const parts = sm.text.split("÷")
              const a4 = parts.length > 1 ? textWidth(parts[0], sm.size) : 0
              const dW = sm.size * 0.42
              return (
                <g key={i} ref={reg("sg" + i)} transform={"translate(" + sm.x.toFixed(1) + " " + sm.y.toFixed(1) + ") rotate(" + sm.rot + ")"}>
                  <clipPath id={clip}>
                    <rect ref={reg("sw" + i)} x={x0 - sm.size * 0.2} y={-sm.size * 1.1} width={0.01} height={sm.size * 1.7} />
                  </clipPath>
                  <g clipPath={"url(#" + clip + ")"}>
                    {parts.length > 1 ? (
                      <>
                        <text x={x0} y={0} fontSize={sm.size}>{parts[0]}</text>
                        <path d={"M " + (x0 + a4 + sm.size * 0.04) + " " + (-sm.size * 0.3) + " L " + (x0 + a4 + dW) + " " + (-sm.size * 0.32)} stroke={PEN} strokeWidth={sm.size * 0.08} strokeLinecap="round" />
                        <circle cx={x0 + a4 + sm.size * 0.04 + dW / 2} cy={-sm.size * 0.56} r={sm.size * 0.055} />
                        <circle cx={x0 + a4 + sm.size * 0.04 + dW / 2} cy={-sm.size * 0.06} r={sm.size * 0.055} />
                        <text x={x0 + a4 + dW + sm.size * 0.16} y={0} fontSize={sm.size}>{parts[1].trimStart()}</text>
                      </>
                    ) : (
                      <text x={x0} y={0} fontSize={sm.size}>{sm.text}</text>
                    )}
                  </g>
                  {sm.strike && (
                    <path
                      ref={reg("sx" + i)}
                      d={"M " + (x0 - sm.size * 0.15) + " " + (-sm.size * 0.28) + " C " + (x0 + wd * 0.3) + " " + (-sm.size * 0.6) + " " + (x0 + wd * 0.2) + " " + (sm.size * 0.05) + " " + (x0 + wd * 0.5) + " " + (-sm.size * 0.3) + " C " + (x0 + wd * 0.75) + " " + (-sm.size * 0.62) + " " + (x0 + wd * 0.72) + " " + (sm.size * 0.05) + " " + (x0 + wd + sm.size * 0.15) + " " + (-sm.size * 0.4)}
                      fill="none"
                      stroke={RED}
                      strokeWidth={sm.size * 0.11}
                      strokeLinecap="round"
                      pathLength={1}
                      strokeDasharray="1 1.01"
                      strokeDashoffset={1}
                    />
                  )}
                </g>
              )
            })}
          </g>

          {/* the 404, brushed in charcoal ink */}
          <g data-part="digits" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {geo.digitPaths.map((ps, di) =>
              ps.map((d, si) => {
                const mid = uid + "bm" + di + "_" + si
                return (
                  <g key={di + "_" + si}>
                    {/* centreline: the pen's path, read for timing and gaze; the brush is revealed along it */}
                    <path
                      ref={(n) => {
                        reg("d" + di + "_" + si)(n)
                        if (n) n.setAttribute("data-len", String((n as SVGPathElement).getTotalLength()))
                      }}
                      data-stroke=""
                      d={d}
                      stroke="none"
                      pathLength={1}
                      strokeDasharray="1 1.01"
                      strokeDashoffset={1}
                    />
                    <mask id={mid} maskUnits="userSpaceOnUse" x={0} y={0} width={L.W} height={L.H}>
                      <path
                        ref={reg("dm" + di + "_" + si)}
                        d={d}
                        stroke="#ffffff"
                        strokeWidth={geo.bw * 1.6}
                        pathLength={1}
                        strokeDasharray="1 1.01"
                        strokeDashoffset={1}
                      />
                    </mask>
                    <g mask={"url(#" + mid + ")"}>
                      <path d={geo.brush[di][si]} fill="#3a3843" opacity={0.4} transform={"translate(" + (L.sw * 0.16).toFixed(1) + " " + (L.sw * 0.12).toFixed(1) + ")"} />
                      <path d={geo.brush[di][si]} fill={INK} />
                    </g>
                  </g>
                )
              }),
            )}
            {geo.speck.map((s, i) => (
              <circle key={i} ref={reg("sp" + i)} cx={s.x} cy={s.y} r={0} fill={INK} />
            ))}
          </g>

          {/* droplets */}
          {geo.drops.map((_, i) => (
            <circle key={i} ref={reg("dr" + i)} r={L.sw * 0.32} fill={INK} opacity={0} />
          ))}

          {/* the face */}
          <g ref={reg("blot")} data-part="blot" transform={"translate(" + L.ch.x + " " + L.ch.y + ") scale(" + L.ch.s + ")"}>
            <ellipse ref={reg("shadow")} cx={16} cy={4} rx={112} ry={20} fill={"url(#" + uid + "cast)"} />
            <ellipse cx={10} cy={1} rx={70} ry={9} fill="#20190f" opacity={0.32} />
            <g ref={reg("blot-body")}>
              {FACES.map((fc, i) => (
                <image
                  key={i}
                  ref={reg("face" + i)}
                  href={faceArt(i)}
                  x={-fc.fx * FACE_K}
                  y={-fc.bottom * FACE_K}
                  width={fc.w * FACE_K}
                  height={fc.h * FACE_K}
                  opacity={i === 0 ? 1 : 0}
                  preserveAspectRatio="none"
                  style={{ maxWidth: "none" }}
                />
              ))}
            </g>
            <path
              ref={reg("sweat1")}
              opacity={0}
              d="M 0 -14 C 6 -5 10 2 10 7 C 10 13 5 17 0 17 C -5 17 -10 13 -10 7 C -10 2 -6 -5 0 -14 Z"
              fill="#cfe0f2"
              stroke={INK}
              strokeWidth={2.4}
            />
            <path
              ref={reg("sweat0")}
              opacity={0}
              d="M 0 -14 C 6 -5 10 2 10 7 C 10 13 5 17 0 17 C -5 17 -10 13 -10 7 C -10 2 -6 -5 0 -14 Z"
              fill="#cfe0f2"
              stroke={INK}
              strokeWidth={2.4}
            />
            {[0, 1, 2].map((i) => (
              <text key={i} ref={reg("q" + i)} opacity={0} fontFamily={FONT_FAMILY} fontWeight={600} fontSize={62} fill={INK} textAnchor="middle" dominantBaseline="central">
                ?
              </text>
            ))}
            <g ref={reg("tangleG")} opacity={0}>
              <path
                ref={reg("tangle")}
                d="M -20 4 C -26 -16 -4 -26 10 -16 C 24 -6 14 16 -2 14 C -16 12 -14 -6 -2 -6 C 8 -6 10 6 2 8 C -4 10 -10 0 -2 -2 C 10 -4 26 -10 22 -22 C 18 -32 -4 -30 -18 -20 C -30 -10 -24 14 -6 20 C 8 24 28 16 26 2"
                fill="none"
                stroke={INK}
                strokeWidth={4}
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray="1 1.01"
                strokeDashoffset={1}
              />
            </g>
            <text ref={reg("bang")} opacity={0} fontFamily={FONT_FAMILY} fontWeight={600} fontSize={74} fill={RED} textAnchor="middle" dominantBaseline="central">
              !
            </text>
            <g ref={reg("bulb")} opacity={0} transform="translate(70 -262) scale(0.0001)">
              <circle r={64} fill={"url(#" + uid + "glow)"} />
              <g stroke={INK} strokeWidth={4} strokeLinecap="round" fill="none">
                <path d="M -40 -6 L -54 -10 M -32 -36 L -42 -48 M 0 -50 L 0 -64 M 32 -36 L 42 -48 M 40 -6 L 54 -10" />
              </g>
              <path d="M -13 22 C -14 10 -26 4 -26 -12 C -26 -30 -13 -40 0 -40 C 13 -40 26 -30 26 -12 C 26 4 14 10 13 22 Z" fill="#fff8dc" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
              <path d="M -7 18 C -6 6 -10 -6 -4 -10 C 0 -13 3 -6 0 -2 C -3 2 6 -8 7 -12" fill="none" stroke="#c98b2a" strokeWidth={2.6} strokeLinecap="round" />
              <path d="M -13 24 L 13 24 M -11 31 L 11 31 M -7 38 L 7 38" stroke={INK} strokeWidth={4} strokeLinecap="round" />
              <path d="M -16 -24 C -14 -30 -9 -33 -4 -34" fill="none" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" />
            </g>
            <g ref={reg("puff")} opacity={0}>
              <path
                d="M -14 6 C -24 6 -24 -8 -14 -8 C -14 -18 0 -20 4 -12 C 10 -20 24 -14 20 -4 C 28 -2 26 10 16 9 C 12 15 -8 15 -14 6 Z"
                fill="#fbf8f0"
                stroke={GRAPHITE}
                strokeWidth={2.6}
                strokeLinejoin="round"
              />
            </g>
          </g>
        </svg>
      )}

      {L && (
        <img
          ref={reg("pencil") as (n: HTMLImageElement | null) => void}
          data-part="pencil"
          src={pencilArt()}
          alt=""
          aria-hidden="true"
          draggable={false}
          decoding="async"
          className="absolute left-0 top-0 block select-none"
          style={{ width: L.pencil.w, height: L.pencil.h, maxWidth: "none", opacity: 0, pointerEvents: "none", filter: "drop-shadow(5px 9px 6px rgba(38,44,64,.38))" }}
        />
      )}

      {L &&
        L.fly.map((s, i) => (
          <img
            key={i}
            ref={reg("fly" + i) as (n: HTMLImageElement | null) => void}
            data-part="sheet"
            src={sheetArt(s.i)}
            alt=""
            aria-hidden="true"
            draggable={false}
            decoding="async"
            className="absolute left-0 top-0 block select-none"
            style={{ width: s.w, height: s.h, maxWidth: "none", opacity: 0, pointerEvents: "none", filter: "drop-shadow(6px 12px 10px rgba(38,44,64,.35))" }}
          />
        ))}

      {L && (
        <div
          ref={reg("note")}
          data-part="note"
          className="absolute"
          style={{
            left: L.note.x,
            top: L.note.y,
            width: L.note.w,
            opacity: 0,
            transformOrigin: "50% 0",
            fontFamily: FONT_FAMILY,
            color: "var(--s4-pen)",
          }}
        >
          <div
            className="relative"
            style={{
              background: "linear-gradient(175deg, #fffdf6, #f6f0e1)",
              padding: (L.note.w * NOTE.pad).toFixed(1) + "px " + (L.note.w * NOTE.padX).toFixed(1) + "px " + (L.note.w * NOTE.padB).toFixed(1) + "px",
              boxShadow: "0 1px 0 rgba(255,255,255,.8) inset, 2px 10px 18px -8px rgba(60,44,24,.42), 1px 2px 3px rgba(60,44,24,.18)",
              clipPath: "polygon(0 3%, 7% 0, 15% 2.5%, 26% .5%, 38% 2.8%, 51% .4%, 63% 2.4%, 76% .2%, 88% 2.6%, 100% .8%, 100% 100%, 0 100%)",
              backgroundImage:
                "linear-gradient(175deg, #fffdf6, #f6f0e1), repeating-linear-gradient(transparent 0 " +
                (L.note.w * 0.105).toFixed(1) +
                "px, rgba(120,140,170,.18) " +
                (L.note.w * 0.105).toFixed(1) +
                "px " +
                (L.note.w * 0.105 + 1).toFixed(1) +
                "px)",
              backgroundBlendMode: "multiply",
            }}
          >
            <h1
              ref={reg("nt")}
              className="m-0"
              style={{ fontSize: L.note.w * NOTE.title, lineHeight: 1.05, fontWeight: 600, color: "var(--s4-ink)", letterSpacing: 0 }}
            >
              <span className="sr-only">404. </span>
              {title}
            </h1>
            <p ref={reg("nm")} className="m-0" style={{ fontSize: L.note.w * NOTE.msg, lineHeight: 1.2, marginTop: L.note.w * NOTE.gap1, fontWeight: 600, color: "var(--s4-graphite)" }}>
              {message}
            </p>
            <div ref={reg("nl")} style={{ marginTop: L.note.w * NOTE.gap2 }}>
              <a
                className="s4-link"
                href={homeHref}
                onClick={onHome}
                onPointerEnter={() => perkOn(1)}
                onPointerLeave={() => perkOn(0)}
                onFocus={(e) => perkOn(e.currentTarget.matches(":focus-visible") ? 1 : 0, true)}
                onBlur={() => perkOn(0, false)}
                style={{ fontSize: L.note.w * NOTE.link, fontWeight: 600, color: "var(--s4-red)", lineHeight: 1.1, paddingBottom: L.note.w * 0.03 }}
              >
                <span>{linkLabel}</span>
                <svg className="s4-arrow" aria-hidden="true" width={L.note.w * 0.12} height={L.note.w * 0.07} viewBox="0 0 40 24" style={{ maxWidth: "none", overflow: "visible" }}>
                  <path d="M 2 13 C 12 11 22 12 34 12 M 26 4 C 30 7 33 10 36 12 C 32 15 29 18 25 21" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <svg aria-hidden="true" className="absolute left-0" style={{ bottom: 0, width: "100%", height: L.note.w * 0.04, maxWidth: "none", overflow: "visible" }} viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path
                    ref={reg("nu")}
                    className="s4-ul"
                    d="M 1 6 C 20 3 34 8 52 5 C 68 3 84 7 99 4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.4}
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    pathLength={1}
                    strokeDasharray="1 1.01"
                    strokeDashoffset={1}
                  />
                </svg>
              </a>
            </div>
            {/* masking tape */}
            <span
              aria-hidden="true"
              className="absolute"
              style={{
                left: "50%",
                top: -L.note.w * 0.035,
                width: L.note.w * 0.3,
                height: L.note.w * 0.085,
                transform: "translateX(-50%) rotate(-4deg)",
                background: "linear-gradient(180deg, rgba(231,219,186,.86), rgba(214,200,162,.86))",
                boxShadow: "0 1px 2px rgba(60,44,24,.18)",
                clipPath: "polygon(2% 0, 98% 6%, 100% 30%, 97% 60%, 100% 100%, 1% 94%, 3% 62%, 0 32%)",
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export type Reg = (k: string) => (n: Element | null) => void

function blobPath(R: () => number, r: number) {
  const n = 11
  const pts: number[][] = []
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    const k = i % 4 === 1 ? 1.45 + R() * 0.5 : 0.72 + R() * 0.38
    pts.push([Math.cos(a) * r * k, Math.sin(a) * r * k])
  }
  let d = ""
  for (let i = 0; i < n; i++) {
    const p = pts[i]
    const q = pts[(i + 1) % n]
    const mx = (p[0] + q[0]) / 2
    const my = (p[1] + q[1]) / 2
    if (i === 0) d += "M " + mx.toFixed(1) + " " + my.toFixed(1)
    const r2 = pts[(i + 2) % n]
    d += " Q " + q[0].toFixed(1) + " " + q[1].toFixed(1) + " " + ((q[0] + r2[0]) / 2).toFixed(1) + " " + ((q[1] + r2[1]) / 2).toFixed(1)
  }
  return d + " Z"
}
