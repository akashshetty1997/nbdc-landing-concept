"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { MapPin } from "lucide-react";
import { stats } from "@/lib/data";

function Counter({ to }: { to: number }) {
  const reduced = useReducedMotion();
  const [n, setN] = useState(reduced ? to : 0);

  useEffect(() => {
    if (reduced) return;
    let frame = 0;
    const total = 30;
    const id = setInterval(() => {
      frame += 1;
      const p = 1 - Math.pow(1 - frame / total, 3);
      setN(Math.round(to * p));
      if (frame >= total) clearInterval(id);
    }, 24);
    return () => clearInterval(id);
  }, [to, reduced]);

  return <span className="num">{n.toLocaleString()}</span>;
}

const tints = ["var(--tint-1)", "var(--tint-2)", "var(--tint-4)"];
const edges = ["var(--edge-1)", "var(--edge-2)", "var(--edge-4)"];

export function Hero({ onStart }: { onStart: () => void }) {
  return (
    <header className="px-5 pt-10 pb-8">
      <span className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[var(--edge-3)] bg-[var(--tint-3)] px-3 py-1.5 text-[13px] font-semibold text-primary">
        <MapPin className="size-3.5" aria-hidden />
        Boston
      </span>

      <h1 className="mt-6 text-[3.25rem] leading-[0.92] text-foreground">
        Boston is a game.
        <span className="mt-1.5 block font-semibold text-muted-foreground">
          You haven&apos;t played yet.
        </span>
      </h1>

      <p className="mt-5 max-w-[36ch] text-[15px] leading-relaxed text-muted-foreground">
        Show up somewhere real. Finish the challenge, snap the photo, bank the
        XP. Spend it on drinks and entry at 18 Boston venues.
      </p>

      <dl className="mt-8 grid grid-cols-3 gap-2.5">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.07 * i, duration: 0.35 }}
            className="card-soft px-3 py-4 text-center"
            style={{ background: tints[i], borderColor: edges[i] }}
          >
            <dd className="text-[1.75rem] leading-none text-foreground">
              <Counter to={s.value} />
            </dd>
            <dt className="mt-2 text-[11px] leading-tight font-medium text-muted-foreground">
              {s.label}
            </dt>
          </motion.div>
        ))}
      </dl>

      <button onClick={onStart} className="btn-game mt-7 h-14 w-full text-base font-semibold">
        Start your first challenge
      </button>

      <p className="mt-3.5 text-center text-[13px] text-muted-foreground">
        Everything below is open. Sign up when you claim.
      </p>
    </header>
  );
}