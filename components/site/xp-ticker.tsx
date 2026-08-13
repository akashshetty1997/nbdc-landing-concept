"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Zap } from "lucide-react";

export function XpTicker({ total }: { total: number }) {
  const reduced = useReducedMotion();
  const [xp, setXp] = useState(0);
  const [show, setShow] = useState(false);

  useEffect(() => {
    function onScroll() {
      const cards = document.querySelectorAll<HTMLElement>("[data-xp]");
      let sum = 0;
      cards.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.85) {
          sum += Number(el.dataset.xp ?? 0);
        }
      });
      setXp(sum);
      setShow(window.scrollY > 200);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (reduced) return null;

  const pct = Math.min((xp / total) * 100, 100);
  const hit = xp >= total;

  return (
    <motion.div
      initial={false}
      animate={{ y: show ? 0 : -80, opacity: show ? 1 : 0 }}
      transition={{ duration: 0.25 }}
      className="fixed left-1/2 top-4 z-40 w-[calc(100%-2rem)] max-w-[380px] -translate-x-1/2"
    >
      <div className="card-soft border-[var(--edge-3)] bg-card/95 px-4 py-2.5 backdrop-blur">
        <div className="flex items-center justify-between text-[12.5px] font-semibold">
          <span className="inline-flex items-center gap-1.5">
            <Zap className="size-3.5 text-[var(--xp)]" aria-hidden />
            <span className="num text-foreground">{xp}</span>
            <span className="text-muted-foreground">XP on this page</span>
          </span>

          <span className={hit ? "text-[var(--xp)]" : "text-muted-foreground"}>
            {hit ? "Drink unlocked" : `${total - xp} to a free drink`}
          </span>
        </div>

        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--tint-3)]">
          <motion.div
            className="h-full rounded-full bg-[var(--xp)]"
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
      </div>
    </motion.div>
  );
}