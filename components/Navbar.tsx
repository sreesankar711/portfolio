"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowDownToLine, Menu, X } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);
  const destination = useRef<string | null>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;

    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => setOpen(false);
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close();
        button.current?.focus();
      }
    }

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLink.current?.focus({ preventScroll: true });
    desktop.addEventListener("change", close);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      desktop.removeEventListener("change", close);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 motion-reduce:transition-none ${
        open || scrolled
          ? "border-ink/10 bg-paper/85 backdrop-blur-md"
          : "border-transparent"
      }`}
      onBlur={(event) => {
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        )
          setOpen(false);
      }}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-360 items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        <a
          href="#top"
          aria-label="Back to top"
          onClick={() => setOpen(false)}
          className="font-display text-2xl font-semibold"
        >
          S<span className="text-accent">.</span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="link-sweep flex min-h-11 items-center font-mono text-[11px] uppercase tracking-[0.22em] text-ink/80 transition-colors hover:text-[#93330e] dark:hover:text-[#ffa06e]"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href={profile.resumeUrl}
            download="Sree-Sankar-S-Resume.pdf"
            onClick={() => setOpen(false)}
            className="hidden min-h-11 items-center gap-2 rounded-full bg-ink px-5 font-mono text-[11px] uppercase tracking-[0.18em] text-paper transition-colors hover:bg-accent sm:inline-flex"
          >
            <ArrowDownToLine size={14} aria-hidden="true" />
            Resume
          </a>
          <button
            ref={button}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-ink/15 lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <motion.nav
        id="mobile-menu"
        aria-label="Mobile"
        inert={!open}
        onAnimationComplete={() => {
          if (open || !destination.current) return;
          const id = destination.current;
          destination.current = null;
          const target = document.getElementById(id === "about" ? "top" : id);
          if (!target) return;
          if (location.hash !== "#" + id) history.pushState(null, "", "#" + id);
          target.tabIndex = -1;
          target.focus({ preventScroll: true });
          target.scrollIntoView({ block: "start" });
        }}
        initial={false}
        animate={
          open ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }
        }
        transition={{
          duration: reduceMotion ? 0 : 0.35,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="overflow-hidden bg-paper lg:hidden"
      >
        <ul className="max-h-[calc(100dvh-4rem)] space-y-1 border-t border-ink/10 overflow-y-auto overscroll-contain px-5 py-5">
          {navLinks.map(({ id, label }, index) => (
            <li key={id}>
              <a
                ref={index === 0 ? firstLink : undefined}
                href={`#${id}`}
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  event.preventDefault();
                  destination.current = id;
                  setOpen(false);
                }}
                className="flex min-h-12 items-center justify-between border-b border-line font-display text-2xl font-medium"
              >
                {label}
                <span
                  aria-hidden="true"
                  className="font-mono text-xs text-accent"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </a>
            </li>
          ))}
          <li className="pt-4">
            <a
              href={profile.resumeUrl}
              download="Sree-Sankar-S-Resume.pdf"
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink font-mono text-xs uppercase tracking-[0.2em] text-paper"
            >
              <ArrowDownToLine size={15} aria-hidden="true" />
              Download Resume
            </a>
          </li>
        </ul>
      </motion.nav>
    </header>
  );
}
