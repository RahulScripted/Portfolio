function docTop(el) {
  let top = 0;
  for (let node = el; node && getComputedStyle(node).position !== "fixed"; node = node.offsetParent) {
    top += node.offsetTop;
  }
  return top - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0);
}

const SETTLE_MS = 600;
const GIVE_UP_MS = 5000;

export function scrollToSection(to) {
  window.dispatchEvent(new CustomEvent("defermount:show", { detail: "all" }));
  const start = performance.now();
  let target = null;
  let stableSince = start;
  let cancelled = false;
  const cancel = () => {
    cancelled = true;
  };
  const stop = () => {
    window.removeEventListener("wheel", cancel);
    window.removeEventListener("touchstart", cancel);
    window.removeEventListener("keydown", cancel);
  };
  window.addEventListener("wheel", cancel, { passive: true });
  window.addEventListener("touchstart", cancel, { passive: true });
  window.addEventListener("keydown", cancel);

  const tick = (now) => {
    const el = document.getElementById(to);
    if (cancelled || !el || now - start > GIVE_UP_MS) return stop();
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const next = Math.max(0, Math.min(Math.round(docTop(el)), maxScroll));
    if (target === null || Math.abs(next - target) > 1) {
      target = next;
      stableSince = now;
      window.scrollTo({ top: target, behavior: "smooth" });
    }
    const arrived = Math.abs(window.scrollY - target) < 2;
    if (arrived && now - stableSince > SETTLE_MS) return stop();
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export default function ScrollLink({ to, className, children, onClose = undefined, ...rest }) {
  const go = () => scrollToSection(to);

  const handleClick = (e) => {
    e.preventDefault();
    if (onClose) {
      onClose();
      setTimeout(go, 220);
    } else {
      go();
    }
  };

  return (
    <a href={`#${to}`} onClick={handleClick} className={className} {...rest}>
      {children}
    </a>
  );
}
