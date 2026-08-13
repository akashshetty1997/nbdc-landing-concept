"use client";

import { Crown } from "lucide-react";
import { leaders } from "@/lib/data";

export function Leaderboard({ onJoin }: { onJoin: () => void }) {
  return (
    <section className="px-5 py-10" aria-labelledby="board-heading">
      <h2 id="board-heading" className="text-[2rem] leading-[0.95]">
        This week&apos;s board.
        <span className="block font-semibold text-muted-foreground">
          Resets Sunday.
        </span>
      </h2>

      <ol className="card-soft mt-6 overflow-hidden border-[var(--edge-3)] bg-card p-0">
        {leaders.map((p) => (
          <li
            key={p.rank}
            className="flex items-center gap-3 border-b-[1.5px] border-[var(--border)] px-4 py-4"
          >
            <span
              className={`num grid size-8 place-items-center rounded-full text-[13px] ${
                p.rank === 1
                  ? "bg-[var(--xp)] text-white"
                  : "bg-[var(--tint-3)] text-muted-foreground"
              }`}
            >
              {p.rank}
            </span>

            {p.rank === 1 && (
              <Crown className="size-4 text-[var(--xp)]" aria-hidden />
            )}

            <span className="flex-1 font-[family-name:var(--font-display)] text-[16px] font-bold tracking-[-0.02em]">
              {p.name}
            </span>

            <span className="num text-[14px] text-foreground">
              {p.xp.toLocaleString()}
              <span className="ml-1 text-[11px] font-medium text-muted-foreground">
                XP
              </span>
            </span>
          </li>
        ))}

        <li className="flex items-center gap-3 bg-[var(--tint-3)] px-4 py-4">
          <span className="num grid size-8 place-items-center rounded-full border-[1.5px] border-dashed border-primary/40 text-[13px] text-primary">
            4
          </span>

          <span className="flex-1 text-[15px] font-medium text-muted-foreground">
            Your spot
          </span>

          <button
            onClick={onJoin}
            className="btn-game h-9 px-4 text-[13px] font-bold"
          >
            Claim it
          </button>
        </li>
      </ol>

      <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">
        The board wipes every Sunday, so a first-timer starts level with the
        person sitting at the top.
      </p>
    </section>
  );
}