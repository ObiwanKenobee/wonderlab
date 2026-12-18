"use client";

import { useState } from "react";
import { Send, AlertTriangle, Copy, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { MODELS } from "@/data/models";

const AVAILABLE_MODELS = MODELS.filter((m) => m.status === "available" && m.modalities.includes("text"));

interface Message {
  role: "user" | "assistant";
  content: string;
  isDemoMode?: boolean;
}

const DEMO_RESPONSES: Record<string, string> = {
  default: "This is a demonstration response. To run real model inference, configure a valid provider API key in your environment settings. The actual model would process your prompt and return a genuine response based on its training.",
  "what is": "This is a demonstration response. In a live environment with a configured inference provider, the selected model would answer your question based on its training data and capabilities.",
  "explain": "This is a demonstration response. With a real inference provider configured, the model would provide a detailed explanation tailored to your prompt.",
  "write": "This is a demonstration response. A configured model would generate the requested content based on your instructions and its capabilities.",
};

function getDemoResponse(prompt: string): string {
  const lower = prompt.toLowerCase();
  for (const [key, response] of Object.entries(DEMO_RESPONSES)) {
    if (key !== "default" && lower.includes(key)) return response;
  }
  return DEMO_RESPONSES.default;
}

export function PlaygroundInterface() {
  const [selectedModelId, setSelectedModelId] = useState<string>(AVAILABLE_MODELS[0]?.id ?? "");
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const selectedModel = AVAILABLE_MODELS.find((m) => m.id === selectedModelId);

  async function handleSubmit() {
    if (!prompt.trim() || isLoading) return;
    const userMessage: Message = { role: "user", content: prompt };
    setMessages((prev) => [...prev, userMessage]);
    setPrompt("");
    setIsLoading(true);

    // Simulate latency for demo mode
    await new Promise((r) => setTimeout(r, 800));

    const assistantMessage: Message = {
      role: "assistant",
      content: getDemoResponse(userMessage.content),
      isDemoMode: true,
    };
    setMessages((prev) => [...prev, assistantMessage]);
    setIsLoading(false);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleSubmit();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
      {/* Sidebar */}
      <div className="space-y-6">
        <div>
          <label className="mb-2 block text-sm font-medium">Model</label>
          <Select value={selectedModelId} onValueChange={(value: string | null) => value && setSelectedModelId(value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select a model" />
            </SelectTrigger>
            <SelectContent>
              {AVAILABLE_MODELS.map((m) => (
                <SelectItem key={m.id} value={m.id}>
                  {m.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {selectedModel && (
          <div className="rounded-lg border border-border/60 bg-muted/20 p-4 text-sm space-y-2">
            <p className="font-medium">{selectedModel.name}</p>
            <p className="text-xs text-muted-foreground">{selectedModel.developer}</p>
            <Separator />
            <p className="text-xs text-muted-foreground leading-relaxed line-clamp-4">{selectedModel.description}</p>
            <div className="flex flex-wrap gap-1 pt-1">
              {selectedModel.modalities.map((m) => (
                <Badge key={m} variant="outline" className="text-xs capitalize">{m}</Badge>
              ))}
            </div>
          </div>
        )}

        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 dark:border-amber-900/40 dark:bg-amber-950/20">
          <div className="flex gap-2">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
            <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
              <span className="font-medium">Demonstration mode.</span> Configure a provider API key to run real inference.
            </p>
          </div>
        </div>
      </div>

      {/* Chat area */}
      <div className="flex flex-col rounded-xl border border-border/60 bg-card">
        <div className="flex items-center justify-between border-b border-border/60 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">{selectedModel?.name ?? "No model selected"}</span>
            <Badge variant="outline" className="text-xs">Demo Mode</Badge>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMessages([])}
            title="Clear conversation"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-[400px] max-h-[500px]">
          {messages.length === 0 && (
            <div className="flex h-full items-center justify-center text-center text-muted-foreground">
              <div>
                <p className="text-sm">Select a model and enter a prompt to begin.</p>
                <p className="mt-1 text-xs">Press ⌘+Enter to send.</p>
              </div>
            </div>
          )}
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[80%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-[var(--forest)] text-white"
                    : "bg-muted border border-border/60"
                }`}
              >
                {msg.isDemoMode && (
                  <p className="mb-2 text-xs font-medium text-amber-600 dark:text-amber-400">
                    ⚠ Demonstration — not a real model output
                  </p>
                )}
                {msg.content}
                {msg.role === "assistant" && (
                  <button
                    onClick={() => navigator.clipboard.writeText(msg.content)}
                    className="mt-2 flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                  >
                    <Copy className="h-3 w-3" /> Copy
                  </button>
                )}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="rounded-xl bg-muted border border-border/60 px-4 py-3">
                <div className="flex gap-1">
                  <span className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce [animation-delay:0ms]" />
                  <span className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce [animation-delay:150ms]" />
                  <span className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce [animation-delay:300ms]" />
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-border/60 p-4">
          <div className="flex gap-3">
            <Textarea
              placeholder="Enter your prompt… (⌘+Enter to send)"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={3}
              className="resize-none"
            />
            <Button
              onClick={handleSubmit}
              disabled={!prompt.trim() || isLoading}
              className="self-end bg-[var(--forest)] text-white hover:bg-[var(--forest-light)]"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
