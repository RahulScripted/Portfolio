function luminance(r: number, g: number, b: number) {
  const channel = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** Returns near-black or white, whichever reads better on the given hex colour. */
export function readableInk(hex: string): string {
  let h = hex.replace("#", "");
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  if (!/^[0-9a-f]{6}$/i.test(h)) return "#ffffff";
  const n = parseInt(h, 16);
  const l = luminance((n >> 16) & 255, (n >> 8) & 255, n & 255);
  return l > 0.4 ? "#16200c" : "#ffffff";
}
