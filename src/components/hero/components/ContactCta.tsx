"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { IconArrowUR } from "@/utilities/Icons";
import { rise } from "../lib/motion";
export default function ContactCta() {
  return (
    <motion.div {...rise(0.75, 20, 0.8)}>
      <Link href="/contact" className="ca-mono group mt-10 inline-flex items-stretch bg-ca-ink text-sm font-bold uppercase tracking-[0.2em] text-white">
        <span className="m-2 flex h-9 w-9 items-center justify-center bg-ca-blue text-ca-ink transition-transform duration-300 group-hover:rotate-45">
          <IconArrowUR className="h-3.5 w-3.5" />
        </span>
        <span className="py-5 pl-3 pr-8">Contact me</span>
      </Link>
    </motion.div>
  );
}
