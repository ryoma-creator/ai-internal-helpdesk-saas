"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Upload,
  MessageCircleQuestion,
  FileText,
  Brain,
  Search,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

export default function HomePage() {
  const { t } = useI18n();

  const steps = [
    {
      icon: Upload,
      title: t.home.step1Title,
      description: t.home.step1Desc,
    },
    {
      icon: Search,
      title: t.home.step2Title,
      description: t.home.step2Desc,
    },
    {
      icon: Brain,
      title: t.home.step3Title,
      description: t.home.step3Desc,
    },
  ];

  return (
    <div className="flex flex-col items-center gap-12 py-8">
      {/* ── Hero ──────────────────────────────── */}
      <section className="flex max-w-xl flex-col items-center gap-6 text-center">
        <div className="flex size-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
          <FileText className="size-8" />
        </div>

        <div className="flex flex-col gap-3">
          <h1 className="text-4xl font-bold tracking-tight">
            {t.common.appName}
          </h1>
          <p className="text-lg text-muted-foreground">
            {t.home.heroDescription}
          </p>
        </div>

        <div className="flex gap-3">
          <Button size="lg" asChild>
            <Link href="/upload">
              <Upload className="size-4" />
              {t.home.uploadPdf}
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/ask">
              <MessageCircleQuestion className="size-4" />
              {t.home.askQuestions}
            </Link>
          </Button>
        </div>
      </section>

      <Separator className="max-w-md" />

      {/* ── How it works ─────────────────────── */}
      <section className="flex w-full max-w-2xl flex-col items-center gap-6">
        <h2 className="text-xl font-semibold tracking-tight">
          {t.home.howItWorks}
        </h2>

        <div className="grid w-full gap-4 sm:grid-cols-3">
          {steps.map((step) => (
            <Card key={step.title} className="text-center">
              <CardContent className="flex flex-col items-center gap-3 pt-2">
                <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                  <step.icon className="size-5 text-muted-foreground" />
                </div>
                <h3 className="text-sm font-semibold">{step.title}</h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* ── Tech badges ──────────────────────── */}
      <section className="flex flex-wrap justify-center gap-2 text-xs text-muted-foreground">
        {[
          "Next.js",
          "TypeScript",
          "Supabase",
          "pgvector",
          "OpenAI",
          "GPT-4.1",
          "Tailwind",
          "shadcn/ui",
        ].map((tech) => (
          <span
            key={tech}
            className="rounded-full border px-3 py-1"
          >
            {tech}
          </span>
        ))}
      </section>
    </div>
  );
}
