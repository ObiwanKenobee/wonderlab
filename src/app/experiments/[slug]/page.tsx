import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { EXPERIMENTS, EXPERIMENT_TYPES } from "@/data/experiments";
import { MODELS } from "@/data/models";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return EXPERIMENTS.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const exp = EXPERIMENTS.find((e) => e.slug === slug);
  return { title: exp?.title ?? "Experiment not found" };
}

export default async function ExperimentDetailPage({ params }: Props) {
  const { slug } = await params;
  const exp = EXPERIMENTS.find((e) => e.slug === slug);
  if (!exp) notFound();

  const labType = EXPERIMENT_TYPES.find((t) => t.id === exp.type);
  const model = exp.model_id ? MODELS.find((m) => m.id === exp.model_id) : null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link
        href="/experiments"
        className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Experiment Studio
      </Link>

      <div className="flex flex-wrap items-start gap-2">
        {labType && (
          <Badge variant="outline" className="text-xs">
            {labType.icon} {labType.label}
          </Badge>
        )}
        <Badge variant="secondary" className="text-xs capitalize">{exp.status}</Badge>
        {exp.is_public && <Badge variant="outline" className="text-xs">Public</Badge>}
      </div>

      <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{exp.title}</h1>

      <Separator className="my-8" />

      <div className="space-y-8">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Description</h2>
          <p className="mt-2 leading-relaxed">{exp.description}</p>
        </div>

        {model && (
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Model Used</h2>
            <Link
              href={`/discover/models/${model.slug}`}
              className="mt-2 inline-flex items-center gap-2 rounded-lg border border-border/60 bg-card px-4 py-2 text-sm hover:border-border"
            >
              <span className="font-medium">{model.name}</span>
              <span className="text-muted-foreground">— {model.developer}</span>
            </Link>
          </div>
        )}

        {exp.evaluation && (
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Evaluation & Findings</h2>
            <p className="mt-2 leading-relaxed">{exp.evaluation}</p>
          </div>
        )}

        {exp.limitations && (
          <div className="flex gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 dark:border-amber-900/40 dark:bg-amber-950/20">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <div className="text-sm text-amber-800 dark:text-amber-300">
              <p className="font-medium">Limitations & Uncertainty</p>
              <p className="mt-1 leading-relaxed">{exp.limitations}</p>
            </div>
          </div>
        )}

        <div className="flex gap-3">
          <Link href="/playground">
            <Button className="bg-[var(--forest)] text-white hover:bg-[var(--forest-light)]">
              Try in Playground
            </Button>
          </Link>
          <Link href="/auth/signup">
            <Button variant="outline">Save to My Experiments</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
