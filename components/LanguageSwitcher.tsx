"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useI18n } from "@/lib/i18n/context";
import { locales, type Locale } from "@/lib/i18n";
import { GlobeIcon } from "lucide-react";

export default function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();

  return (
    <Select value={locale} onValueChange={(v) => setLocale(v as Locale)}>
      <SelectTrigger className="w-auto gap-1.5 border-0 bg-transparent px-2 text-xs shadow-none focus:ring-0">
        <GlobeIcon className="size-4 shrink-0" />
        <SelectValue />
      </SelectTrigger>
      <SelectContent
        align="end"
        className="max-h-[320px]"
      >
        {locales.map((l) => (
          <SelectItem key={l.code} value={l.code} className="text-xs">
            <span className="mr-2">{l.flag}</span>
            {l.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
