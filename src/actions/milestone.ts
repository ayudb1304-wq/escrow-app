"use server";

import { z } from "zod/v4";
import { prisma } from "@/lib/prisma";

const createMilestoneSchema = z.object({
  title: z.string().min(1, "Title is required"),
  amount: z.number().positive("Amount must be a positive number"), // in INR
  projectId: z.uuid("Invalid project ID"),
});

export async function createMilestone(input: {
  title: string;
  amount: number;
  projectId: string;
}) {
  const validated = createMilestoneSchema.parse(input);

  // Convert INR to Paise
  const amountInPaise = Math.round(validated.amount * 100);

  const milestone = await prisma.milestone.create({
    data: {
      title: validated.title,
      amount: amountInPaise,
      projectId: validated.projectId,
    },
  });

  return milestone;
}
