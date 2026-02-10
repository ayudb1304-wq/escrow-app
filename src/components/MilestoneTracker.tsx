"use client";

import { motion } from "framer-motion";
import type { MilestoneStatus } from "@prisma/client";
import {
  Lock,
  CheckCircle2,
  Clock,
  Eye,
  Circle,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatINR, statusConfig } from "@/lib/helpers";
import { cn } from "@/lib/utils";

// ─── Types ──────────────────────────────────────────────────────────────────

interface MilestoneItem {
  id: string;
  title: string;
  amount: number; // in paise
  status: MilestoneStatus;
}

interface MilestoneTrackerProps {
  milestones: MilestoneItem[];
}

// ─── Icon Mapping ───────────────────────────────────────────────────────────

const statusIcon: Record<MilestoneStatus, React.ElementType> = {
  FUNDED: Lock,
  RELEASED: CheckCircle2,
  IN_PROGRESS: Clock,
  IN_REVIEW: Eye,
  PENDING: Circle,
  DISPUTED: XCircle,
  CANCELLED: XCircle,
};

const iconBg: Record<MilestoneStatus, string> = {
  FUNDED: "bg-emerald-100 text-emerald-600 border-emerald-300",
  RELEASED: "bg-emerald-100 text-emerald-600 border-emerald-300",
  IN_PROGRESS: "bg-amber-100 text-amber-600 border-amber-300",
  IN_REVIEW: "bg-amber-100 text-amber-600 border-amber-300",
  PENDING: "bg-slate-100 text-slate-400 border-slate-200",
  DISPUTED: "bg-red-100 text-red-600 border-red-300",
  CANCELLED: "bg-slate-100 text-slate-400 border-slate-200",
};

// ─── Component ──────────────────────────────────────────────────────────────

export function MilestoneTracker({ milestones }: MilestoneTrackerProps) {
  // Calculate progress: how far down the line to fill
  const completedCount = milestones.filter(
    (m) => m.status === "RELEASED" || m.status === "FUNDED"
  ).length;
  const progress =
    milestones.length > 1
      ? completedCount / (milestones.length - 1) // proportion based on gaps
      : completedCount > 0
        ? 1
        : 0;

  return (
    <div className="relative py-2">
      {/* Background track line */}
      {milestones.length > 1 && (
        <div
          className="absolute left-[17px] top-6 w-[2px] bg-slate-200"
          style={{ height: `calc(100% - 48px)` }}
        />
      )}

      {/* Animated progress fill */}
      {milestones.length > 1 && (
        <motion.div
          className="absolute left-[17px] top-6 w-[2px] origin-top bg-emerald-500"
          style={{ height: `calc(100% - 48px)` }}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: Math.min(progress, 1) }}
          transition={{ type: "spring", stiffness: 50, damping: 15, delay: 0.2 }}
        />
      )}

      {/* Milestone steps */}
      <div className="relative space-y-6">
        {milestones.map((milestone, index) => {
          const Icon = statusIcon[milestone.status];
          const config = statusConfig[milestone.status];

          return (
            <motion.div
              key={milestone.id}
              className="flex items-start gap-4"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.08, duration: 0.3 }}
            >
              {/* Icon node */}
              <div
                className={cn(
                  "relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border",
                  iconBg[milestone.status]
                )}
              >
                <Icon className="h-4 w-4" />
              </div>

              {/* Details */}
              <div className="flex flex-1 items-start justify-between pt-1">
                <div className="space-y-1">
                  <p className="text-sm font-medium leading-none">
                    {milestone.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {formatINR(milestone.amount)}
                  </p>
                </div>

                <Badge
                  variant="outline"
                  className={cn("ml-2 shrink-0 text-[11px]", config.badgeClass)}
                >
                  {config.label}
                </Badge>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
