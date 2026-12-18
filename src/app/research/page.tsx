import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = { title: "Research & Wonder Engine" };

const RESEARCH_QUESTIONS = [
  "How can open models become more accessible to people across different educational and economic contexts?",
  "Can specialized models outperform larger general models on carefully defined local tasks?",
  "How can multiple AI systems collaborate while maintaining transparency and accountability?",
  "How can African languages participate more fully in scientific and technological discovery?",
  "Can AI help communities interpret environmental and infrastructure data?",
  "How can we evaluate intelligence beyond conventional benchmarks?",
  "How can technological innovation strengthen human agency and flourishing?",
];

const ENGINE_STEPS = [
  { step: 1, label: "Understand the research question" },
  { step: 2, label: "Identify the scientific concepts involved" },
  { step: 3, label: "Discover relevant open models" },
  { step: 4, label: "Find relevant datasets" },
  { step: 5, label: "Generate possible experiment designs" },
  { step: 6, label: "Recommend tools and implementation approaches" },
  { step: 7, label: "Create an experiment workspace" },
  { step: 8, label: "Record observations and findings" },
  { step: 9, label: "Reflect on limitations and uncertainty" },
  { step: 10, label: "Publish the discovery if you choose" },
];

export default function ResearchPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-widest text-muted-foreground">Research</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">The Wonder Engine</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground leading-relaxed">
          An intelligent discovery companion that helps you turn questions into explorations. Ask anything. Discover relevant models, datasets and experiment designs.
        </p>
      </div>

      {/* Engine demo */}
      <div className="mb-16 rounded-2xl border border-[var(--gold)]/30 bg-gradient-to-br from-[var(--forest)]/5 to-[var(--gold)]/5 p-8">
        <div className="mb-6 flex items-center gap-3">
          <Sparkles className="h-6 w-6 text-[var(--gold)]" />
          <h2 className="text-xl font-bold">Example Exploration</h2>
        </div>
        <div className="mb-6 rounded-lg border border-border/60 bg-background/60 px-4 py-3 text-sm italic text-muted-foreground">
          "Could we build an AI that understands the ecology of a forest?"
        </div>
        <p className="mb-4 text-sm font-medium text-muted-foreground uppercase tracking-wider">The Wonder Engine would help you:</p>
        <ol className="space-y-2">
          {ENGINE_STEPS.map(({ step, label }) => (
            <li key={step} className="flex items-center gap-3 text-sm">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--forest)]/10 text-xs font-semibold text-[var(--forest)]">
                {step}
              </span>
              {label}
            </li>
          ))}
        </ol>
        <div className="mt-6 flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 dark:border-amber-900/40 dark:bg-amber-950/20">
          <p className="text-xs text-amber-800 dark:text-amber-300">
            The Wonder Engine acts as a research companion, not an unquestionable authority. It distinguishes established evidence, hypotheses, interpretations and speculative possibilities.
          </p>
        </div>
      </div>

      {/* Research questions */}
      <section className="mb-16">
        <h2 className="mb-6 text-2xl font-bold tracking-tight">Guiding Research Questions</h2>
        <ul className="space-y-3">
          {RESEARCH_QUESTIONS.map((q, i) => (
            <li key={i} className="flex gap-3 rounded-lg border border-border/60 bg-card p-4 text-sm leading-relaxed">
              <span className="mt-0.5 text-[var(--gold)] font-semibold shrink-0">{i + 1}.</span>
              {q}
            </li>
          ))}
        </ul>
      </section>

      <div className="rounded-2xl border border-[var(--gold)]/30 bg-[var(--gold)]/5 p-8 text-center">
        <Badge variant="outline" className="mb-4 border-[var(--gold)]/40 text-[var(--gold)]">Phase 3 — Coming Soon</Badge>
        <h2 className="text-xl font-bold">Wonder Engine is in Development</h2>
        <p className="mt-3 text-muted-foreground leading-relaxed">
          The Wonder Engine will be introduced in Phase 3 of WonderLab development. In the meantime, explore the model catalogue and experiment studio.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/discover">
            <Button className="bg-[var(--forest)] text-white hover:bg-[var(--forest-light)] gap-2">
              Explore Models <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/experiments">
            <Button variant="outline">Browse Experiments</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
