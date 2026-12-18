import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Workspace" };

interface Props {
  params: Promise<{ id: string }>;
}

export default async function WorkspacePage({ params }: Props) {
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

  const { id } = await params;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-widest text-muted-foreground">Workspace</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">Project {id}</h1>
      </div>

      <div className="rounded-xl border border-dashed border-border bg-muted/20 py-16 text-center">
        <p className="text-muted-foreground">Project workspace coming soon.</p>
      </div>
    </div>
  );
}
