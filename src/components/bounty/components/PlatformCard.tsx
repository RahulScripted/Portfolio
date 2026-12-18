"use client";
import Image from "next/image";

import { useState, type ReactNode } from "react";
import type { StaticImageData } from "next/image";
import DonutChart from "./DonutChart";
import EmptyState from "./EmptyState";
import { Skeleton, SkeletonGroup } from "@/utilities/Skeleton";
import type { ActiveSegment, Difficulty } from "../types";

type Props = {
  icon: StaticImageData;
  name: string;
  code: string;
  stats?: { label: string; value?: ReactNode }[];
  easy?: number;
  medium?: number;
  hard?: number;
  link?: string;
  empty?: boolean;
  loading?: boolean;
};


export default function PlatformCard({ icon, name, code, stats = [], easy, medium, hard, link, empty = false, loading = false }: Props) {
  const hasDonut = easy !== undefined && medium !== undefined && hard !== undefined;
  const [activeSegment, setActiveSegment] = useState<ActiveSegment>(null);

  const LEGEND: { label: string; name: Difficulty; color: string; value: number }[] = [
    { label: "Easy",   name: "Easy",   color: "#16B06A", value: easy ?? 0 },
    { label: "Med",    name: "Medium", color: "#F7C948", value: medium ?? 0 },
    { label: "Hard",   name: "Hard",   color: "#FF4D8D", value: hard ?? 0 },
  ];

  return (
    <div className="relative bg-ca-chrome/40 p-4 flex flex-col h-full">
      <span aria-hidden="true" className="absolute -top-2 left-1/2 z-10 h-4 w-16 -translate-x-1/2 -rotate-2 border border-ca-ink/10 bg-ca-chrome/80" />

      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Image src={icon} alt={name} width={24} height={24} className="w-6 h-6 object-contain" />
          <div>
            <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-ca-gray">{code}</div>
            <div className="font-display text-base font-bold text-ca-ink leading-tight">{name}</div>
          </div>
        </div>
        {link && (
          <a href={link} target="_blank" rel="noopener noreferrer"
            aria-label={`${name} profile`}
            className="font-mono text-[9px] uppercase tracking-[0.1em] text-ca-blue border border-ca-blue px-2 py-0.5 hover:bg-ca-blue hover:text-ca-surface transition-colors flex items-center gap-1">
            Profile
            <svg width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1.5 7.5L7.5 1.5M7.5 1.5H3M7.5 1.5V6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        )}
      </div>

      {loading ? (
        <SkeletonGroup label={`Loading ${name} stats`} className="flex flex-1 flex-col">
          <div className="flex flex-1 items-center justify-center py-3">
            <Skeleton className="size-[156px] rounded-full" />
          </div>
          <div className="mb-3 flex justify-center gap-4">
            {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-3 w-14 rounded-none" />)}
          </div>
          <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
            {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-[52px] rounded-none" />)}
          </div>
        </SkeletonGroup>
      ) : empty ? (
        <div className="flex-1 flex items-center justify-center">
          <EmptyState
            compact
            message="Couldn't load stats"
            hint={`${name} activity isn't available right now. It'll show up here once the data loads.`}
          />
        </div>
      ) : (
       <>
      {hasDonut && (
        <div className="flex-1 flex flex-col">
          <DonutChart
            easy={easy}
            medium={medium}
            hard={hard}
            activeSegment={activeSegment}
            onActiveChange={setActiveSegment}
          />
          <div className="flex justify-center gap-4 mt-1 mb-3">
            {LEGEND.map(({ label, name: segName, color, value }) => {
              const isActive = activeSegment?.name === segName;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() =>
                    setActiveSegment(isActive ? null : { name: segName, value })
                  }
                  onMouseEnter={() => setActiveSegment({ name: segName, value })}
                  onMouseLeave={() => setActiveSegment(null)}
                  className={`flex cursor-pointer items-center gap-1 font-mono text-[9px] transition-opacity ${
                    activeSegment && !isActive ? "opacity-40" : "opacity-100"
                  } text-ca-gray`}
                >
                  <span className="w-2 h-2 rounded-full inline-block" style={{ background: color }} />
                  {label} | {value}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
        {stats.map(({ label, value }) => (
          <div key={label} className="border border-ca-chrome p-1.5 sm:p-2">
            <div className="font-mono text-[8px] uppercase tracking-[0.1em] text-ca-gray">{label}</div>
            <div className="font-display text-base sm:text-lg font-bold text-ca-ink leading-tight break-all">{value ?? "—"}</div>
          </div>
        ))}
      </div>
      </>
      )}
    </div>
  );
}
