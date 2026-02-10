import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-bold tracking-tight">MilestoneFlow</h1>
        <p className="max-w-md text-lg text-muted-foreground">
          Escrow-based payment platform for Indian freelancers powered by
          Razorpay Route.
        </p>
        <Link href="/dashboard">
          <Button size="lg" className="mt-4">
            Go to Dashboard
          </Button>
        </Link>
      </div>
    </div>
  );
}
