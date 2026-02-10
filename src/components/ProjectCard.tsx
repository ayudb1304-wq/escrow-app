"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { MilestoneStatus } from "@prisma/client";
import { ChevronDown, Wallet, CheckCircle2, User } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MilestoneTracker } from "@/components/MilestoneTracker";
import { formatINR, getCompletionPercentage, statusConfig } from "@/lib/helpers";
import { cn } from "@/lib/utils";

// ─── Types ──────────────────────────────────────────────────────────────────

interface Milestone {
  id: string;
  title: string;
  amount: number;
  status: MilestoneStatus;
}

interface ProjectCardProps {
  id: string;
  title: string;
  description: string | null;
  totalBudget: number;
  clientName: string;
  clientAvatar: string; // initials
  freelancerName: string;
  milestones: Milestone[];
}

// ─── Component ──────────────────────────────────────────────────────────────

export function ProjectCard({
  title,
  description,
  totalBudget,
  clientName,
  clientAvatar,
  freelancerName,
  milestones,
}: ProjectCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  const completion = getCompletionPercentage(milestones);

  // Determine CTA based on milestone statuses
  const hasPending = milestones.some((m) => m.status === "PENDING");
  const hasInReview = milestones.some((m) => m.status === "IN_REVIEW");

  // Overall project status badge
  const allReleased = milestones.every((m) => m.status === "RELEASED");
  const projectStatus: MilestoneStatus = allReleased
    ? "RELEASED"
    : milestones.some((m) => m.status === "IN_PROGRESS" || m.status === "FUNDED")
      ? "IN_PROGRESS"
      : "PENDING";

  const projectConfig = statusConfig[projectStatus];

  return (
    <Card className="flex flex-col overflow-hidden transition-shadow hover:shadow-md">
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1.5">
            <CardTitle className="text-lg">{title}</CardTitle>
            <CardDescription className="line-clamp-2 text-xs">
              {description || "No description provided"}
            </CardDescription>
          </div>
          <Badge
            variant="outline"
            className={cn("shrink-0 text-[11px]", projectConfig.badgeClass)}
          >
            {projectConfig.label}
          </Badge>
        </div>

        {/* Client & Freelancer */}
        <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Avatar size="sm">
              <AvatarFallback className="text-[10px] font-medium">
                {clientAvatar}
              </AvatarFallback>
            </Avatar>
            <span>{clientName}</span>
          </div>
          <span className="text-slate-300">→</span>
          <div className="flex items-center gap-1.5">
            <User className="h-3.5 w-3.5 text-muted-foreground" />
            <span>{freelancerName}</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Budget & Progress */}
        <div className="space-y-3">
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Total Budget
            </span>
            <span className="text-lg font-semibold tabular-nums">
              {formatINR(totalBudget)}
            </span>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Milestone Progress</span>
              <span className="font-medium">{completion}%</span>
            </div>
            <Progress value={completion} className="h-1.5" />
          </div>
        </div>

        {/* Milestone badges row */}
        <div className="flex flex-wrap gap-1.5">
          {milestones.map((ms) => {
            const cfg = statusConfig[ms.status];
            return (
              <Badge
                key={ms.id}
                variant="outline"
                className={cn("text-[10px]", cfg.badgeClass)}
              >
                {cfg.label}
              </Badge>
            );
          })}
        </div>

        {/* Collapsible details */}
        <div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex w-full items-center justify-between rounded-md px-1 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <span>{isOpen ? "Hide Details" : "View Details"}</span>
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown className="h-4 w-4" />
            </motion.div>
          </button>

          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="border-t pt-4">
                  <MilestoneTracker milestones={milestones} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </CardContent>

      {/* CTA Footer */}
      <CardFooter className="mt-auto border-t pt-4">
        <div className="flex w-full gap-2">
          {hasPending && (
            <Button
              className="flex-1 bg-emerald-600 text-white hover:bg-emerald-700"
              size="sm"
            >
              <Wallet className="mr-1.5 h-3.5 w-3.5" />
              Deposit Funds
            </Button>
          )}
          {hasInReview && (
            <Button variant="outline" className="flex-1" size="sm">
              <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" />
              Approve & Release
            </Button>
          )}
          {!hasPending && !hasInReview && (
            <div className="flex w-full items-center justify-center py-1 text-xs text-muted-foreground">
              <CheckCircle2 className="mr-1.5 h-3.5 w-3.5 text-emerald-500" />
              All milestones completed
            </div>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
