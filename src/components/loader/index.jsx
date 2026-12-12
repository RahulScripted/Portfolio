import { useEffect, useRef, useState } from "react";
import LoaderPanel from "./components/LoaderPanel";

const SHOW_MS = 3600;
const EXIT_MS = 450;

export default function Loader({ onComplete }) {
  const [leaving, setLeaving] = useState(false);
  const doneRef = useRef(onComplete);
  doneRef.current = onComplete;

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    const leave = setTimeout(() => setLeaving(true), SHOW_MS);
    const done = setTimeout(() => {
      sessionStorage.setItem("intro_seen", "1");
      doneRef.current?.();
    }, SHOW_MS + EXIT_MS);
    return () => {
      clearTimeout(leave);
      clearTimeout(done);
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div
      role="status"
      aria-label="Loading"
      data-boot-loader=""
      className="fixed inset-0 z-[10000] flex items-center justify-center overflow-hidden bg-paper-warm p-4 font-mono text-ink select-none transition-opacity ease-out"
      style={{ opacity: leaving ? 0 : 1, transitionDuration: EXIT_MS + "ms" }}
    >
      <LoaderPanel />
    </div>
  );
}
