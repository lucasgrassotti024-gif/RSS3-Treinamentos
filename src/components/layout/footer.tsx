"use client";


import { T } from "@/components/tr";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/app-context";
import { ShieldCheck } from "lucide-react";

export function Footer() {
  const { t } = useApp();
  const pathname = usePathname();

  // Na página da IA, mantemos o layout imersivo estilo ChatGPT/Claude (sem footer ocupando espaço)
  if (pathname === "/ia") {
    return null;
  }

  return (
    <footer className="border-t bg-card text-muted-foreground mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-orange-500" />
          <span className="font-semibold text-foreground">
            RSS3 Treinamentos
          </span>
          <span>— {t.common.companyName}</span>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
          <Link
            href="/validar"
            className="text-primary hover:underline font-semibold flex items-center gap-1"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span><T>Validar Certificado</T></span>
          </Link>
          <span>•</span>
          <span><T>Ambiente de Demonstração Técnico</T></span>
          <span>•</span>
          <span><T>Fase 1: Fundação</T></span>
          <span>•</span>
          <span>© 2026 RSS3</span>
        </div>
      </div>
    </footer>
  );
}
