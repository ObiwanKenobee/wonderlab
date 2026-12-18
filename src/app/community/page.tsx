import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = { title: "Wonder Community" };

const COMMUNITY_FEATURES = [
  { icon: "🔬", title: "Experiment Gallery", description: "Browse and share documented experiments from the community." },
  { icon: "🚀", title: "Community Projects", description: "Discover and collaborate on open AI projects." },
  { icon: "📓", title: "Discovery Journals", description: "Publish research notes, observations and findings." },
  { icon: "📖", title: "Tutorials", description: "Share and learn from community-written guides." },
  { icon: "💬", title: "Discussions", description: "Ask questions, share ideas and collaborate." },
  { icon: "🤝", title: "Collaboration", description: "Find collaborators for research and creative projects." },
];

export default function CommunityPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-widest text-muted-foreground">Wonder Community</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">Share Discoveries</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground leading-relaxed">
          A collaborative environment for people who want to explore and build together. Share experiments, publish projects and contribute to an open knowledge ecosystem.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {COMMUNITY_FEATURES.map(({ icon, title, description }) => (
          <div key={title} className="rounded-xl border border-border/60 bg-card p-6">
            <span className="text-2xl">{icon}</span>
            <h3 className="mt-3 font-semibold">{title}</h3>
            <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{description}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 rounded-2xl border border-[var(--gold)]/30 bg-[var(--gold)]/5 p-10 text-center">
        <Badge variant="outline" className="mb-4 border-[var(--gold)]/40 text-[var(--gold)]">Coming Soon</Badge>
        <h2 className="text-2xl font-bold">Community is Opening Soon</h2>
        <p className="mt-3 mx-auto max-w-xl text-muted-foreground leading-relaxed">
          The Wonder Community is being built. Create an account to be among the first to share your experiments and connect with other explorers.
        </p>
        <Link href="/auth/signup" className="mt-6 inline-block">
          <Button className="bg-[var(--forest)] text-white hover:bg-[var(--forest-light)] gap-2">
            Join WonderLab <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
