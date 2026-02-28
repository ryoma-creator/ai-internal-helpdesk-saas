"use client";

import AskForm from "@/components/AskForm";
import { useI18n } from "@/lib/i18n/context";

export default function AskPage() {
  const { t } = useI18n();

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold tracking-tight">
          {t.askPage.title}
        </h1>
        <p className="mt-1 text-muted-foreground">
          {t.askPage.description}
        </p>
      </div>
      <AskForm />
    </div>
  );
}
