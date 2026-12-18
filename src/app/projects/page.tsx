import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = { title: "Wonder Projects" };

const EXAMPLE_PROJECTS = [
  { title: "AI-Powered Storytelling Companion", description: "Build a multilingual storytelling assistant grounded in African oral traditions.", tags: ["language", "creative", "multilingual"], status: "ideation" },
  { title: "Satellite Image Exploration Tool", description: "Develop an interactive tool for exploring land-use changes using Prithvi and Sentinel-2 imagery.", tags: ["earth", "geospatial", "vision"], status: "in-progress" },
  { title: "Environmental Observation System", description: "Create an AI-assisted system for monitoring ecological indicators from field sensor data.", tags: ["earth", "research", "environment"], status: "ideation" },
  { title: "Multilingual Learning Assistant", description: "Design an educational assistant that supports learning in African languages.", tags: ["language", "education", "african-languages"], status: "ideation" },
  { title: "Agricultural Intelligence Tool", description: "Explore how AI can help smallholder farmers interpret weather, soil and crop data.", tags: ["earth", "agriculture", "practical"], status: "in-progress" },
  { title: "Interactive Scientific Visualization", description: "Build visual explanations of complex scientific concepts using generative AI.", tags: ["creative", "education", "visualization"], status: "ideation" },
];

const STATUS_COLORS: Record<string, string> = {
  ideation: "bg-lavender/10 text-[var(--lavender)] border-[var(--lavender)]/20",
  "in-progress": "bg-[var(--cyan)]/10 text-[var(--cyan)] border-[var(--cyan)]/20",
  completed: "bg-[var(--forest)]/10 text-[var(--forest)] border-[var(--forest)]/20",
  published: "bg-[var(--gold)]/10 text-[var(--gold)] border-[var(--gold)]/20",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-widest text-muted-foreground">Wonder Projects</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">Turn Curiosity Into Creation</h1>
          <p className="mt-3 max-w-2xl text-muted-foreground leading-relaxed">
            Build AI-powered projects, document your process and share your discoveries with the community.
          </p>
        </div>
        <Link href="/auth/signup">
          <Button className="bg-[var(--forest)] text-white hover:bg-[var(--forest-light)]">
            Start a Project
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {EXAMPLE_PROJECTS.map((project) => (
          <div
            key={project.title}
            className="flex flex-col rounded-xl border border-border/60 bg-card p-6"
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold leading-snug">{project.title}</h3>
              <Badge
                variant="outline"
                className={`shrink-0 text-xs capitalize ${STATUS_COLORS[project.status] ?? ""}`}
              >
                {project.status.replace("-", " ")}
              </Badge>
            </div>
            <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed">{project.description}</p>
            <div className="mt-4 flex flex-wrap gap-1">
              {project.tags.map((t) => (
                <Badge key={t} variant="secondary" className="text-xs">{t}</Badge>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 rounded-2xl border border-[var(--forest)]/20 bg-[var(--forest)]/5 p-10 text-center">
        <h2 className="text-2xl font-bold">Start Your Own Project</h2>
        <p className="mt-3 text-muted-foreground max-w-xl mx-auto leading-relaxed">
          Create an account to build, document and share your own AI-powered projects.
          Private projects stay yours. Publish when you're ready.
        </p>
        <Link href="/auth/signup" className="mt-6 inline-flex items-center gap-2">
          <Button className="bg-[var(--forest)] text-white hover:bg-[var(--forest-light)] gap-2">
            Create your account <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
