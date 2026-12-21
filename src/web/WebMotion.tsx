"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Scroll reveals, counters and the floating contact button for the new site, the same
// behaviour as the approved animated homepage. Runs again after every client navigation.
export function WebMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("mo");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];
    const frames: number[] = [];

    document.querySelectorAll<HTMLElement>(".facts [data-count], .abfacts [data-count]").forEach((el, i) => {
      const to = Number(el.dataset.count);
      if (reduce || !to) return;
      el.textContent = "0";
      timers.push(
        window.setTimeout(() => {
          const t0 = performance.now();
          const step = (t: number) => {
            const k = Math.min(1, (t - t0) / 1300);
            el.textContent = String(Math.round(to * (1 - Math.pow(1 - k, 3))));
            if (k < 1) frames.push(requestAnimationFrame(step));
          };
          frames.push(requestAnimationFrame(step));
        }, 950 + i * 120),
      );
    });

    const items = document.querySelectorAll<HTMLElement>("[data-rv]:not(.in)");
    let io: IntersectionObserver | undefined;
    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in"));
    } else {
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("in");
            io?.unobserve(entry.target);
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
      );
      items.forEach((el) => io?.observe(el));
    }

    const cta = document.querySelector(".fcta");
    const contact = document.getElementById("kontakt");
    let ctaIo: IntersectionObserver | undefined;
    if (cta && contact && "IntersectionObserver" in window) {
      ctaIo = new IntersectionObserver((entries) => cta.classList.toggle("off", entries[0].isIntersecting), {
        threshold: 0.15,
      });
      ctaIo.observe(contact);
    }

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      frames.forEach((f) => cancelAnimationFrame(f));
      io?.disconnect();
      ctaIo?.disconnect();
    };
  }, [pathname]);

  return null;
}
