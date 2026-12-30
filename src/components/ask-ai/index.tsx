"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import HandCircle from "@/utilities/HandCircle";
import SectionHeader from "@/utilities/SectionHeader";
import Tape from "@/utilities/Tape";
import { ASSISTANTS } from "./data/assistants";

export default function AskAI() {
  return (
    <section className="ca-grid py-14 sm:py-[76px]">
      <div className="site-container">
        <SectionHeader
          eyebrow="Second Opinion"
          title="Still Have Doubts? Ask AI"
          aside="Let an independent witness check the evidence."
        />
        <p className="font-mono text-[13px] leading-relaxed text-ca-gray">
          Choose an assistant to get an unbiased, in-depth review of my professional profile. It will review my portfolio, LinkedIn, GitHub, LeetCode, and CodeChef to evaluate my technical skills, project quality, coding abilities, and overall industry readiness. Expect honest feedback, actionable improvements, and constructive criticism—not generic praise or a sales pitch.
        </p>
        <div className="mt-10 grid grid-cols-1 gap-8 min-[600px]:grid-cols-2">
          {ASSISTANTS.map(({ name, href, art }, i) => (
            <motion.a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
              className="group relative flex flex-col border-2 border-ca-ink bg-ca-surface shadow-[6px_6px_0_#191510] transition-all duration-200 hover:-translate-y-1 hover:shadow-[8px_8px_0_#191510] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ca-blue"
            >
              <Tape
                color={i % 2 === 0 ? "var(--ca-mint)" : "var(--ca-yellow-soft)"}
                className={`absolute left-1/2 top-0 z-10 h-5 w-16 -translate-x-1/2 -translate-y-1/2 ${
                  i % 2 === 0 ? "-rotate-[2deg]" : "rotate-[2deg]"
                }`}
              />
              <div className="flex flex-1 items-center justify-center p-4 pt-7">
                <Image
                  src={art}
                  alt=""
                  priority
                  sizes="(min-width: 600px) 260px, 200px"
                  className="mx-auto h-[300px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-[380px]"
                />
              </div>
              <span className="flex items-center justify-between gap-3 border-t-2 border-ca-ink bg-ca-surface px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ca-ink transition-colors duration-200 group-hover:bg-ca-yellow-soft/40 sm:px-5 sm:py-3.5 sm:text-[13px]">
                <span>Ask <HandCircle>{name}</HandCircle> about Rahul Goswami</span>
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  ↗
                </span>
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
