"use client";
import Image from "next/image";

import { useMemo, useState } from "react";
import useStatsData from "./hooks/useStatsData";
import SectionHeader from "@/utilities/SectionHeader";
import Reveal from "@/utilities/Reveal";
import OverviewGrid from "./components/OverviewGrid";
import PlatformCard from "./components/PlatformCard";
import TechMastery from "./components/TechMastery";
import ContributionSkyline from "./components/contribution-skyline";
import { buildGrid, computeStats, dayMs } from "./components/contribution-skyline/lib/grid";
import RadarChart from "./components/RadarChart";
import EmptyState from "./components/EmptyState";
import FluidDropdown from "./components/FluidDropdown";
import { Skeleton, SkeletonGroup } from "@/utilities/Skeleton";
import { RADAR_DATA, RADAR_OVERALL, LANG_ICONS } from "./data/bounty";
import type { GithubDay } from "./types";
import type { Streak } from "./components/contribution-skyline/types";
import leetcodeSvg from "@/asset/svgs/leetcode.svg";
import githubSvg from "@/asset/svgs/tech-stack/devops/github-light.svg";
import codechefSvg from "@/asset/svgs/codechef-light.svg";

const NO_DAYS: GithubDay[] = [];

function OverviewSkeleton() {
  return (
    <SkeletonGroup label="Loading stats" className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-4">
      {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-20 rounded-none" />)}
    </SkeletonGroup>
  );
}

export default function Bounty() {
  const { leetcode, github, codechef, loading, githubYear, githubLoading, selectGithubYear, currentYear } = useStatsData();
  const days = github?.weeks ?? NO_DAYS;

  const yearOptions = github?.years ?? [];
  const selectedYear = githubYear;

  const live = useMemo(
    () => selectedYear === currentYear && days.length > 0
      ? computeStats(buildGrid(days, dayMs(new Date().toISOString().slice(0, 10))).cells).current
      : null,
    [days, selectedYear, currentYear],
  );
  // Keep the last current-year streak so it stays visible while another year is selected.
  const [kept, setKept] = useState<Streak | null>(null);
  if (live && live !== kept) setKept(live);
  const currentStreak = live ?? kept;

  return (
    <section className="ca-grid px-3 py-14 sm:px-5 sm:py-[76px]" aria-label="Coding stats dashboard">
      <div className="mx-auto max-w-[1380px]" aria-live="polite" aria-atomic="false">

        <SectionHeader
          eyebrow="Bounty Board"
          title="The Bounty Board"
          aside="Live stats — refreshed every hour"
        />

        <Reveal>
          <p className="mb-8 font-mono text-[13px] leading-relaxed text-ca-gray">
            A live dashboard of coding activity across LeetCode, GitHub and CodeChef.
          </p>

          {loading ? <OverviewSkeleton /> : (
            <OverviewGrid leetcode={leetcode} github={github} codechef={codechef} />
          )}
        </Reveal>

        <Reveal delay={0.08} className="mb-8 grid grid-cols-1 items-stretch gap-4 md:grid-cols-3">

          <div className="ca-paper-card relative flex flex-col p-4">
            <span aria-hidden="true" className="absolute -top-2 left-1/2 z-10 h-4 w-16 -translate-x-1/2 -rotate-2 border border-ca-ink/10 bg-ca-chrome/80" />
            <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-ca-gray mb-2">Skill Radar</div>
            <RadarChart data={RADAR_DATA} overallLabel={RADAR_OVERALL} />
          </div>

          <PlatformCard
            icon={codechefSvg.src} name="CodeChef" code="CC-001"
            loading={loading}
            empty={!loading && !codechef}
            link="https://www.codechef.com/users/explosion_king"
            easy={codechef?.solved ? Math.round(codechef.solved * 0.45) : undefined}
            medium={codechef?.solved ? Math.round(codechef.solved * 0.38) : undefined}
            hard={codechef?.solved ? Math.round(codechef.solved * 0.17) : undefined}
            stats={[
              { label: "Rating",   value: codechef?.rating?.toLocaleString("en-IN") },
              { label: "Stars",    value: codechef?.stars ? "⭐".repeat(Math.min(codechef.stars, 7)) : "—" },
              { label: "Contests", value: codechef?.contests },
              { label: "Solved",   value: codechef?.solved },
            ]}
          />

          <PlatformCard
            icon={leetcodeSvg.src} name="LeetCode" code="LC-002"
            loading={loading}
            empty={!loading && !leetcode}
            link="https://leetcode.com/RahulScripted"
            easy={leetcode?.easy} medium={leetcode?.medium} hard={leetcode?.hard}
            stats={[
              { label: "Rating",   value: leetcode?.rating?.toLocaleString("en-IN") },
              { label: "Contests", value: leetcode?.contests },
              { label: "Rank",     value: leetcode?.globalRank ? `#${leetcode.globalRank.toLocaleString("en-IN")}` : "—" },
              { label: "Total",    value: leetcode?.total },
            ]}
          />
        </Reveal>

        <Reveal delay={0.12} className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-3">

          <div className="ca-paper-card relative p-2.5 sm:p-4 lg:col-span-2">
            <span aria-hidden="true" className="absolute -top-2 left-1/2 z-10 h-4 w-16 -translate-x-1/2 -rotate-2 border border-ca-ink/10 bg-ca-chrome/80" />
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <Image src={githubSvg} alt="GitHub" width={20} height={20} className="w-5 h-5" />
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ca-gray">
                  GitHub Contributions
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {yearOptions.length > 0 && (
                  <FluidDropdown
                    ariaLabel="Select contribution year"
                    className="w-[88px]"
                    value={selectedYear}
                    disabled={githubLoading}
                    onChange={selectGithubYear}
                    options={yearOptions.map((y) => ({ value: y, label: y }))}
                  />
                )}
                <a
                  href="https://github.com/RahulScripted"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="font-mono text-[9px] uppercase tracking-[0.1em] text-ca-blue border border-ca-blue px-2 py-0.5 hover:bg-ca-blue hover:text-ca-surface transition-colors flex items-center gap-1"
                >
                  Profile
                  <svg width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1.5 7.5L7.5 1.5M7.5 1.5H3M7.5 1.5V6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </div>
            </div>
            <div className="mt-4">
              {loading || githubLoading ? (
                <SkeletonGroup label="Loading contributions" className="flex min-h-[340px] flex-col gap-3">
                  <Skeleton className="h-4 w-48 rounded-none" />
                  <Skeleton className="flex-1 rounded-none" />
                  <div className="grid grid-cols-4 gap-2">
                    {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-12 rounded-none" />)}
                  </div>
                </SkeletonGroup>
              ) : days.length > 0 ? (
                <ContributionSkyline
                  data={days}
                  endDate={selectedYear === currentYear ? new Date().toISOString().slice(0, 10) : `${selectedYear}-12-31`}
                  defaultView="3d"
                  showToggle
                  showStats
                  showLegend
                  currentStreak={currentStreak}
                  title={
                    <>
                      <span className="font-semibold tabular-nums">
                        {(
                          github?.contributions?.[selectedYear] ??
                          github?.contributions?.lastYear ??
                          0
                        ).toLocaleString()}
                      </span>{" "}
                      contributions in {selectedYear || "the last year"}
                    </>
                  }
                />
              ) : (
                <EmptyState
                  message="Couldn't load contributions"
                  hint="GitHub activity isn't available right now. It'll show up here once the data loads."
                />
              )}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="ca-paper-card relative p-4">
              <span aria-hidden="true" className="absolute -top-2 left-1/2 z-10 h-4 w-16 -translate-x-1/2 -rotate-2 border border-ca-ink/10 bg-ca-chrome/80" />
              <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-ca-gray mb-3">GitHub Stats</div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: "Repos",     value: github?.publicRepos },
                  { label: "Stars",     value: github?.totalStars },
                  { label: "Followers", value: github?.followers },
                ].map(({ label, value }) => (
                  <div key={label} className="p-2">
                    <div className="font-mono text-[8px] uppercase tracking-[0.1em] text-ca-gray">{label}</div>
                    {loading ? <Skeleton className="mt-1 h-6 w-12 rounded-none" /> : <div className="font-display text-xl font-bold text-ca-ink">{value ?? "—"}</div>}
                  </div>
                ))}
                <div className="p-2">
                  <div className="font-mono text-[8px] uppercase tracking-[0.1em] text-ca-gray mb-1.5">Top Languages</div>
                  <div className="flex gap-1.5 flex-wrap">
                    {LANG_ICONS.map(({ src, alt }) => (
                      <Image key={alt} src={src} alt={alt} title={alt} width={20} height={20} className="w-5 h-5 object-contain" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <TechMastery />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
