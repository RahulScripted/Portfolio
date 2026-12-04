export const SWING = {
  g: 4.6,
  l1: 1,
  l2: 0.08,
  m1: 1.5,
  m2: 1,
  c1: 0.2,
  c2: 3,
  hand: 70,
  lagMax: 1.05,
  stop: 900,
  dt: 1 / 240,
};

export function swingAcc(s, torque) {
  const { g, l1, l2, m1, m2, c1, c2 } = SWING;
  const d = s.a1 - s.a2;
  const den = 2 * m1 + m2 - m2 * Math.cos(2 * d);
  const acc1 =
    (-g * (2 * m1 + m2) * Math.sin(s.a1) -
      m2 * g * Math.sin(s.a1 - 2 * s.a2) -
      2 * Math.sin(d) * m2 * (s.w2 * s.w2 * l2 + s.w1 * s.w1 * l1 * Math.cos(d))) /
    (l1 * den);
  const acc2 =
    (2 *
      Math.sin(d) *
      (s.w1 * s.w1 * l1 * (m1 + m2) +
        g * (m1 + m2) * Math.cos(s.a1) +
        s.w2 * s.w2 * l2 * m2 * Math.cos(d))) /
    (l2 * den);
  return [acc1 - c1 * s.w1 + torque, acc2 - c2 * (s.w2 - s.w1)];
}

export function charmAcc(s, acc1) {
  const { g, l1, l2, c2 } = SWING;
  const ax = l1 * (acc1 * Math.cos(s.a1) - s.w1 * s.w1 * Math.sin(s.a1));
  const ay = l1 * (acc1 * Math.sin(s.a1) + s.w1 * s.w1 * Math.cos(s.a1));
  return -((g + ay) * Math.sin(s.a2) + ax * Math.cos(s.a2)) / l2 - c2 * (s.w2 - s.w1);
}

export function stepSwing(s, torque, dragTo) {
  const dt = SWING.dt;
  let acc1;
  let acc2;
  if (dragTo === null) {
    [acc1, acc2] = swingAcc(s, torque);
  } else {
    acc1 = SWING.hand * (dragTo - s.a1) - 2 * Math.sqrt(SWING.hand) * s.w1;
    acc2 = charmAcc(s, acc1);
  }
  const lag = s.a2 - s.a1;
  const over = Math.abs(lag) - SWING.lagMax;
  if (over > 0) acc2 -= Math.sign(lag) * (SWING.stop * over + 14 * Math.abs(s.w2 - s.w1));
  s.w1 += acc1 * dt;
  s.w2 += acc2 * dt;
  const lim = 1.25;
  if (s.a1 > lim && s.w1 > 0) s.w1 *= 0.9;
  if (s.a1 < -lim && s.w1 < 0) s.w1 *= 0.9;
  s.a1 += s.w1 * dt;
  s.a2 += s.w2 * dt;
}

export function amplitudeOf(s) {
  const w0sq = SWING.g / (SWING.l1 + SWING.l2);
  const e = (s.w1 * s.w1) / (2 * w0sq) + (1 - Math.cos(s.a1));
  return Math.acos(Math.max(-1, 1 - e));
}

export function pumpTorque(s, target) {
  const err = target - amplitudeOf(s);
  const k = Math.max(-0.7, Math.min(0.9, 9 * err));
  return (k * s.w1) / (Math.abs(s.w1) + 0.25);
}

export function angleFrom(p, x) {
  return Math.atan2(x[0] - p[0], x[1] - p[1]);
}

export function rightOfLine(p, a, w, h) {
  const c = Math.cos(a);
  const s = Math.sin(a);
  const f = (q) => (q[0] - p[0]) * c - (q[1] - p[1]) * s;
  const box = [
    [0, 0],
    [w, 0],
    [w, h],
    [0, h],
  ];
  const out = [];
  for (let i = 0; i < 4; i++) {
    const A = box[i];
    const B = box[(i + 1) % 4];
    const fa = f(A);
    const fb = f(B);
    if (fa >= 0) out.push(A);
    if (fa >= 0 !== fb >= 0) {
      const t = fa / (fa - fb);
      out.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]);
    }
  }
  return out;
}

export function spanOf(p, x0, y0, x1, y1) {
  const as = [
    angleFrom(p, [x0, y0]),
    angleFrom(p, [x1, y0]),
    angleFrom(p, [x1, y1]),
    angleFrom(p, [x0, y1]),
  ];
  return [Math.min(...as), Math.max(...as)];
}

export function hiddenSide(a, span) {
  if (a < span[0]) return "L";
  if (a > span[1]) return "R";
  return null;
}
