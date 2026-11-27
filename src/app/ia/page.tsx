"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Bot,
  Send,
  Plus,
  MessageSquare,
  Trash2,
  Menu,
  X,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  ChevronLeft,
  BookOpen,
  GraduationCap,
  Trophy,
  Award,
  Globe,
} from "lucide-react";
import { AIMessage, AICardAttachment, getLocalAIResponse } from "@/lib/ai-assistant-data";
import { DEMO_COURSES, DEMO_MBAS } from "@/lib/mock-data";
import { getStoredCertificates } from "@/lib/progress";
import { useApp } from "@/context/app-context";
import { Locale } from "@/types";

interface ChatSession {
  id: string;
  title: string;
  createdAt: string;
  messages: AIMessage[];
}

const STORAGE_KEY = "rss3_ai_chat_sessions";
const ACTIVE_SESSION_KEY = "rss3_ai_active_session_id";
const MEMORY_NOTES_KEY = "rss3_ai_user_memory_notes";

function createInitialSession(defaultTitle = "Nova Conversa"): ChatSession {
  return {
    id: `session-${Date.now()}`,
    title: defaultTitle,
    createdAt: new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "short" }),
    messages: [],
  };
}

export default function AssistantPage() {
  const { t, locale, setLocale } = useApp();
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string>("");
  const [memoryNotes, setMemoryNotes] = useState<string[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Fallbacks de i18n seguros para aiChat
  const aiT = t.aiChat || {
    title: "Copiloto IA",
    newChat: "Nova Conversa",
    newShort: "Nova",
    history: "Histórico",
    emptyStateTitle: "Tire sua dúvida",
    emptyStateSubtitle: "Pergunte qualquer coisa sobre treinamentos, normas industriais ou rotinas da plataforma.",
    inputPlaceholder: "Envie uma mensagem para o Copiloto RSS3...",
    backToSite: "Voltar ao Site",
    statusOnline: "Online",
    thinking: "Pensando...",
    footerDisclaimer: "Copiloto RSS3 • Verifique informações operacionais críticas nas normas técnicas e procedimentos formais.",
    prompts: {
      lotoTitle: "Lockout/Tagout (LOTO)",
      lotoDesc: "Procedimentos da NR-12",
      lotoQuery: "O que é LOTO na NR-12 e como aplicar?",
      confinedTitle: "Espaço Confinado",
      confinedDesc: "Diretrizes da NR-33 e PET",
      confinedQuery: "Quais os requisitos obrigatórios para entrada em Espaço Confinado pela NR-33?",
      certTitle: "Certificados",
      certDesc: "Emissão e validação pública",
      certQuery: "Como funciona a emissão e validação de certificados?",
    },
  };

  // Carrega histórico e notas de memória do localStorage no client
  useEffect(() => {
    try {
      const storedNotes = localStorage.getItem(MEMORY_NOTES_KEY);
      if (storedNotes) {
        setMemoryNotes(JSON.parse(storedNotes));
      }

      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: ChatSession[] = JSON.parse(stored);
        if (parsed.length > 0) {
          setSessions(parsed);
          const lastActive = localStorage.getItem(ACTIVE_SESSION_KEY);
          const activeExists = parsed.find((s) => s.id === lastActive);
          setActiveSessionId(activeExists ? activeExists.id : parsed[0].id);
          return;
        }
      }
    } catch {
      // fallback
    }

    const initial = createInitialSession();
    setSessions([initial]);
    setActiveSessionId(initial.id);
  }, []);

  // Salva notas de aprendizado permanente
  useEffect(() => {
    if (memoryNotes.length > 0) {
      try {
        localStorage.setItem(MEMORY_NOTES_KEY, JSON.stringify(memoryNotes));
      } catch {
        // storage restrito
      }
    }
  }, [memoryNotes]);

  // Salva no localStorage quando mudar
  useEffect(() => {
    if (sessions.length > 0) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
      } catch {
        // storage restrito
      }
    }
  }, [sessions]);

  useEffect(() => {
    if (activeSessionId) {
      try {
        localStorage.setItem(ACTIVE_SESSION_KEY, activeSessionId);
      } catch {
        // storage restrito
      }
    }
  }, [activeSessionId]);

  const activeSession = sessions.find((s) => s.id === activeSessionId) || sessions[0];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeSession?.messages, isLoading]);

  // Cria nova conversa
  const handleNewChat = () => {
    const newSession = createInitialSession();
    setSessions((prev) => [newSession, ...prev]);
    setActiveSessionId(newSession.id);
    setSidebarOpen(false);
  };

  // Exclui uma conversa
  const handleDeleteSession = (idToDelete: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const remaining = sessions.filter((s) => s.id !== idToDelete);
    if (remaining.length === 0) {
      const fresh = createInitialSession();
      setSessions([fresh]);
      setActiveSessionId(fresh.id);
    } else {
      setSessions(remaining);
      if (activeSessionId === idToDelete) {
        setActiveSessionId(remaining[0].id);
      }
    }
  };

  // Envia mensagem
  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text || isLoading || !activeSession) return;

    const currentSessionId = activeSession.id;
    const timeLabel = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const userMsgId = `user-${Math.random().toString(36).slice(2, 9)}`;

    const userMsg: AIMessage = {
      id: userMsgId,
      sender: "user",
      text,
      timestamp: timeLabel,
    };

    // Atualiza título da conversa se for a primeira mensagem do usuário
    const isFirstUserMsg = activeSession.messages.filter((m) => m.sender === "user").length === 0;
    const newTitle = isFirstUserMsg ? (text.length > 28 ? text.slice(0, 28) + "..." : text) : activeSession.title;

    setSessions((prev) =>
      prev.map((s) => {
        if (s.id === activeSession.id) {
          return {
            ...s,
            title: newTitle,
            messages: [...s.messages, userMsg],
          };
        }
        return s;
      })
    );

    if (!textToSend) {
      setInputValue("");
      // Mantém o cursor focado no campo para continuar digitando sem precisar clicar novamente
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    }
    setIsLoading(true);

    // Detecção inteligente de cards para anexar na resposta
    const detectAttachments = (replyText: string, queryText: string): AICardAttachment[] => {
      const attachments: AICardAttachment[] = [];
      const combined = `${queryText} ${replyText}`.toLowerCase();

      // 1. Detecção de Certificados (só exibe se o usuário tiver certificados emitidos no sistema!)
      if (
        combined.includes("certificado") ||
        combined.includes("diploma") ||
        combined.includes("conclusao") ||
        combined.includes("minhas conquistas")
      ) {
        const userCerts = getStoredCertificates();
        if (userCerts.length > 0) {
          userCerts.slice(0, 2).forEach((c) => {
            attachments.push({
              type: "certificate",
              id: c.id,
              title: `Certificado: ${c.courseTitle["pt-BR"] || "Curso Técnico"}`,
              description: `Código Canônico: ${c.validationCode}`,
              badge: "Emitido & Válido",
              href: "/certificados",
              meta: `Carga: ${c.workloadHours}h`,
            });
          });
        }
      }

      // 2. Detecção de Cursos
      DEMO_COURSES.forEach((course) => {
        const titlePt = (course.title["pt-BR"] || "").toLowerCase();
        const slug = course.slug.toLowerCase();
        if (
          combined.includes(course.id.toLowerCase()) ||
          (titlePt.length > 5 && combined.includes(titlePt)) ||
          (slug.length > 5 && combined.includes(slug)) ||
          (course.id.includes("nr12") && (combined.includes("nr-12") || combined.includes("nr 12") || combined.includes("loto"))) ||
          (course.id.includes("nr35") && (combined.includes("nr-35") || combined.includes("nr 35") || combined.includes("trabalho em altura"))) ||
          (course.id.includes("tubulacoes") && (combined.includes("tubula") || combined.includes("nbr 6493"))) ||
          (course.id.includes("nr11") && (combined.includes("nr-11") || combined.includes("nr 11") || combined.includes("ponte rolante"))) ||
          (course.id.includes("nr20") && (combined.includes("nr-20") || combined.includes("nr 20") || combined.includes("inflamaveis"))) ||
          (course.id.includes("excel") && combined.includes("excel")) ||
          (course.id.includes("power-bi") && (combined.includes("power bi") || combined.includes("powerbi"))) ||
          (course.id.includes("pcm") && combined.includes("pcm")) ||
          (course.id.includes("hidrojato") && combined.includes("hidrojato")) ||
          (course.id.includes("pintura") && combined.includes("pintura"))
        ) {
          if (!attachments.some((a) => a.id === course.id) && attachments.length < 3) {
            attachments.push({
              type: "course",
              id: course.id,
              title: course.title["pt-BR"],
              description: course.description["pt-BR"],
              badge: `${course.workloadHours} horas`,
              href: `/catalogo/${course.id}`,
              meta: `${course.modulesCount} módulos • ${course.lessonsCount} aulas`,
            });
          }
        }
      });

      // 3. Detecção de MBAs
      DEMO_MBAS.forEach((mba) => {
        const titlePt = (mba.title["pt-BR"] || "").toLowerCase();
        if (combined.includes("mba") || combined.includes(titlePt)) {
          if (!attachments.some((a) => a.id === mba.id) && attachments.length < 3) {
            attachments.push({
              type: "mba",
              id: mba.id,
              title: mba.title["pt-BR"],
              description: mba.subtitle ? mba.subtitle["pt-BR"] : "Formação Técnica Integrada",
              badge: "Formação Executiva",
              href: `/mbas/${mba.slug || mba.id}`,
              meta: `${mba.totalHours} horas • Trilha Integrada`,
            });
          }
        }
      });

      // 4. Detecção de Desafios / Provas
      if (
        combined.includes("prova") ||
        combined.includes("desafio") ||
        combined.includes("simulado") ||
        combined.includes("teste") ||
        combined.includes("avaliacao")
      ) {
        if (!attachments.some((a) => a.type === "exam") && attachments.length < 3) {
          attachments.push({
            type: "exam",
            id: "desafios-provas-geral",
            title: "Central de Desafios & Provas Industriais",
            description: "Simulados práticos com cenários reais de campo para testar seus conhecimentos.",
            badge: "Simulados & Prática",
            href: "/desafios",
            meta: "Pontuação XP & Ranking",
          });
        }
      }

      return attachments;
    };

    try {
      // Enviamos as últimas 16 mensagens como contexto para o Gemini ter memória contínua e lembrar de tudo na conversa!
      const recentHistory = activeSession.messages.slice(-16).map((m) => ({
        role: m.sender === "user" ? "user" : "assistant",
        text: m.text,
      }));

      const res = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history: recentHistory, locale, memoryNotes }),
      });

      if (res.ok) {
        const data = await res.json();
        const attachments = detectAttachments(data.reply, text);

        // Se a IA enviou pedidos explícitos de cards [CARD: tipo:id]
        if (Array.isArray(data.cardRequests)) {
          data.cardRequests.forEach((req: { type: string; id: string }) => {
            const reqType = req.type.toLowerCase();
            const reqId = req.id.toLowerCase();

            if (reqType === "curso" || reqType === "course") {
              const foundCourse = DEMO_COURSES.find(
                (c) => c.id.toLowerCase() === reqId || c.slug.toLowerCase() === reqId
              );
              if (foundCourse && !attachments.some((a) => a.id === foundCourse.id)) {
                attachments.unshift({
                  type: "course",
                  id: foundCourse.id,
                  title: foundCourse.title[locale] || foundCourse.title["pt-BR"],
                  description: foundCourse.description[locale] || foundCourse.description["pt-BR"],
                  badge: `${foundCourse.workloadHours} horas`,
                  href: `/catalogo/${foundCourse.id}`,
                  meta: `${foundCourse.modulesCount} módulos • ${foundCourse.lessonsCount} aulas`,
                });
              }
            } else if (reqType === "mba") {
              const foundMba = DEMO_MBAS.find(
                (m) => m.id.toLowerCase() === reqId || (m.slug && m.slug.toLowerCase() === reqId)
              );
              if (foundMba && !attachments.some((a) => a.id === foundMba.id)) {
                attachments.unshift({
                  type: "mba",
                  id: foundMba.id,
                  title: foundMba.title[locale] || foundMba.title["pt-BR"],
                  description: foundMba.subtitle ? foundMba.subtitle[locale] || foundMba.subtitle["pt-BR"] : "Formação Técnica Integrada",
                  badge: "Formação Executiva",
                  href: `/mbas/${foundMba.slug || foundMba.id}`,
                  meta: `${foundMba.totalHours} horas • Trilha Integrada`,
                });
              }
            } else if (reqType === "certificado" || reqType === "certificate") {
              if (!attachments.some((a) => a.type === "certificate")) {
                attachments.unshift({
                  type: "certificate",
                  id: "meus-certificados",
                  title: "Meus Certificados",
                  description: "Consulte, baixe e valide seus certificados com código canônico.",
                  badge: "Autenticação em 2 Camadas",
                  href: "/certificados",
                  meta: "Download em PDF de alta qualidade",
                });
              }
            } else if (reqType === "prova" || reqType === "desafio" || reqType === "exam") {
              if (!attachments.some((a) => a.type === "exam")) {
                attachments.unshift({
                  type: "exam",
                  id: "central-desafios",
                  title: "Desafios & Provas Práticas",
                  description: "Simulados interativos de segurança e operação com pontuação XP.",
                  badge: "Prática & Ranking",
                  href: "/desafios",
                  meta: "Cenários reais de campo",
                });
              }
            }
          });
        }

        // Se a IA aprendeu um novo fato sobre o usuário, salva permanentemente
        if (data.learnedFact && typeof data.learnedFact === "string") {
          setMemoryNotes((prev) => {
            if (prev.includes(data.learnedFact)) return prev;
            return [...prev, data.learnedFact].slice(-25); // Mantém até 25 fatos relevantes
          });
        }

        const aiMsg: AIMessage = {
          id: `ai-${Math.random().toString(36).slice(2, 9)}`,
          sender: "assistant",
          text: data.reply,
          timestamp: timeLabel,
          suggestedActions: data.suggestedActions,
          attachments: attachments.slice(0, 3), // Limite harmônico de até 3 cards
        };

        setSessions((prev) =>
          prev.map((s) =>
            s.id === currentSessionId ? { ...s, messages: [...s.messages, aiMsg] } : s
          )
        );
      } else {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || `Erro HTTP ${res.status}`);
      }
    } catch (err: unknown) {
      console.error("Falha ao comunicar com a IA:", err);
      const localResult = getLocalAIResponse(text);
      const attachments = detectAttachments(localResult.text, text);

      if (Array.isArray(localResult.cardRequests) && localResult.cardRequests.length > 0) {
        localResult.cardRequests.forEach((req: { type: string; id: string }) => {
          const course = DEMO_COURSES.find((c) => c.id.toLowerCase() === req.id.toLowerCase());
          if (course && !attachments.some((a) => a.id === course.id)) {
            attachments.unshift({
              type: "course",
              id: course.id,
              title: course.title["pt-BR"],
              description: course.description["pt-BR"],
              badge: `${course.workloadHours} horas`,
              href: `/catalogo/${course.id}`,
              meta: `${course.modulesCount} módulos • ${course.lessonsCount} aulas`,
            });
          }
        });
      }

      const aiMsg: AIMessage = {
        id: `ai-${Math.random().toString(36).slice(2, 9)}`,
        sender: "assistant",
        text: localResult.text,
        timestamp: timeLabel,
        suggestedActions: localResult.suggestedActions,
        attachments,
      };

      setSessions((prev) =>
        prev.map((s) =>
          s.id === currentSessionId ? { ...s, messages: [...s.messages, aiMsg] } : s
        )
      );
    } finally {
      setIsLoading(false);
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    }
  };

  return (
    <div className="flex h-[calc(100vh-3.5rem)] w-full overflow-hidden bg-[#0d1117] text-slate-100">
      {/* Backdrop Mobile para a barra de conversas */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/70 z-30 md:hidden backdrop-blur-xs"
        />
      )}

      {/* Barra Lateral de Conversas (Estilo ChatGPT / Claude) */}
      <aside
        className={`
          fixed md:relative top-0 bottom-0 left-0 z-40
          w-64 bg-[#161b22]
          border-r border-slate-800
          flex flex-col justify-between transition-transform duration-200 ease-in-out
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        {/* Topo: Nova Conversa */}
        <div className="p-3 border-b border-slate-800 flex items-center justify-between gap-2">
          <button
            onClick={handleNewChat}
            className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{aiT.newChat}</span>
          </button>

          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden p-2 rounded-lg text-slate-400 hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Lista de Conversas Anteriores */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            {aiT.history}
          </div>
          {sessions.map((s) => {
            const isActive = s.id === activeSessionId;
            return (
              <div
                key={s.id}
                onClick={() => {
                  setActiveSessionId(s.id);
                  setSidebarOpen(false);
                }}
                className={`group flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-medium cursor-pointer transition-colors ${
                  isActive
                    ? "bg-slate-800 text-white shadow-xs border border-slate-700"
                    : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <MessageSquare className="w-3.5 h-3.5 shrink-0 opacity-70" />
                  <span className="truncate">{s.title}</span>
                </div>

                <button
                  onClick={(e) => handleDeleteSession(s.id, e)}
                  title="Excluir"
                  className="opacity-0 group-hover:opacity-100 p-1 hover:text-rose-400 rounded-md transition-opacity cursor-pointer shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Rodapé da Sidebar */}
        <div className="p-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-1.5 hover:text-slate-200 transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>{aiT.backToSite}</span>
          </Link>
          <span className="text-[10px] text-emerald-400 flex items-center gap-1 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {aiT.statusOnline}
          </span>
        </div>
      </aside>

      {/* Área Principal de Conversa (Design Limpo e Focado estilo ChatGPT) */}
      <div className="flex-1 flex flex-col min-w-0 h-full relative bg-[#0d1117]">
        {/* Barra Superior Discreta com Seletor de Idioma e Nova Conversa */}
        <div className="h-11 px-4 border-b border-slate-800/80 flex items-center justify-between bg-[#161b22]/90 backdrop-blur-xs">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden p-1.5 rounded-lg text-slate-400 hover:bg-slate-800"
              title="Menu"
            >
              <Menu className="w-4 h-4" />
            </button>
            <span className="text-xs font-bold text-slate-200 truncate max-w-[140px] sm:max-w-md">
              {activeSession?.title || aiT.title}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Seletor Rápido de Idioma (PT / EN / ES) */}
            <div className="flex items-center rounded-lg border border-slate-800 bg-slate-800/60 p-0.5">
              <Globe className="w-3 h-3 ml-1.5 mr-1 text-slate-400 shrink-0 hidden sm:block" />
              {(["pt-BR", "en", "es"] as Locale[]).map((loc) => (
                <button
                  key={loc}
                  onClick={() => setLocale(loc)}
                  className={`px-2 py-0.5 text-[11px] font-semibold rounded-md transition-all cursor-pointer ${
                    locale === loc
                      ? "bg-slate-700 text-blue-400 shadow-2xs"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                  title={loc}
                >
                  {loc === "pt-BR" ? "PT" : loc.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              onClick={handleNewChat}
              className="text-xs font-semibold text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{aiT.newShort}</span>
            </button>
          </div>
        </div>

        {/* Feed de Mensagens Centralizado */}
        <div className="flex-1 overflow-y-auto px-4 py-6 flex flex-col justify-between">
          <div className="max-w-3xl w-full mx-auto space-y-6 flex-1 flex flex-col justify-center">
            {(!activeSession?.messages || activeSession.messages.length === 0) && (
              <div className="text-center py-12 my-auto animate-fade-in">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-orange-500 p-0.5 mx-auto mb-4 shadow-md">
                  <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                    <Bot className="w-6 h-6 text-orange-400" />
                  </div>
                </div>

                <h2 className="text-xl font-bold text-slate-100">
                  {aiT.emptyStateTitle}
                </h2>
                <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                  {aiT.emptyStateSubtitle}
                </p>

                {/* Sugestões Rápidas Minimalistas */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-8 max-w-xl mx-auto">
                  <button
                    onClick={() => handleSendMessage(aiT.prompts.lotoQuery)}
                    className="p-3 rounded-xl border border-slate-800 bg-[#161b22] hover:border-blue-500 text-left transition-all group cursor-pointer shadow-2xs"
                  >
                    <span className="text-xs font-semibold text-slate-200 group-hover:text-blue-400 block">
                      {aiT.prompts.lotoTitle}
                    </span>
                    <span className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                      {aiT.prompts.lotoDesc}
                    </span>
                  </button>

                  <button
                    onClick={() => handleSendMessage(aiT.prompts.confinedQuery)}
                    className="p-3 rounded-xl border border-slate-800 bg-[#161b22] hover:border-blue-500 text-left transition-all group cursor-pointer shadow-2xs"
                  >
                    <span className="text-xs font-semibold text-slate-200 group-hover:text-blue-400 block">
                      {aiT.prompts.confinedTitle}
                    </span>
                    <span className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                      {aiT.prompts.confinedDesc}
                    </span>
                  </button>

                  <button
                    onClick={() => handleSendMessage(aiT.prompts.certQuery)}
                    className="p-3 rounded-xl border border-slate-800 bg-[#161b22] hover:border-blue-500 text-left transition-all group cursor-pointer shadow-2xs"
                  >
                    <span className="text-xs font-semibold text-slate-200 group-hover:text-blue-400 block">
                      {aiT.prompts.certTitle}
                    </span>
                    <span className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                      {aiT.prompts.certDesc}
                    </span>
                  </button>
                </div>
              </div>
            )}

            {activeSession?.messages.map((msg) => {
              const isUser = msg.sender === "user";

              return (
                <div
                  key={msg.id}
                  className="py-3 flex gap-4 w-full"
                >
                  {/* Ícone discreto */}
                  <div className="shrink-0 mt-0.5">
                    {isUser ? (
                      <div className="w-7 h-7 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                        U
                      </div>
                    ) : (
                      <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-blue-700 to-orange-500 p-0.5 shadow-xs">
                        <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center">
                          <Bot className="w-3.5 h-3.5 text-orange-400" />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Conteúdo limpo (sem balões rígidos em volta) */}
                  <div className="flex-1 min-w-0 space-y-1.5 text-sm leading-relaxed">
                    <div className="font-semibold text-xs text-slate-400">
                      {isUser ? "Você" : "Copiloto RSS3"}
                    </div>

                    <div className="whitespace-pre-wrap break-words text-slate-100 text-sm leading-relaxed">
                      {/* Remove asteriscos e crases crus para deixar o texto 100% natural e limpo */}
                      {msg.text
                        .replace(/\*\*(.*?)\*\*/g, "$1")
                        .replace(/`(.*?)`/g, "$1")
                        .replace(/\*(.*?)\*/g, "$1")}
                    </div>

                    {/* Cards Interativos Anexados pela IA (Cursos, MBAs, Certificados, Provas) */}
                    {!isUser && msg.attachments && msg.attachments.length > 0 && (
                      <div className="mt-3 pt-2 space-y-2 max-w-lg">
                        {msg.attachments.map((card) => (
                          <Link
                            key={card.id}
                            href={card.href}
                            className="flex items-center justify-between p-3 rounded-xl border border-slate-700/80 bg-[#161b22] hover:border-blue-500/80 hover:bg-slate-800/60 transition-all group"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="w-8 h-8 rounded-lg bg-blue-600/90 text-white flex items-center justify-center shrink-0 shadow-xs">
                                {card.type === "course" && <BookOpen className="w-4 h-4" />}
                                {card.type === "mba" && <GraduationCap className="w-4 h-4" />}
                                {card.type === "certificate" && <Award className="w-4 h-4" />}
                                {card.type === "exam" && <Trophy className="w-4 h-4" />}
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="text-xs font-bold text-slate-100 truncate group-hover:text-blue-400">
                                    {card.title}
                                  </span>
                                  {card.badge && (
                                    <span className="text-[10px] px-1.5 py-0.5 rounded-md font-semibold bg-blue-950/80 text-blue-300 border border-blue-800/60 shrink-0">
                                      {card.badge}
                                    </span>
                                  )}
                                </div>
                                {card.description && (
                                  <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                                    {card.description}
                                  </p>
                                )}
                                {card.meta && (
                                  <p className="text-[10px] text-slate-400 mt-0.5 font-medium">
                                    {card.meta}
                                  </p>
                                )}
                              </div>
                            </div>

                            <ArrowRight className="w-4 h-4 text-blue-400 shrink-0 ml-2 group-hover:translate-x-0.5 transition-transform" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Loading ao responder */}
            {isLoading && (
              <div className="py-3 flex gap-4 w-full items-center">
                <div className="w-7 h-7 rounded-full bg-slate-900 text-orange-400 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 animate-spin" />
                </div>
                <div className="text-xs text-slate-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce [animation-delay:0.4s]" />
                  <span className="ml-1">{aiT.thinking}</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Limpo e Flutuante (Estilo ChatGPT) */}
        <div className="p-3 sm:p-4 bg-gradient-to-t from-[#0d1117] via-[#0d1117] to-transparent">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="max-w-3xl mx-auto relative flex items-center rounded-2xl bg-[#161b22] border border-slate-700/80 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition-all shadow-lg"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={aiT.inputPlaceholder}
              className="flex-1 bg-transparent px-4 py-3.5 text-sm outline-hidden text-slate-100 placeholder-slate-400"
            />

            <button
              type="submit"
              disabled={!inputValue.trim() || isLoading}
              className="mr-2 p-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-800 text-white disabled:text-slate-500 transition-colors cursor-pointer disabled:cursor-not-allowed"
              title="Enviar"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          <p className="max-w-3xl mx-auto text-center text-[10px] text-slate-400 mt-2">
            {aiT.footerDisclaimer}
          </p>
        </div>
      </div>
    </div>
  );
}
