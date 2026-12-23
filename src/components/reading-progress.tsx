"use client";

import { useEffect, useRef } from "react";

export function ReadingProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const article = ref.current?.closest("article");
    if (!article) return;
    const items = Array.from(article.querySelectorAll<HTMLAnchorElement>("aside nav a"));
    function update() {
      if (!article || !ref.current) return;
      const bounds = article.getBoundingClientRect();
      const fraction = Math.max(
        0,
        Math.min(1, -bounds.top / Math.max(1, bounds.height - innerHeight)),
      );
      ref.current.style.transform = "scaleX(" + fraction + ")";
      const current = items
        .filter(
          (a) =>
            (document.getElementById(a.hash.slice(1))?.getBoundingClientRect().top ?? Infinity) <
            innerHeight * 0.4,
        )
        .at(-1);
      for (const item of items) {
        if (item === current) item.setAttribute("aria-current", "location");
        else item.removeAttribute("aria-current");
      }
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return <div className="reading-progress" aria-hidden="true" ref={ref} />;
}
