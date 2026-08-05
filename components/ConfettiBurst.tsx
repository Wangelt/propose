"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

const PIECES = ["💖", "💕", "✨", "🌸", "💗", "⭐", "🎀", "🥰"];
const BIRTHDAY_PIECES = [
  "🎂",
  "🎉",
  "🎊",
  "🎈",
  "🥳",
  "💖",
  "✨",
  "🎁",
  "🧁",
  "🌟",
  "💕",
  "🎀",
  "💛",
  "🧡",
];

type ConfettiBurstProps = {
  active?: boolean;
  intensity?: "normal" | "huge";
  variant?: "love" | "birthday";
  burstKey?: string | number;
};

type Bit = {
  id: string;
  emoji: string;
  originX: number;
  originY: number;
  driftX: number;
  driftY: number;
  rotate: number;
  delay: number;
  duration: number;
  size: number;
};

export function ConfettiBurst({
  active = true,
  intensity = "normal",
  variant = "love",
  burstKey = "burst",
}: ConfettiBurstProps) {
  const pool = variant === "birthday" ? BIRTHDAY_PIECES : PIECES;
  const waveCount = intensity === "huge" ? 5 : 1;
  const perWave = intensity === "huge" ? 55 : 36;

  const bits = useMemo(() => {
    const all: Bit[] = [];
    // Multiple burst origins across the full screen
    const origins =
      intensity === "huge"
        ? [
            { x: 10, y: 12 },
            { x: 50, y: 8 },
            { x: 90, y: 14 },
            { x: 25, y: 35 },
            { x: 75, y: 32 },
            { x: 50, y: 45 },
            { x: 15, y: 60 },
            { x: 85, y: 58 },
          ]
        : [{ x: 50, y: 38 }];

    for (let wave = 0; wave < waveCount; wave++) {
      for (let i = 0; i < perWave; i++) {
        const origin = origins[i % origins.length]!;
        all.push({
          id: `${burstKey}-w${wave}-${i}`,
          emoji: pool[(i + wave * 3) % pool.length]!,
          originX: origin.x + ((i * 7) % 9) - 4,
          originY: origin.y + ((i * 5) % 7) - 3,
          driftX: ((i * 17 + wave * 23) % 70) - 35,
          driftY: 25 + ((i * 11) % 55),
          rotate: (i * 41 + wave * 60) % 360,
          delay: wave * 0.35 + (i % 18) * 0.035,
          duration: 2.2 + (i % 7) * 0.25,
          size: intensity === "huge" ? 1.2 + (i % 5) * 0.4 : 1,
        });
      }
    }
    return all;
  }, [burstKey, intensity, pool, perWave, waveCount]);

  if (!active) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[80] h-[100dvh] w-screen overflow-hidden"
      aria-hidden
    >
      {bits.map((b) => (
        <motion.span
          key={b.id}
          className="absolute origin-center will-change-transform"
          style={{
            left: `${b.originX}vw`,
            top: `${b.originY}vh`,
            fontSize: `${b.size * 1.4}rem`,
          }}
          initial={{ opacity: 0, scale: 0.15, x: 0, y: 0, rotate: 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
            scale: [0.15, 1.35, 1.1, 0.85],
            x: [`0vw`, `${b.driftX * 0.4}vw`, `${b.driftX}vw`],
            y: [`0vh`, `${b.driftY * 0.45}vh`, `${b.driftY}vh`],
            rotate: [0, b.rotate, b.rotate + 180],
          }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            ease: "easeOut",
          }}
        >
          {b.emoji}
        </motion.span>
      ))}
    </div>
  );
}
