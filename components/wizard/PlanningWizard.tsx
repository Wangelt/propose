"use client";

import { AnimatePresence, motion } from "framer-motion";
import { DateTimeStep } from "@/components/wizard/DateTimeStep";
import { FoodStep } from "@/components/wizard/FoodStep";
import { ActivityStep } from "@/components/wizard/ActivityStep";
import { PetalField } from "@/components/PetalField";

export type WizardData = {
  selectedDate: string;
  selectedTime: string;
  foodChoice: string;
  activityChoice: string;
};

type PlanningWizardProps = {
  step: 1 | 2 | 3;
  data: WizardData;
  onChange: (patch: Partial<WizardData>) => void;
  onStepChange: (step: 1 | 2 | 3) => void;
  onBackToLanding: () => void;
  onSubmit: () => void;
  submitting?: boolean;
  error?: string | null;
};

const CHAPTERS = [
  { n: 1, heart: "💗", title: "when" },
  { n: 2, heart: "🍷", title: "feast" },
  { n: 3, heart: "🌙", title: "us" },
] as const;

export function PlanningWizard({
  step,
  data,
  onChange,
  onStepChange,
  onBackToLanding,
  onSubmit,
  submitting,
  error,
}: PlanningWizardProps) {
  return (
    <motion.section
      key="wizard"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.4 }}
      className="relative flex min-h-[100dvh] w-full flex-col items-center px-6 py-12"
    >
      <PetalField count={10} />

      <div className="relative z-10 mb-10 flex items-center gap-3 sm:gap-5">
        {CHAPTERS.map((c) => {
          const active = c.n === step;
          const done = c.n < step;
          return (
            <div key={c.n} className="flex flex-col items-center gap-1.5">
              <motion.div
                animate={{ scale: active ? 1.15 : 1 }}
                className={`flex h-11 w-11 items-center justify-center rounded-full text-lg transition ${
                  active || done
                    ? "bg-rose-400/90 text-white shadow-lg shadow-rose-300/40"
                    : "bg-white/60 text-rose-300"
                }`}
              >
                {c.heart}
              </motion.div>
              <span
                className={`font-[family-name:var(--font-display)] text-sm italic ${
                  active ? "text-rose-600" : "text-rose-300"
                }`}
              >
                {c.title}
              </span>
            </div>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35 }}
          className="relative z-10 w-full"
        >
          {step === 1 && (
            <DateTimeStep
              date={data.selectedDate}
              time={data.selectedTime}
              onDateChange={(v) => onChange({ selectedDate: v })}
              onTimeChange={(v) => onChange({ selectedTime: v })}
              onNext={() => onStepChange(2)}
              onBack={onBackToLanding}
            />
          )}
          {step === 2 && (
            <FoodStep
              value={data.foodChoice}
              onChange={(v) => onChange({ foodChoice: v })}
              onNext={() => onStepChange(3)}
              onBack={() => onStepChange(1)}
            />
          )}
          {step === 3 && (
            <ActivityStep
              value={data.activityChoice}
              selectedTime={data.selectedTime}
              onChange={(v) => onChange({ activityChoice: v })}
              onNext={onSubmit}
              onBack={() => onStepChange(2)}
              submitting={submitting}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {error && (
        <p className="relative z-10 mt-6 text-center text-sm text-rose-600" role="alert">
          {error}
        </p>
      )}
    </motion.section>
  );
}
