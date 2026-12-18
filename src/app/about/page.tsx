import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "About" };

const PRINCIPLES = [
  { title: "Wonder before assumption", body: "Encourage exploration instead of prescribing conclusions." },
  { title: "Open discovery", body: "Prefer accessible models, transparent research and reproducible experimentation." },
  { title: "Intellectual humility", body: "Distinguish what is known, what is inferred and what remains unknown." },
  { title: "Human agency", body: "Technology should expand human capability rather than replace human judgment." },
  { title: "Scientific integrity", body: "Respect evidence, provenance, uncertainty and reproducibility." },
  { title: "Creative courage", body: "Make room for unusual questions and ambitious experiments." },
  { title: "Inclusive intelligence", body: "Build for different languages, educational backgrounds, abilities and infrastructure environments." },
  { title: "Stewardship", body: "Consider the consequences of technology for people, institutions and the natural world." },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <div className="mb-12">
        <p className="text-sm uppercase tracking-widest text-muted-foreground">About</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">Atlas WonderLab</h1>
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
          An open intelligence discovery and experimentation platform by{" "}
          <a href="https://atlassanctum.me" className="text-[var(--forest)] underline underline-offset-2">
            Atlas Sanctum
          </a>
          .
        </p>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          Atlas WonderLab exists to cultivate curiosity, experimentation, creativity and scientific discovery.
          We believe intelligence should expand human curiosity, imagination, creativity and capability.
        </p>
        <p>
          We are building a place where a student can experiment with the world's open AI models, a researcher
          can investigate complex questions, a developer can build new applications, and a curious child can
          explore the wonders of science — all in one environment.
        </p>
        <p>
          Inspired by the curiosity of childhood, the rigour of scientific research, the openness of
          collaborative innovation and the imagination of creative laboratories, WonderLab is an ecosystem
          for human-centred technological discovery.
        </p>
      </div>

      <div className="mt-16">
        <h2 className="text-2xl font-bold tracking-tight">Our Philosophy</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {PRINCIPLES.map(({ title, body }) => (
            <div key={title} className="rounded-lg border border-border/60 p-4">
              <p className="font-semibold text-sm text-[var(--forest)]">{title}.</p>
              <p className="mt-1 text-sm text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-16 rounded-xl border border-border/60 bg-muted/30 p-8">
        <h2 className="text-xl font-bold">Part of the Atlas Sanctum Ecosystem</h2>
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
          WonderLab is part of the broader Atlas Sanctum ecosystem alongside Atlas Fieldworks.
          WonderLab explores what is possible. Sanctum helps translate intelligence into accountable decisions.
          Fieldworks brings selected ideas into practical environments.
        </p>
        <a href="https://atlassanctum.me" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[var(--forest)] hover:underline">
          Visit Atlas Sanctum <ArrowRight className="h-3 w-3" />
        </a>
      </div>

      <div className="mt-12 flex gap-4">
        <Link href="/discover">
          <Button className="bg-[var(--forest)] text-white hover:bg-[var(--forest-light)]">
            Explore Wonder Garden
          </Button>
        </Link>
        <Link href="/contribute">
          <Button variant="outline">Contribute</Button>
        </Link>
      </div>
    </div>
  );
}
