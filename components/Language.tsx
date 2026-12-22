"use client";

import { createContext, Fragment, useContext, useTransition, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { languageCookie, languages, locales, type Locale } from "../lib/i18n";
import type { LanguageData } from "../lib/i18n/server";

const Language = createContext<LanguageData | null>(null);
export function LanguageProvider({ value, children }: { value: LanguageData; children: ReactNode }) {
  return <Language.Provider value={value}>{children}</Language.Provider>;
}

export function useLanguage() {
  const value = useContext(Language);
  if (!value) throw new Error("Missing LanguageProvider");
  return value;
}

export function LanguageSwitcher() {
  const { locale, t } = useLanguage();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function select(code: Locale) {
    if (code === locale) return;
    document.cookie = `${languageCookie}=${code}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
    // Refresh server text and metadata without losing form state, query parameters or anchors.
    startTransition(() => router.refresh());
  }

  return (
    <div role="group" aria-label={t.language} aria-busy={pending} className="flex items-center text-xs">
      {locales.map((code, index) => (
        <Fragment key={code}>
          {index > 0 && <span aria-hidden="true" className="text-white/35">/</span>}
          <button type="button" lang={code} aria-label={languages[code]} title={languages[code]}
            aria-pressed={code === locale} disabled={pending} onClick={() => select(code)}
            className="min-h-11 min-w-11 rounded-lg font-semibold text-white/65 transition-colors hover:text-white aria-pressed:text-white aria-pressed:underline aria-pressed:underline-offset-4">
            {code.toUpperCase()}
          </button>
        </Fragment>
      ))}
    </div>
  );
}
