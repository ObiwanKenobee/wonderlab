import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, FlaskConical, FolderOpen, BookOpen, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Dashboard" };

const QUICK_ACTIONS = [
  { icon: FlaskConical, label: "New Experiment", href: "/my-experiments", color: "text-[var(--cyan)]" },
  { icon: FolderOpen, label: "New Project", href: "/my-projects", color: "text-[var(--amber)]" },
  { icon: BookOpen, label: "Discovery Library", href: "/library", color: "text-[var(--gold)]" },
  { icon: Sparkles, label: "Model Playground", href: "/playground", color: "text-[var(--lavender)]" },
];

export default async function DashboardPage() {
  // Check if Supabase is configured
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-6 dark:border-amber-900/40 dark:bg-amber-950/20">
          <p className="font-medium text-amber-900 dark:text-amber-100">Supabase Not Configured</p>
          <p className="mt-2 text-sm text-amber-800 dark:text-amber-200">
            To use authentication, set up your Supabase project and add the credentials to .env.local
          </p>
        </div>
      </div>
    );
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-widest text-muted-foreground">Dashboard</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Welcome to WonderLab
        </h1>
        <p className="mt-2 text-muted-foreground text-sm">{user.email}</p>
      </div>

      {/* Quick actions */}
      <section className="mb-12">
        <h2 className="mb-4 text-lg font-semibold">Quick Actions</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {QUICK_ACTIONS.map(({ icon: Icon, label, href, color }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 rounded-xl border border-border/60 bg-card p-5 transition-all hover:border-border hover:shadow-md"
            >
              <Icon className={`h-5 w-5 ${color}`} />
              <span className="text-sm font-medium">{label}</span>
              <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground" />
            </Link>
          ))}
        </div>
      </section>

      {/* Workspace overview */}
      <div className="grid gap-6 sm:grid-cols-2">
        <section className="rounded-xl border border-border/60 bg-card p-6">
          <h2 className="mb-4 font-semibold">My Experiments</h2>
          <p className="text-sm text-muted-foreground">You haven't created any experiments yet.</p>
          <Link href="/my-experiments" className="mt-4 inline-block">
            <Button size="sm" variant="outline" className="gap-1.5">
              <FlaskConical className="h-3.5 w-3.5" /> Start experimenting
            </Button>
          </Link>
        </section>

        <section className="rounded-xl border border-border/60 bg-card p-6">
          <h2 className="mb-4 font-semibold">My Projects</h2>
          <p className="text-sm text-muted-foreground">You haven't created any projects yet.</p>
          <Link href="/my-projects" className="mt-4 inline-block">
            <Button size="sm" variant="outline" className="gap-1.5">
              <FolderOpen className="h-3.5 w-3.5" /> Start a project
            </Button>
          </Link>
        </section>
      </div>

      {/* Sign out */}
      <div className="mt-12 border-t pt-8">
        <form action="/auth/logout" method="POST">
          <Button variant="ghost" size="sm" type="submit" className="text-muted-foreground">
            Sign out
          </Button>
        </form>
      </div>
    </div>
  );
}
