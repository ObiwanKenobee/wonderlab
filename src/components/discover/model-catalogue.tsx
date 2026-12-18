"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MODELS, MODEL_CATEGORIES } from "@/data/models";
import type { ModelCategory } from "@/types";
import { cn } from "@/lib/utils";

export function ModelCatalogue() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<ModelCategory | "all">("all");

  const filtered = useMemo(() => {
    return MODELS.filter((m) => {
      const matchesCategory = activeCategory === "all" || m.category === activeCategory;
      const q = query.toLowerCase();
      const matchesQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.developer.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.tags.some((t) => t.includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [query, activeCategory]);

  return (
    <div>
      {/* Search */}
      <div className="relative mb-6 max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search models, developers, capabilities…"
          className="pl-9"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {/* Category filters */}
      <div className="mb-8 flex flex-wrap gap-2">
        <Button
          variant={activeCategory === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => setActiveCategory("all")}
          className={cn(activeCategory === "all" && "bg-[var(--forest)] text-white hover:bg-[var(--forest-light)]")}
        >
          All
        </Button>
        {MODEL_CATEGORIES.map(({ id, label, icon }) => (
          <Button
            key={id}
            variant={activeCategory === id ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveCategory(id as ModelCategory)}
            className={cn(activeCategory === id && "bg-[var(--forest)] text-white hover:bg-[var(--forest-light)]")}
          >
            {icon} {label}
          </Button>
        ))}
      </div>

      {/* Results count */}
      <p className="mb-6 text-sm text-muted-foreground">
        {filtered.length} model{filtered.length !== 1 ? "s" : ""}
        {activeCategory !== "all" && ` in ${MODEL_CATEGORIES.find((c) => c.id === activeCategory)?.label}`}
      </p>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center text-muted-foreground">
          No models found. Try a different search or category.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((model) => (
            <Link
              key={model.id}
              href={`/discover/models/${model.slug}`}
              className="group flex flex-col rounded-xl border border-border/60 bg-card p-6 transition-all hover:border-border hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="truncate font-semibold">{model.name}</h3>
                  <p className="text-xs text-muted-foreground">{model.developer}</p>
                </div>
                <Badge
                  variant={model.status === "available" ? "default" : "secondary"}
                  className={cn(
                    "shrink-0 text-xs capitalize",
                    model.status === "available" && "bg-[var(--forest)]/10 text-[var(--forest)] border-[var(--forest)]/20"
                  )}
                >
                  {model.status}
                </Badge>
              </div>

              <p className="mt-3 flex-1 text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                {model.description}
              </p>

              <div className="mt-4 space-y-2">
                {model.size && (
                  <p className="text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">Size:</span> {model.size}
                  </p>
                )}
                <p className="text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">License:</span> {model.license}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1">
                {model.modalities.map((m) => (
                  <Badge key={m} variant="outline" className="text-xs capitalize">{m}</Badge>
                ))}
                {model.tags.slice(0, 2).map((t) => (
                  <Badge key={t} variant="secondary" className="text-xs">{t}</Badge>
                ))}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
