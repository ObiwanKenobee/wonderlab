import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: `Community: ${slug}` };
}

export default async function CommunityDetailPage({ params }: Props) {
  const { slug } = await params;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link href="/community" className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-3.5 w-3.5" /> Wonder Community
      </Link>

      <div className="rounded-xl border border-dashed border-border bg-muted/20 py-16 text-center">
        <p className="text-muted-foreground">Community content coming soon.</p>
        <p className="mt-2 text-sm text-muted-foreground">Post: {slug}</p>
      </div>
    </div>
  );
}
