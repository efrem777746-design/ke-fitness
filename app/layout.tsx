import type { Metadata } from "next";
import { LanguageProvider } from "../components/Language";
import { getLanguage } from "../lib/i18n/server";
import "./globals.css";

import "@fontsource-variable/noto-sans-georgian";
export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getLanguage();
  return t.meta;
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const language = await getLanguage();
  return (
    <html lang={language.locale}>
      <body><LanguageProvider value={language}>{children}</LanguageProvider></body>
    </html>
  );
}
