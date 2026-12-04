import { useCallback } from "react";
import { geo } from "../lib/geometry";
import { angleFrom } from "../lib/physics";

export default function useCharmDrag({ rootRef, live }) {
  const local = useCallback(
    (e) => {
      const r = rootRef.current.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    },
    [rootRef]
  );

  const kick = useCallback(
    (dir, amount) => {
      const st = live.current;
      st.s.w1 += dir * amount;
      st.lastUser = performance.now();
    },
    [live]
  );

  const tugDir = useCallback(() => {
    const s = live.current.s;
    return s.w1 !== 0 ? Math.sign(s.w1) : -Math.sign(s.a1 || 1);
  }, [live]);

  const onCharmDown = (e) => {
    const st = live.current;
    if (!st.w) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const { p } = geo(st.w, st.h, st.reduced);
    const q = local(e);
    const a = angleFrom(p, q);
    st.drag = { id: e.pointerId, to: a, hist: [[performance.now(), a]], moved: 0, x0: q[0], y0: q[1] };
    st.lastUser = performance.now();
  };

  const onCharmMove = (e) => {
    const st = live.current;
    const d = st.drag;
    if (!d || d.id !== e.pointerId) return;
    const { p } = geo(st.w, st.h, st.reduced);
    const q = local(e);
    const a = Math.max(-1.2, Math.min(1.2, angleFrom(p, q)));
    d.to = a;
    d.moved = Math.max(d.moved, Math.hypot(q[0] - d.x0, q[1] - d.y0));
    const now = performance.now();
    d.hist.push([now, a]);
    while (d.hist.length > 2 && now - d.hist[0][0] > 90) d.hist.shift();
    st.lastUser = now;
  };

  const onCharmUp = (e) => {
    const st = live.current;
    const d = st.drag;
    if (!d || d.id !== e.pointerId) return;
    st.drag = null;
    st.lastUser = performance.now();
    if (d.moved < 6) {
      kick(tugDir(), 0.75);
      return;
    }
    const h0 = d.hist[0];
    const h1 = d.hist[d.hist.length - 1];
    const dt = (h1[0] - h0[0]) / 1000;
    if (dt > 0.008) st.s.w1 = Math.max(-3.2, Math.min(3.2, (h1[1] - h0[1]) / dt));
  };

  const onCharmKey = (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      kick(e.key === "ArrowLeft" ? -1 : 1, 0.6);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      kick(tugDir(), 0.75);
    }
  };

  const onRootMove = (e) => {
    const st = live.current;
    if (st.drag || e.pointerType !== "mouse" || !st.w) return;
    const { L, p } = geo(st.w, st.h, st.reduced);
    const q = local(e);
    const prev = st.hover;
    const now = performance.now();
    st.hover = [q[0], q[1], now];
    if (!prev || now - prev[2] > 80) return;
    const a = st.s.a1;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const along = (q[0] - p[0]) * s + (q[1] - p[1]) * c;
    const across = (q[0] - p[0]) * c - (q[1] - p[1]) * s;
    if (along < 0 || along > L * 1.08 || Math.abs(across) > 26) return;
    const mv = (q[0] - prev[0]) * c - (q[1] - prev[1]) * s;
    st.s.w1 += Math.max(-0.12, Math.min(0.12, (mv / L) * 1.6));
    st.lastUser = now;
  };

  return { onCharmDown, onCharmMove, onCharmUp, onCharmKey, onRootMove };
}
