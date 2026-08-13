"use client";

import { motion } from "motion/react";
import { Beer, Ticket } from "lucide-react";
import { rewards } from "@/lib/data";

const icons = [Beer, Ticket];
const tints = ["var(--tint-1)", "var(--tint-4)"];
const edges = ["var(--edge-1)", "var(--edge-4)"];

export function Rewards() {
  return (
    <section className="px-5 py-10" aria-labelledby="rewards-heading">
      <h2 id="rewards-heading" className="text-[2rem] leading-[0.95]">
        XP spends.
        <span className="block font-semibold text-muted-foreground">
          Here is where.
        </span>
      </h2>

      <ul className="mt-6 space-y-3">
        {rewards.map((r, i) => {
          const Icon = icons[i % 2];
          return (
            <motion.li
              key={r.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: 0.06 * i, duration: 0.35 }}
              style={{ background: tints[i % 2], borderColor: edges[i % 2] }}
              className="card-soft flex items-center gap-4 p-4"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white">
                <Icon className="size-5 text-[var(--xp)]" aria-hidden />
              </span>

              <span className="min-w-0 flex-1">
                <span className="block font-[family-name:var(--font-display)] text-[16px] leading-tight font-extrabold tracking-[-0.02em]">
                  {r.title}
                </span>
                <span className="mt-1 block text-[13px] text-muted-foreground">
                  {r.venue}
                </span>
              </span>

              <span className="num shrink-0 rounded-full bg-[var(--xp)] px-2.5 py-1 text-[12px] text-white">
                {r.cost}
              </span>
            </motion.li>
          );
        })}
      </ul>

      <p className="mt-4 text-[13px] text-muted-foreground">
        <span className="num text-foreground">18</span> venue partners across
        Boston, with more added every week.
      </p>
    </section>
  );
}