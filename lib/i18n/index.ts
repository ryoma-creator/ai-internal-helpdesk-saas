import type { Dictionary, Locale } from "./types";

import en from "./locales/en";
import ja from "./locales/ja";
import zh from "./locales/zh";
import ko from "./locales/ko";
import es from "./locales/es";
import fr from "./locales/fr";
import de from "./locales/de";
import pt from "./locales/pt";
import it from "./locales/it";
import ru from "./locales/ru";
import ar from "./locales/ar";
import hi from "./locales/hi";
import th from "./locales/th";
import vi from "./locales/vi";
import id from "./locales/id";
import tr from "./locales/tr";
import nl from "./locales/nl";
import pl from "./locales/pl";
import sv from "./locales/sv";

/** All dictionaries keyed by locale code */
export const dictionaries: Record<Locale, Dictionary> = {
  en, ja, zh, ko,
  es, fr, de, pt, it,
  ru, ar, hi, th, vi,
  id, tr, nl, pl, sv,
};

/** Locale metadata for the language switcher */
export interface LocaleMeta {
  code: Locale;
  label: string;   // Native name
  flag: string;     // Emoji flag
}

export const locales: LocaleMeta[] = [
  { code: "en", label: "English",          flag: "🇺🇸" },
  { code: "ja", label: "日本語",            flag: "🇯🇵" },
  { code: "zh", label: "中文（简体）",      flag: "🇨🇳" },
  { code: "ko", label: "한국어",            flag: "🇰🇷" },
  { code: "es", label: "Español",          flag: "🇪🇸" },
  { code: "fr", label: "Français",         flag: "🇫🇷" },
  { code: "de", label: "Deutsch",          flag: "🇩🇪" },
  { code: "pt", label: "Português",        flag: "🇧🇷" },
  { code: "it", label: "Italiano",         flag: "🇮🇹" },
  { code: "ru", label: "Русский",          flag: "🇷🇺" },
  { code: "ar", label: "العربية",          flag: "🇸🇦" },
  { code: "hi", label: "हिन्दी",           flag: "🇮🇳" },
  { code: "th", label: "ไทย",             flag: "🇹🇭" },
  { code: "vi", label: "Tiếng Việt",      flag: "🇻🇳" },
  { code: "id", label: "Bahasa Indonesia", flag: "🇮🇩" },
  { code: "tr", label: "Türkçe",          flag: "🇹🇷" },
  { code: "nl", label: "Nederlands",      flag: "🇳🇱" },
  { code: "pl", label: "Polski",          flag: "🇵🇱" },
  { code: "sv", label: "Svenska",         flag: "🇸🇪" },
];

/** Default locale */
export const DEFAULT_LOCALE: Locale = "en";

/** localStorage key */
export const LOCALE_STORAGE_KEY = "ai-helpdesk-locale";

export type { Dictionary, Locale };
