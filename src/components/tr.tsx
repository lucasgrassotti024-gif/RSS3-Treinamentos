"use client";

import { useApp } from "@/context/app-context";
import { uiTranslations } from "@/lib/i18n-ui";

/**
 * Traduz um texto de interface escrito em pt-BR (idioma padrão) para o idioma ativo.
 * O dicionário centralizado fica em `src/lib/i18n-ui.ts`. Se não houver tradução, mantém o pt-BR.
 */
export function translateUi(text: string, locale: string): string {
  if (locale === "pt-BR") return text;
  const entry = uiTranslations[text];
  if (!entry) return text;
  return (locale === "en" ? entry[0] : entry[1]) || text;
}

export function useTr() {
  const { locale } = useApp();
  return (text: string) => translateUi(text, locale);
}

export function T({ children }: { children: string }) {
  const { locale } = useApp();
  return <>{translateUi(children, locale)}</>;
}
