import { motion } from "framer-motion";
import { ExternalLinkIcon, settle } from "@animations";
import { careerEntries } from "@types/carrers";
import SectionHeader from "@components/shared/SectionHeader";
import { GravityTags } from "@/components/ui/gravity-tags";
import { skillTags } from "@types/stack/tags";

const typeLabel = {
  "Full-time": "bg-ink text-paper",
  "Open Source": "border border-ink/40 text-ink-soft",
  Education: "border border-ink/40 text-ink-soft",
};

export default function Career() {
  return (
    <section className="py-14 sm:py-[76px] px-3 sm:px-5">
      <div className="max-w-[1380px] mx-auto">
        <SectionHeader
          eyebrow="Known Whereabouts"
          title="The Career Ledger"
          aside="Engineering work on record since 2022"
        />
        <div className="border-ink">
          {careerEntries.map((entry, i) => (
            <motion.div
              key={i}
              {...settle(i * 0.1)}
              className="grid grid-cols-1 items-baseline gap-1.5 border-b border-ink/20 px-1 py-[22px] min-[600px]:grid-cols-[170px_1fr_0.9fr] min-[600px]:gap-6"
            >
              <div>
                <span className="font-mono text-[13px] text-ink-soft block">
                  {entry.dateRange}
                </span>
                <span
                  className={`mt-1.5 inline-block font-gothic text-[10px] font-bold uppercase tracking-[0.12em] px-1.5 py-0.5 ${typeLabel[entry.type]}`}
                >
                  {entry.type}
                </span>
              </div>
              <div
                className="font-display leading-[1.1]"
                style={{ fontSize: "clamp(18px, 2.5vw, 24px)" }}
              >
                {entry.role}
                <a
                  href={entry.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 block font-gothic text-xs font-bold uppercase tracking-[0.12em] text-ink-soft hover:text-stamp transition-colors"
                >
                  {entry.company} <ExternalLinkIcon size={12} />
                </a>
                <span className="mt-0.5 block font-gothic text-[11px] font-medium text-ink-soft/70 uppercase tracking-[0.08em]">
                  {entry.location}
                </span>
              </div>
              <div className="min-[600px]:col-start-3 min-[600px]:row-start-1 min-[600px]:row-span-2">
                {entry.description && (
                  <p className="font-text text-[15px] leading-[1.55] text-ink-soft">
                    {entry.description}
                  </p>
                )}
                {entry.contributions.length > 0 && (
                  <ul className="mt-3 space-y-1">
                    {entry.contributions.map((c, ci) => (
                      <li
                        key={ci}
                        className="font-mono text-[11px] text-ink-soft flex items-start gap-2"
                      >
                        <span className="text-stamp mt-0.5 shrink-0">—</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              {entry.type === "Full-time" && (
                <div className="relative mt-3 h-[260px] min-[600px]:col-span-2 min-[600px]:col-start-1 min-[600px]:row-start-2 min-[600px]:mt-0 min-[600px]:h-auto min-[600px]:min-h-[260px] min-[600px]:self-stretch">
                  <GravityTags
                    fill
                    tags={skillTags}
                    label="Skills used across my work"
                    className="absolute inset-0 font-mono"
                  />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
