import { PrismaClient, UserRole, MilestoneStatus } from "@prisma/client";
import dotenv from "dotenv";

dotenv.config();

// Use DIRECT_URL to bypass PgBouncer for seeding
const prisma = new PrismaClient({
    datasources: {
        db: {
            url: process.env.DIRECT_URL,
        },
    },
});

async function main() {
    // ─── Clean existing data (order matters for FK constraints) ──────────────
    await prisma.$transaction([
        prisma.milestone.deleteMany(),
        prisma.project.deleteMany(),
        prisma.user.deleteMany(),
    ]);

    console.log("Cleared existing data.\n");

    // ─── Clients ─────────────────────────────────────────────────────────────

    const arjun = await prisma.user.create({
        data: {
            email: "arjun@clientcorp.in",
            name: "Arjun Mehta",
            role: UserRole.CLIENT,
        },
    });

    const neha = await prisma.user.create({
        data: {
            email: "neha@saasstart.io",
            name: "Neha Kapoor",
            role: UserRole.CLIENT,
        },
    });

    const vikram = await prisma.user.create({
        data: {
            email: "vikram@fintechapp.co",
            name: "Vikram Singh",
            role: UserRole.CLIENT,
        },
    });

    console.log("Created clients:", arjun.name, neha.name, vikram.name);

    // ─── Freelancers ─────────────────────────────────────────────────────────

    const priya = await prisma.user.create({
        data: {
            email: "priya@freelancer.dev",
            name: "Priya Sharma",
            role: UserRole.FREELANCER,
            razorpayAccountId: "acc_priya_001",
            onboardingStatus: true,
        },
    });

    const rohan = await prisma.user.create({
        data: {
            email: "rohan@freelancer.dev",
            name: "Rohan Verma",
            role: UserRole.FREELANCER,
            razorpayAccountId: "acc_rohan_002",
            onboardingStatus: true,
        },
    });

    const ananya = await prisma.user.create({
        data: {
            email: "ananya@freelancer.dev",
            name: "Ananya Iyer",
            role: UserRole.FREELANCER,
            razorpayAccountId: "acc_ananya_003",
            onboardingStatus: true,
        },
    });

    console.log("Created freelancers:", priya.name, rohan.name, ananya.name);

    // ─── Project 1: E-Commerce Redesign ──────────────────────────────────────

    const project1 = await prisma.project.create({
        data: {
            title: "E-Commerce Redesign",
            description:
                "Complete redesign of the client's e-commerce platform with modern UI/UX, responsive layouts, and optimised checkout flow.",
            totalBudget: 150_000_00, // ₹1,50,000 in paise
            currency: "INR",
            clientId: arjun.id,
            freelancerId: priya.id,
            milestones: {
                create: [
                    {
                        title: "UI/UX Design & Wireframes",
                        amount: 30_000_00, // ₹30,000
                        status: MilestoneStatus.RELEASED,
                    },
                    {
                        title: "Frontend Development",
                        amount: 50_000_00, // ₹50,000
                        status: MilestoneStatus.FUNDED,
                    },
                    {
                        title: "Backend Integration",
                        amount: 40_000_00, // ₹40,000
                        status: MilestoneStatus.IN_PROGRESS,
                    },
                    {
                        title: "QA & Launch",
                        amount: 30_000_00, // ₹30,000
                        status: MilestoneStatus.PENDING,
                    },
                ],
            },
        },
    });
    console.log("Created project:", project1.title);

    // ─── Project 2: SaaS MVP Dashboard ───────────────────────────────────────

    const project2 = await prisma.project.create({
        data: {
            title: "SaaS MVP Dashboard",
            description:
                "Build an analytics dashboard MVP for a B2B SaaS product — includes auth, data visualisation, and role-based access.",
            totalBudget: 200_000_00, // ₹2,00,000 in paise
            currency: "INR",
            clientId: neha.id,
            freelancerId: rohan.id,
            milestones: {
                create: [
                    {
                        title: "Auth & User Management",
                        amount: 40_000_00, // ₹40,000
                        status: MilestoneStatus.RELEASED,
                    },
                    {
                        title: "Dashboard Core UI",
                        amount: 60_000_00, // ₹60,000
                        status: MilestoneStatus.RELEASED,
                    },
                    {
                        title: "Data Visualisation & Charts",
                        amount: 60_000_00, // ₹60,000
                        status: MilestoneStatus.IN_REVIEW,
                    },
                    {
                        title: "Role-Based Access & Deployment",
                        amount: 40_000_00, // ₹40,000
                        status: MilestoneStatus.PENDING,
                    },
                ],
            },
        },
    });
    console.log("Created project:", project2.title);

    // ─── Project 3: Mobile App Landing Page ──────────────────────────────────

    const project3 = await prisma.project.create({
        data: {
            title: "Mobile App Landing Page",
            description:
                "A high-conversion landing page for an upcoming fintech mobile app launch, with animations and lead capture.",
            totalBudget: 50_000_00, // ₹50,000 in paise
            currency: "INR",
            clientId: vikram.id,
            freelancerId: ananya.id,
            milestones: {
                create: [
                    {
                        title: "Design & Copywriting",
                        amount: 20_000_00, // ₹20,000
                        status: MilestoneStatus.FUNDED,
                    },
                    {
                        title: "Development & Animations",
                        amount: 20_000_00, // ₹20,000
                        status: MilestoneStatus.PENDING,
                    },
                    {
                        title: "Testing & Go-Live",
                        amount: 10_000_00, // ₹10,000
                        status: MilestoneStatus.PENDING,
                    },
                ],
            },
        },
    });
    console.log("Created project:", project3.title);

    console.log("\nSeed completed successfully!");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
