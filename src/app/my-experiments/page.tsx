import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "My Experiments" };

export default async function MyExperimentsPage() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-6 dark:border-amber-900/40 dark:bg-amber-950/20">
          <p className="font-medium text-amber-900 dark:text-amber-100">Supabase Not Configured</p>
          <p className="mt-2 text-sm text-amber-800 dark:text-amber-200">Set up Supabase to use this feature.</p>
        </div>
      </div>
    );
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="text-sm uppercase tracking-widest text-muted-foreground">Workspace</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">My Experiments</h1>
        </div>
        <Link href="/playground">
          <Button className="bg-[var(--forest)] text-white hover:bg-[var(--forest-light)] gap-2">
            <FlaskConical className="h-4 w-4" /> New Experiment
          </Button>
        </Link>
      </div>

      <div className="rounded-xl border border-dashed border-border bg-muted/20 py-20 text-center">
        <FlaskConical className="mx-auto h-10 w-10 text-muted-foreground/40" />
        <p className="mt-4 font-medium text-muted-foreground">No experiments yet</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Run an experiment in the Playground or Experiment Studio to save it here.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/playground">
            <Button size="sm" className="bg-[var(--forest)] text-white hover:bg-[var(--forest-light)]">
              Open Playground
            </Button>
          </Link>
          <Link href="/experiments">
            <Button size="sm" variant="outline">Browse Experiments</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
