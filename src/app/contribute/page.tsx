import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Contribute" };

const CONTRIBUTION_AREAS = [
  { icon: "🤖", title: "Open Model Integrations", description: "Help integrate new open-weight models into the WonderLab inference architecture." },
  { icon: "🔬", title: "AI Research & Evaluation", description: "Design and run reproducible experiments. Publish evaluation methodologies." },
  { icon: "🌍", title: "African Language Technologies", description: "Contribute to African language model research, datasets and evaluation." },
  { icon: "📊", title: "Scientific Visualization", description: "Build interactive visual explanations of complex scientific concepts." },
  { icon: "🎓", title: "Educational Experiences", description: "Create learning resources, guided pathways and interactive tutorials." },
  { icon: "♿", title: "Accessibility & Localisation", description: "Improve accessibility and support for diverse languages and contexts." },
  { icon: "🛰️", title: "Environmental Intelligence", description: "Develop earth observation and ecological intelligence experiments." },
  { icon: "📝", title: "Documentation & Tutorials", description: "Write clear documentation, guides and community resources." },
];

const HOW_TO_STEPS = [
  "Explore the project and identify an area of interest.",
  "Open an issue describing your proposed contribution.",
  "Fork the repository.",
  "Create a feature branch.",
  "Implement and test your changes.",
  "Submit a pull request with a clear explanation.",
];

export default function ContributePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-widest text-muted-foreground">Contribute</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">Join the Exploration</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground leading-relaxed">
          We welcome developers, researchers, designers, educators, scientists, students and curious independent innovators.
        </p>
      </div>

      <section className="mb-16">
        <h2 className="mb-6 text-2xl font-bold tracking-tight">Contribution Areas</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {CONTRIBUTION_AREAS.map(({ icon, title, description }) => (
            <div key={title} className="flex gap-4 rounded-xl border border-border/60 bg-card p-5">
              <span className="text-2xl shrink-0">{icon}</span>
              <div>
                <h3 className="font-semibold text-sm">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-16">
        <h2 className="mb-6 text-2xl font-bold tracking-tight">How to Contribute</h2>
        <ol className="space-y-3">
          {HOW_TO_STEPS.map((step, i) => (
            <li key={i} className="flex gap-3 text-sm">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--forest)]/10 text-xs font-semibold text-[var(--forest)]">
                {i + 1}
              </span>
              <span className="leading-relaxed pt-0.5">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      <div className="rounded-2xl border border-[var(--forest)]/20 bg-[var(--forest)]/5 p-8">
        <h2 className="text-xl font-bold">Our Values</h2>
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
          We value thoughtful contributions, reproducible experiments, clear documentation and constructive collaboration.
          We believe openness must be accompanied by responsibility.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="https://github.com/atlasanctum/atlas-wonderlab" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" className="gap-2">
              <ExternalLink className="h-4 w-4" /> View on GitHub
            </Button>
          </a>
          <Link href="/auth/signup">
            <Button className="bg-[var(--forest)] text-white hover:bg-[var(--forest-light)] gap-2">
              Create Account <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
