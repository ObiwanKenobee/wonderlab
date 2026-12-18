import Link from "next/link";
import { ArrowRight, Sparkles, FlaskConical, Globe, BookOpen, Users, Telescope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MODELS } from "@/data/models";
import { EXPERIMENTS } from "@/data/experiments";

const ENVIRONMENTS = [
  {
    icon: "🌿",
    title: "Wonder Garden",
    description: "Discover open AI models across general intelligence, African languages, vision, earth observation and creative domains.",
    href: "/discover",
    color: "text-[var(--forest)]",
  },
  {
    icon: "🧪",
    title: "Experiment Studio",
    description: "Conduct interactive experiments across language, vision, voice, research, creative and earth intelligence laboratories.",
    href: "/experiments",
    color: "text-[var(--cyan)]",
  },
  {
    icon: "🤖",
    title: "Model Playground",
    description: "Interact directly with open models. Select, prompt, configure and compare outputs in a clean experimentation environment.",
    href: "/playground",
    color: "text-[var(--lavender)]",
  },
  {
    icon: "🚀",
    title: "Wonder Projects",
    description: "Transform curiosity into creation. Build AI-powered projects and share your discoveries with the community.",
    href: "/projects",
    color: "text-[var(--amber)]",
  },
  {
    icon: "📚",
    title: "Discovery Library",
    description: "Learn through interactive explanations, guided pathways and accessible introductions to AI and scientific discovery.",
    href: "/library",
    color: "text-[var(--gold)]",
  },
  {
    icon: "🌍",
    title: "Wonder Community",
    description: "Share experiments, collaborate on projects, publish discoveries and contribute to an open knowledge ecosystem.",
    href: "/community",
    color: "text-[var(--forest-light)]",
  },
];

const STATS = [
  { value: `${MODELS.length}+`, label: "Open Models" },
  { value: `${EXPERIMENTS.length}+`, label: "Experiments" },
  { value: "6", label: "Laboratories" },
  { value: "∞", label: "Possibilities" },
];

export default function HomePage() {
  const featuredModels = MODELS.slice(0, 4);
  const featuredExperiments = EXPERIMENTS.slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden px-4 pb-24 pt-20 sm:px-6 sm:pt-32">
        <div className="gradient-hero pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-4xl text-center">
          <Badge variant="outline" className="mb-6 border-[var(--gold)]/40 text-[var(--gold)] bg-[var(--gold)]/5">
            <Sparkles className="mr-1.5 h-3 w-3" />
            Open Intelligence Discovery Platform
          </Badge>
          <h1 className="text-balance text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Explore Wonder.{" "}
            <span className="text-[var(--forest)]">Discover Intelligence.</span>{" "}
            Create Possibility.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-balance text-lg text-muted-foreground">
            An open experimentation platform for curious minds. Explore open AI models, conduct experiments,
            investigate scientific questions and create things that previously seemed impossible.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/discover">
              <Button size="lg" className="bg-[var(--forest)] text-white hover:bg-[var(--forest-light)] gap-2">
                Enter Wonder Garden <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/experiments">
              <Button size="lg" variant="outline" className="gap-2">
                <FlaskConical className="h-4 w-4" /> Explore Experiments
              </Button>
            </Link>
          </div>
          <p className="mt-8 text-xs text-muted-foreground tracking-widest uppercase">
            Wonder → Discover → Experiment → Learn → Create → Share
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border/60 bg-muted/20 px-4 py-10 sm:px-6">
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-8 sm:grid-cols-4">
          {STATS.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-3xl font-bold text-[var(--forest)]">{value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Six Environments */}
      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Six Interconnected Environments</h2>
            <p className="mt-3 text-muted-foreground">
              Each environment is designed to take you deeper into the world of open intelligence.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ENVIRONMENTS.map(({ icon, title, description, href, color }) => (
              <Link
                key={href}
                href={href}
                className="group rounded-xl border border-border/60 bg-card p-6 transition-all hover:border-border hover:shadow-md"
              >
                <span className="text-3xl">{icon}</span>
                <h3 className={`mt-3 font-semibold ${color}`}>{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                  Explore <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Models */}
      <section className="bg-muted/20 px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Open Models</h2>
              <p className="mt-2 text-muted-foreground">Curated open-weight models ready to explore.</p>
            </div>
            <Link href="/discover" className="hidden text-sm font-medium text-[var(--forest)] hover:underline sm:block">
              View all models →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredModels.map((model) => (
              <Link
                key={model.id}
                href={`/discover/models/${model.slug}`}
                className="group rounded-xl border border-border/60 bg-card p-5 transition-all hover:border-border hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-sm leading-tight">{model.name}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{model.developer}</p>
                  </div>
                  <Badge
                    variant="secondary"
                    className="shrink-0 text-xs capitalize"
                  >
                    {model.category.replace("-", " ")}
                  </Badge>
                </div>
                <p className="mt-3 text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                  {model.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {model.modalities.map((m) => (
                    <Badge key={m} variant="outline" className="text-xs capitalize">{m}</Badge>
                  ))}
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-6 text-center sm:hidden">
            <Link href="/discover">
              <Button variant="outline" size="sm">View all models</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Experiments */}
      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Recent Experiments</h2>
              <p className="mt-2 text-muted-foreground">Documented explorations from the WonderLab community.</p>
            </div>
            <Link href="/experiments" className="hidden text-sm font-medium text-[var(--forest)] hover:underline sm:block">
              View all experiments →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {featuredExperiments.map((exp) => (
              <Link
                key={exp.id}
                href={`/experiments/${exp.slug}`}
                className="group rounded-xl border border-border/60 bg-card p-6 transition-all hover:border-border hover:shadow-md"
              >
                <Badge variant="outline" className="mb-3 capitalize text-xs">{exp.type}</Badge>
                <h3 className="font-semibold leading-snug">{exp.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                  {exp.description}
                </p>
                {exp.limitations && (
                  <p className="mt-3 text-xs text-amber-600 dark:text-amber-400 leading-relaxed">
                    ⚠ {exp.limitations.slice(0, 80)}…
                  </p>
                )}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Wonder Engine teaser */}
      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-3xl rounded-2xl border border-[var(--gold)]/30 bg-gradient-to-br from-[var(--forest)]/5 to-[var(--gold)]/5 p-10 text-center">
          <Telescope className="mx-auto h-10 w-10 text-[var(--gold)]" />
          <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">The Wonder Engine</h2>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            An intelligent discovery companion that helps you turn questions into explorations.
            Ask anything. Discover relevant models, datasets and experiment designs.
            Record your findings. Share your discoveries.
          </p>
          <p className="mt-2 text-sm text-muted-foreground italic">
            "Could we build an AI that understands the ecology of a forest?"
          </p>
          <Link href="/research" className="mt-6 inline-block">
            <Button className="bg-[var(--gold)] text-[var(--midnight)] hover:bg-[var(--gold-light)] gap-2">
              <Sparkles className="h-4 w-4" /> Explore the Wonder Engine
            </Button>
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[var(--forest)] px-4 py-20 text-white sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Join the Exploration
          </h2>
          <p className="mt-4 text-white/80 leading-relaxed">
            Whether you are a student, researcher, developer, educator, artist or simply curious —
            there is room for you in WonderLab.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/auth/signup">
              <Button size="lg" className="bg-[var(--gold)] text-[var(--midnight)] hover:bg-[var(--gold-light)] gap-2">
                Create your account <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/about">
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                Learn more
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
