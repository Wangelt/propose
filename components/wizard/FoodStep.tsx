"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FEAST_REVEALS,
  FOOD_OPTIONS,
  pickRandom,
  type FoodId,
} from "@/lib/constants";

type FoodStepProps = {
  value: string;
  onChange: (id: string) => void;
  onNext: () => void;
  onBack: () => void;
};

const HEARTS = ["💕", "✨", "💗", "🌸", "💖", "🎀"];

export function FoodStep({ value, onChange, onNext, onBack }: FoodStepProps) {
  const [spinning, setSpinning] = useState(false);
  const [revealId, setRevealId] = useState<FoodId | null>(null);
  const [sparkKey, setSparkKey] = useState(0);
  const cooldown = useRef(false);

  const revealed = revealId
    ? FOOD_OPTIONS.find((f) => f.id === revealId)
    : null;
  const copy = revealId ? FEAST_REVEALS[revealId] : null;

  const sparks = useMemo(() => {
    if (!revealed) return [];
    return Array.from({ length: 48 }, (_, i) => ({
      id: `${sparkKey}-${i}`,
      emoji: i % 3 === 0 ? revealed.emoji : HEARTS[i % HEARTS.length]!,
      left: `${(i * 19) % 100}%`,
      delay: (i % 12) * 0.05,
      duration: 1.8 + (i % 5) * 0.25,
      drift: ((i * 13) % 40) - 20,
      size: 1.1 + (i % 4) * 0.35,
    }));
  }, [revealed, sparkKey]);

  function surprise() {
    setSpinning(true);
    let ticks = 0;
    const id = setInterval(() => {
      onChange(pickRandom(FOOD_OPTIONS).id);
      ticks += 1;
      if (ticks >= 8) {
        clearInterval(id);
        setSpinning(false);
        const final = pickRandom(FOOD_OPTIONS);
        onChange(final.id);
        triggerReveal(final.id);
      }
    }, 90);
  }

  function triggerReveal(id: FoodId) {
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

  function pick(id: FoodId) {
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
            <div className="absolute inset-0 bg-gradient-to-b from-rose-950/50 via-rose-900/40 to-amber-950/45 backdrop-blur-[3px]" />

            {/* floating food + hearts rain */}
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
                animate={{
                  scale: [1, 1.18, 1],
                  rotate: [0, -8, 8, 0],
                }}
                transition={{ duration: 1.4, repeat: Infinity }}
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

              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="mx-auto mt-6 h-px w-24 origin-center bg-gradient-to-r from-transparent via-rose-200 to-transparent"
              />

              <p className="mt-4 text-sm text-rose-100/75">
                Noted. I&apos;ll make it unforgettable.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="mb-7 text-center">
        <p className="font-[family-name:var(--font-display)] text-lg italic text-rose-400">
          chapter two
        </p>
        <h2 className="mt-1 font-[family-name:var(--font-display)] text-3xl leading-snug text-rose-950 sm:text-4xl">
          What shall we taste together?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-rose-800/65">
          Something warm, something shared — whatever makes your eyes light up.
        </p>
        <button
          type="button"
          onClick={surprise}
          disabled={spinning}
          className="mt-5 rounded-full bg-white/80 px-5 py-2.5 text-sm italic text-rose-500 shadow-sm ring-1 ring-rose-100 transition hover:bg-rose-50 disabled:opacity-60"
        >
          {spinning ? "listening to your heart… 💫" : "surprise my heart 💫"}
        </button>
      </header>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {FOOD_OPTIONS.map((food, i) => {
          const selected = value === food.id;
          return (
            <motion.button
              key={food.id}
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
              onClick={() => pick(food.id)}
              className={`rounded-[1.75rem] px-3 py-5 text-center transition ${
                selected
                  ? "bg-gradient-to-b from-rose-100 to-rose-50 shadow-lg shadow-rose-200/60 ring-2 ring-rose-300"
                  : "bg-white/70 ring-1 ring-rose-100/80 hover:bg-white hover:shadow-md hover:shadow-rose-100"
              }`}
            >
              <motion.span
                animate={selected ? { scale: [1, 1.2, 1] } : {}}
                transition={{ duration: 0.45 }}
                className="inline-block text-4xl"
              >
                {food.emoji}
              </motion.span>
              <p className="mt-3 font-[family-name:var(--font-display)] text-lg text-rose-950">
                {food.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-rose-700/55">
                {food.blurb}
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
          ← go back a little
        </button>
        <button
          type="button"
          disabled={!value}
          onClick={onNext}
          className="rounded-full bg-rose-400 px-8 py-3.5 font-medium text-white shadow-lg shadow-rose-300/50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Yes, that one →
        </button>
      </div>
    </div>
  );
}
