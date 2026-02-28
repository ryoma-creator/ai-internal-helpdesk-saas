"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Upload, MessageCircleQuestion } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function AppHeader() {
  const { t } = useI18n();
  const [isDemo, setIsDemo] = useState(false);

  useEffect(() => {
    fetch("/api/status")
      .then((r) => r.json())
      .then((data) => setIsDemo(data.demo === true))
      .catch(() => {});
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 max-w-4xl items-center gap-4 px-4">
        <Link href="/" className="text-lg font-bold tracking-tight">
          {t.common.appName}
        </Link>

        {isDemo && (
          <Badge variant="secondary" className="text-[10px] font-mono">
            DEMO
          </Badge>
        )}

        <Separator orientation="vertical" className="h-6" />

        <nav className="flex items-center gap-1">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/upload">
              <Upload className="size-4" />
              {t.common.upload}
            </Link>
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/ask">
              <MessageCircleQuestion className="size-4" />
              {t.common.ask}
            </Link>
          </Button>
        </nav>

        <div className="ml-auto">
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
