"use client";

import { useState, useTransition } from "react";
import { motion } from "framer-motion";
import { unlockInbox } from "@/app/actions";
import {
  ACTIVITY_OPTIONS,
  FOOD_OPTIONS,
} from "@/lib/constants";

type PlanRow = {
  id: string;
  selectedDate: string;
  selectedTime: string;
  foodChoice: string;
  activityChoice: string;
  createdAt: string;
};

export default function InboxPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [plans, setPlans] = useState<PlanRow[] | null>(null);
  const [pending, startTransition] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      const result = await unlockInbox(password);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setPlans(result.plans);
    });
  }

  return (
    <main className="min-h-[100dvh] bg-[radial-gradient(ellipse_at_top,_#ffe4e9_0%,_#fffafb_70%)] px-6 py-16">
      <div className="mx-auto max-w-2xl">
        <p className="text-sm uppercase tracking-[0.3em] text-rose-400">
          boyfriend HQ
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl text-rose-950">
          Date inbox
        </h1>
        <p className="mt-2 text-rose-800/70">
          Private view of every yes she submitted.
        </p>

        {!plans && (
          <form
            onSubmit={submit}
            className="mt-10 space-y-4 rounded-3xl border border-rose-100 bg-white/80 p-6 shadow-sm"
          >
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-rose-800">
                Password
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Default: iloveyou"
                className="w-full rounded-2xl border border-rose-200 bg-rose-50/50 px-4 py-3 outline-none ring-rose-300 focus:ring-2"
              />
            </label>
            <button
              type="submit"
              disabled={pending || !password}
              className="rounded-2xl bg-rose-500 px-6 py-3 font-semibold text-white disabled:opacity-40"
            >
              {pending ? "Opening…" : "Open inbox"}
            </button>
            {error && <p className="text-sm text-rose-600">{error}</p>}
          </form>
        )}

        {plans && (
          <div className="mt-10 space-y-4">
            {plans.length === 0 && (
              <p className="text-rose-700/70">No submissions yet. Patience, king.</p>
            )}
            {plans.map((plan, i) => {
              const food = FOOD_OPTIONS.find((f) => f.id === plan.foodChoice);
              const activity = ACTIVITY_OPTIONS.find(
                (a) => a.id === plan.activityChoice,
              );
              return (
                <motion.article
                  key={plan.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="rounded-3xl border border-rose-100 bg-white/90 p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-[family-name:var(--font-display)] text-xl text-rose-950">
                      {plan.selectedDate} · {plan.selectedTime}
                    </h2>
                    <span className="text-xs text-rose-400">
                      #{plan.id.slice(-6).toUpperCase()}
                    </span>
                  </div>
                  <p className="mt-3 text-rose-800">
                    {food?.emoji} {food?.label ?? plan.foodChoice}
                    <span className="mx-2 text-rose-300">→</span>
                    {activity?.emoji} {activity?.label ?? plan.activityChoice}
                  </p>
                  <p className="mt-2 text-xs text-rose-400">
                    Submitted {new Date(plan.createdAt).toLocaleString()}
                  </p>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
