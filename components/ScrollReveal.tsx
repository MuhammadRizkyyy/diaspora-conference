"use client";

import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver((entries) => {
      // Items are observed in reading order. Stagger items in the same section.
      const counts = new Map<Element, number>();
      for (const entry of entries) {
        const item = entry.target as HTMLElement;
        const group = item.closest("section, footer");
        if (entry.intersectionRatio < 0.15 || !group || !item.classList.contains("reveal-pending")) continue;

        const index = counts.get(group) ?? 0;
        counts.set(group, index + 1);
        item.style.setProperty("--reveal-delay", Math.min(index * 100, 300) + "ms");
        item.classList.replace("reveal-pending", "reveal-once");
        observer.unobserve(item);
      }
    }, { threshold: 0.15 });

    function showFocusedItem(event: FocusEvent) {
      const item = event.target instanceof Element && event.target.closest("[data-reveal]");
      if (!item) return;
      observer.unobserve(item);
      item.classList.remove("reveal-pending", "reveal-once");
    }

    for (const item of items) {
      if (item.matches(":focus-within")) continue;
      item.classList.add("reveal-pending");
      observer.observe(item);
    }
    document.addEventListener("focusin", showFocusedItem);
    return () => {
      observer.disconnect();
      document.removeEventListener("focusin", showFocusedItem);
      for (const item of items) {
        item.classList.remove("reveal-pending", "reveal-once");
        item.style.removeProperty("--reveal-delay");
      }
    };
  }, []);

  return null;
}
