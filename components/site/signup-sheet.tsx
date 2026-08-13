"use client";

import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowLeft,
  Building2,
  Check,
  Compass,
  Landmark,
  Martini,
  Mountain,
  Trees,
  Trophy,
  UtensilsCrossed,
  Waves,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { type Challenge } from "@/lib/data";

const hoods = [
  { name: "Beacon Hill", icon: Landmark, tint: "var(--tint-1)", edge: "var(--edge-1)" },
  { name: "Fenway", icon: Trophy, tint: "var(--tint-2)", edge: "var(--edge-2)" },
  { name: "North End", icon: UtensilsCrossed, tint: "var(--tint-3)", edge: "var(--edge-3)" },
  { name: "Seaport", icon: Waves, tint: "var(--tint-4)", edge: "var(--edge-4)" },
  { name: "South End", icon: Martini, tint: "var(--tint-2)", edge: "var(--edge-2)" },
  { name: "Back Bay", icon: Building2, tint: "var(--tint-1)", edge: "var(--edge-1)" },
];

const vibes = [
  { name: "Eats & Treats", icon: UtensilsCrossed },
  { name: "After Hours", icon: Martini },
  { name: "Legends & Legacy", icon: Landmark },
  { name: "Views & Hidden Gems", icon: Mountain },
  { name: "Sports & Icons", icon: Trophy },
  { name: "Nature & Outdoors", icon: Trees },
];

function XpCount({ to }: { to: number }) {
  const reduced = useReducedMotion();
  const [n, setN] = useState(reduced ? to : 0);
  useEffect(() => {
    if (reduced) return;
    let f = 0;
    const id = setInterval(() => {
      f += 1;
      setN(Math.round(to * (1 - Math.pow(1 - f / 30, 3))));
      if (f >= 30) clearInterval(id);
    }, 28);
    return () => clearInterval(id);
  }, [to, reduced]);
  return <span className="num">{n}</span>;
}

function Burst() {
  const reduced = useReducedMotion();
  if (reduced) return null;

  const bits = Array.from({ length: 14 });
  return (
    <span className="pointer-events-none absolute inset-0 grid place-items-center">
      {bits.map((_, i) => {
        const angle = (i / bits.length) * Math.PI * 2;
        const dist = 78 + (i % 3) * 16;
        const colors = ["var(--xp)", "var(--primary)", "var(--edge-4)"];
        return (
          <motion.span
            key={i}
            initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
            animate={{
              x: Math.cos(angle) * dist,
              y: Math.sin(angle) * dist,
              scale: [0, 1, 0.4],
              opacity: [1, 1, 0],
            }}
            transition={{ duration: 0.85, delay: 0.12, ease: "easeOut" }}
            className="absolute size-2 rounded-full"
            style={{ background: colors[i % 3] }}
          />
        );
      })}
    </span>
  );
}

const loadSteps = [
  "Creating your profile",
  "Mapping challenges near you",
  "Loading the board",
];

function nameFromEmail(email: string) {
  const raw = email.split("@")[0] ?? "";
  const first = raw.split(/[._\-0-9]+/)[0] ?? "";
  return first ? first.charAt(0).toUpperCase() + first.slice(1) : "explorer";
}

function ProfileLoader({
  email,
  onDone,
}: {
  email: string;
  onDone: () => void;
}) {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduced) {
      onDone();
      return;
    }
    const a = setTimeout(() => setI(1), 620);
    const b = setTimeout(() => setI(2), 1240);
    const c = setTimeout(onDone, 1980);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
      clearTimeout(c);
    };
  }, [onDone, reduced]);

  return (
    <motion.div
      key="loading"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex h-full flex-col items-center justify-center text-center"
    >
      <span className="relative grid size-20 place-items-center">
        <motion.span
          className="absolute size-20 rounded-full border-[3px] border-[var(--tint-3)] border-t-primary"
          animate={{ rotate: 360 }}
          transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
        />
        <Compass className="size-7 text-primary" strokeWidth={2} aria-hidden />
      </span>

      <p className="mt-7 font-[family-name:var(--font-display)] text-[1.35rem] font-extrabold tracking-[-0.03em]">
        Welcome, {nameFromEmail(email)}
      </p>

      <ul className="mt-6 space-y-2.5">
        {loadSteps.map((s, idx) => (
          <li
            key={s}
            className="flex items-center gap-2.5 text-[13.5px] font-medium"
          >
            <span
              className={`grid size-5 place-items-center rounded-full ${
                idx < i ? "bg-primary" : "bg-[var(--tint-3)]"
              }`}
            >
              {idx < i && (
                <Check className="size-3 text-white" strokeWidth={3} aria-hidden />
              )}
            </span>
            <span className={idx <= i ? "text-foreground" : "text-muted-foreground"}>
              {s}
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export function SignupSheet({
  challenge,
  open,
  onOpenChange,
}: {
  challenge: Challenge | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const [step, setStep] = useState(0);
  const [mode, setMode] = useState<"signup" | "login">("signup");
  const [hood, setHood] = useState<string | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [email, setEmail] = useState("");
  const isSignup = mode === "signup";

  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => {
        setStep(0);
        setMode("signup");
        setHood(null);
        setPicked([]);
        setEmail("");
      }, 250);
      return () => clearTimeout(t);
    }
  }, [open]);

  function toggle(v: string) {
    setPicked((p) =>
      p.includes(v) ? p.filter((x) => x !== v) : p.length < 2 ? [...p, v] : p
    );
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-[2px] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in data-[state=closed]:fade-out" />

        <Dialog.Content
          className="
            fixed bottom-6 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-[430px]
            -translate-x-1/2 flex-col h-[640px] max-h-[86vh]
            overflow-hidden rounded-[2rem] border-[1.5px] border-[var(--edge-3)]
            bg-card shadow-[0_-12px_40px_-12px_rgba(16,16,46,0.25)]
            data-[state=open]:animate-in data-[state=closed]:animate-out
            data-[state=open]:slide-in-from-bottom data-[state=closed]:slide-out-to-bottom
          "
        >
          <div className="flex gap-1.5 px-5 pt-5">
            {[1, 2].map((i) => (
              <span
                key={i}
                className={`h-1.5 flex-1 overflow-hidden rounded-full transition-colors ${
                  step > 0 && step < 3 ? "bg-[var(--tint-3)]" : "bg-transparent"
                }`}
              >
                <motion.span
                  className="block h-full bg-primary"
                  initial={{ width: 0 }}
                  animate={{ width: step >= i && step < 3 ? "100%" : 0 }}
                  transition={{ duration: 0.4 }}
                />
              </span>
            ))}
          </div>

          <div className="relative flex-1 overflow-y-auto px-5 pb-8 pt-5">
            {step > 0 && step < 3 && (
              <button
                onClick={() => setStep((s) => s - 1)}
                className="grid size-8 place-items-center rounded-full bg-[var(--tint-3)] text-muted-foreground"
              >
                <ArrowLeft className="size-4" aria-hidden />
                <span className="sr-only">Back</span>
              </button>
            )}

            {step < 3 && (
              <Dialog.Close className="absolute right-5 top-5 z-10 grid size-8 place-items-center rounded-full bg-[var(--tint-3)] text-muted-foreground">
                <X className="size-4" aria-hidden />
                <span className="sr-only">Close</span>
              </Dialog.Close>
            )}

            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div
                  key="auth"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.22 }}
                  className="pt-1"
                >
                  {challenge && isSignup ? (
                    <>
                      <span className="inline-flex w-fit items-center gap-1 rounded-full bg-[var(--xp)] px-2.5 py-1 text-[11px] font-bold text-white">
                        <Zap className="size-3" aria-hidden />
                        <span className="num text-white">{challenge.xp}</span> XP
                      </span>
                      <Dialog.Title className="mt-2.5 font-[family-name:var(--font-display)] text-[1.75rem] leading-[0.95] font-extrabold tracking-[-0.04em]">
                        {challenge.name}
                      </Dialog.Title>
                      <Dialog.Description className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">
                        {challenge.place}, {challenge.neighborhood}. Make an
                        account to claim it.
                      </Dialog.Description>
                    </>
                  ) : (
                    <>
                      <Dialog.Title className="font-[family-name:var(--font-display)] text-[1.75rem] leading-[0.95] font-extrabold tracking-[-0.04em]">
                        {isSignup ? "Get in the game" : "Welcome back"}
                      </Dialog.Title>
                      <Dialog.Description className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">
                        {isSignup
                          ? "One account opens all 26 challenges in Boston."
                          : "Your XP, streak, and rewards are where you left them."}
                      </Dialog.Description>
                    </>
                  )}

                  <div className="mt-6 space-y-3">
                    <input
                      type="email"
                      placeholder="Email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-13 w-full rounded-2xl border-[1.5px] border-[var(--input)] bg-background px-4 text-[15px] outline-none placeholder:text-muted-foreground focus:border-primary"
                    />
                    <input
                      type="password"
                      placeholder="Password"
                      autoComplete={isSignup ? "new-password" : "current-password"}
                      className="h-13 w-full rounded-2xl border-[1.5px] border-[var(--input)] bg-background px-4 text-[15px] outline-none placeholder:text-muted-foreground focus:border-primary"
                    />
                    <button
                      onClick={() => setStep(isSignup ? 1 : 4)}
                      className="btn-game h-14 w-full text-base font-bold"
                    >
                      {isSignup ? "Start earning" : "Log in"}
                    </button>
                  </div>

                  <p className="mt-4 text-center text-[13.5px] text-muted-foreground">
                    {isSignup ? "Already playing? " : "New here? "}
                    <button
                      onClick={() => setMode(isSignup ? "login" : "signup")}
                      className="font-bold text-primary underline underline-offset-2"
                    >
                      {isSignup ? "Log in" : "Create an account"}
                    </button>
                  </p>
                </motion.div>
              )}

              {step === 1 && (
                <motion.div
                  key="hood"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.22 }}
                  className="mt-5"
                >
                  <Dialog.Title className="font-[family-name:var(--font-display)] text-[1.6rem] leading-[1] font-extrabold tracking-[-0.04em]">
                    Where do you start?
                  </Dialog.Title>
                  <Dialog.Description className="mt-1.5 text-[14px] text-muted-foreground">
                    Challenges closest to you surface first.
                  </Dialog.Description>

                  <div className="mt-5 grid grid-cols-2 gap-2.5">
                    {hoods.map((h, i) => {
                      const Icon = h.icon;
                      const on = hood === h.name;
                      return (
                        <motion.button
                          key={h.name}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.04 * i }}
                          onClick={() => setHood(h.name)}
                          style={{
                            background: on ? "var(--primary)" : h.tint,
                            borderColor: on ? "var(--primary)" : h.edge,
                          }}
                          className="card-soft flex flex-col items-start gap-2 p-3.5 text-left"
                        >
                          <Icon
                            className={`size-5 ${on ? "text-white" : "text-foreground/40"}`}
                            strokeWidth={1.75}
                            aria-hidden
                          />
                          <span
                            className={`font-[family-name:var(--font-display)] text-[14px] leading-tight font-extrabold tracking-[-0.02em] ${
                              on ? "text-white" : "text-foreground"
                            }`}
                          >
                            {h.name}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>

                  <button
                    disabled={!hood}
                    onClick={() => setStep(2)}
                    className="btn-game mt-6 h-14 w-full text-base font-bold disabled:opacity-40"
                  >
                    Continue
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="vibe"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.22 }}
                  className="mt-5"
                >
                  <Dialog.Title className="font-[family-name:var(--font-display)] text-[1.6rem] leading-[1] font-extrabold tracking-[-0.04em]">
                    Pick a mood.
                  </Dialog.Title>
                  <Dialog.Description className="mt-1.5 text-[14px] text-muted-foreground">
                    Up to two. Change them any time.
                  </Dialog.Description>

                  <div className="mt-5 space-y-2.5">
                    {vibes.map((v, i) => {
                      const Icon = v.icon;
                      const on = picked.includes(v.name);
                      return (
                        <motion.button
                          key={v.name}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.04 * i }}
                          onClick={() => toggle(v.name)}
                          className={`card-soft flex w-full items-center gap-3 p-3.5 text-left ${
                            on
                              ? "border-primary bg-[var(--tint-3)]"
                              : "border-[var(--input)] bg-background"
                          }`}
                        >
                          <span
                            className={`grid size-9 shrink-0 place-items-center rounded-xl ${
                              on ? "bg-primary" : "bg-[var(--tint-3)]"
                            }`}
                          >
                            <Icon
                              className={`size-4 ${on ? "text-white" : "text-foreground/40"}`}
                              strokeWidth={1.75}
                              aria-hidden
                            />
                          </span>
                          <span className="flex-1 font-[family-name:var(--font-display)] text-[14.5px] font-bold tracking-[-0.02em]">
                            {v.name}
                          </span>
                          {on && <Check className="size-4 text-primary" aria-hidden />}
                        </motion.button>
                      );
                    })}
                  </div>

                  <button
                    disabled={picked.length === 0}
                    onClick={() => setStep(3)}
                    className="btn-game mt-6 h-14 w-full text-base font-bold disabled:opacity-40"
                  >
                    Finish
                  </button>
                </motion.div>
              )}

              {step === 3 && (
                <ProfileLoader email={email} onDone={() => setStep(4)} />
              )}

              {step === 4 && (
                <motion.div
                  key="done"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex h-full flex-col items-center justify-center text-center"
                >
                  <span className="relative grid size-24 place-items-center">
                    <Burst />

                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: [0, 1.18, 1] }}
                      transition={{ duration: 0.55, times: [0, 0.6, 1], ease: "easeOut" }}
                      className="grid size-20 place-items-center rounded-full bg-[var(--xp)]"
                    >
                      <motion.span
                        initial={{ scale: 0, rotate: -40 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.3, type: "spring", stiffness: 300, damping: 14 }}
                      >
                        <Check className="size-10 text-white" strokeWidth={3} aria-hidden />
                      </motion.span>
                    </motion.span>

                    <motion.span
                      initial={{ scale: 0.9, opacity: 0.7 }}
                      animate={{ scale: 1.6, opacity: 0 }}
                      transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
                      className="absolute size-20 rounded-full border-2 border-[var(--xp)]"
                    />
                  </span>

                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <Dialog.Title className="mt-6 font-[family-name:var(--font-display)] text-[2rem] leading-[0.95] font-extrabold tracking-[-0.04em]">
                      Nice one, {nameFromEmail(email)}
                    </Dialog.Title>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.65 }}
                    className="mt-5 w-full max-w-[280px]"
                  >
                    <div className="flex items-baseline justify-between text-[13px] font-semibold">
                      <span className="text-muted-foreground">Level 1</span>
                      <span className="text-[var(--xp)]">
                        <XpCount to={25} /> / 250 XP
                      </span>
                    </div>
                    <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[var(--tint-3)]">
                      <motion.div
                        className="h-full rounded-full bg-[var(--xp)]"
                        initial={{ width: 0 }}
                        animate={{ width: "10%" }}
                        transition={{ delay: 0.75, duration: 0.9, ease: "easeOut" }}
                      />
                    </div>
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.85 }}
                    className="mt-5 max-w-[32ch] text-[14px] leading-relaxed text-muted-foreground"
                  >
                    {hood ? `${hood} is set. ` : ""}
                    {challenge
                      ? `${challenge.name} is unlocked, worth ${challenge.xp} XP when you get there.`
                      : "All 26 challenges are unlocked."}
                  </motion.p>

                  <motion.button
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    onClick={() => onOpenChange(false)}
                    className="btn-game mt-7 inline-flex h-14 w-full items-center justify-center gap-2 text-base font-bold"
                  >
                    <Compass className="size-5" aria-hidden />
                    Explore Boston
                  </motion.button>

                  <motion.a
                    href="/complete"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.15 }}
                    className="mt-3.5 text-[13.5px] font-semibold text-primary underline underline-offset-2"
                  >
                    Preview a completed challenge
                  </motion.a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}