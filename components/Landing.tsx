"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { RunawayButton } from "@/components/RunawayButton";
import { Typewriter } from "@/components/Typewriter";
import { PetalField } from "@/components/PetalField";
import { LOVE_NOTES } from "@/lib/constants";

const FloatingHeart = dynamic(
  () =>
    import("@/components/FloatingHeart").then((m) => m.FloatingHeart),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-28 items-center justify-center sm:h-36">
        <span className="text-4xl animate-pulse">💖</span>
      </div>
    ),
  },
);

type LandingProps = {
  onYes: () => void;
};

export function Landing({ onYes }: LandingProps) {
  return (
    <motion.section
      key="landing"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.4 }}
      className="relative flex h-[100dvh] max-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-5 py-6"
    >
      <PetalField count={12} />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-10 h-56 w-56 rounded-full bg-rose-300/30 blur-3xl" />
        <div className="absolute -right-16 bottom-16 h-64 w-64 rounded-full bg-pink-200/40 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-lg flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-1 font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.35em] text-rose-400 sm:text-sm"
        >
          classified under: soft launch
        </motion.p>

        <div className="h-28 w-full sm:h-36">
          <FloatingHeart />
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-1 font-[family-name:var(--font-display)] text-3xl leading-tight text-rose-950 sm:text-5xl"
        >
          Will you go on a date with me?
        </motion.h1>

        <Typewriter
          lines={LOVE_NOTES}
          className="mt-3 min-h-[2.5rem] max-w-sm text-sm text-rose-800/75 sm:text-base"
        />

        <div className="relative mt-8 flex h-14 w-full max-w-sm items-center justify-center gap-8 sm:gap-12">
          <motion.button
            type="button"
            onClick={onYes}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            animate={{
              boxShadow: [
                "0 10px 30px rgba(244,63,94,0.35)",
                "0 14px 40px rgba(244,63,94,0.55)",
                "0 10px 30px rgba(244,63,94,0.35)",
              ],
            }}
            transition={{ duration: 2.2, repeat: Infinity }}
            className="relative z-10 min-w-28 rounded-2xl bg-rose-500 px-8 py-3.5 text-base font-semibold text-white"
          >
            Yes 💖
          </motion.button>
          <RunawayButton />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-6 text-xs tracking-wide text-rose-300"
        >
          Pro tip: the No button is emotionally unavailable
        </motion.p>
      </div>
    </motion.section>
  );
}
