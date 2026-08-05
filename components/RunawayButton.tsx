"use client";

import { useCallback, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DODGE_TEASES } from "@/lib/constants";

type RunawayButtonProps = {
  label?: string;
};

export function RunawayButton({ label = "No" }: RunawayButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dodges, setDodges] = useState(0);
  const [tease, setTease] = useState("");

  const dodge = useCallback(() => {
    const btn = buttonRef.current;
    if (!btn) return;

    const rect = btn.getBoundingClientRect();
    const pad = 16;
    const teaseRoom = 28;
    const btnW = rect.width;
    const btnH = rect.height;

    const minLeft = pad;
    const maxLeft = Math.max(pad, window.innerWidth - btnW - pad);
    const minTop = pad;
    const maxTop = Math.max(pad, window.innerHeight - btnH - pad - teaseRoom);

    const targetLeft =
      minLeft + Math.random() * Math.max(0, maxLeft - minLeft);
    const targetTop =
      minTop + Math.random() * Math.max(0, maxTop - minTop);

    const naturalLeft = rect.left - pos.x;
    const naturalTop = rect.top - pos.y;

    setPos({
      x: targetLeft - naturalLeft,
      y: targetTop - naturalTop,
    });

    setDodges((n) => {
      const next = n + 1;
      setTease(DODGE_TEASES[Math.min(next - 1, DODGE_TEASES.length - 1)]!);
      return next;
    });
  }, [pos.x, pos.y]);

  const scale = Math.max(0, 1 - dodges * 0.12);
  const vanished = scale <= 0.08;
  const display =
    dodges >= 6 ? "…maybe?" : dodges >= 4 ? "Hmm" : label;

  if (vanished) {
    return (
      <motion.p
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="min-w-28 text-center text-sm italic text-rose-400"
      >
        No has left the chat 💨
      </motion.p>
    );
  }

  return (
    <motion.div
      animate={{ x: pos.x, y: pos.y, scale }}
      transition={{ type: "spring", stiffness: 420, damping: 22 }}
      className="relative z-20 inline-flex flex-col items-center"
    >
      <button
        ref={buttonRef}
        type="button"
        onMouseEnter={dodge}
        onFocus={dodge}
        onTouchStart={(e) => {
          e.preventDefault();
          dodge();
        }}
        className="min-w-28 rounded-2xl border border-rose-200/80 bg-white/90 px-8 py-3.5 text-base font-medium text-rose-400 shadow-sm backdrop-blur-sm"
        aria-label="No (it will run away)"
        style={{ opacity: Math.max(0.25, scale) }}
      >
        {display}
      </button>

      <AnimatePresence>
        {tease && (
          <motion.p
            key={tease + dodges}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none absolute top-full mt-1.5 w-max max-w-[180px] text-center text-xs text-rose-500/90"
          >
            {tease}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
