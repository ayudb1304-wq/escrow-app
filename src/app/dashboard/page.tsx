export const dynamic = "force-dynamic";

import Link from "next/link";
import { prisma } from "@/lib/prisma";
import {
    IndianRupee,
    Briefcase,
    CheckCircle2,
    Lock,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ProjectCard } from "@/components/ProjectCard";
import { formatINR } from "@/lib/helpers";

// ─── Helpers ────────────────────────────────────────────────────────────────

function getInitials(name: string | null): string {
    if (!name) return "??";
    return name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
}

// ─── Page ───────────────────────────────────────────────────────────────────

export default async function DashboardPage() {
    const projects = await prisma.project.findMany({
        include: {
            client: true,
            freelancer: true,
            milestones: {
                orderBy: { createdAt: "asc" },
            },
        },
        orderBy: { createdAt: "desc" },
    });

    // Aggregate stats from DB data
    const allMilestones = projects.flatMap((p) => p.milestones);
    const totalEscrowed = allMilestones
        .filter((m) => m.status === "FUNDED")
        .reduce((sum, m) => sum + m.amount, 0);
    const totalReleased = allMilestones
        .filter((m) => m.status === "RELEASED")
        .reduce((sum, m) => sum + m.amount, 0);
    const activeProjects = projects.length;

    // ─── Stats Data ─────────────────────────────────────────────────────────

    const stats = [
        {
            label: "Total Escrowed",
            value: formatINR(totalEscrowed),
            icon: Lock,
            iconColor: "text-emerald-600",
            iconBg: "bg-emerald-50",
        },
        {
            label: "Total Released",
            value: formatINR(totalReleased),
            icon: CheckCircle2,
            iconColor: "text-emerald-600",
            iconBg: "bg-emerald-50",
        },
        {
            label: "Active Projects",
            value: String(activeProjects),
            icon: Briefcase,
            iconColor: "text-blue-600",
            iconBg: "bg-blue-50",
        },
        {
            label: "Total Value",
            value: formatINR(projects.reduce((s, p) => s + p.totalBudget, 0)),
            icon: IndianRupee,
            iconColor: "text-amber-600",
            iconBg: "bg-amber-50",
        },
    ];

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="border-b bg-background/80 backdrop-blur-sm">
                <div className="container mx-auto flex items-center justify-between px-6 py-4">
                    <Link href="/" className="text-xl font-bold tracking-tight">
                        MilestoneFlow
                    </Link>
                    <span className="text-sm text-muted-foreground">Dashboard</span>
                </div>
            </header>

            <main className="container mx-auto px-6 py-8">
                {/* Page title */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
                    <p className="mt-1 text-muted-foreground">
                        Manage your escrow-protected milestones
                    </p>
                </div>

                {/* Stats Row */}
                <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {stats.map((stat) => {
                        const Icon = stat.icon;
                        return (
                            <Card key={stat.label} className="py-4">
                                <CardContent className="flex items-center gap-4">
                                    <div
                                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${stat.iconBg}`}
                                    >
                                        <Icon className={`h-5 w-5 ${stat.iconColor}`} />
                                    </div>
                                    <div className="space-y-0.5">
                                        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                                            {stat.label}
                                        </p>
                                        <p className="text-xl font-semibold tabular-nums">
                                            {stat.value}
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>

                {/* Project Grid */}
                {projects.length === 0 ? (
                    <Card>
                        <CardContent className="py-12 text-center">
                            <p className="text-muted-foreground">
                                No projects found. Create one to get started.
                            </p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
                        {projects.map((project) => (
                            <ProjectCard
                                key={project.id}
                                id={project.id}
                                title={project.title}
                                description={project.description}
                                totalBudget={project.totalBudget}
                                clientName={project.client.name || "Unknown Client"}
                                clientAvatar={getInitials(project.client.name)}
                                freelancerName={project.freelancer?.name || "Unassigned"}
                                milestones={project.milestones.map((ms) => ({
                                    id: ms.id,
                                    title: ms.title,
                                    amount: ms.amount,
                                    status: ms.status,
                                }))}
                            />
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
