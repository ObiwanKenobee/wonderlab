import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: `Project: ${slug}` };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link href="/projects" className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-3.5 w-3.5" /> Wonder Projects
      </Link>

      <div className="rounded-xl border border-dashed border-border bg-muted/20 py-16 text-center">
        <p className="text-muted-foreground">Project detail page coming soon.</p>
        <p className="mt-2 text-sm text-muted-foreground">Project: {slug}</p>
      </div>
    </div>
  );
}
