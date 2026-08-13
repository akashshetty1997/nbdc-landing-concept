"use client";

import { useState } from "react";
import { Hero } from "@/components/site/hero";
import { ChallengeGrid } from "@/components/site/challenge-grid";
import { Categories } from "@/components/site/categories";
import { ChallengeProgress } from "@/components/site/challenge-progress";
import { Leaderboard } from "@/components/site/leaderboard";
import { Rewards } from "@/components/site/rewards";
import { SignupSheet } from "@/components/site/signup-sheet";
import { SiteFooter } from "@/components/site/site-footer";
import { XpTicker } from "@/components/site/xp-ticker";
import type { Challenge } from "@/lib/data";

export default function Page() {
  const [active, setActive] = useState<Challenge | null>(null);
  const [open, setOpen] = useState(false);

  function pick(c: Challenge | null) {
    setActive(c);
    setOpen(true);
  }

  return (
    <>
      <XpTicker total={500} />

      <div className="min-h-screen w-full">
        <div className="mx-auto w-full max-w-[430px] lg:max-w-[1180px] lg:px-10">
          <div className="lg:grid lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:gap-16">
            <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center">
              <Hero onStart={() => pick(null)} />
            </div>

            <div className="lg:py-20">
              <ChallengeGrid onPick={pick} onSeeAll={() => pick(null)} />
              <Categories onPick={() => pick(null)} />
              <ChallengeProgress />
              <Leaderboard onJoin={() => pick(null)} />
              <Rewards />
            </div>
          </div>

          <SiteFooter />
        </div>
      </div>

      <SignupSheet challenge={active} open={open} onOpenChange={setOpen} />
    </>
  );
}