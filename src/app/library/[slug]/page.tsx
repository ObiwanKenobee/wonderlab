import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { RESOURCES } from "@/data/library";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return RESOURCES.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const resource = RESOURCES.find((r) => r.slug === slug);
  return { title: resource?.title ?? "Resource not found" };
}

export default async function LibraryResourcePage({ params }: Props) {
  const { slug } = await params;
  const resource = RESOURCES.find((r) => r.slug === slug);
  if (!resource) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link href="/library" className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-3.5 w-3.5" /> Discovery Library
      </Link>

      <div className="flex flex-wrap gap-2">
        <Badge variant="outline" className="text-xs">{resource.category}</Badge>
        <Badge variant="secondary" className="text-xs capitalize">{resource.difficulty}</Badge>
        {resource.reading_time_minutes && (
          <Badge variant="outline" className="text-xs">{resource.reading_time_minutes} min read</Badge>
        )}
      </div>

      <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{resource.title}</h1>
      <p className="mt-4 text-lg text-muted-foreground leading-relaxed">{resource.description}</p>

      <div className="mt-10 rounded-xl border border-border/60 bg-muted/20 p-8 text-center">
        <p className="text-muted-foreground">Full article content coming soon.</p>
        <p className="mt-2 text-sm text-muted-foreground">
          The Discovery Library is being built incrementally. Check back as content is added.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {resource.tags.map((t) => (
          <Badge key={t} variant="secondary" className="text-xs">{t}</Badge>
        ))}
      </div>
    </div>
  );
}
