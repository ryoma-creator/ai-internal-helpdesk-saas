"use client";

import { useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Upload, FileText, Loader2, CheckCircle2 } from "lucide-react";
import type { UploadResponse } from "@/lib/types";
import { useI18n } from "@/lib/i18n/context";

export default function UploadForm() {
  const { t } = useI18n();
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [result, setResult] = useState<UploadResponse | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0] ?? null;

    if (selected && !selected.name.toLowerCase().endsWith(".pdf")) {
      toast.error(t.uploadForm.onlyPdf);
      e.target.value = "";
      setFile(null);
      return;
    }

    setFile(selected);
    setResult(null);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!file) {
      toast.error(t.uploadForm.selectFirst);
      return;
    }

    setIsUploading(true);
    setResult(null);

    const toastId = toast.loading(t.uploadForm.uploading);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data: UploadResponse = await res.json();

      if (!res.ok || !data.success) {
        toast.error(data.error ?? t.uploadForm.failed, { id: toastId });
        setResult(data);
        return;
      }

      toast.success(
        `${data.chunksCreated} ${t.uploadForm.successChunks}`,
        { id: toastId },
      );
      setResult(data);

      // Reset file input
      setFile(null);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : t.uploadForm.networkError;
      toast.error(`${t.uploadForm.failed}: ${message}`, { id: toastId });
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Upload className="size-5" />
          {t.uploadForm.cardTitle}
        </CardTitle>
        <CardDescription>
          {t.uploadForm.cardDesc}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="pdf-file">{t.uploadForm.pdfLabel}</Label>
            <Input
              ref={inputRef}
              id="pdf-file"
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleFileChange}
              disabled={isUploading}
              className="cursor-pointer file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-primary file:px-3 file:py-1 file:text-xs file:font-medium file:text-primary-foreground hover:file:bg-primary/90"
            />
          </div>

          {file && (
            <div className="flex items-center gap-2 rounded-md border bg-muted/50 px-3 py-2 text-sm">
              <FileText className="size-4 shrink-0 text-muted-foreground" />
              <span className="truncate">{file.name}</span>
              <span className="ml-auto shrink-0 text-muted-foreground">
                {(file.size / 1024).toFixed(0)} KB
              </span>
            </div>
          )}

          <Button type="submit" disabled={!file || isUploading}>
            {isUploading ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                {t.uploadForm.processing}
              </>
            ) : (
              <>
                <Upload className="size-4" />
                {t.uploadForm.uploadAndProcess}
              </>
            )}
          </Button>
        </form>

        {/* ── Result ────────────────────────────── */}
        {result?.success && (
          <>
            <Separator className="my-4" />
            <div className="flex flex-col gap-2 rounded-md border border-green-200 bg-green-50 p-4 text-sm dark:border-green-900 dark:bg-green-950">
              <div className="flex items-center gap-2 font-medium text-green-700 dark:text-green-300">
                <CheckCircle2 className="size-4" />
                {t.uploadForm.successTitle}
              </div>
              <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-muted-foreground">
                <span className="font-medium">{t.uploadForm.documentId}</span>
                <code className="truncate text-xs">{result.documentId}</code>
                <span className="font-medium">{t.uploadForm.chunksCreated}</span>
                <span>{result.chunksCreated}</span>
              </div>
            </div>
          </>
        )}

        {result && !result.success && (
          <>
            <Separator className="my-4" />
            <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
              {result.error}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
