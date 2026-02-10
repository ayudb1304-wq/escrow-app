import type { MilestoneStatus } from "@prisma/client";

// ─── Currency Formatting ────────────────────────────────────────────────────

export function formatINR(paise: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(paise / 100);
}

// ─── Milestone Helpers ──────────────────────────────────────────────────────

const COMPLETED_STATUSES: MilestoneStatus[] = ["RELEASED"];
const ACTIVE_STATUSES: MilestoneStatus[] = ["FUNDED", "IN_PROGRESS", "IN_REVIEW"];

export function getCompletionPercentage(
  milestones: { status: MilestoneStatus }[]
): number {
  if (milestones.length === 0) return 0;
  const completed = milestones.filter((m) =>
    COMPLETED_STATUSES.includes(m.status)
  ).length;
  return Math.round((completed / milestones.length) * 100);
}

export function isActiveStatus(status: MilestoneStatus): boolean {
  return ACTIVE_STATUSES.includes(status);
}

// ─── Status Color Map ───────────────────────────────────────────────────────

export const statusConfig: Record<
  MilestoneStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  FUNDED: {
    label: "Funded",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dotClass: "bg-emerald-500",
  },
  RELEASED: {
    label: "Released",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dotClass: "bg-emerald-500",
  },
  IN_PROGRESS: {
    label: "In Progress",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
    dotClass: "bg-amber-500",
  },
  IN_REVIEW: {
    label: "In Review",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
    dotClass: "bg-amber-500",
  },
  PENDING: {
    label: "Pending",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
    dotClass: "bg-amber-500",
  },
  DISPUTED: {
    label: "Disputed",
    badgeClass: "bg-red-50 text-red-700 border-red-200",
    dotClass: "bg-red-500",
  },
  CANCELLED: {
    label: "Cancelled",
    badgeClass: "bg-slate-50 text-slate-600 border-slate-200",
    dotClass: "bg-slate-500",
  },
};
