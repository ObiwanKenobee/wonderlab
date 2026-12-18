import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const FOOTER_LINKS = {
  Explore: [
    { href: "/discover", label: "Wonder Garden" },
    { href: "/experiments", label: "Experiments" },
    { href: "/playground", label: "Playground" },
    { href: "/projects", label: "Projects" },
  ],
  Learn: [
    { href: "/library", label: "Discovery Library" },
    { href: "/community", label: "Community" },
    { href: "/research", label: "Research" },
    { href: "/contribute", label: "Contribute" },
  ],
  About: [
    { href: "/about", label: "About WonderLab" },
    { href: "https://atlassanctum.me", label: "Atlas Sanctum" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <Sparkles className="h-5 w-5 text-[var(--gold)]" />
              <span className="text-sm uppercase tracking-widest">WonderLab</span>
            </Link>
            <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
              Explore Wonder. Discover Intelligence. Create Possibility.
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              An{" "}
              <a href="https://atlassanctum.me" className="underline underline-offset-2 hover:text-foreground">
                Atlas Sanctum
              </a>{" "}
              initiative.
            </p>
          </div>
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group}>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{group}</p>
              <ul className="space-y-2">
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Separator className="my-8" />
        <div className="flex flex-col items-center justify-between gap-4 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Atlas Sanctum. Open intelligence for human flourishing.</p>
          <p className="italic">Wonder → Discover → Experiment → Learn → Create → Share</p>
        </div>
      </div>
    </footer>
  );
}
