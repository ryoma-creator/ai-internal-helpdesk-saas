"use client";

import { useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Send,
  Loader2,
  User,
  Bot,
  FileText,
} from "lucide-react";
import type { AskResponse, MatchedChunk } from "@/lib/types";
import type { Dictionary } from "@/lib/i18n/types";
import { useI18n } from "@/lib/i18n/context";

// ── Types ────────────────────────────────────

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: MatchedChunk[];
  mode?: "mock" | "live";
}

const TOP_K_OPTIONS = [3, 5, 8] as const;

// ── Component ────────────────────────────────

export default function AskForm() {
  const { t } = useI18n();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [question, setQuestion] = useState("");
  const [topK, setTopK] = useState<number>(5);
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  function scrollToBottom() {
    setTimeout(() => {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const trimmed = question.trim();
    if (!trimmed) {
      toast.error(t.askForm.enterQuestion);
      return;
    }

    // Add user message
    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setQuestion("");
    setIsLoading(true);
    scrollToBottom();

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed, topK }),
      });

      const data: AskResponse = await res.json();

      if (!res.ok || data.error) {
        toast.error(data.error ?? t.askForm.somethingWrong);
        const errMsg: ChatMessage = {
          id: crypto.randomUUID(),
          role: "assistant",
          content: data.error ?? t.askForm.errorRetry,
        };
        setMessages((prev) => [...prev, errMsg]);
      } else {
        const assistantMsg: ChatMessage = {
          id: crypto.randomUUID(),
          role: "assistant",
          content: data.answer,
          sources: data.sources,
          mode: data.mode,
        };
        setMessages((prev) => [...prev, assistantMsg]);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : t.askForm.networkError;
      toast.error(`${t.askForm.somethingWrong}: ${message}`);
      const errMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: t.askForm.networkError,
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setIsLoading(false);
      scrollToBottom();
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      e.currentTarget.form?.requestSubmit();
    }
  }

  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      {/* ── Chat messages ────────────────────── */}
      <div className="flex min-h-[300px] flex-col gap-4 rounded-lg border bg-muted/30 p-4">
        {messages.length === 0 && (
          <div className="flex flex-1 items-center justify-center text-muted-foreground">
            <p className="text-center text-sm">
              {t.askForm.emptyState}
              <br />
              <span className="text-xs">
                {t.askForm.emptyHint}
              </span>
            </p>
          </div>
        )}

        {messages.map((msg) => (
          <div key={msg.id} className="flex flex-col gap-2">
            {/* Bubble */}
            <div
              className={`flex gap-3 ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {msg.role === "assistant" && (
                <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Bot className="size-4" />
                </div>
              )}

              <div className="flex flex-col gap-1">
                <div
                  className={`max-w-[80%] rounded-lg px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-card border shadow-sm"
                  }`}
                >
                  {msg.content}
                </div>
                {msg.role === "assistant" && msg.mode && (
                  <Badge
                    variant={msg.mode === "live" ? "default" : "secondary"}
                    className="w-fit text-[9px] font-mono"
                  >
                    {msg.mode === "live" ? "LIVE" : "MOCK"}
                  </Badge>
                )}
              </div>

              {msg.role === "user" && (
                <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                  <User className="size-4" />
                </div>
              )}
            </div>

            {/* Sources accordion */}
            {msg.sources && msg.sources.length > 0 && (
              <SourcesViewer sources={msg.sources} t={t} />
            )}
          </div>
        ))}

        {/* Loading indicator */}
        {isLoading && (
          <div className="flex gap-3">
            <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Bot className="size-4" />
            </div>
            <div className="flex items-center gap-2 rounded-lg border bg-card px-4 py-3 text-sm shadow-sm">
              <Loader2 className="size-4 animate-spin text-muted-foreground" />
              <span className="text-muted-foreground">{t.askForm.thinking}</span>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* ── Input area ───────────────────────── */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        {/* TopK selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">{t.askForm.sources}</span>
          {TOP_K_OPTIONS.map((k) => (
            <Button
              key={k}
              type="button"
              variant={topK === k ? "default" : "outline"}
              size="xs"
              onClick={() => setTopK(k)}
            >
              Top {k}
            </Button>
          ))}
        </div>

        <div className="flex gap-2">
          <Textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t.askForm.placeholder}
            disabled={isLoading}
            className="min-h-[44px] resize-none"
            rows={1}
          />
          <Button
            type="submit"
            disabled={isLoading || !question.trim()}
            size="icon"
            className="shrink-0 self-end"
          >
            {isLoading ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Send className="size-4" />
            )}
            <span className="sr-only">{t.askForm.send}</span>
          </Button>
        </div>
      </form>
    </div>
  );
}

// ── Sources viewer ──────────────────────────

function SourcesViewer({ sources, t }: { sources: MatchedChunk[]; t: Dictionary }) {
  return (
    <div className="ml-10 mr-10">
      <Separator className="my-1" />
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="sources" className="border-0">
          <AccordionTrigger className="py-2 text-xs text-muted-foreground hover:no-underline">
            <span className="flex items-center gap-1.5">
              <FileText className="size-3" />
              {sources.length} {t.askForm.sourcesFound}
            </span>
          </AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-col gap-2">
              {sources.map((source, i) => (
                <div
                  key={source.id}
                  className="rounded-md border bg-muted/50 p-3 text-xs"
                >
                  <div className="mb-2 flex items-center gap-2">
                    <Badge variant="outline" className="text-[10px]">
                      {t.askForm.source} {i + 1}
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="text-[10px] font-mono"
                    >
                      {(source.similarity * 100).toFixed(1)}% {t.askForm.match}
                    </Badge>
                  </div>
                  <p className="leading-relaxed text-muted-foreground whitespace-pre-wrap">
                    {source.content.length > 500
                      ? `${source.content.slice(0, 500)}…`
                      : source.content}
                  </p>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
