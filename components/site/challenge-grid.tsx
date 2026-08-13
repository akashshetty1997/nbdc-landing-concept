"use client";

import { motion } from "motion/react";
import {
  ArrowRight,
  Footprints,
  Landmark,
  Sparkles,
  Trees,
  Trophy,
  UtensilsCrossed,
  Zap,
} from "lucide-react";
import { challenges, type Challenge } from "@/lib/data";

const looks = [
  { tint: "var(--tint-1)", edge: "var(--edge-1)", icon: Landmark },
  { tint: "var(--tint-2)", edge: "var(--edge-2)", icon: Trees },
  { tint: "var(--tint-3)", edge: "var(--edge-3)", icon: Sparkles },
  { tint: "var(--tint-4)", edge: "var(--edge-4)", icon: Trophy },
  { tint: "var(--tint-2)", edge: "var(--edge-2)", icon: UtensilsCrossed },
];

export function ChallengeGrid({
  onPick,
  onSeeAll,
}: {
  onPick: (c: Challenge) => void;
  onSeeAll: () => void;
}) {
  return (
    <section className="px-5 py-10" aria-labelledby="challenges-heading">
      <h2 id="challenges-heading" className="text-[2rem] leading-[0.95]">
        Steps away.
        <span className="block font-semibold text-muted-foreground">
          Stories waiting.
        </span>
      </h2>

      <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-3">
        {challenges.slice(0, 5).map((c, i) => {
          const look = looks[i % looks.length];
          const Icon = look.icon;

          return (
            <motion.li
              key={c.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: 0.05 * i, duration: 0.32 }}
            >
              <button
                onClick={() => onPick(c)}
                style={{ borderColor: look.edge }}
                className="card-soft group flex h-full w-full flex-col overflow-hidden bg-card p-0 text-left transition-transform active:translate-y-[2px]"
              >
                <span
                  className="relative grid aspect-[4/3] w-full place-items-center"
                  style={{ background: look.tint }}
                >
                  <Icon
                    className="size-9 text-foreground/25 transition-transform duration-300 group-hover:scale-110"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                  <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-[var(--xp)] px-2.5 py-1 text-[11px] font-bold text-white">
                    <Zap className="size-3" aria-hidden />
                    <span className="num text-white">{c.xp}</span> XP
                  </span>
                </span>

                <span className="flex flex-1 flex-col p-3.5">
                  <span className="font-[family-name:var(--font-display)] text-[16px] leading-[1.1] font-extrabold tracking-[-0.03em]">
                    {c.name}
                  </span>
                  <span className="mt-1 text-[12.5px] leading-snug text-muted-foreground">
                    {c.place}
                  </span>
                  <span className="mt-auto flex items-center gap-1.5 pt-4 text-[11px] font-medium text-muted-foreground">
                    <Footprints className="size-3.5" aria-hidden />
                    <span className="num">{c.distance}</span>
                    <span aria-hidden>·</span>
                    <span>{c.neighborhood}</span>
                  </span>
                </span>
              </button>
            </motion.li>
          );
        })}

        <motion.li
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ delay: 0.25, duration: 0.32 }}
        >
          <button
            onClick={onSeeAll}
            className="card-soft flex h-full w-full flex-col items-center justify-center gap-2.5 border-dashed border-primary/40 bg-[var(--tint-3)] p-4 text-center transition-transform active:translate-y-[2px]"
          >
            <span className="grid size-11 place-items-center rounded-full bg-primary text-primary-foreground">
              <ArrowRight className="size-5" aria-hidden />
            </span>
            <span className="font-[family-name:var(--font-display)] text-[15px] leading-tight font-extrabold tracking-[-0.02em]">
              See all <span className="num">26</span>
            </span>
            <span className="text-[11.5px] leading-snug text-muted-foreground">
              Across every neighborhood
            </span>
          </button>
        </motion.li>
      </ul>
    </section>
  );
}