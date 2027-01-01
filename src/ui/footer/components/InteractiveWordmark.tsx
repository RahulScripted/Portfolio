"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

// Exact stacked marker wordmark SVG & spring physics from `main`'s MarkerWordmarkFooter,
// adapted only to use the current site's ink/surface colors with no background change.
interface Glyph {
  d: string;
  w: number;
  asc: boolean;
  desc?: number;
}

const GLYPHS: Record<string, Glyph> = {
  R: { d: "M14 -196 L6 0 M14 -192 C58 -202 98 -190 98 -148 C98 -110 66 -98 16 -102 M50 -102 L104 0", w: 108, asc: true },
  G: {
    d: "M102 -160 C90 -188 70 -200 52 -198 C22 -196 6 -152 6 -98 C6 -36 28 0 60 0 C90 0 106 -24 106 -86 L62 -86",
    w: 114,
    asc: true,
  },
  r: { d: "M10 -112 L5 0 M10 -62 C18 -98 40 -114 72 -106", w: 78, asc: false },
  a: {
    d: "M96 -60 C96 -98 76 -112 54 -112 C26 -112 8 -90 8 -56 C8 -22 26 0 54 0 C78 0 94 -16 96 -60 M100 -112 L94 0",
    w: 108,
    asc: false,
  },
  h: { d: "M12 -196 L5 0 M10 -66 C20 -104 44 -114 64 -114 C88 -114 98 -94 96 -58 L93 0", w: 104, asc: true },
  u: { d: "M10 -112 L8 -50 C8 -16 26 0 50 0 C74 0 92 -18 94 -56 M98 -112 L94 0", w: 106, asc: false },
  l: { d: "M16 -196 L10 -24 C10 -6 22 0 36 -4", w: 48, asc: true },
  g: {
    d: "M96 -60 C96 -98 76 -112 54 -112 C26 -112 8 -90 8 -56 C8 -22 26 0 54 0 C78 0 94 -16 96 -60 M100 -112 L96 36 C94 76 72 92 46 90 C28 88 16 80 8 68",
    w: 108,
    asc: false,
    desc: 92,
  },
  o: {
    d: "M54 -114 C24 -114 8 -88 8 -56 C8 -22 28 0 56 0 C84 0 100 -24 100 -58 C100 -92 82 -114 54 -114",
    w: 108,
    asc: false,
  },
  s: { d: "M90 -98 C72 -120 26 -122 24 -86 C22 -56 88 -62 86 -28 C84 2 32 6 8 -16", w: 98, asc: false },
  w: { d: "M6 -112 L26 0 L54 -82 L82 0 L102 -112", w: 108, asc: false },
  m: {
    d: "M10 -112 L6 0 M10 -70 C18 -104 34 -114 50 -114 C68 -114 76 -98 76 -66 L74 0 M76 -70 C84 -104 100 -114 116 -114 C134 -114 142 -98 142 -66 L140 0",
    w: 150,
    asc: false,
  },
  i: { d: "M16 -112 L12 0 M18 -172 L18 -168", w: 34, asc: false },
};

const HAND: { r: number; dy: number; adv: number }[] = [
  { r: -10, dy: 8, adv: -8 },
  { r: 7, dy: -10, adv: -12 },
  { r: -6, dy: 12, adv: -6 },
  { r: 9, dy: -6, adv: -14 },
  { r: -8, dy: 10, adv: -8 },
  { r: 12, dy: -12, adv: -10 },
  { r: -7, dy: 6, adv: -8 },
  { r: 8, dy: -8, adv: -14 },
  { r: -11, dy: 11, adv: -6 },
  { r: 6, dy: -6, adv: -10 },
  { r: -9, dy: 8, adv: -8 },
];

const SX = 1.5;
const STROKE = 30;
const KNOCKOUT = 16;
const LINE_GAP = 56;
const GAP = 14;

interface Placed {
  strokes: string[];
  x: number;
  y: number;
  w: number;
  r: number;
  cx: number;
  cy: number;
}

interface Lettering {
  letters: Placed[];
  vb: { x: number; y: number; w: number; h: number };
}

function layoutLines(lines: { text: string; indent: number }[]): Lettering {
  const letters: Placed[] = [];
  let base = 0;
  let n = 0;
  let minX = Infinity;
  let maxX = -Infinity;
  let top = Infinity;
  let bottom = -Infinity;
  let prevDesc = false;
  lines.forEach((line, li) => {
    const chars = [...line.text].filter((c) => GLYPHS[c]);
    const asc = chars.some((c) => GLYPHS[c].asc);
    if (li > 0) base += (asc ? 208 : 128) + (prevDesc ? 70 : 0) + LINE_GAP;
    prevDesc = chars.some((c) => GLYPHS[c].desc);
    let x = line.indent;
    for (const ch of chars) {
      const g = GLYPHS[ch];
      const h = HAND[n % HAND.length];
      const w = g.w * SX;
      const y = base + h.dy;
      letters.push({
        strokes: g.d.split(/(?=M)/).map((t) => t.trim()),
        x,
        y,
        w,
        r: h.r,
        cx: x + w / 2,
        cy: y - 60,
      });
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x + w);
      top = Math.min(top, y - (g.asc ? 196 : 116));
      bottom = Math.max(bottom, y + (g.desc ?? 0));
      x += w + h.adv + GAP;
      n++;
    }
  });
  const pad = 18;
  return {
    letters,
    vb: {
      x: minX - pad,
      y: top - pad,
      w: maxX - minX + pad * 2,
      h: Math.max(base + 20, bottom + 18) - top + pad * 2,
    },
  };
}

const WIDE = [
  { text: "Rahul", indent: 150 },
  { text: "Goswami", indent: 0 },
];

const NARROW = [
  { text: "Rahul", indent: 40 },
  { text: "Gos", indent: 0 },
  { text: "wami", indent: 60 },
];

function springStep(
  s: { p: number; v: number },
  target: number,
  k: number,
  c: number,
  dt: number,
): void {
  const a = k * (target - s.p) - c * s.v;
  s.v += a * dt;
  s.p += s.v * dt;
}

const SPRING_K = 70;
const SPRING_C = 2 * Math.sqrt(SPRING_K) * 0.62;

const CSS =
  ".mwf-stage{position:relative;display:block;touch-action:pan-y}" +
  ".mwf-svg{position:absolute;left:0;top:0;width:100%;height:100%;max-width:none;display:block;overflow:visible;cursor:default}" +
  ".mwf-in,.mwf-in>g{transform-box:fill-box;transform-origin:center}" +
  ".mwf-in{opacity:0;transform:translateY(34px);transition:opacity .35s ease,transform 1.2s cubic-bezier(.2,.7,.1,1);transition-delay:calc(var(--i) * 95ms + 80ms)}" +
  ".mwf-on .mwf-in{opacity:1;transform:none}" +
  ".mwf-dr{stroke-dasharray:1 2;stroke-dashoffset:1.05;transition:stroke-dashoffset .8s cubic-bezier(.6,0,.3,1);transition-delay:calc(var(--i) * 95ms + var(--j) * 170ms + 120ms)}" +
  ".mwf-on .mwf-dr{stroke-dashoffset:0}" +
  ".mwf-l{cursor:grab;touch-action:none}" +
  ".mwf-stage[data-drag],.mwf-stage[data-drag] .mwf-l{cursor:grabbing}" +
  "@media (prefers-reduced-motion: reduce){.mwf-in{opacity:1;transform:none;transition:none}.mwf-dr{stroke-dashoffset:0;transition:none}.mwf-l{cursor:default}}";

function useNarrow(ref: { current: HTMLElement | null }): boolean {
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => setNarrow(el.clientWidth < 640);
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return narrow;
}

export default function InteractiveWordmark({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const gRefs = useRef<(SVGGElement | null)[]>([]);
  const springs = useRef<
    { x: { p: number; v: number }; y: { p: number; v: number }; r: { p: number; v: number } }[]
  >([]);
  const pointer = useRef({ x: 0, y: 0, active: false });
  const raf = useRef(0);
  const last = useRef(0);
  const kick = useRef({ x: 0, y: 0, power: 0, at: 0 });
  const drag = useRef({ i: -1, gx: 0, gy: 0 });
  const [on, setOn] = useState(false);
  const narrow = useNarrow(stageRef);
  const lay = layoutLines(WIDE);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    springs.current = lay.letters.map(() => ({
      x: { p: 0, v: 0 },
      y: { p: 0, v: 0 },
      r: { p: 0, v: 0 },
    }));
    gRefs.current.forEach((g) => {
      if (g) g.style.transform = "";
    });

    const frame = (now: number) => {
      const dt = Math.min(0.033, Math.max(0.001, (now - last.current) / 1000));
      last.current = now;
      let busy = false;
      const kk = kick.current;
      const kickAge = (now - kk.at) / 1000;
      lay.letters.forEach((l, i) => {
        const s = springs.current[i];
        const g = gRefs.current[i];
        if (!s || !g) return;
        let tx = 0;
        let ty = 0;
        let tr = 0;
        let k = SPRING_K;
        let c = SPRING_C;
        const dr = drag.current;
        if (dr.i === i) {
          tx = Math.max(-320, Math.min(320, pointer.current.x - dr.gx));
          ty = Math.max(-260, Math.min(220, pointer.current.y - dr.gy));
          tr = Math.max(-22, Math.min(22, s.x.v * 0.03));
          k = 210;
          c = 2 * Math.sqrt(k) * 0.9;
        } else if (pointer.current.active && dr.i < 0) {
          const dx = pointer.current.x - l.cx;
          const dy = pointer.current.y - l.cy;
          const f = Math.exp(-(dx * dx + dy * dy) / (2 * 230 * 230));
          tr = Math.max(-1, Math.min(1, dx / 260)) * f * 9;
          tx = Math.max(-1, Math.min(1, dx / 260)) * f * 14;
          ty = -f * 20;
        }
        if (kk.power > 0 && kickAge < 0.05) {
          const dx = l.cx - kk.x;
          const dy = l.cy - kk.y;
          const f = Math.exp(-(dx * dx + dy * dy) / (2 * 200 * 200));
          s.y.v += 520 * f * kk.power;
          s.r.v += (dx >= 0 ? 1 : -1) * 260 * f * kk.power;
        }
        springStep(s.x, tx, k, c, dt);
        springStep(s.y, ty, k, c, dt);
        springStep(s.r, tr, k * 0.8, c * 0.9, dt);
        g.style.transform = `translate(${s.x.p.toFixed(2)}px,${s.y.p.toFixed(2)}px) rotate(${s.r.p.toFixed(2)}deg)`;
        if (
          Math.abs(s.x.p) +
            Math.abs(s.y.p) +
            Math.abs(s.r.p) +
            Math.abs(s.x.v) +
            Math.abs(s.y.v) +
            Math.abs(s.r.v) >
          0.02
        ) {
          busy = true;
        }
      });
      kk.power = 0;
      raf.current =
        busy || pointer.current.active || drag.current.i >= 0
          ? requestAnimationFrame(frame)
          : 0;
    };

    const wake = () => {
      if (reduce.matches || raf.current) return;
      last.current = performance.now();
      raf.current = requestAnimationFrame(frame);
    };

    const toSvg = (cx: number, cy: number) => {
      const svg = svgRef.current;
      const m = svg && svg.getScreenCTM();
      if (!svg || !m) return null;
      const p = svg.createSVGPoint();
      p.x = cx;
      p.y = cy;
      return p.matrixTransform(m.inverse());
    };

    const stage = stageRef.current;
    if (!stage) return;
    const move = (e: PointerEvent) => {
      const p = toSvg(e.clientX, e.clientY);
      if (!p) return;
      pointer.current.x = p.x;
      pointer.current.y = p.y;
      pointer.current.active = true;
      wake();
    };
    const leave = () => {
      pointer.current.active = false;
      wake();
    };
    const down = (e: PointerEvent) => {
      const p = toSvg(e.clientX, e.clientY);
      if (!p || reduce.matches || e.button > 0) return;
      const t = e.target as Element | null;
      const hit = t && t.closest ? (t.closest("[data-i]") as SVGGElement | null) : null;
      pointer.current.x = p.x;
      pointer.current.y = p.y;
      pointer.current.active = true;
      if (hit) {
        const i = Number(hit.getAttribute("data-i"));
        const s = springs.current[i];
        if (!s) return;
        drag.current = { i, gx: p.x - s.x.p, gy: p.y - s.y.p };
        stage.setAttribute("data-drag", "");
        try {
          stage.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
        e.preventDefault();
      } else {
        kick.current = { x: p.x, y: p.y, power: 1, at: performance.now() };
      }
      wake();
    };
    const up = () => {
      if (drag.current.i < 0) return;
      drag.current = { i: -1, gx: 0, gy: 0 };
      stage.removeAttribute("data-drag");
      wake();
    };

    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerleave", leave);
    stage.addEventListener("pointerdown", down);
    stage.addEventListener("pointerup", up);
    stage.addEventListener("pointercancel", up);
    return () => {
      stage.removeEventListener("pointerup", up);
      stage.removeEventListener("pointercancel", up);
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerleave", leave);
      stage.removeEventListener("pointerdown", down);
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [narrow]);

  const vb = lay.vb;

  return (
    <div
      ref={stageRef}
      className={`mwf-stage ${on ? "mwf-on" : ""} ${className}`}
      style={{
        aspectRatio: `${vb.w} / ${vb.h}`,
        width: narrow ? "100%" : "min(82%, 980px)",
        marginInline: "auto",
      }}
    >
      <style>{CSS}</style>
      <svg
        ref={svgRef}
        className="mwf-svg"
        viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={text}
        fill="none"
        stroke="var(--ca-ink)"
        strokeWidth={STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {lay.letters.map((l, i) => (
          <g
            key={`${narrow}-${i}`}
            transform={`translate(${l.x.toFixed(1)} ${l.y.toFixed(1)}) rotate(${l.r} ${(l.w / 2).toFixed(1)} -60)`}
          >
            <g className="mwf-in" style={{ "--i": i } as CSSProperties}>
              <g
                className="mwf-l"
                data-i={i}
                ref={(el) => {
                  gRefs.current[i] = el;
                }}
              >
                <g transform={`scale(${SX} 1)`}>
                  {l.strokes.map((d, j) => (
                    <path
                      key={`k${j}`}
                      className="mwf-dr"
                      d={d}
                      pathLength={1}
                      stroke="var(--ca-surface)"
                      strokeWidth={STROKE + KNOCKOUT}
                      style={{ "--j": j } as CSSProperties}
                    />
                  ))}
                  {l.strokes.map((d, j) => (
                    <path
                      key={`i${j}`}
                      className="mwf-dr"
                      d={d}
                      pathLength={1}
                      style={{ "--j": j } as CSSProperties}
                    />
                  ))}
                </g>
              </g>
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}
