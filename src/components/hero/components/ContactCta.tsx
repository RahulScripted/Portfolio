"use client";
import { motion } from "framer-motion";
import { rise } from "../lib/motion";

export default function ContactCta() {
  return (
    <motion.div {...rise(0.75, 20, 0.8)}>
      <a
        href="/Rahul_Goswami_1.7yoe_resume.pdf"
        download="Rahul_Goswami_Resume.pdf"
        className="ca-mono group mt-8 inline-flex items-stretch border-2 border-ca-ink bg-white text-xs font-bold uppercase tracking-[0.16em] text-ca-ink shadow-[4px_4px_0_var(--ca-ink)] transition-transform duration-200 hover:-translate-y-0.5 sm:mt-10 sm:text-sm sm:tracking-[0.2em]"
      >
        <span className="m-2 flex h-9 w-9 items-center justify-center bg-ca-blue text-white transition-transform duration-300 group-hover:translate-y-0.5">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="M12 3v12" />
            <path d="m7 10 5 5 5-5" />
            <path d="M5 21h14" />
          </svg>
        </span>
        <span className="py-5 pl-3 pr-8">Download Resume</span>
      </a>
    </motion.div>
  );
}
