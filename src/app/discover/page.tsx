import type { Metadata } from "next";
import { ModelCatalogue } from "@/components/discover/model-catalogue";

export const metadata: Metadata = { title: "Wonder Garden — Discover Open Models" };

export default function DiscoverPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-widest text-muted-foreground">Wonder Garden</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">Discover Open Intelligence</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground leading-relaxed">
          A curated collection of open-weight AI models across general intelligence, African languages,
          visual understanding, earth observation, creative generation and physical intelligence.
        </p>
      </div>
      <ModelCatalogue />
    </div>
  );
}
