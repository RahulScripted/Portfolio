"use client";

import { useEffect, useState } from "react";
import TypedText from "./components/TypedText";
import { FIRST, SECOND } from "./data/words";

const STORAGE_KEY = "rg_preloader_seen";
const BUBBLE =
  "col-start-1 row-start-1 rounded-2xl rounded-tl-none border-2 border-ca-ink bg-ca-yellow px-4 py-3 text-3xl font-medium leading-[1.1] !text-[#0e0e11] sm:text-[2.5rem]";

// Shows the "oh hello! / you found me" splash only on the very first visit (stored in localStorage).
export default function Preloader() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY)) return;
      window.localStorage.setItem(STORAGE_KEY, "1");
      setShow(true);
      const timer = window.setTimeout(() => setShow(false), 2200);
      return () => window.clearTimeout(timer);
    } catch {
      // If storage is unavailable, skip showing the splash repeatedly.
    }
  }, []);

  if (!show) return null;

  return (
    <div className="ca-splash pointer-events-none fixed inset-0 z-[80] grid place-items-center bg-ca-surface" role="status" aria-label="Loading">
      <span className={`ca-splash-b1 ${BUBBLE}`} aria-hidden="true">
        <TypedText {...FIRST} />
      </span>
      <span className={`ca-splash-b2 ${BUBBLE}`} aria-hidden="true">
        <TypedText {...SECOND} />
      </span>
    </div>
  );
}
