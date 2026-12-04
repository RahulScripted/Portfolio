export function dropIn(t) {
  const u = Math.max(0, t - 0.15);
  if (u <= 0) return 0.55;
  const k = 1 - Math.exp(-5.2 * u) * Math.cos(7.5 * u);
  return 0.55 + 0.45 * Math.min(1.04, k);
}

export function geo(w, h, reduced) {
  const base = Math.max(0.72 * h, Math.min(1.9 * h, 1.25 * w));
  const g = Math.max(16, Math.min(48, w * 0.034));
  const px = reduced ? w - g * 0.5 : w / 2;
  const py = Math.min(0.66 * h - base, -(w / 2) / Math.tan(0.72));
  const L = 0.66 * h - py;
  const charm = Math.max(56, Math.min(104, h * 0.1, w * 0.17));
  return { L, p: [px, py], charm };
}
