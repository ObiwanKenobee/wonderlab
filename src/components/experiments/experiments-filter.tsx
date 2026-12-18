"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EXPERIMENT_TYPES } from "@/data/experiments";
import type { Experiment, ExperimentType } from "@/types";
import { cn } from "@/lib/utils";

export function ExperimentsFilter({ experiments }: { experiments: Experiment[] }) {
  const [activeType, setActiveType] = useState<ExperimentType | "all">("all");

  const filtered = useMemo(
    () => experiments.filter((e) => activeType === "all" || e.type === activeType),
    [experiments, activeType]
  );

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        <Button
          variant={activeType === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => setActiveType("all")}
          className={cn(activeType === "all" && "bg-[var(--forest)] text-white hover:bg-[var(--forest-light)]")}
        >
          All
        </Button>
        {EXPERIMENT_TYPES.map(({ id, label, icon }) => (
          <Button
            key={id}
            variant={activeType === id ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveType(id as ExperimentType)}
            className={cn(activeType === id && "bg-[var(--forest)] text-white hover:bg-[var(--forest-light)]")}
          >
            {icon} {label}
          </Button>
        ))}
      </div>

      <p className="mb-6 text-sm text-muted-foreground">{filtered.length} experiment{filtered.length !== 1 ? "s" : ""}</p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((exp) => (
          <Link
            key={exp.id}
            href={`/experiments/${exp.slug}`}
            className="group flex flex-col rounded-xl border border-border/60 bg-card p-6 transition-all hover:border-border hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-2">
              <Badge variant="outline" className="capitalize text-xs">{exp.type}</Badge>
              <Badge
                variant="secondary"
                className={cn("text-xs capitalize", exp.status === "completed" && "bg-[var(--forest)]/10 text-[var(--forest)]")}
              >
                {exp.status}
              </Badge>
            </div>
            <h3 className="mt-3 font-semibold leading-snug">{exp.title}</h3>
            <p className="mt-2 flex-1 text-sm text-muted-foreground line-clamp-3 leading-relaxed">
              {exp.description}
            </p>
            {exp.evaluation && (
              <p className="mt-3 text-xs text-muted-foreground line-clamp-2 italic leading-relaxed border-t pt-3">
                {exp.evaluation}
              </p>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
