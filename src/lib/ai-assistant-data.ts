import { DEMO_COURSES, DEMO_MBAS, DEMO_SCHOOLS } from "@/lib/mock-data";

export interface AICardAttachment {
  type: "course" | "mba" | "exam" | "certificate";
  id: string;
  title: string;
  description?: string;
  badge?: string;
  href: string;
  meta?: string;
}

export interface AIMessage {
  id: string;
  sender: "user" | "assistant" | "system";
  text: string;
  timestamp: string;
  suggestedActions?: {
    label: string;
    href?: string;
    query?: string;
  }[];
  attachments?: AICardAttachment[];
  topic?: "platform" | "safety" | "courses" | "general";
}

export interface QuickPrompt {
  id: string;
  title: string;
  prompt: string;
  category: "platform" | "safety" | "courses" | "certification";
  iconName: string;
}

export const AI_QUICK_PROMPTS: QuickPrompt[] = [
  {
    id: "how-courses-work",
    title: "Onde acho os cursos?",
    prompt: "Onde acho os cursos disponíveis na plataforma?",
    category: "courses",
    iconName: "BookOpen",
  },
  {
    id: "nr35-course",
    title: "Tem curso de NR-35?",
    prompt: "Tem curso de NR-35?",
    category: "courses",
    iconName: "ShieldAlert",
  },
  {
    id: "tubulacoes-pipes",
    title: "Identificação de Tubulações",
    prompt: "Quais são as cores de tubulações pela NBR 6493?",
    category: "safety",
    iconName: "Pipette",
  },
  {
    id: "how-certificates-work",
    title: "Como funcionam os Certificados?",
    prompt: "Como funciona a emissão de certificados?",
    category: "certification",
    iconName: "Award",
  },
];

/**
 * Função inteligente que responde EXATAMENTE o que foi perguntado,
 * com respostas curtas, objetivas e diretas ao ponto, sem enrolação e sem textos gigantes pré-fabricados.
 */
export function getLocalAIResponse(userText: string, locale: "pt-BR" | "en" | "es" = "pt-BR"): {
  text: string;
  suggestedActions?: { label: string; href?: string; query?: string }[];
  cardRequests?: { type: string; id: string }[];
  topic?: "platform" | "safety" | "courses" | "general";
} {
  const clean = userText.trim().toLowerCase();
  const normalized = clean.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // 1. Saudações curtas ("oi", "olá", "bom dia", etc.)
  if (/^(oi|ola|opa|fala|eai|salve|hey|hello|bom dia|boa tarde|boa noite)[\s!.]*$/i.test(normalized)) {
    return {
      text: "Olá! Tudo bem? Como posso te ajudar hoje?",
      suggestedActions: [
        { label: "Ver Cursos", href: "/catalogo" },
        { label: "Meus Certificados", href: "/certificados" },
      ],
      topic: "general",
    };
  }

  // 2. Agradecimentos ("obrigado", "valeu", etc.)
  if (/^(obrigado|obrigada|valeu|vlw|tks|thanks|gracias)[\s!.]*$/i.test(normalized)) {
    return {
      text: "Por nada! Se precisar de mais alguma coisa, só chamar.",
      topic: "general",
    };
  }

  // 3. Perguntas de identidade ("quem é você")
  if (/quem\s+(e|eh)\s+voce|qual\s+o?\s*seu\s+nome|o\s+que\s+voce\s+faz/i.test(normalized)) {
    return {
      text: "Sou o Copiloto da RSS3 Treinamentos. Posso te ajudar a encontrar cursos, tirar dúvidas sobre normas técnicas e te orientar sobre certificados e uso do site.",
      suggestedActions: [{ label: "Ver Catálogo", href: "/catalogo" }],
      topic: "general",
    };
  }

  // 4. "Onde acho os cursos?", "onde ficam os cursos", "como acho cursos"
  if (/onde.*(acho|estao|fica|encontro|vejo|tem).*(curso|treinamento|aula)/i.test(normalized) ||
      /(como|onde).*(achar|ver|acessar).*(curso|treinamento)/i.test(normalized)) {
    return {
      text: "Você encontra todos os cursos no **Catálogo**, clicando em **Cursos** no menu superior (ou acessando `/catalogo`). Lá você pode filtrar por área e se inscrever em qualquer um.",
      suggestedActions: [
        { label: "Acessar Catálogo de Cursos", href: "/catalogo" },
        { label: "Meu Painel", href: "/dashboard" },
      ],
      topic: "courses",
    };
  }

  // 5. Perguntas específicas sobre NRs (Ex: "tem curso de nr35?", "tem curso de nr12?", etc.)
  const nrMatch = normalized.match(/nr\s*[-_]?\s*(\d{1,2})/i);
  if (nrMatch) {
    const nrNumber = nrMatch[1];
    
    // Procura curso correspondente no catálogo
    const foundCourse = DEMO_COURSES.find((c) => {
      const idMatch = c.id.toLowerCase().includes(`nr${nrNumber}`) || c.id.toLowerCase().includes(`nr-${nrNumber}`);
      const titleMatch = (c.title["pt-BR"] || "").toLowerCase().includes(`nr-${nrNumber}`) || (c.title["pt-BR"] || "").toLowerCase().includes(`nr ${nrNumber}`);
      const badgeMatch = (c.badgeCode || "").toLowerCase().includes(`nr-${nrNumber}`) || (c.badgeCode || "").toLowerCase().includes(`nr${nrNumber}`);
      return idMatch || titleMatch || badgeMatch;
    });

    if (foundCourse) {
      return {
        text: `Sim! Temos o curso **${foundCourse.title["pt-BR"]}** (${foundCourse.workloadHours} horas). Você pode acessá-lo diretamente pelo link abaixo:`,
        suggestedActions: [
          { label: `Acessar ${foundCourse.title["pt-BR"]}`, href: `/catalogo/${foundCourse.id}` },
          { label: "Ver Todos no Catálogo", href: "/catalogo" },
        ],
        cardRequests: [{ type: "course", id: foundCourse.id }],
        topic: "courses",
      };
    } else {
      return {
        text: `No momento não temos um curso exclusivo cadastrado para a **NR-${nrNumber}**. Os cursos de NRs disponíveis no catálogo atualmente incluem: NR-06, NR-10, NR-11, NR-12, NR-20 e NR-35.`,
        suggestedActions: [{ label: "Ver Cursos de NRs Disponíveis", href: "/catalogo" }],
        topic: "courses",
      };
    }
  }

  // 6. Perguntas sobre cursos por assunto (ex: "tem curso de hidrojato?", "tem curso de excel?", etc.)
  const isAskingCourse = /tem\s+curso|tem\s+treinamento|qual\s+curso|cursos?\s+de/i.test(normalized);
  if (isAskingCourse) {
    const keywordsToSearch = normalized
      .replace(/^(tem|existe|qual|quais|voce\s+tem|temos)\s+(curso|cursos|treinamento|treinamentos|de|sobre|para|aqui|na\s+plataforma|\?)+/gi, "")
      .trim();

    if (keywordsToSearch.length > 2) {
      const match = DEMO_COURSES.find((c) => {
        const title = (c.title["pt-BR"] || "").toLowerCase();
        const desc = (c.description["pt-BR"] || "").toLowerCase();
        return title.includes(keywordsToSearch) || desc.includes(keywordsToSearch) || c.id.includes(keywordsToSearch);
      });

      if (match) {
        return {
          text: `Sim! Temos o curso **${match.title["pt-BR"]}** (${match.workloadHours} horas).`,
          suggestedActions: [
            { label: "Acessar Curso", href: `/catalogo/${match.id}` },
            { label: "Ver Catálogo", href: "/catalogo" },
          ],
          cardRequests: [{ type: "course", id: match.id }],
          topic: "courses",
        };
      }
    }
  }

  // 7. Tubulações (NBR 6493)
  if (/tubula[cç]|nbr\s*6493|cor\s+de\s+tub/i.test(normalized)) {
    return {
      text: "Temos o curso **Identificação de Tubulações: O que circula em cada uma e quais são seus riscos?** (8h), baseado na ABNT NBR 6493 e NR-26.\n\nAs cores principais são: **Vermelho** (Incêndio), **Verde** (Água), **Azul** (Ar comprimido), **Branco** (Vapor), **Alaranjado** (Químicos/Ácidos), **Amarelo** (Gases), **Alumínio/Preto** (Combustíveis) e **Marrom** (Efluentes).",
      suggestedActions: [
        { label: "Acessar Curso de Tubulações", href: "/catalogo/c-identificacao-tubulacoes-fluidos-riscos" },
      ],
      cardRequests: [{ type: "course", id: "c-identificacao-tubulacoes-fluidos-riscos" }],
      topic: "courses",
    };
  }

  // 8. Certificados
  if (/certificado|diploma|validar/i.test(normalized)) {
    return {
      text: "Você pode ver e baixar seus certificados na aba **Certificados** do menu superior assim que concluir as aulas e a avaliação de cada curso (com nota mínima de 70%).",
      suggestedActions: [
        { label: "Ir para Certificados", href: "/certificados" },
        { label: "Validar Código Público", href: "/validar" },
      ],
      topic: "platform",
    };
  }

  // 9. LOTO / Bloqueio
  if (/loto|bloqueio.*etiquetagem|lockout/i.test(normalized)) {
    return {
      text: "O LOTO (Lockout/Tagout) é o procedimento de segurança da NR-12 para desligar, bloquear com cadeado e etiqueta individual, purgar energia residual e testar a energia zero antes de qualquer manutenção.",
      suggestedActions: [
        { label: "Ver Curso de NR-12", href: "/catalogo/c-nr12-seguranca-maquinas-equipamentos" },
      ],
      cardRequests: [{ type: "course", id: "c-nr12-seguranca-maquinas-equipamentos" }],
      topic: "safety",
    };
  }

  // 10. Busca genérica direta no catálogo
  const matchingCourses = DEMO_COURSES.filter((c) => {
    const title = (c.title["pt-BR"] || "").toLowerCase();
    const words = normalized.split(/\s+/).filter((w) => w.length > 3);
    return words.some((w) => title.includes(w));
  });

  if (matchingCourses.length > 0) {
    const firstCourse = matchingCourses[0];
    return {
      text: `Encontrei o curso **${firstCourse.title["pt-BR"]}** (${firstCourse.workloadHours}h).`,
      suggestedActions: [
        { label: "Abrir Curso", href: `/catalogo/${firstCourse.id}` },
        { label: "Ver Catálogo", href: "/catalogo" },
      ],
      cardRequests: [{ type: "course", id: firstCourse.id }],
      topic: "courses",
    };
  }

  // 11. Resposta padrão curta quando a pergunta não for identificada
  return {
    text: "Não encontrei uma resposta exata para essa dúvida. Você pode consultar diretamente o nosso **Catálogo de Cursos** no menu ou me dizer o nome específico da matéria que procura.",
    suggestedActions: [
      { label: "Ver Catálogo de Cursos", href: "/catalogo" },
      { label: "Meu Painel", href: "/dashboard" },
    ],
    topic: "general",
  };
}
