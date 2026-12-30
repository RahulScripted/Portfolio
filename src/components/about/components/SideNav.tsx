import { SIDE_NAV } from "../data/about";
export default function SideNav() {
  return (
    <nav aria-label="About sections" className="fixed left-0 top-[250px] z-30 hidden flex-col gap-3.5 xl:flex">
      {SIDE_NAV.map(({ id, label, bg, shape }) => (
        <a
          key={id}
          href={`#${id}`}
          className="ca-mono flex w-[118px] items-center gap-2 rounded-r-2xl border-2 border-ca-ink py-2.5 pl-3 text-[11px] font-bold uppercase tracking-[0.12em] shadow-[3px_3px_0_#191510] transition-transform hover:translate-x-1"
          style={{ background: bg, color: id === "work" ? "#fff" : "var(--ca-ink)" }}
        >
          <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
            {shape === "dot" && <circle cx="6" cy="6" r="4" fill="none" stroke="currentColor" strokeWidth="2" />}
            {shape === "diamond" && <path d="M6 0.5 11.5 6 6 11.5 0.5 6z" fill="currentColor" />}
            {shape === "plus" && <path d="M6 0.5 7.5 4.5 11.5 6 7.5 7.5 6 11.5 4.5 7.5 0.5 6 4.5 4.5z" fill="currentColor" />}
          </svg>
          {label}
        </a>
      ))}
    </nav>
  );
}
