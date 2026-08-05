"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ConfettiBurst } from "@/components/ConfettiBurst";

type DateTimeStepProps = {
  date: string;
  time: string;
  onDateChange: (v: string) => void;
  onTimeChange: (v: string) => void;
  onNext: () => void;
  onBack: () => void;
};

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const TIME_OPTIONS = [
  { label: "My favorite — 1:00 PM 💕", value: "13:00", featured: true },
  { label: "Brunch soft 🥞", value: "11:00", featured: false },
  { label: "Golden hour 🌅", value: "17:30", featured: false },
  { label: "Candlelit dinner 🕯️", value: "19:00", featured: false },
  { label: "Moonlit stroll 🌙", value: "20:30", featured: false },
  { label: "Late & dreamy ✨", value: "21:30", featured: false },
] as const;

function toISODate(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function addDays(n: number) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + n);
  return toISODate(d);
}

function nextBirthdaySept15() {
  const now = new Date();
  now.setHours(12, 0, 0, 0);
  let year = now.getFullYear();
  const birthday = new Date(year, 8, 15, 12, 0, 0, 0); // month 8 = September
  if (birthday < now) year += 1;
  return toISODate(new Date(year, 8, 15, 12, 0, 0, 0));
}

function nextWeekend() {
  const d = new Date();
  const day = d.getDay();
  const toSat = (6 - day + 7) % 7 || 7;
  return { saturday: addDays(toSat), sunday: addDays(toSat + 1) };
}

function formatPrettyDate(iso: string) {
  if (!iso) return "Pick a day…";
  const d = new Date(`${iso}T12:00:00`);
  return d.toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

function formatPrettyTime(t: string) {
  if (!t) return "Pick a time…";
  const [h, m] = t.split(":").map(Number);
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return d.toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });
}

function monthMatrix(year: number, month: number) {
  const first = new Date(year, month, 1);
  const startPad = first.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: Array<{ day: number; iso: string } | null> = [];
  for (let i = 0; i < startPad; i++) cells.push(null);
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push({ day, iso: toISODate(new Date(year, month, day, 12)) });
  }
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export function DateTimeStep({
  date,
  time,
  onDateChange,
  onTimeChange,
  onNext,
  onBack,
}: DateTimeStepProps) {
  const today = toISODate(new Date());
  const birthday = nextBirthdaySept15();
  const weekend = nextWeekend();
  const canContinue = Boolean(date && time);

  const [dateOpen, setDateOpen] = useState(false);
  const [timeOpen, setTimeOpen] = useState(false);
  const [bursts, setBursts] = useState<number[]>([]);
  const [showBdayBanner, setShowBdayBanner] = useState(false);
  const [view, setView] = useState(() => {
    const base = date ? new Date(`${date}T12:00:00`) : new Date();
    return { year: base.getFullYear(), month: base.getMonth() };
  });

  const dateRef = useRef<HTMLDivElement>(null);
  const timeRef = useRef<HTMLDivElement>(null);
  const hoverArmed = useRef(true);
  const burstSeq = useRef(0);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      const t = e.target as Node;
      if (dateRef.current && !dateRef.current.contains(t)) setDateOpen(false);
      if (timeRef.current && !timeRef.current.contains(t)) setTimeOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const cells = useMemo(
    () => monthMatrix(view.year, view.month),
    [view.year, view.month],
  );

  const monthLabel = new Date(view.year, view.month, 1).toLocaleDateString(
    undefined,
    { month: "long", year: "numeric" },
  );

  const quickDates = [
    { label: "Tonight ✨", value: today },
    { label: "Tomorrow 💗", value: addDays(1) },
    { label: "Your birthday 🎂", value: birthday, special: true },
    { label: "This Saturday", value: weekend.saturday },
    { label: "This Sunday", value: weekend.sunday },
  ];

  function shiftMonth(delta: number) {
    setView((v) => {
      const d = new Date(v.year, v.month + delta, 1);
      return { year: d.getFullYear(), month: d.getMonth() };
    });
  }

  function spawnBurst() {
    burstSeq.current += 1;
    const id = burstSeq.current;
    setBursts((prev) => [...prev, id]);
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b !== id));
    }, 4200);
  }

  function onBirthdayEnter() {
    if (!hoverArmed.current) return;
    hoverArmed.current = false;

    spawnBurst();
    window.setTimeout(spawnBurst, 280);
    window.setTimeout(spawnBurst, 560);
    window.setTimeout(spawnBurst, 900);

    // After confetti fills the screen, reveal the romantic message
    window.setTimeout(() => {
      setShowBdayBanner(true);
      window.setTimeout(() => setShowBdayBanner(false), 5500);
    }, 1100);

    window.setTimeout(() => {
      hoverArmed.current = true;
    }, 7500);
  }

  function onBirthdayLeave() {
    // keep banner timed — don't dismiss on mouse leave
  }

  function pickDate(iso: string) {
    if (iso < today) return;
    onDateChange(iso);
    setDateOpen(false);
  }

  function pickTime(value: string) {
    onTimeChange(value);
    setTimeOpen(false);
  }

  return (
    <div className="mx-auto w-full max-w-lg">
      {bursts.map((id) => (
        <ConfettiBurst
          key={id}
          active
          intensity="huge"
          variant="birthday"
          burstKey={id}
        />
      ))}

      <AnimatePresence>
        {showBdayBanner && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center px-6"
          >
            <div className="absolute inset-0 bg-rose-950/35 backdrop-blur-[2px]" />
            <motion.div
              initial={{ opacity: 0, scale: 0.82, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -10 }}
              transition={{ type: "spring", stiffness: 160, damping: 16 }}
              className="relative max-w-xl text-center"
            >
              <motion.p
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 1.6, repeat: Infinity }}
                className="text-5xl sm:text-6xl"
              >
                🎂💕
              </motion.p>
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-4xl leading-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.35)] sm:text-6xl">
                Happy birthday
                <br />
                <span className="italic text-rose-100">in advance, my love</span>
              </h3>
              <p className="mt-5 font-[family-name:var(--font-display)] text-lg italic text-rose-50/90 sm:text-xl">
                Another year of you — and I already can&apos;t wait to celebrate every second of it.
              </p>
              <p className="mt-3 text-sm tracking-[0.25em] uppercase text-rose-200/80">
                September 15 · forever yours
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="mb-8 text-center">
        <p className="font-[family-name:var(--font-display)] text-lg italic text-rose-400">
          chapter one
        </p>
        <h2 className="mt-1 font-[family-name:var(--font-display)] text-3xl leading-snug text-rose-950 sm:text-4xl">
          When should I steal you away?
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-rose-800/65">
          Hint: Sept 15 is my birthday… and 1PM is my favorite hour.
        </p>
      </header>

      <div className="space-y-6 rounded-[2rem] bg-gradient-to-b from-white/90 to-rose-50/60 px-6 py-7 shadow-[0_20px_60px_-30px_rgba(244,63,94,0.35)] ring-1 ring-rose-100/80">
        <div>
          <p className="mb-3 font-[family-name:var(--font-display)] text-lg italic text-rose-500">
            a soft suggestion…
          </p>
          <div className="flex flex-wrap gap-2">
            {quickDates.map((q) => (
              <button
                key={q.label}
                type="button"
                onClick={() => onDateChange(q.value)}
                onMouseEnter={q.special ? onBirthdayEnter : undefined}
                onMouseLeave={q.special ? onBirthdayLeave : undefined}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  date === q.value
                    ? q.special
                      ? "bg-amber-400 text-white shadow-md shadow-amber-200"
                      : "bg-rose-400 text-white shadow-md shadow-rose-200"
                    : q.special
                      ? "bg-amber-50 text-amber-700 ring-1 ring-amber-200 hover:bg-amber-100"
                      : "bg-white/80 text-rose-600 ring-1 ring-rose-100 hover:bg-rose-50"
                }`}
              >
                {q.label}
              </button>
            ))}
          </div>
        </div>

        {/* Custom date popover */}
        <div ref={dateRef} className="relative">
          <p className="mb-2 font-[family-name:var(--font-display)] italic text-rose-500">
            open our little calendar
          </p>
          <button
            type="button"
            onClick={() => {
              setDateOpen((o) => !o);
              setTimeOpen(false);
            }}
            className="flex w-full items-center justify-between rounded-2xl bg-white/95 px-4 py-3.5 text-left shadow-inner ring-1 ring-rose-100 transition hover:ring-rose-200"
          >
            <span className="font-[family-name:var(--font-display)] text-lg text-rose-950">
              {formatPrettyDate(date)}
            </span>
            <span className="text-rose-300">{dateOpen ? "✕" : "📅"}</span>
          </button>

          <AnimatePresence>
            {dateOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.2 }}
                className="absolute left-0 right-0 z-40 mt-2 overflow-hidden rounded-3xl bg-[#fff7f9] p-4 shadow-2xl shadow-rose-200/60 ring-1 ring-rose-100"
              >
                <div className="mb-3 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => shiftMonth(-1)}
                    className="rounded-full px-3 py-1 text-rose-400 hover:bg-rose-50"
                  >
                    ‹
                  </button>
                  <p className="font-[family-name:var(--font-display)] text-lg text-rose-900">
                    {monthLabel}
                  </p>
                  <button
                    type="button"
                    onClick={() => shiftMonth(1)}
                    className="rounded-full px-3 py-1 text-rose-400 hover:bg-rose-50"
                  >
                    ›
                  </button>
                </div>

                <div className="mb-1 grid grid-cols-7 gap-1 text-center text-[11px] uppercase tracking-wide text-rose-300">
                  {WEEKDAYS.map((d) => (
                    <span key={d}>{d}</span>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1">
                  {cells.map((cell, i) => {
                    if (!cell) return <span key={`e-${i}`} />;
                    const disabled = cell.iso < today;
                    const selected = cell.iso === date;
                    const isBday = cell.iso === birthday;
                    return (
                      <button
                        key={cell.iso}
                        type="button"
                        disabled={disabled}
                        onClick={() => pickDate(cell.iso)}
                        onMouseEnter={isBday ? onBirthdayEnter : undefined}
                        onMouseLeave={isBday ? onBirthdayLeave : undefined}
                        onFocus={isBday ? onBirthdayEnter : undefined}
                        onBlur={isBday ? onBirthdayLeave : undefined}
                        className={`relative aspect-square rounded-xl text-sm transition ${
                          selected
                            ? "bg-rose-400 font-semibold text-white shadow-md"
                            : isBday
                              ? "bg-amber-100 font-semibold text-amber-800 ring-1 ring-amber-300 hover:scale-110 hover:bg-amber-200"
                              : disabled
                                ? "cursor-not-allowed text-rose-200"
                                : "text-rose-800 hover:bg-rose-100"
                        }`}
                      >
                        {cell.day}
                        {isBday && (
                          <span className="absolute -right-0.5 -top-0.5 text-[9px]">
                            🎂
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => pickDate(birthday)}
                  onMouseEnter={onBirthdayEnter}
                  onMouseLeave={onBirthdayLeave}
                  className="mt-3 w-full rounded-2xl bg-gradient-to-r from-amber-200/80 to-rose-200/80 px-3 py-2.5 text-sm text-rose-900"
                >
                  Jump to your birthday — Sept 15 🎂
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Custom time popover */}
        <div ref={timeRef} className="relative">
          <p className="mb-2 font-[family-name:var(--font-display)] italic text-rose-500">
            under which sky?
          </p>
          <button
            type="button"
            onClick={() => {
              setTimeOpen((o) => !o);
              setDateOpen(false);
            }}
            className="flex w-full items-center justify-between rounded-2xl bg-white/95 px-4 py-3.5 text-left shadow-inner ring-1 ring-rose-100 transition hover:ring-rose-200"
          >
            <span className="font-[family-name:var(--font-display)] text-lg text-rose-950">
              {time === "13:00"
                ? "1:00 PM — my favorite 💕"
                : formatPrettyTime(time)}
            </span>
            <span className="text-rose-300">{timeOpen ? "✕" : "🕰️"}</span>
          </button>

          <AnimatePresence>
            {timeOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.2 }}
                className="absolute left-0 right-0 z-40 mt-2 space-y-2 overflow-hidden rounded-3xl bg-[#fff7f9] p-3 shadow-2xl shadow-rose-200/60 ring-1 ring-rose-100"
              >
                {TIME_OPTIONS.map((slot) => {
                  const selected = time === slot.value;
                  return (
                    <button
                      key={slot.value}
                      type="button"
                      onClick={() => pickTime(slot.value)}
                      className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm transition ${
                        selected
                          ? slot.featured
                            ? "bg-rose-400 text-white shadow-md"
                            : "bg-rose-400 text-white shadow-md"
                          : slot.featured
                            ? "bg-gradient-to-r from-rose-100 to-amber-50 text-rose-800 ring-1 ring-rose-200"
                            : "bg-white/80 text-rose-700 ring-1 ring-rose-100 hover:bg-rose-50"
                      }`}
                    >
                      <span>{slot.label}</span>
                      {slot.featured && !selected && (
                        <span className="text-xs text-rose-400">pick me</span>
                      )}
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {date === birthday && time === "13:00" && (
          <motion.p
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center font-[family-name:var(--font-display)] text-base italic text-rose-500"
          >
            Birthday + 1PM… you already know me so well 🥹💕
          </motion.p>
        )}
      </div>

      <div className="mt-10 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="rounded-full px-5 py-3 font-[family-name:var(--font-display)] italic text-rose-500 hover:bg-rose-50"
        >
          ← wait, one more kiss
        </button>
        <button
          type="button"
          disabled={!canContinue}
          onClick={onNext}
          className="rounded-full bg-rose-400 px-8 py-3.5 font-medium text-white shadow-lg shadow-rose-300/50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Take my hand →
        </button>
      </div>
    </div>
  );
}
