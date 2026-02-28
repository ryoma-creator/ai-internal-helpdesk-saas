"use client";

import UploadForm from "@/components/UploadForm";
import { useI18n } from "@/lib/i18n/context";

export default function UploadPage() {
  const { t } = useI18n();

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold tracking-tight">
          {t.uploadPage.title}
        </h1>
        <p className="mt-1 text-muted-foreground">
          {t.uploadPage.description}
        </p>
      </div>
      <UploadForm />
    </div>
  );
}
