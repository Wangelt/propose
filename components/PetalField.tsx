"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

const EMOJIS = ["🌸", "💕", "✨", "🌹", "💗", "🎀", "🍀"];

type PetalFieldProps = {
  count?: number;
};

export function PetalField({ count = 18 }: PetalFieldProps) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        emoji: EMOJIS[i % EMOJIS.length]!,
        left: `${(i * 17) % 100}%`,
        delay: (i % 9) * 0.55,
        duration: 10 + (i % 6) * 1.4,
        size: 14 + (i % 5) * 4,
        drift: (i % 2 === 0 ? 1 : -1) * (20 + (i % 4) * 12),
      })),
    [count],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {petals.map((p) => (
        <motion.span
          key={p.id}
          className="absolute top-[-10%] select-none opacity-50"
          style={{ left: p.left, fontSize: p.size }}
          animate={{
            y: ["0vh", "110vh"],
            x: [0, p.drift, 0],
            rotate: [0, 180, 360],
            opacity: [0, 0.7, 0.55, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {p.emoji}
        </motion.span>
      ))}
    </div>
  );
}
