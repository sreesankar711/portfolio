"use client";

import { useEffect } from "react";

export default function SectionScroll() {
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("#main > *"),
    );
    let lastWheel = 0;
    let distance = 0;
    let moved = false;

    function onWheel(event: WheelEvent) {
      if (
        event.ctrlKey ||
        event.shiftKey ||
        event.defaultPrevented ||
        Math.abs(event.deltaX) >= Math.abs(event.deltaY) ||
        document.body.style.overflow === "hidden"
      )
        return;

      const now = performance.now();
      if (
        now - lastWheel > 180 ||
        Math.sign(distance) !== Math.sign(event.deltaY)
      ) {
        distance = 0;
        moved = false;
      }
      lastWheel = now;

      if (moved) {
        event.preventDefault();
        return;
      }

      const current = sections.findIndex((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= 1 && rect.bottom > 1;
      });
      if (
        current < 0 ||
        sections[current].offsetHeight > window.innerHeight + 1
      )
        return;
      const next = sections[current + Math.sign(event.deltaY)];
      if (!next) return;

      event.preventDefault();
      distance += event.deltaY * (event.deltaMode === 0 ? 1 : 16);
      if (Math.abs(distance) < 24) return;
      moved = true;
      next.scrollIntoView({ block: "start" });
    }

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, []);

  return null;
}
