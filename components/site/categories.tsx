"use client";

import { motion } from "motion/react";
import {
  Church,
  GraduationCap,
  Landmark,
  Martini,
  Mountain,
  Palette,
  Trees,
  UtensilsCrossed,
} from "lucide-react";

const cats = [
  { name: "Eats & Treats", icon: UtensilsCrossed, tint: "var(--tint-1)", edge: "var(--edge-1)" },
  { name: "After Hours", icon: Martini, tint: "var(--tint-4)", edge: "var(--edge-4)" },
  { name: "Legends & Legacy", icon: Landmark, tint: "var(--tint-3)", edge: "var(--edge-3)" },
  { name: "Arts & Aesthetics", icon: Palette, tint: "var(--tint-2)", edge: "var(--edge-2)" },
  { name: "Views & Hidden Gems", icon: Mountain, tint: "var(--tint-3)", edge: "var(--edge-3)" },
  { name: "Nature & Outdoors", icon: Trees, tint: "var(--tint-2)", edge: "var(--edge-2)" },
  { name: "Traditions", icon: Church, tint: "var(--tint-1)", edge: "var(--edge-1)" },
  { name: "Student Life", icon: GraduationCap, tint: "var(--tint-4)", edge: "var(--edge-4)" },
];

export function Categories({ onPick }: { onPick: () => void }) {
  return (
    <section className="px-5 py-10" aria-labelledby="cats-heading">
      <h2 id="cats-heading" className="text-[2rem] leading-[0.95]">
        Pick your vibe.
        <span className="block font-semibold text-muted-foreground">
          Chase it.
        </span>
      </h2>

      <p className="mt-2.5 text-[14px] text-muted-foreground">
        Eight lanes, from hole-in-the-wall eats to sunrise viewpoints.
      </p>

      <div className="mt-5 grid grid-cols-2 gap-2.5">
        {cats.map((c, i) => {
          const Icon = c.icon;
          return (
            <motion.button
              key={c.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: 0.04 * i, duration: 0.3 }}
              onClick={onPick}
              style={{ background: c.tint, borderColor: c.edge }}
              className="card-soft flex flex-col items-start gap-2.5 p-3.5 text-left transition-transform active:translate-y-[2px]"
            >
              <span className="grid size-9 place-items-center rounded-xl bg-white">
                <Icon className="size-4.5 text-foreground/50" strokeWidth={1.75} aria-hidden />
              </span>
              <span className="font-[family-name:var(--font-display)] text-[13.5px] leading-tight font-extrabold tracking-[-0.02em]">
                {c.name}
              </span>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}