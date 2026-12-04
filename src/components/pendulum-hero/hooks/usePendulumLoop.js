import { useEffect } from "react";
import { dropIn, geo } from "../lib/geometry";
import { SWING, hiddenSide, pumpTorque, rightOfLine, spanOf, stepSwing } from "../lib/physics";

export default function usePendulumLoop({ rootRef, live, refs, setFaces }) {
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const st = live.current;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    st.reduced = mq.matches;
    const onMq = () => {
      st.reduced = mq.matches;
    };
    mq.addEventListener("change", onMq);

    let raf = 0;
    let last = performance.now();
    st.t0 = last;
    let acc = 0;
    let visible = true;
    const io = new IntersectionObserver((es) => {
      visible = es[0] ? es[0].isIntersecting : true;
    });
    io.observe(el);

    if (st.reduced) {
      st.s.a1 = 0;
      st.s.a2 = 0;
    }

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dtw = Math.min(0.05, (now - last) / 1000);
      last = now;
      const w = st.w;
      const h = st.h;
      const f = st.fit;
      if (!w || !h || !f || !visible) return;

      const { L, p, charm: cs } = geo(w, h, st.reduced);
      const s = st.s;
      const t = (now - st.t0) / 1000;

      const cx = w / 2;
      const cy = h * 0.46;
      const zone = spanOf(p, cx - f.w / 2, cy - f.h / 2, cx + f.w / 2, cy + f.h / 2);
      const copyAmp = Math.max(-zone[0], zone[1]) + 0.06;
      const idle = now - st.lastUser > 3200 && !st.drag;
      let torque = 0;
      if (!st.reduced && !st.drag && st.autoplay && idle && t > 1.6) {
        torque = pumpTorque(s, Math.min(1.05, copyAmp + 0.03));
      }

      acc += dtw;
      let steps = 0;
      while (acc >= SWING.dt && steps < 40) {
        stepSwing(s, torque, st.drag ? st.drag.to : null);
        acc -= SWING.dt;
        steps++;
      }
      if (steps >= 40) acc = 0;

      const a = s.a1;
      const hid = hiddenSide(a, zone);
      let changed = false;
      if (hid === "L") {
        if (st.armed.L) {
          st.faces = { L: (st.faces.L + 1) % st.nq, R: st.faces.R };
          st.armed.L = false;
          changed = true;
        }
      } else st.armed.L = true;
      if (hid === "R") {
        if (st.armed.R) {
          st.faces = { L: st.faces.L, R: (st.faces.R + 1) % st.na };
          st.armed.R = false;
          changed = true;
        }
      } else st.armed.R = true;
      if (changed) setFaces({ ...st.faces });

      const drop = st.reduced ? 1 : dropIn(t);
      const rl = L * drop;
      const rx = p[0] + rl * Math.sin(a);
      const ry = p[1] + rl * Math.cos(a);

      const poly = rightOfLine(p, a, w, h);
      const fr = refs.face.current;
      if (fr) {
        fr.style.clipPath = poly.length
          ? "polygon(" + poly.map((q) => q[0].toFixed(2) + "px " + q[1].toFixed(2) + "px").join(",") + ")"
          : "polygon(0 0,0 0,0 0)";
      }

      const sh = refs.shade.current;
      if (sh) {
        sh.style.height = (L + h * 2).toFixed(0) + "px";
        sh.style.transform =
          "translate(" + p[0].toFixed(2) + "px," + p[1].toFixed(2) + "px) rotate(" + (-a).toFixed(5) + "rad) translateX(-100%)";
      }

      const rope = refs.rope.current;
      const ropeSh = refs.ropeSh.current;
      const ropeHi = refs.ropeHi.current;
      if (rope && ropeSh && ropeHi) {
        const hx = -0.7 * Math.cos(a);
        const hy = 0.7 * Math.sin(a);
        for (const [ln, dx, dy] of [
          [rope, 0, 0],
          [ropeSh, 7, 11],
          [ropeHi, hx, hy],
        ]) {
          ln.setAttribute("x1", (p[0] + dx).toFixed(2));
          ln.setAttribute("y1", (p[1] + dy).toFixed(2));
          ln.setAttribute("x2", (rx + dx).toFixed(2));
          ln.setAttribute("y2", (ry + dy).toFixed(2));
        }
      }

      const box = refs.box.current;
      const ch = refs.charm.current;
      if (box && ch) {
        box.style.transform = "translate(" + (rx - cs / 2).toFixed(2) + "px," + (ry - cs * 0.012).toFixed(2) + "px)";
        ch.style.transform = "rotate(" + (-s.a2).toFixed(5) + "rad)";
      }
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      mq.removeEventListener("change", onMq);
    };
  }, [rootRef, live, refs, setFaces]);
}
