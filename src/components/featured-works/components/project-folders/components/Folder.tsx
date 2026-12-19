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
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);
  const c = FOLDER_COLORS[index % FOLDER_COLORS.length];
  const first = index === 0;
  const tabOffset = index === 0 ? 0 : Math.min(21 + (index - 1) * 24, 76);
  return (
    <div className="relative">
      <div
        className={
          first
            ? "project-folder-tab ca-mono flex h-16 w-[clamp(220px,24%,300px)] items-center whitespace-nowrap pl-8 text-sm font-bold uppercase tracking-[0.22em]"
            : "project-folder-tab ca-mono flex h-16 w-[clamp(180px,24%,300px)] items-center justify-center whitespace-nowrap text-sm font-bold uppercase tracking-[0.22em]"
        }
        style={{ background: c.bg, color: c.fg, clipPath: first ? TAB_FIRST : TAB_OTHER, marginLeft: `${tabOffset}%` }}
      >
        ✦&nbsp;&nbsp;Project {pad(index + 1)}
      </div>
      <div className="relative grid min-h-[384px] gap-8 px-8 pb-24 pt-14 md:grid-cols-2 md:gap-0 md:px-14" style={{ background: c.bg, color: c.fg }}>
        <div className="flex flex-col items-start">
          <span className="mb-6 block h-3 w-3 rounded-full" style={{ background: c.fg }} aria-hidden="true" />
          <h3 className="font-sans text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">{project.shortTitle}</h3>
          <p className="mt-4 max-w-md text-base opacity-80">{project.description}</p>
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
            <Tape color={c.tape} className="absolute -top-3 -left-3 z-10 h-10 w-24 -translate-y-1/2 -rotate-[10deg]" />
            <Tape color={c.tape} className="absolute -top-3 -right-3 z-10 h-10 w-24 -translate-y-1/2 rotate-[10deg]" />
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
