import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { RESOURCES, LIBRARY_CATEGORIES, LEARNING_PATHWAYS } from "@/data/library";

export const metadata: Metadata = { title: "Discovery Library" };

export default function LibraryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-widest text-muted-foreground">Discovery Library</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">Learn Through Wonder</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground leading-relaxed">
          Accessible introductions to AI, science and technology. Interactive explanations, guided pathways and practical demonstrations.
        </p>
      </div>

      {/* Learning Pathways */}
      <section className="mb-16">
        <h2 className="mb-6 text-2xl font-bold tracking-tight">Learning Pathways</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LEARNING_PATHWAYS.map((pathway) => (
            <div key={pathway.id} className="rounded-xl border border-border/60 bg-card p-5">
              <span className="text-2xl">{pathway.icon}</span>
              <h3 className="mt-2 font-semibold">{pathway.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{pathway.description}</p>
              <p className="mt-3 text-xs text-muted-foreground">{pathway.steps} steps</p>
            </div>
          ))}
        </div>
      </section>

      {/* Resources */}
      <section>
        <h2 className="mb-6 text-2xl font-bold tracking-tight">Resources</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {RESOURCES.map((resource) => (
            <Link
              key={resource.id}
              href={`/library/${resource.slug}`}
              className="group flex flex-col rounded-xl border border-border/60 bg-card p-6 transition-all hover:border-border hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-2">
                <Badge variant="outline" className="text-xs">{resource.category}</Badge>
                <Badge
                  variant="secondary"
                  className="text-xs capitalize"
                >
                  {resource.difficulty}
                </Badge>
              </div>
              <h3 className="mt-3 font-semibold leading-snug">{resource.title}</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed line-clamp-3">
                {resource.description}
              </p>
              {resource.reading_time_minutes && (
                <p className="mt-3 text-xs text-muted-foreground">{resource.reading_time_minutes} min read</p>
              )}
            </Link>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mt-16">
        <h2 className="mb-6 text-2xl font-bold tracking-tight">Browse by Topic</h2>
        <div className="flex flex-wrap gap-2">
          {LIBRARY_CATEGORIES.map((cat) => (
            <Badge key={cat} variant="outline" className="cursor-pointer text-sm hover:bg-muted">
              {cat}
            </Badge>
          ))}
        </div>
      </section>
    </div>
  );
}
