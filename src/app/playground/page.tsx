import type { Metadata } from "next";
import { PlaygroundInterface } from "@/components/playground/playground-interface";

export const metadata: Metadata = { title: "Model Playground" };

export default function PlaygroundPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-widest text-muted-foreground">Model Playground</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">Interact With Open Models</h1>
        <p className="mt-3 text-muted-foreground">
          Select a model, enter a prompt and explore the output. Configure parameters and compare results.
        </p>
      </div>
      <PlaygroundInterface />
    </div>
  );
}
