"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ACTIVITY_OPTIONS,
  FOOD_OPTIONS,
  fortuneForId,
  type DatePlanInput,
} from "@/lib/constants";
import { ConfettiBurst } from "@/components/ConfettiBurst";
import { PetalField } from "@/components/PetalField";
import { downloadLoveToken } from "@/lib/loveToken";

type DateTicketProps = {
  plan: DatePlanInput;
  ticketId?: string;
};

function formatDate(isoDate: string) {
  try {
    return new Date(`${isoDate}T12:00:00`).toLocaleDateString(undefined, {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return isoDate;
  }
}

function formatTime(time: string) {
  try {
    const [h, m] = time.split(":").map(Number);
    const d = new Date();
    d.setHours(h, m, 0, 0);
    return d.toLocaleTimeString(undefined, {
      hour: "numeric",
      minute: "2-digit",
    });
  } catch {
    return time;
  }
}

function daysUntil(isoDate: string) {
  const target = new Date(`${isoDate}T12:00:00`);
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const end = new Date(target.getFullYear(), target.getMonth(), target.getDate());
  return Math.round((end.getTime() - start.getTime()) / 86400000);
}

export function DateTicket({ plan, ticketId }: DateTicketProps) {
  const [flipped, setFlipped] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const autoStarted = useRef(false);
  const food = FOOD_OPTIONS.find((f) => f.id === plan.foodChoice);
  const activity = ACTIVITY_OPTIONS.find((a) => a.id === plan.activityChoice);
  const code = (ticketId ?? "DATE").slice(-8).toUpperCase();
  const days = daysUntil(plan.selectedDate);
  const fortune = useMemo(() => fortuneForId(ticketId), [ticketId]);

  const countdown =
    days === 0
      ? "It's today — deep breaths."
      : days === 1
        ? "Tomorrow. Don't forget to look cute."
        : days > 1
          ? `${days} days until butterflies.`
          : "Time travel detected. Still a yes.";

  function handleDownload() {
    downloadLoveToken(plan, ticketId);
    setDownloaded(true);
  }

  // Auto-gift the love token shortly after the ticket appears
  useEffect(() => {
    if (autoStarted.current) return;
    autoStarted.current = true;
    const t = window.setTimeout(() => {
      handleDownload();
    }, 1600);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.section
      key="ticket"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 220, damping: 22 }}
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center px-6 py-16"
    >
      <PetalField count={12} />
      <ConfettiBurst />

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="relative z-10 mb-8 text-center"
      >
        <p className="text-sm uppercase tracking-[0.35em] text-rose-400">
          sealed with a kiss
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl text-rose-950">
          It&apos;s a date! 🎉
        </h2>
        <p className="mt-2 text-rose-800/70">{countdown}</p>
      </motion.div>

      <div className="relative z-10 w-full max-w-md [perspective:1200px]">
        <motion.button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 16 }}
          className="relative w-full cursor-pointer text-left [transform-style:preserve-3d]"
          aria-label="Flip ticket for a fortune"
        >
          <div className="rounded-3xl bg-gradient-to-br from-rose-500 via-rose-400 to-pink-400 p-[1px] shadow-2xl shadow-rose-300/50 [backface-visibility:hidden]">
            <div className="rounded-[1.4rem] bg-[#fff7f9]">
              <div className="border-b border-dashed border-rose-200 px-6 pb-5 pt-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-400">
                      Date Ticket
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-display)] text-2xl text-rose-950">
                      Admission: Forever
                    </p>
                  </div>
                  <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-600">
                    #{code}
                  </span>
                </div>
              </div>

              <div className="space-y-4 px-6 py-6">
                <TicketRow label="When" value={formatDate(plan.selectedDate)} />
                <TicketRow label="Time" value={formatTime(plan.selectedTime)} />
                <TicketRow
                  label="Food"
                  value={`${food?.emoji ?? "🍽️"} ${food?.label ?? plan.foodChoice}`}
                />
                <TicketRow
                  label="Activity"
                  value={`${activity?.emoji ?? "✨"} ${activity?.label ?? plan.activityChoice}`}
                />
              </div>

              <div className="relative border-t border-dashed border-rose-200 px-6 py-5">
                <div className="absolute -left-3 top-0 h-6 w-6 -translate-y-1/2 rounded-full bg-[#fff1f4]" />
                <div className="absolute -right-3 top-0 h-6 w-6 -translate-y-1/2 rounded-full bg-[#fff1f4]" />
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-rose-400">
                      Tap to flip
                    </p>
                    <p className="mt-1 text-sm text-rose-800/80">
                      Valid for one unforgettable night out.
                    </p>
                  </div>
                  <div
                    className="h-12 w-28 shrink-0 bg-[repeating-linear-gradient(90deg,#be123c_0,#be123c_2px,transparent_2px,transparent_5px)] opacity-80"
                    aria-hidden
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-rose-600 to-pink-500 p-[1px] shadow-2xl [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <div className="flex h-full flex-col justify-between rounded-[1.4rem] bg-[#fff0f4] px-7 py-8">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-rose-400">
                  Love fortune
                </p>
                <p className="mt-4 font-[family-name:var(--font-display)] text-2xl leading-snug text-rose-950">
                  {fortune}
                </p>
              </div>
              <p className="text-sm text-rose-700/70">
                Tap again to flip back · Keep your love token 💌
              </p>
            </div>
          </div>
        </motion.button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="relative z-10 mt-8 flex w-full max-w-md flex-col items-center gap-3"
      >
        <p className="text-center text-sm text-rose-700/70">
          {downloaded
            ? "Your love token is downloading — keep it somewhere soft."
            : "A little token of love is on its way…"}
        </p>
        <button
          type="button"
          onClick={handleDownload}
          className="rounded-full bg-rose-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-rose-300/50 transition hover:bg-rose-600"
        >
          {downloaded ? "Download again 💕" : "Download your love token 💕"}
        </button>
        <p className="max-w-sm text-center text-xs text-rose-400">
          Saves as a pretty image file (SVG) with your date details — open it
          anytime.
        </p>
      </motion.div>
    </motion.section>
  );
}

function TicketRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <span className="text-xs uppercase tracking-wider text-rose-400">{label}</span>
      <span className="text-right font-medium text-rose-950">{value}</span>
    </div>
  );
}
