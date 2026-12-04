export function createLive({ autoplay, nq, na }) {
  return {
    s: { a1: 0.5, w1: 0, a2: 0.5, w2: 0 },
    faces: { L: 0, R: 0 },
    armed: { L: false, R: false },
    w: 0,
    h: 0,
    fit: null,
    drag: null,
    lastUser: -1e9,
    t0: 0,
    reduced: false,
    autoplay,
    nq,
    na,
    hover: null,
  };
}

export function createRefs() {
  return {
    face: { current: null },
    shade: { current: null },
    rope: { current: null },
    ropeSh: { current: null },
    ropeHi: { current: null },
    box: { current: null },
    charm: { current: null },
  };
}
