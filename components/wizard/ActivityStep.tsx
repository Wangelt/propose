"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ACTIVITY_REVEALS,
  activitiesForTime,
  pickRandom,
  slotFromTime,
  slotLabel,
  type ActivityId,
} from "@/lib/constants";

type ActivityStepProps = {
  value: string;
  selectedTime: string;
  onChange: (id: string) => void;
  onNext: () => void;
  onBack: () => void;
  submitting?: boolean;
};

const SPARKLES = ["✨", "💕", "🏔️", "☁️", "💗", "🌸"];

export function ActivityStep({
  value,
  selectedTime,
  onChange,
  onNext,
  onBack,
  submitting,
}: ActivityStepProps) {
  const [spinning, setSpinning] = useState(false);
  const [revealId, setRevealId] = useState<ActivityId | null>(null);
  const [sparkKey, setSparkKey] = useState(0);
  const cooldown = useRef(false);

  const slot = slotFromTime(selectedTime);
  const options = useMemo(
    () => activitiesForTime(selectedTime),
    [selectedTime],
  );

  // Drop a pick that no longer fits the chosen time
  useEffect(() => {
    if (value && !options.some((o) => o.id === value)) {
      onChange("");
    }
  }, [value, options, onChange]);

  const revealed = revealId
    ? options.find((a) => a.id === revealId) ??
      activitiesForTime(selectedTime).find((a) => a.id === revealId)
    : null;
  const copy = revealId ? ACTIVITY_REVEALS[revealId] : null;

  const sparks = useMemo(() => {
    if (!revealed) return [];
    return Array.from({ length: 48 }, (_, i) => ({
      id: `${sparkKey}-${i}`,
      emoji: i % 3 === 0 ? revealed.emoji : SPARKLES[i % SPARKLES.length]!,
      left: `${(i * 19) % 100}%`,
      delay: (i % 12) * 0.05,
      duration: 1.8 + (i % 5) * 0.25,
      drift: ((i * 13) % 40) - 20,
      size: 1.1 + (i % 4) * 0.35,
    }));
  }, [revealed, sparkKey]);

  function surprise() {
    if (options.length === 0) return;
    setSpinning(true);
    let ticks = 0;
    const id = setInterval(() => {
      onChange(pickRandom(options).id);
      ticks += 1;
      if (ticks >= 8) {
        clearInterval(id);
        setSpinning(false);
        const final = pickRandom(options);
        onChange(final.id);
        triggerReveal(final.id);
      }
    }, 90);
  }

  function triggerReveal(id: ActivityId) {
    if (cooldown.current) {
      onChange(id);
      return;
    }
    cooldown.current = true;
    onChange(id);
    setSparkKey((k) => k + 1);
    setRevealId(id);
    window.setTimeout(() => {
      setRevealId(null);
      cooldown.current = false;
    }, 5500);
  }

  function pick(id: ActivityId) {
    if (spinning) return;
    triggerReveal(id);
  }

  return (
    <div className="mx-auto w-full max-w-2xl">
      <AnimatePresence>
        {revealed && copy && (
          <motion.div
            key={sparkKey}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="pointer-events-none fixed inset-0 z-[85] flex items-center justify-center overflow-hidden px-6"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-sky-950/55 via-rose-950/45 to-amber-950/50 backdrop-blur-[3px]" />

            {sparks.map((s) => (
              <motion.span
                key={s.id}
                className="absolute top-[-8%] select-none"
                style={{ left: s.left, fontSize: `${s.size}rem` }}
                initial={{ opacity: 0, y: 0, rotate: 0 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  y: ["0vh", "110vh"],
                  x: [0, s.drift, s.drift * 1.4],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: s.duration,
                  delay: s.delay,
                  ease: "easeOut",
                }}
              >
                {s.emoji}
              </motion.span>
            ))}

            <motion.div
              initial={{ opacity: 0, scale: 0.7, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: -12 }}
              transition={{ type: "spring", stiffness: 140, damping: 14, delay: 0.15 }}
              className="relative z-10 max-w-lg text-center"
            >
              <motion.span
                animate={
                  revealId === "get-married"
                    ? { scale: [1, 1.2, 1], rotate: [-12, 12, -8, 8, 0] }
                    : { scale: [1, 1.15, 1], y: [0, -6, 0] }
                }
                transition={{ duration: 1.5, repeat: Infinity }}
                className="inline-block text-7xl drop-shadow-lg sm:text-8xl"
              >
                {revealed.emoji}
              </motion.span>

              <p className="mt-5 text-xs uppercase tracking-[0.35em] text-rose-200/80">
                {copy.whisper}
              </p>

              <h3 className="mt-3 font-[family-name:var(--font-display)] text-4xl leading-tight text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.35)] sm:text-5xl">
                {copy.title}
              </h3>

              <p className="mt-4 font-[family-name:var(--font-display)] text-lg italic leading-relaxed text-rose-50/95 sm:text-xl">
                {copy.line}
              </p>

              {revealId === "get-married" && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55 }}
                  className="mt-5 rounded-2xl bg-white/15 px-4 py-3 text-sm leading-relaxed text-rose-50/90 ring-1 ring-white/20 backdrop-blur-sm"
                >
                  You can pretend you mis-tapped.
                  <br />
                  I will pretend my pulse is normal.
                  <br />
                  <span className="italic text-rose-100">
                    (…please don&apos;t pretend forever though)
                  </span>
                </motion.p>
              )}

              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="mx-auto mt-6 h-px w-24 origin-center bg-gradient-to-r from-transparent via-rose-200 to-transparent"
              />

              <p className="mt-4 text-sm text-rose-100/75">
                {revealId === "get-married"
                  ? "No pressure. Okay a little pressure. Softly."
                  : "With you — that's the whole plan."}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="mb-7 text-center">
        <p className="font-[family-name:var(--font-display)] text-lg italic text-rose-400">
          chapter three · queen of the hills
        </p>
        <h2 className="mt-1 font-[family-name:var(--font-display)] text-3xl leading-snug text-rose-950 sm:text-4xl">
          And then… us?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-rose-800/65">
          Picked for{" "}
          <span className="italic text-rose-500">{slotLabel(slot)}</span>
          {selectedTime ? ` · around ${selectedTime}` : ""} — choose carefully.
          One of these is… bold.
        </p>
        <button
          type="button"
          onClick={surprise}
          disabled={spinning || options.length === 0}
          className="mt-5 rounded-full bg-white/80 px-5 py-2.5 text-sm italic text-rose-500 shadow-sm ring-1 ring-rose-100 transition hover:bg-rose-50 disabled:opacity-60"
        >
          {spinning ? "asking the mountains… 🏔️" : "let the hills decide 🏔️"}
        </button>
      </header>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {options.map((activity, i) => {
          const selected = value === activity.id;
          return (
            <motion.button
              key={activity.id}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: selected ? 1.03 : 1,
              }}
              whileHover={{ y: -4, scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ delay: i * 0.03 }}
              onClick={() => pick(activity.id)}
              className={`rounded-[1.75rem] px-3 py-5 text-center transition ${
                activity.id === "get-married"
                  ? selected
                    ? "bg-gradient-to-b from-amber-100 to-rose-50 shadow-lg shadow-rose-200/60 ring-2 ring-amber-300"
                    : "bg-gradient-to-b from-rose-50/90 to-amber-50/70 ring-1 ring-amber-200/80 hover:shadow-md hover:shadow-amber-100"
                  : selected
                    ? "bg-gradient-to-b from-rose-100 to-rose-50 shadow-lg shadow-rose-200/60 ring-2 ring-rose-300"
                    : "bg-white/70 ring-1 ring-rose-100/80 hover:bg-white hover:shadow-md hover:shadow-rose-100"
              }`}
            >
              <motion.span
                animate={selected ? { scale: [1, 1.2, 1] } : {}}
                transition={{ duration: 0.45 }}
                className="inline-block text-4xl"
              >
                {activity.emoji}
              </motion.span>
              <p className="mt-3 font-[family-name:var(--font-display)] text-lg text-rose-950">
                {activity.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-rose-700/55">
                {activity.blurb}
              </p>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-10 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="rounded-full px-5 py-3 font-[family-name:var(--font-display)] italic text-rose-500 hover:bg-rose-50"
        >
          ← one more look
        </button>
        <button
          type="button"
          disabled={!value || submitting}
          onClick={onNext}
          className="rounded-full bg-rose-400 px-8 py-3.5 font-medium text-white shadow-lg shadow-rose-300/50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {submitting ? "saving our promise…" : "Make it ours 💕"}
        </button>
      </div>
    </div>
  );
}
