import { useState } from "react";
import Skeleton from "@components/shared/Skeleton";
import HandCircle from "@components/shared/HandCircle";
export default function ProjectImage({
  img,
  alt,
  index,
  domain = "",
  height = "h-[272px]",
}) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="relative border border-ink/20 bg-paper-bright p-2 pb-0 shadow-[0_2px_16px_rgba(22,20,15,0.12)]">
      <span
        aria-hidden="true"
        className="absolute -top-2 left-1/2 z-[1] h-4 w-16 -translate-x-1/2 -rotate-2 border border-ink/10 bg-paper-deep/80"
      />
      <div
        className={`relative overflow-hidden border border-ink/30 bg-paper ${height}`}
      >
        {!loaded && <Skeleton className="absolute inset-0" />}
        <img
          src={img}
          alt={alt}
          loading="lazy"
          decoding="async"
          ref={(el) => el?.complete && setLoaded(true)}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
          className="absolute inset-0 w-full h-full object-cover object-top grayscale contrast-[1.04] mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 mix-blend-multiply transition-opacity duration-300 group-hover:opacity-50"
          style={{
            background:
              "radial-gradient(rgba(166,56,44,0.55) 0.7px, transparent 0.8px)",
            backgroundSize: "4px 4px",
          }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none uppercase absolute right-2.5 top-2.5 rotate-[8deg] scale-150 px-2.5 py-1 font-gothic text-[11px] font-black uppercase tracking-[0.18em] text-stamp opacity-0 transition-all duration-200 ease-out group-hover:-rotate-[6deg] group-hover:scale-100 group-hover:opacity-100"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 border-[3px] border-stamp bg-paper-bright/90"
            style={{ filter: "url(#rough-stamp)" }}
          />
          <span className="relative z-[1]">Confirmed</span>
        </span>
      </div>
      <div className="flex items-center justify-between gap-3 px-1 py-1.5 font-mono text-[11px] tracking-[0.02em] text-ink-soft">
        <HandCircle className="shrink-0 font-bold uppercase text-ink">{index}</HandCircle>
        <span className="truncate text-ink-soft">{domain}</span>
      </div>
    </div>
  );
}
