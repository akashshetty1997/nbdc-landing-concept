"use client";

import { motion } from "motion/react";
import { Check, Zap } from "lucide-react";

const tasks = [
  { name: "Pizza slice at Regina Pizzeria", xp: 50, done: true },
  { name: "Cannoli at Mike's Pastry", xp: 50, done: true },
  { name: "Lobster roll at Neptune Oyster", xp: 75, done: false },
  { name: "Clam chowder at Union Oyster House", xp: 75, done: false },
];

export function ChallengeProgress() {
  const earned = tasks.filter((t) => t.done).reduce((s, t) => s + t.xp, 0);
  const total = tasks.reduce((s, t) => s + t.xp, 0);
  const pct = (earned / total) * 100;

  return (
    <section className="px-5 py-10" aria-labelledby="progress-heading">
      <h2 id="progress-heading" className="text-[2rem] leading-[0.95]">
        Every task has
        <span className="block font-semibold text-muted-foreground">
          a story.
        </span>
      </h2>

      <p className="mt-2.5 text-[14px] leading-relaxed text-muted-foreground">
        Stack them into streaks and chase badges worth having.
      </p>

      <div className="card-soft mt-5 border-[var(--edge-3)] bg-card p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold tracking-[0.08em] text-muted-foreground">
              CHALLENGE
            </p>
            <p className="mt-1 font-[family-name:var(--font-display)] text-[1.4rem] leading-tight font-extrabold tracking-[-0.03em]">
              Boston Foodie
            </p>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--xp)] px-2.5 py-1 text-[11px] font-bold text-white">
            <Zap className="size-3" aria-hidden />
            <span className="num text-white">{total}</span> XP
          </span>
        </div>

        <ul className="mt-4 space-y-2">
          {tasks.map((t, i) => (
            <motion.li
              key={t.name}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.06 * i }}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 ${
                t.done ? "bg-[var(--tint-3)]" : "bg-background"
              }`}
            >
              <span
                className={`grid size-5 shrink-0 place-items-center rounded-full ${
                  t.done ? "bg-primary" : "border-[1.5px] border-[var(--input)]"
                }`}
              >
                {t.done && (
                  <Check className="size-3 text-white" strokeWidth={3} aria-hidden />
                )}
              </span>

              <span
                className={`flex-1 text-[13.5px] ${
                  t.done
                    ? "text-muted-foreground line-through"
                    : "font-medium text-foreground"
                }`}
              >
                {t.name}
              </span>

              <span className="num shrink-0 text-[12px] text-muted-foreground">
                {t.xp}
              </span>
            </motion.li>
          ))}
        </ul>

        <div className="mt-4 flex items-baseline justify-between text-[12.5px] font-semibold">
          <span className="text-muted-foreground">
            <span className="num text-foreground">2</span> of{" "}
            <span className="num text-foreground">4</span> complete
          </span>
          <span className="num text-[var(--xp)]">{earned} / {total} XP</span>
        </div>

        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[var(--tint-3)]">
          <motion.div
            className="h-full rounded-full bg-[var(--xp)]"
            initial={{ width: 0 }}
            whileInView={{ width: `${pct}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
      </div>
    </section>
  );
}