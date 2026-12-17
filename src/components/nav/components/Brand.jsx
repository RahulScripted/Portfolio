import ScrollLink from "@components/scroll-link";

export default function Brand({ scrolled }) {
  return (
    <>
      <ScrollLink
        to="top"
        aria-label="Rahul Goswami, back to top"
        className="group rounded-md p-1.5"
      >
        <span className="grid size-9 place-items-center rounded-md bg-ink font-display text-[15px] text-paper transition-transform duration-300 group-hover:scale-110">
          RG
        </span>
      </ScrollLink>
      <div
        aria-hidden={scrolled}
        className={`mr-auto flex items-center gap-3 overflow-hidden whitespace-nowrap transition-all duration-300 min-[940px]:hidden min-[1180px]:flex ${
          scrolled ? "max-w-0 -translate-x-2 opacity-0" : "max-w-xs translate-x-0 opacity-100"
        }`}
      >
        <span className="h-8 w-px bg-ink/60" />
        <div className="flex flex-col gap-0.5">
          <span className="font-display text-[17px] leading-none text-ink">Rahul Goswami</span>
          <span className="font-gothic text-[10px] font-bold uppercase tracking-[0.16em] text-ink-soft">
            Frontend Engineer
          </span>
        </div>
      </div>
    </>
  );
}
