import { useLayoutEffect, useState } from "react";
import { DISPLAY } from "../lib/constants";
import { lines } from "../lib/lines";

export default function usePendulumLayout({ rootRef, live, questions, answers }) {
  const [fit, setFit] = useState(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    let alive = true;
    const measure = () => {
      const r = el.getBoundingClientRect();
      const w = r.width;
      const h = r.height;
      const g = Math.max(16, Math.min(48, w * 0.034));
      const ctx = document.createElement("canvas").getContext("2d");
      if (!ctx) return;
      ctx.font = `900 100px ${DISPLAY}`;
      const avail = w - 2 * g - 8;
      const sizeOf = (t) => {
        const ls = lines(t);
        let widest = 0;
        for (const l of ls) widest = Math.max(widest, ctx.measureText(l).width);
        const s = Math.max(24, Math.min((avail / widest) * 100, w * 0.1, (h * 0.34) / (ls.length * 0.92)));
        return { s, w: (widest * s) / 100, h: ls.length * 0.92 * s };
      };
      const q = questions.map(sizeOf);
      const a = answers.map(sizeOf);
      const all = q.concat(a);
      const out = {
        q: q.map((x) => x.s),
        a: a.map((x) => x.s),
        w: Math.max(...all.map((x) => x.w)),
        h: Math.max(...all.map((x) => x.h)),
      };
      if (!alive) return;
      live.current.fit = out;
      live.current.w = w;
      live.current.h = h;
      setFit(out);
      setSize({ w, h });
    };
    measure();
    if (document.fonts) {
      document.fonts
        .load("900 100px 'Playfair Display'")
        .then(measure)
        .catch(() => void 0);
    }
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      alive = false;
      ro.disconnect();
    };
  }, [rootRef, live, questions, answers]);

  return { fit, size };
}
