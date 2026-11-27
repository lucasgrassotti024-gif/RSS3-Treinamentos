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
 * com linguagem limpa, sem caracteres estranhos como asteriscos crus ou crases.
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
      text: "Sou o Copiloto da RSS3 Treinamentos. Estou aqui para te ajudar a encontrar cursos, tirar dúvidas sobre normas técnicas e te orientar sobre certificados.",
      suggestedActions: [{ label: "Ver Catálogo", href: "/catalogo" }],
      topic: "general",
    };
  }

  // 4. "Onde acho os cursos?", "onde ficam os cursos", "como acho cursos"
  if (/onde.*(acho|estao|fica|encontro|vejo|tem).*(curso|treinamento|aula)/i.test(normalized) ||
      /(como|onde).*(achar|ver|acessar).*(curso|treinamento)/i.test(normalized)) {
    return {
      text: "Você encontra todos os cursos no Catálogo de Cursos no menu superior da página. Lá você pode filtrar por área e escolher qualquer treinamento para iniciar.",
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
        text: `Sim! Temos o curso de ${foundCourse.title["pt-BR"]} com carga horária de ${foundCourse.workloadHours} horas. Você pode abrir o curso diretamente no card abaixo:`,
        suggestedActions: [
          { label: `Acessar ${foundCourse.title["pt-BR"]}`, href: `/catalogo/${foundCourse.id}` },
          { label: "Ver Todos no Catálogo", href: "/catalogo" },
        ],
        cardRequests: [{ type: "course", id: foundCourse.id }],
        topic: "courses",
      };
    } else {
      return {
        text: `No momento não temos um curso exclusivo cadastrado para a NR-${nrNumber}. Os cursos de normas disponíveis no catálogo atualmente incluem: NR-06, NR-10, NR-11, NR-12, NR-20 e NR-35.`,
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
          text: `Sim! Temos o treinamento de ${match.title["pt-BR"]} (${match.workloadHours} horas). Você pode acessá-lo logo abaixo:`,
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
      text: "Temos o curso Identificação de Tubulações: O que circula em cada uma e quais são seus riscos? (8 horas), baseado na ABNT NBR 6493 e NR-26.\n\nCores padronizadas de tubulação:\n• Vermelho: Combate a Incêndio\n• Verde: Água em geral\n• Azul: Ar comprimido\n• Branco: Vapor\n• Alaranjado: Produtos químicos e ácidos\n• Amarelo: Gases industriais\n• Alumínio e Preto: Combustíveis e óleos\n• Marrom: Efluentes e rejeitos",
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
      text: "Você pode consultar e baixar seus certificados na aba Certificados do menu superior assim que concluir as aulas e a prova de cada curso com nota igual ou superior a 70%. Qualquer auditoria pode validar o documento digitando o código na página de Validação.",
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
      text: "O LOTO (Lockout/Tagout) é o procedimento da NR-12 para desenergizar e bloquear equipamentos industriais com cadeado e etiqueta individual, garantindo o teste de energia zero antes de qualquer intervenção.",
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
      text: `Encontrei o treinamento de ${firstCourse.title["pt-BR"]} (${firstCourse.workloadHours} horas). Você pode conferir os detalhes no card a seguir:`,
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
    text: "Não encontrei uma resposta exata para essa dúvida. Você pode navegar diretamente pelo Catálogo de Cursos no menu ou me dizer o tema específico que você procura.",
    suggestedActions: [
      { label: "Ver Catálogo de Cursos", href: "/catalogo" },
      { label: "Meu Painel", href: "/dashboard" },
    ],
    topic: "general",
  };
}
