"use server";

import { prisma } from "@/lib/prisma";
import type { DatePlanInput } from "@/lib/constants";

export type SaveDatePlanResult =
  | { success: true; id: string }
  | { success: false; error: string };

export async function saveDatePlan(
  data: DatePlanInput,
): Promise<SaveDatePlanResult> {
  try {
    if (
      !data.selectedDate?.trim() ||
      !data.selectedTime?.trim() ||
      !data.foodChoice?.trim() ||
      !data.activityChoice?.trim()
    ) {
      return { success: false, error: "Please complete every step first." };
    }

    const plan = await prisma.datePlan.create({
      data: {
        selectedDate: data.selectedDate.trim(),
        selectedTime: data.selectedTime.trim(),
        foodChoice: data.foodChoice.trim(),
        activityChoice: data.activityChoice.trim(),
      },
    });

    return { success: true, id: plan.id };
  } catch (error) {
    console.error("Failed to save date plan:", error);
    return {
      success: false,
      error: "Something went wrong saving your date. Try again?",
    };
  }
}

export async function unlockInbox(password: string) {
  const secret = process.env.INBOX_PASSWORD ?? "iloveyou";
  if (password.trim() !== secret) {
    return { ok: false as const, error: "Wrong password. Try again, Romeo." };
  }

  const plans = await prisma.datePlan.findMany({
    orderBy: { createdAt: "desc" },
  });

  return {
    ok: true as const,
    plans: plans.map((p) => ({
      ...p,
      createdAt: p.createdAt.toISOString(),
    })),
  };
}
