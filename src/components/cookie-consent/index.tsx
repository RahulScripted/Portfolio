"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

const STORAGE_KEY = "cookie_consent";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        const t = setTimeout(() => setVisible(true), 1200);
        return () => clearTimeout(t);
      }
    } catch {
      void 0;
    }
  }, []);

  const decide = (choice: "accepted" | "declined") => {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      void 0;
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Cookie consent"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
          className="fixed inset-x-3 bottom-3 z-[9998] mx-auto max-w-[560px] border-2 border-ca-ink bg-ca-surface p-4 shadow-2xl sm:inset-x-auto sm:right-4 sm:left-auto sm:bottom-4"
        >
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ca-blue">
            Cookie Notice
          </p>
          <p className="mt-2 font-sans text-[14px] leading-[1.55] text-ca-gray">
            This site uses minimal cookies to remember your preferences and
            understand basic traffic. See the{" "}
            <Link
              href="/privacy"
              className="text-ca-blue underline underline-offset-2 hover:text-ca-ink transition-colors"
            >
              Privacy Policy
            </Link>
            .
          </p>
          <div className="mt-4 flex flex-wrap justify-end gap-3">
            <button
              type="button"
              onClick={() => decide("declined")}
              className="border-2 border-ca-ink/30 px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-ca-ink hover:border-ca-ink transition-colors"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={() => decide("accepted")}
              className="border-2 border-ca-ink bg-ca-ink px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-ca-surface hover:bg-transparent hover:text-ca-ink transition-colors"
            >
              Accept
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
