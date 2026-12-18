import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

const CORNER = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
    <path d="M0 10V0H10" stroke="#191510" strokeWidth="1.5" />
  </svg>
);

const CORNER_BR = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
    <path d="M0 10H10V0" stroke="#191510" strokeWidth="1.5" />
  </svg>
);

const DOTGRID = () => (
  <svg width="30" height="14" viewBox="0 0 30 14" fill="none" aria-hidden="true">
    {[0,5,10,15,20,25].map(x =>
      [0,5,10].map(y => (
        <circle key={`${x}-${y}`} cx={x+2} cy={y+2} r="0.9" fill="#D9D0BD" />
      ))
    )}
  </svg>
);

type Props = {
  num: string;
  label: string;
  value?: ReactNode;
  icon?: StaticImageData;
  iconAlt?: string;
  sub?: string;
  subIcon?: StaticImageData;
  subIcon2?: StaticImageData;
  icon2Alt?: string;
  stars?: number;
  accent?: boolean;
};

export default function StatCard({ num, label, value, icon, iconAlt, sub, subIcon, subIcon2, icon2Alt, stars, accent = false }: Props) {
  return (
    <div className="relative border border-ca-chrome bg-ca-chrome/40 flex flex-col p-3 sm:p-4 min-h-[130px] sm:min-h-[150px]">
      <span aria-hidden="true" className="absolute -top-2 left-1/2 z-10 h-4 w-14 -translate-x-1/2 -rotate-2 border border-ca-ink/10 bg-ca-chrome/80" />

      <div className="absolute top-0 left-0"><CORNER /></div>
      <div className="absolute top-0 right-0 flex items-start pt-1 pr-1"><DOTGRID /></div>

      <div className="flex items-start justify-between mb-1">
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ca-blue font-bold leading-none">
          {num}
        </span>
      </div>
      <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.12em] text-ca-gray leading-snug mb-2">
        {label}
      </span>

      <span
        className={`font-display font-normal leading-none tracking-[-0.01em] ${accent ? "text-ca-blue" : "text-ca-ink"}`}
        style={{ fontSize: "clamp(28px, 4.5vw, 44px)" }}
      >
        {value ?? "—"}
      </span>

      <div className="relative my-2.5 sm:my-3 flex items-center">
        <div className="flex-1 border-t border-dashed border-ca-chrome" />
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        {subIcon && (
          <Image src={subIcon} alt={iconAlt ?? ""} width={20} height={20} className="w-5 h-5 object-contain opacity-80" />
        )}
        {subIcon2 && (
          <Image src={subIcon2} alt={icon2Alt ?? ""} width={20} height={20} className="w-5 h-5 object-contain opacity-80" />
        )}
        {icon && !subIcon && (
          <Image src={icon} alt={iconAlt ?? ""} width={20} height={20} className="w-5 h-5 object-contain opacity-80" />
        )}
        {stars !== undefined && stars > 0 && (
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <svg key={i} width="10" height="10" viewBox="0 0 24 24" fill={i < stars ? "#F7C948" : "none"} stroke={i < stars ? "#F7C948" : "#D9D0BD"} strokeWidth="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            ))}
          </div>
        )}
        {sub && (
          <span className="font-mono text-[8px] sm:text-[9px] text-ca-gray">{sub}</span>
        )}
      </div>

      <div className="absolute bottom-0 right-0"><CORNER_BR /></div>
    </div>
  );
}
