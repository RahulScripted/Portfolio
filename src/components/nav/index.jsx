import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks } from "@types/shared";
import CurvedMenu from "./CurvedMenu";
import MenuToggle from "./MenuToggle";
import Brand from "./components/Brand";
import NavLink from "./components/NavLink";
import ContactButton from "./components/ContactButton";
import useScroll from "./hooks/useScroll";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const scrolled = useScroll(10);
  const close = () => setOpen(false);

  useEffect(() => {
    // <html>, not <body>: Lenis watches the root's overflow to pause smooth scrolling.
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onResize = () => window.innerWidth >= 940 && setOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] mx-auto w-full max-w-full border-b border-ink/25 bg-paper/90 text-ink backdrop-blur-lg transition-all duration-300 ease-out min-[940px]:rounded-md ${
        scrolled && !open
          ? "min-[940px]:top-4 min-[940px]:max-w-5xl min-[940px]:border min-[940px]:border-ink/40 min-[940px]:shadow-lg min-[940px]:shadow-ink/10"
          : ""
      }`}
    >
      <nav
        aria-label="Main navigation"
        className={`mx-auto flex h-16 w-full max-w-[1380px] items-center justify-between px-3 transition-all duration-300 ease-out sm:px-5 ${
          scrolled ? "min-[940px]:h-14 min-[940px]:px-3" : ""
        }`}
      >
        <Brand scrolled={scrolled} />
        <div className="ml-auto hidden items-center gap-1 min-[940px]:flex">
          {navLinks.map((l) => (
            <NavLink key={l.href} to={l.href.replace("#", "")} label={l.label} />
          ))}
          <div className="ml-2">
            <ContactButton />
          </div>
        </div>
      </nav>
      {typeof document !== "undefined" && createPortal(
        <>
          <div className="fixed right-4 top-[11px] z-[103] flex size-[42px] items-center justify-center text-ink min-[940px]:hidden">
            <MenuToggle open={open} onOpenChange={setOpen} strokeWidth={2.5} className="size-6" />
          </div>
          <AnimatePresence>
            {open && (
              <motion.div
                key="backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                onClick={close}
                className="fixed inset-0 z-[101] bg-ink/40 min-[940px]:hidden"
              />
            )}
            {open && <CurvedMenu key="curved-menu" onClose={close} />}
          </AnimatePresence>
        </>,
        document.body,
      )}
    </header>
  );
}
