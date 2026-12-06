export default function ScrollLink({ to, className, children, onClose = undefined, ...rest }) {
  const go = () => {
    window.dispatchEvent(new CustomEvent("defermount:show", { detail: "all" }));
    const start = performance.now();
    let lastTop = null;
    let stableSince = start;
    const tick = (now) => {
      const el = document.getElementById(to);
      if (!el) return;
      const top = Math.round(el.getBoundingClientRect().top + window.scrollY);
      if (top !== lastTop) {
        lastTop = top;
        stableSince = now;
      }
      if (now - stableSince > 150 || now - start > 2000) {
        // The reveal footer pins the page in a fixed layer, where scrollIntoView can't move the window.
        window.scrollTo({ top, behavior: "smooth" });
        return;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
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
