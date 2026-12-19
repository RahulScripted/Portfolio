"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import HandCircle from "@/utilities/HandCircle";
import SectionHeader from "@/utilities/SectionHeader";
import { ASSISTANTS } from "./data/assistants";

export default function AskAI() {
  return (
    <section className="py-14 sm:py-[76px] px-3 sm:px-5">
      <div className="max-w-[1380px] mx-auto">
        <SectionHeader
          eyebrow="Second Opinion"
          title="Still Have Doubts? Ask AI"
          aside="Let an independent witness check the evidence."
        />
        <p className="font-mono text-[13px] leading-relaxed text-ca-gray">
          Choose an assistant to get an unbiased, in-depth review of my professional profile. It will review my portfolio, LinkedIn, GitHub, LeetCode, and CodeChef to evaluate my technical skills, project quality, coding abilities, and overall industry readiness. Expect honest feedback, actionable improvements, and constructive criticism—not generic praise or a sales pitch.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-6 min-[600px]:grid-cols-2">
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
              className="group flex flex-col border-2 border-ca-ink bg-white shadow-[6px_6px_0_0_rgba(22,20,15,0.2)] transition-transform duration-200 hover:-translate-y-1 hover:shadow-[8px_10px_0_0_rgba(22,20,15,0.25)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ca-blue"
            >
              <Image
                src={art}
                alt=""
                priority
                sizes="(min-width: 600px) 260px, 200px"
                className="mx-auto h-[300px] w-auto object-contain p-4 transition-transform duration-300 group-hover:scale-[1.03] sm:h-[380px]"
              />
              <span className="flex items-center justify-between border-t-2 border-ca-ink px-5 py-3.5 font-mono text-[13px] font-bold uppercase tracking-[0.12em] text-ca-ink">
                <span>Ask <HandCircle>{name}</HandCircle> about Rahul Goswami</span>
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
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
