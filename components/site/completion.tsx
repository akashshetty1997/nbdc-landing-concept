"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check, Footprints, Ticket, Zap } from "lucide-react";
import { nearby, rewards } from "@/lib/data";

const EARNED = 180;
const BEFORE = 345;

export function Completion() {
  const reduced = useReducedMotion();
  const total = BEFORE + EARNED;

  const target = rewards
    .filter((r) => r.cost > BEFORE)
    .sort((a, b) => a.cost - b.cost)[0];

  const remaining = Math.max(target.cost - total, 0);
  const pct = Math.min((total / target.cost) * 100, 100);

  const [xp, setXp] = useState(reduced ? total : BEFORE);

  useEffect(() => {
    if (reduced) return;
    let f = 0;
    const id = setInterval(() => {
      f += 1;
      setXp(Math.round(BEFORE + EARNED * (1 - Math.pow(1 - f / 34, 3))));
      if (f >= 34) clearInterval(id);
    }, 26);
    return () => clearInterval(id);
  }, [reduced]);

  return (
    <main className="mx-auto min-h-screen w-full max-w-[430px] px-5 py-10">
      <div className="flex flex-col items-center text-center">
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.15, 1] }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="grid size-20 place-items-center rounded-full bg-[var(--xp)]"
        >
          <Check className="size-10 text-white" strokeWidth={3} aria-hidden />
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mt-6 text-[2rem] leading-[0.95]"
        >
          Verified.
          <span className="block font-semibold text-muted-foreground">
            History Unlocked is done.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 240, damping: 16 }}
          className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[var(--xp)] px-4 py-2 text-[15px] font-bold text-white"
        >
          <Zap className="size-4" aria-hidden />+<span className="num text-white">{EARNED}</span> XP
        </motion.p>
      </div>

      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="card-soft mt-8 border-[var(--edge-1)] bg-[var(--tint-1)] p-5"
      >
        <div className="flex items-center gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white">
            <Ticket className="size-5 text-[var(--xp)]" aria-hidden />
          </span>
          <div className="min-w-0 flex-1 text-left">
            <p className="font-[family-name:var(--font-display)] text-[15px] font-extrabold tracking-[-0.02em]">
              {target.title}
            </p>
            <p className="text-[13px] text-muted-foreground">{target.venue}</p>
          </div>
        </div>

        <div className="mt-4 flex items-baseline justify-between text-[13px] font-semibold">
          <span className="num text-foreground">{xp} XP</span>
          <span className="num text-muted-foreground">{target.cost} XP</span>
        </div>

        <div className="mt-2 h-3 overflow-hidden rounded-full bg-white">
          <motion.div
            className="h-full rounded-full bg-[var(--xp)]"
            initial={{ width: `${(BEFORE / target.cost) * 100}%` }}
            animate={{ width: `${pct}%` }}
            transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
          />
        </div>

        <p className="mt-3 text-left text-[14px] font-semibold">
          <span className="num text-[var(--xp)]">{remaining}</span> XP to go
        </p>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85 }}
        className="mt-4"
      >
        <p className="text-[13px] font-semibold text-muted-foreground">
          Closest challenge from here
        </p>

        <button className="card-soft mt-2.5 flex w-full items-center gap-4 border-[var(--edge-3)] bg-card p-4 text-left transition-transform active:translate-y-[2px]">
          <span className="min-w-0 flex-1">
            <span className="block font-[family-name:var(--font-display)] text-[16px] font-extrabold tracking-[-0.02em]">
              {nearby.name}
            </span>
            <span className="mt-1 flex items-center gap-1.5 text-[12.5px] text-muted-foreground">
              <Footprints className="size-3.5" aria-hidden />
              <span className="num">{nearby.distance}</span>
              <span aria-hidden>·</span>
              <span>{nearby.place}</span>
            </span>
          </span>

          <span className="num shrink-0 rounded-full bg-[var(--xp)] px-2.5 py-1 text-[12px] text-white">
            {nearby.xp}
          </span>
        </button>
      </motion.section>

      <motion.button
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="btn-game mt-6 h-14 w-full text-base font-bold"
      >
        Start Cannoli Run
      </motion.button>
    </main>
  );
}