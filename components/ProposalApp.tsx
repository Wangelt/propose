"use client";

import { useState, useTransition } from "react";
import { AnimatePresence } from "framer-motion";
import { Landing } from "@/components/Landing";
import {
  PlanningWizard,
  type WizardData,
} from "@/components/wizard/PlanningWizard";
import { DateTicket } from "@/components/DateTicket";
import { saveDatePlan } from "@/app/actions";

type Phase = "ask" | "plan" | "done";

const INITIAL: WizardData = {
  selectedDate: "",
  selectedTime: "",
  foodChoice: "",
  activityChoice: "",
};

export function ProposalApp() {
  const [phase, setPhase] = useState<Phase>("ask");
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [data, setData] = useState<WizardData>(INITIAL);
  const [ticketId, setTicketId] = useState<string>();
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function patchData(patch: Partial<WizardData>) {
    setData((prev) => ({ ...prev, ...patch }));
  }

  function handleSubmit() {
    setError(null);
    startTransition(async () => {
      const result = await saveDatePlan(data);
      if (!result.success) {
        setError(result.error);
        return;
      }
      setTicketId(result.id);
      setPhase("done");
    });
  }

  return (
    <main className="relative h-[100dvh] max-h-[100dvh] overflow-x-hidden overflow-y-auto bg-[radial-gradient(ellipse_at_top,_#ffe4e9_0%,_#fff1f4_40%,_#fff8f0_100%)]">
      <AnimatePresence mode="wait">
        {phase === "ask" && (
          <Landing
            key="ask"
            onYes={() => {
              setPhase("plan");
              setStep(1);
            }}
          />
        )}
        {phase === "plan" && (
          <PlanningWizard
            key="plan"
            step={step}
            data={data}
            onChange={patchData}
            onStepChange={setStep}
            onBackToLanding={() => setPhase("ask")}
            onSubmit={handleSubmit}
            submitting={pending}
            error={error}
          />
        )}
        {phase === "done" && (
          <DateTicket key="done" plan={data} ticketId={ticketId} />
        )}
      </AnimatePresence>
    </main>
  );
}
