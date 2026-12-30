"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { pad } from "@/lib/site";
import { IconArrowUR } from "@/utilities/Icons";
import Cover from "@/utilities/Cover";
import Tape from "@/utilities/Tape";
import { FOLDER_COLORS, TAB_FIRST, TAB_OTHER } from "../data/folders";
import type { FeaturedProject } from "../data/projects";
export default function Folder({ project, index }: { project: FeaturedProject; index: number }) {
  const imageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "start start"],
  });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1]);
  const c = FOLDER_COLORS[index % FOLDER_COLORS.length];
  const first = index === 0;
  const tabOffset = index === 0 ? 0 : Math.min(21 + (index - 1) * 24, 76);
  return (
    <div className="relative">
      <div
        className={
          first
            ? "project-folder-tab ca-mono flex h-12 w-[clamp(180px,55%,300px)] items-center whitespace-nowrap pl-5 text-xs font-bold uppercase tracking-[0.18em] sm:h-16 sm:w-[clamp(220px,24%,300px)] sm:pl-8 sm:text-sm sm:tracking-[0.22em] max-md:!ml-0"
            : "project-folder-tab ca-mono flex h-12 w-[clamp(180px,55%,300px)] items-center justify-center whitespace-nowrap text-xs font-bold uppercase tracking-[0.18em] sm:h-16 sm:w-[clamp(180px,24%,300px)] sm:text-sm sm:tracking-[0.22em] max-md:!ml-0"
        }
        style={{ background: c.bg, color: c.fg, clipPath: first ? TAB_FIRST : TAB_OTHER, marginLeft: `${tabOffset}%` }}
      >
        ✦&nbsp;&nbsp;Project {pad(index + 1)}
      </div>
      <div className="relative grid min-h-[384px] gap-8 px-5 pb-12 pt-10 sm:px-8 md:grid-cols-2 md:gap-0 md:px-14 md:pb-24 md:pt-14" style={{ background: c.bg, color: c.fg }}>
        <div className="flex flex-col items-start md:pr-8">
          <div className="mb-4 flex items-center gap-3 sm:mb-5">
            <span className="block h-2.5 w-2.5 rounded-full sm:h-3 sm:w-3" style={{ background: c.fg }} aria-hidden="true" />
            <span className="ca-mono text-[11px] font-bold uppercase tracking-[0.16em] opacity-80 sm:text-xs sm:tracking-[0.2em]">{project.category}</span>
          </div>
          <h3 className="font-sans text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-7xl">{project.shortTitle}</h3>
          <p className="mt-4 max-w-lg text-sm leading-relaxed opacity-85 sm:text-base">{project.description}</p>
          <ul className="mt-5 max-w-lg space-y-2 text-sm leading-snug opacity-85">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: c.fg }} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${project.shortTitle} stack`}>
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="ca-mono rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em]"
                style={{ borderColor: c.fg }}
              >
                {tech}
              </li>
            ))}
          </ul>
          <a
            href={project.href}
            target={project.external ? "_blank" : undefined}
            rel={project.external ? "noopener noreferrer" : undefined}
            className="ca-mono mt-8 inline-flex items-center gap-2 border-b-2 pb-1 text-xs font-bold uppercase tracking-[0.2em]"
            style={{ borderColor: c.fg }}
          >
            View project <IconArrowUR className="h-3 w-3" />
          </a>
        </div>
        <div className="relative md:pl-4">
          <div className="relative overflow-visible">
            <Tape color={c.tape} className="absolute -top-3 -left-3 z-10 h-10 w-24 -translate-y-1/2 -rotate-[10deg] max-md:-left-1 max-md:h-7 max-md:w-16" />
            <Tape color={c.tape} className="absolute -top-3 -right-3 z-10 h-10 w-24 -translate-y-1/2 rotate-[10deg] max-md:-right-1 max-md:h-7 max-md:w-16" />
            <div ref={imageRef} className="aspect-[16/10] overflow-hidden border-4 border-[#f4f4f2] bg-[#f4f4f2]">
              <motion.div className="h-full w-full" style={{ scale: imageScale }}>
                <Cover image={project.image} title={project.shortTitle} caption={project.category} />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
