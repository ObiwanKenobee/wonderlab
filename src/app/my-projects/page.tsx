import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { FolderOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";
import { CreateProjectForm } from "@/components/projects/create-project-form";

export const metadata: Metadata = { title: "My Projects" };

export default async function MyProjectsPage() {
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
      <div className="mb-8">
        <p className="text-sm uppercase tracking-widest text-muted-foreground">Workspace</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">My Projects</h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="rounded-xl border border-dashed border-border bg-muted/20 py-16 text-center">
          <FolderOpen className="mx-auto h-10 w-10 text-muted-foreground/40" />
          <p className="mt-4 font-medium text-muted-foreground">No projects yet</p>
          <p className="mt-1 text-sm text-muted-foreground">Create your first project using the form.</p>
        </div>

        <div className="rounded-xl border border-border/60 bg-card p-6">
          <h2 className="mb-4 font-semibold">Create a Project</h2>
          <CreateProjectForm userId={user.id} />
        </div>
      </div>
    </div>
  );
}
