import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink, ArrowLeft, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { MODELS, MODEL_CATEGORIES } from "@/data/models";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return MODELS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const model = MODELS.find((m) => m.slug === slug);
  if (!model) return { title: "Model not found" };
  return { title: `${model.name} — ${model.developer}` };
}

export default async function ModelDetailPage({ params }: Props) {
  const { slug } = await params;
  const model = MODELS.find((m) => m.slug === slug);
  if (!model) notFound();

  const category = MODEL_CATEGORIES.find((c) => c.id === model.category);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link
        href="/discover"
        className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Wonder Garden
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            {category && (
              <Badge variant="outline" className="text-xs">
                {category.icon} {category.label}
              </Badge>
            )}
            <Badge
              variant={model.status === "available" ? "default" : "secondary"}
              className="text-xs capitalize"
            >
              {model.status}
            </Badge>
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{model.name}</h1>
          <p className="mt-1 text-muted-foreground">{model.developer}</p>
        </div>
        <div className="flex gap-2">
          {model.repo_url && (
            <a href={model.repo_url} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="sm" className="gap-1.5">
                <ExternalLink className="h-3.5 w-3.5" /> Repository
              </Button>
            </a>
          )}
          <Link href="/playground">
            <Button size="sm" className="bg-[var(--forest)] text-white hover:bg-[var(--forest-light)]">
              Try in Playground
            </Button>
          </Link>
        </div>
      </div>

      <Separator className="my-8" />

      <div className="space-y-8">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Description</h2>
          <p className="mt-2 leading-relaxed">{model.description}</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Capabilities</h2>
            <ul className="mt-2 space-y-1">
              {model.capabilities.map((c) => (
                <li key={c} className="flex items-center gap-2 text-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--forest)]" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Modalities</h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {model.modalities.map((m) => (
                <Badge key={m} variant="outline" className="capitalize">{m}</Badge>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-4 rounded-xl border border-border/60 bg-muted/20 p-6 sm:grid-cols-2">
          {model.size && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Model Size</p>
              <p className="mt-1 text-sm">{model.size}</p>
            </div>
          )}
          {model.architecture && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Architecture</p>
              <p className="mt-1 text-sm">{model.architecture}</p>
            </div>
          )}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">License</p>
            <p className="mt-1 text-sm">{model.license}</p>
          </div>
          {model.hardware_requirements && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Hardware Requirements</p>
              <p className="mt-1 text-sm">{model.hardware_requirements}</p>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {model.tags.map((t) => (
            <Badge key={t} variant="secondary" className="text-xs">{t}</Badge>
          ))}
        </div>

        {/* Responsible use notice */}
        <div className="flex gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 dark:border-amber-900/40 dark:bg-amber-950/20">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <div className="text-sm text-amber-800 dark:text-amber-300">
            <p className="font-medium">Responsible use</p>
            <p className="mt-1 leading-relaxed">
              Model capabilities, benchmarks and licensing information are sourced from official documentation.
              Always verify current licensing terms before use. AI outputs are not independently verified
              scientific findings and require appropriate human review.
            </p>
          </div>
        </div>

        {model.repo_url && (
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Resources</h2>
            <div className="mt-2 flex flex-wrap gap-3">
              <a
                href={model.repo_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-[var(--forest)] hover:underline"
              >
                <ExternalLink className="h-3.5 w-3.5" /> Model Repository
              </a>
              {model.model_card_url && model.model_card_url !== model.repo_url && (
                <a
                  href={model.model_card_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-[var(--forest)] hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Model Card
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
