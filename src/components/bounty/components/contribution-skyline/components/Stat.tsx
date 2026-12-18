import { MUTED } from "../data/constants";
import type { StatProps } from "../types";

export default function Stat({ label, value, unit, sub, accent, size, align }: StatProps) {
  if (align === "stack") {
    return (
      <div className="min-w-0">
        <div className="truncate text-[12px] leading-tight sm:text-[13px]" style={{ color: MUTED }}>{label}</div>
        <div className="mt-1 flex flex-wrap items-baseline gap-x-1.5">
          <span
            className="font-semibold tabular-nums transition-colors duration-500 motion-reduce:transition-none"
            style={{ color: accent, fontSize: size, lineHeight: 1, letterSpacing: "-0.02em" }}
          >
            {value}
          </span>
          <span className="text-[13px] sm:text-[14px]">{unit}</span>
        </div>
        <div className="mt-0.5 truncate text-[11px] sm:text-[12px]" style={{ color: MUTED }}>{sub}</div>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-[auto_auto] items-end gap-x-2" style={{ justifyContent: align }}>
      {align === "end" ? (
        <>
          <div className="text-right text-[13px] leading-tight" style={{ color: MUTED }}>{label}</div>
          <div />
        </>
      ) : (
        <div className="col-span-2 text-[13px] leading-tight" style={{ color: MUTED }}>{label}</div>
      )}
      <div
        className="text-right font-semibold tabular-nums transition-colors duration-500 motion-reduce:transition-none"
        style={{ color: accent, fontSize: size, lineHeight: 0.95, letterSpacing: "-0.02em" }}
      >
        {value}
      </div>
      <div className="pb-[0.15em] leading-tight">
        <div className="text-[15px]">{unit}</div>
        <div className="whitespace-nowrap text-[13px]" style={{ color: MUTED }}>{sub}</div>
      </div>
    </div>
  );
}

