"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type TypewriterProps = {
  lines: readonly string[];
  className?: string;
};

export function Typewriter({ lines, className }: TypewriterProps) {
  const [lineIndex, setLineIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = lines[lineIndex] ?? "";
    const speed = deleting ? 28 : 42;

    if (!deleting && text === full) {
      const hold = setTimeout(() => setDeleting(true), 1800);
      return () => clearTimeout(hold);
    }

    if (deleting && text === "") {
      setDeleting(false);
      setLineIndex((i) => (i + 1) % lines.length);
      return;
    }

    const tick = setTimeout(() => {
      setText((prev) =>
        deleting ? full.slice(0, prev.length - 1) : full.slice(0, prev.length + 1),
      );
    }, speed);

    return () => clearTimeout(tick);
  }, [text, deleting, lineIndex, lines]);

  return (
    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={className}
    >
      {text}
      <span className="ml-0.5 inline-block h-[1em] w-[2px] animate-pulse bg-rose-400 align-middle" />
    </motion.p>
  );
}
