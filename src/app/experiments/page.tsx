import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EXPERIMENTS, EXPERIMENT_TYPES } from "@/data/experiments";
import { ExperimentsFilter } from "@/components/experiments/experiments-filter";

export const metadata: Metadata = { title: "Experiment Studio" };

export default function ExperimentsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-widest text-muted-foreground">Experiment Studio</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">Explore Experiments</h1>
          <p className="mt-3 max-w-2xl text-muted-foreground leading-relaxed">
            Documented explorations across language, vision, voice, research, creative and earth intelligence laboratories.
          </p>
        </div>
        <Link href="/auth/signup">
          <Button className="bg-[var(--forest)] text-white hover:bg-[var(--forest-light)]">
            Create Experiment
          </Button>
        </Link>
      </div>

      {/* Lab types */}
      <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {EXPERIMENT_TYPES.map(({ id, label, icon, description }) => (
          <div key={id} className="rounded-xl border border-border/60 bg-card p-5">
            <span className="text-2xl">{icon}</span>
            <h3 className="mt-2 font-semibold text-sm">{label}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{description}</p>
          </div>
        ))}
      </div>

      <ExperimentsFilter experiments={EXPERIMENTS} />
    </div>
  );
}
