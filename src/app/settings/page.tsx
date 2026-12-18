import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Settings } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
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
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-widest text-muted-foreground">Account</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">Settings</h1>
      </div>

      <div className="space-y-6">
        <div className="rounded-xl border border-border/60 bg-card p-6">
          <h2 className="flex items-center gap-2 font-semibold">
            <Settings className="h-4 w-4" /> Preferences
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">Settings coming soon.</p>
        </div>

        <div className="rounded-xl border border-border/60 bg-card p-6">
          <h2 className="font-semibold">API Keys</h2>
          <p className="mt-2 text-sm text-muted-foreground">Configure inference provider credentials.</p>
          <p className="mt-2 text-xs text-amber-600 dark:text-amber-400">
            ⚠ API key management coming in Phase 2.
          </p>
        </div>
      </div>
    </div>
  );
}
