"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring } from "framer-motion";
import { careerEntries } from "@/lib/career";
import { SOFT } from "@/lib/motion";
import { TOOL_ICONS } from "@/lib/stack";
import SectionHeader from "@/utilities/SectionHeader";
import Tape from "@/utilities/Tape";

const IMPACT_METRICS = [
  { value: "25K+", label: "Customers Served", color: "var(--ca-yellow-soft)" },
  { value: "~30%", label: "Faster Dashboard", color: "var(--ca-mint)" },
  { value: "70 → 91", label: "Lighthouse Score", color: "#b7c6ef" },
  { value: "~40%", label: "Fewer Entry Errors", color: "var(--ca-pink-soft)" },
];

const CONTRIBUTION_TAGS = [
  "Fintech UI",
  "Performance",
  "React Native",
  "Payments",
  "Modernization",
];

const TAG_COLORS = [
  "bg-ca-cyan text-ca-ink border-ca-blue",
  "bg-ca-mint text-ca-ink border-ca-green",
  "bg-ca-yellow-soft text-ca-ink border-ca-yellow",
  "bg-ca-pink-soft text-ca-ink border-ca-pink",
  "bg-ca-chrome text-ca-ink border-ca-ink",
];

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 65%"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="ca-grid relative py-16 sm:py-24" aria-label="Experience">
      <div className="site-container">
        <SectionHeader
          eyebrow="Career Journey"
          title="Experience"
          aside="Shipping production fintech products"
        />

        <div className="space-y-10">
          {careerEntries.map((job) => (
            <motion.article
              key={`${job.company}-${job.role}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.6, ease: SOFT }}
              className="relative border-2 border-ca-ink bg-ca-surface p-5 shadow-[6px_6px_0_#191510] sm:p-8 lg:p-10"
            >
              <Tape
                color="var(--ca-yellow-soft)"
                className="absolute left-6 top-0 z-10 h-5 w-16 -translate-y-1/2 -rotate-[3deg] sm:left-10"
              />
              <Tape
                color="var(--ca-mint)"
                className="absolute right-6 top-0 z-10 h-5 w-16 -translate-y-1/2 rotate-[3deg] sm:right-10"
              />

              {/* Role header */}
              <div className="flex flex-col justify-between gap-4 border-b-2 border-ca-ink/15 pb-6 md:flex-row md:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="ca-mono inline-flex items-center gap-2 rounded-full border-2 border-ca-ink bg-ca-mint px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-ca-ink">
                      Current Role
                    </span>
                    <span className="ca-mono text-xs font-bold uppercase tracking-[0.16em] text-ca-blue">
                      {job.dateRange}
                    </span>
                  </div>

                  <h3 className="ca-display mt-4 text-[clamp(32px,4.5vw,56px)] leading-[0.95] text-ca-ink">
                    {job.role}
                  </h3>

                  <p className="mt-2 font-sans text-base text-ca-ink/80 sm:text-lg">
                    <a
                      href={job.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-ca-ink underline decoration-ca-blue decoration-2 underline-offset-4 transition-colors hover:text-ca-blue"
                    >
                      {job.company}
                    </a>{" "}
                    <span className="text-ca-ink/50">|</span> {job.location}{" "}
                    <span className="text-ca-ink/50">|</span> {job.type}
                  </p>
                </div>

                <a
                  href={job.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ca-mono group inline-flex w-fit shrink-0 items-center gap-2 border-2 border-ca-ink bg-ca-yellow px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-ca-ink shadow-[3px_3px_0_#191510] transition-transform duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5"
                >
                  Visit {job.company}
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    ↗
                  </span>
                </a>
              </div>

              {job.description && (
                <p className="mt-6 max-w-3xl font-sans text-[15px] leading-relaxed text-ca-ink/80 sm:text-[16px]">
                  {job.description}
                </p>
              )}

              {/* Animated impact metrics */}
              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                {IMPACT_METRICS.map((metric, idx) => (
                  <motion.div
                    key={metric.label}
                    initial={{ opacity: 0, y: 16, rotate: idx % 2 === 0 ? -1.5 : 1.5 }}
                    whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      type: "spring",
                      stiffness: 240,
                      damping: 20,
                      delay: idx * 0.07,
                    }}
                    whileHover={{ y: -4, rotate: idx % 2 === 0 ? -1 : 1 }}
                    style={{ backgroundColor: metric.color }}
                    className="border-2 border-ca-ink p-3.5 shadow-[3px_3px_0_#191510] sm:p-4"
                  >
                    <p className="ca-display text-[clamp(26px,3vw,36px)] leading-none text-ca-ink">
                      {metric.value}
                    </p>
                    <p className="ca-mono mt-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-ca-ink/75 sm:text-[11px]">
                      {metric.label}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Scroll-linked animated timeline */}
              <div ref={timelineRef} className="relative mt-9 pl-7 sm:pl-9">
                <div
                  aria-hidden="true"
                  className="absolute bottom-2 left-[9px] top-2 w-[3px] bg-ca-ink/15"
                />
                <motion.div
                  aria-hidden="true"
                  style={{ scaleY: lineScale, transformOrigin: "top" }}
                  className="absolute bottom-2 left-[9px] top-2 w-[3px] bg-ca-blue"
                />

                <ul className="space-y-4">
                  {job.contributions.map((point, idx) => (
                    <motion.li
                      key={point}
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                      transition={{ duration: 0.45, delay: idx * 0.06, ease: SOFT }}
                      className="group relative border-2 border-ca-ink/15 bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-ca-ink hover:shadow-[4px_4px_0_#191510]"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -left-[26px] top-5 h-3.5 w-3.5 rounded-full border-2 border-ca-ink bg-ca-surface sm:-left-[34px]"
                      />
                      <div className="mb-2 flex items-center gap-2">
                        <span
                          className={`ca-mono inline-block rounded-sm border px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                            TAG_COLORS[idx % TAG_COLORS.length]
                          }`}
                        >
                          {CONTRIBUTION_TAGS[idx] ?? `Impact 0${idx + 1}`}
                        </span>
                        <span className="ca-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ca-ink/40">
                          0{idx + 1}
                        </span>
                      </div>
                      <p className="font-sans text-[14px] leading-relaxed text-ca-ink/85 sm:text-[15px]">
                        {point}
                      </p>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Animated tech stack chips */}
              <div className="mt-8 border-t-2 border-ca-ink/15 pt-6">
                <p className="ca-mono mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-ca-ink/60">
                  Core Stack Used
                </p>
                <div className="flex flex-wrap gap-2">
                  {job.stack.map((tech, idx) => {
                    const icon = TOOL_ICONS[tech] ?? TOOL_ICONS[`${tech}.js`];
                    return (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.25, delay: idx * 0.03 }}
                        whileHover={{ y: -2 }}
                        className="ca-mono inline-flex cursor-default items-center justify-center gap-2 border-2 border-ca-ink/70 bg-white px-3 py-1.5 text-[11px] font-bold uppercase leading-none tracking-wider text-ca-ink transition-colors duration-200 hover:border-ca-blue hover:bg-ca-blue hover:text-white"
                      >
                        {icon && (
                          <Image
                            src={icon}
                            alt=""
                            width={16}
                            height={16}
                            aria-hidden="true"
                            className="block h-4 w-4 shrink-0 object-contain"
                          />
                        )}
                        <span className="leading-none">{tech}</span>
                      </motion.span>
                    );
                  })}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
