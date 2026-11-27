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
 * Base de conhecimento ampliada para responder com exatidão a centenas de dúvidas
 * sobre a plataforma, normas, ferramentas, operações de campo, certificados e recursos.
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

  // 4. Catálogo geral ("onde acho os cursos?", "onde ficam os cursos", "como acho cursos", "quais cursos tem")
  if (/onde.*(acho|estao|fica|encontro|vejo|tem).*(curso|treinamento|aula)/i.test(normalized) ||
      /(como|onde).*(achar|ver|acessar).*(curso|treinamento)/i.test(normalized) ||
      /quais.*cursos.*(tem|existem|disponiveis)/i.test(normalized)) {
    return {
      text: "Você encontra todos os cursos no Catálogo de Cursos no menu superior da página. Lá você pode filtrar por área e escolher qualquer treinamento para iniciar.",
      suggestedActions: [
        { label: "Acessar Catálogo de Cursos", href: "/catalogo" },
        { label: "Meu Painel", href: "/dashboard" },
      ],
      topic: "courses",
    };
  }

  // 5. Provas, Avaliações e Desafios ("como funciona a prova", "onde faço o teste", "nota de corte")
  if (/prova|avaliacao|simulado|desafio|nota.*corte|como.*passar/i.test(normalized)) {
    return {
      text: "A avaliação de cada curso fica liberada assim que você assiste ou lê todas as aulas do módulo. A nota mínima de aprovação é de 70%. Você também pode praticar desafios rápidos na aba Desafios do menu.",
      suggestedActions: [
        { label: "Ver Módulo de Desafios", href: "/desafios" },
        { label: "Ir para o Catálogo", href: "/catalogo" },
      ],
      topic: "courses",
    };
  }

  // 6. Certificados e Validação ("onde vejo meu certificado", "como emitir certificado", "como validar")
  if (/certificado|diploma|validar|autenticidade|codigo.*canonico/i.test(normalized)) {
    return {
      text: "Seus certificados de conclusão ficam salvos na aba Certificados do menu superior assim que você completa o curso e obtém nota igual ou superior a 70% na avaliação. Cada certificado possui código de validação pública no padrão RSS3.",
      suggestedActions: [
        { label: "Meus Certificados", href: "/certificados" },
        { label: "Validar Código Público", href: "/validar" },
      ],
      topic: "platform",
    };
  }

  // 7. Modo Offline ("funciona sem internet", "posso baixar", "estou sem sinal")
  if (/offline|sem internet|sem sinal|baixar aula|salvar curso/i.test(normalized)) {
    return {
      text: "A plataforma possui modo offline para apoiar equipes em campo sem conexão. Você pode salvar os cursos no dispositivo e suas leituras ficam gravadas, sincronizando automaticamente assim que a internet voltar.",
      suggestedActions: [
        { label: "Ver Cursos", href: "/catalogo" },
        { label: "Meu Painel", href: "/dashboard" },
      ],
      topic: "platform",
    };
  }

  // 8. MBAs e Formações Executivas ("tem mba", "quais mbas", "formacao executiva")
  if (/mba|pos|trilha executiva|formacao integrada/i.test(normalized)) {
    return {
      text: "Temos trilhas completas de MBA e Formações Integradas nas áreas de Gestão da Manutenção e Confiabilidade Industrial, e Gestão de SST e Riscos Operacionais. Você pode conferir os módulos na aba MBAs do menu.",
      suggestedActions: [
        { label: "Conhecer os MBAs", href: "/mbas" },
      ],
      cardRequests: [{ type: "mba", id: "mba-gestao-manutencao-confiabilidade" }],
      topic: "courses",
    };
  }

  // 9. Identificação de Tubulações (NBR 6493 e NR-26)
  if (/tubula[cç]|nbr\s*6493|cor.*tub|fluido/i.test(normalized)) {
    return {
      text: "Temos o curso Identificação de Tubulações: O que circula em cada uma e quais são seus riscos? (8 horas), baseado na ABNT NBR 6493 e NR-26.\n\nCores padronizadas de tubulação:\n• Vermelho: Combate a Incêndio\n• Verde: Água em geral\n• Azul: Ar comprimido\n• Branco: Vapor\n• Alaranjado: Produtos químicos e ácidos\n• Amarelo: Gases industriais\n• Alumínio e Preto: Combustíveis e óleos\n• Marrom: Efluentes e rejeitos",
      suggestedActions: [
        { label: "Acessar Curso de Tubulações", href: "/catalogo/c-identificacao-tubulacoes-fluidos-riscos" },
      ],
      cardRequests: [{ type: "course", id: "c-identificacao-tubulacoes-fluidos-riscos" }],
      topic: "courses",
    };
  }

  // 10. LOTO e Bloqueio de Energias Perigosas
  if (/loto|bloqueio.*etiquetagem|lockout|tagout|energia zero/i.test(normalized)) {
    return {
      text: "O LOTO (Lockout/Tagout) é o procedimento da NR-12 para desenergizar e bloquear equipamentos industriais com cadeado e etiqueta individual, garantindo o teste de energia zero antes de qualquer intervenção.",
      suggestedActions: [
        { label: "Ver Curso de NR-12", href: "/catalogo/c-nr12-seguranca-maquinas-equipamentos" },
      ],
      cardRequests: [{ type: "course", id: "c-nr12-seguranca-maquinas-equipamentos" }],
      topic: "safety",
    };
  }

  // 11. Espaço Confinado (NR-33)
  if (/confinado|nr\s*33|nr-33|pet|vigia|gas.*confinado/i.test(normalized)) {
    return {
      text: "A NR-33 trata de Espaços Confinados. Exige emissão de Permissão de Entrada e Trabalho (PET), medição contínua de quatro gases (oxigênio, inflamabilidade, CO e H2S), ventilação forçada e vigia dedicado posicionado do lado de fora.",
      suggestedActions: [
        { label: "Ver Cursos de Segurança", href: "/catalogo" },
        { label: "Desafios de Espaço Confinado", href: "/desafios" },
      ],
      topic: "safety",
    };
  }

  // 12. Trabalho em Altura (NR-35)
  if (/altura|nr\s*35|nr-35|cinto.*paraquedista|talabarte|queda/i.test(normalized)) {
    const course35 = DEMO_COURSES.find((c) => c.id.includes("nr35"));
    return {
      text: "Temos o curso NR-35: Trabalho em Altura (8 horas). Abrange fator de queda, cálculo de zona livre de queda (ZLQ), inspeção de cintos tipo paraquedista, pontos de ancoragem e sistemas de retenção de quedas.",
      suggestedActions: [
        { label: "Acessar Curso NR-35", href: course35 ? `/catalogo/${course35.id}` : "/catalogo" },
        { label: "Ver Catálogo", href: "/catalogo" },
      ],
      cardRequests: course35 ? [{ type: "course", id: course35.id }] : [],
      topic: "courses",
    };
  }

  // 13. Hidrojateamento e Hidrovácuo
  if (/hidrojato|hidrojateamento|hidrovacuo|lanceiro|alta pressao|whipcheck/i.test(normalized)) {
    const hjCourse = DEMO_COURSES.find((c) => c.id.includes("hidrojato"));
    return {
      text: "Temos o treinamento Segurança Operacional em Hidrojateamento de Alta Pressão (20 horas). Aborda pressões de até 2.800 bar, zonas de exclusão, travas de segurança anti-chicoteamento nas mangueiras e armaduras de proteção para lanceiro.",
      suggestedActions: [
        { label: "Acessar Curso de Hidrojato", href: hjCourse ? `/catalogo/${hjCourse.id}` : "/catalogo" },
      ],
      cardRequests: hjCourse ? [{ type: "course", id: hjCourse.id }] : [],
      topic: "courses",
    };
  }

  // 14. Pintura Industrial e Tratamento de Superfície
  if (/pintura|jateamento|anticorrosiv|pelicula|orvalho/i.test(normalized)) {
    const paintCourse = DEMO_COURSES.find((c) => c.id.includes("pintura"));
    return {
      text: "Temos o treinamento Pintura Industrial e Tratamento de Superfície (40 horas). Ensina preparação mecânica nos padrões Sa 2, Sa 2.5 e Sa 3, controle de ponto de orvalho, esquemas epóxi/poliuretano e medição de película seca.",
      suggestedActions: [
        { label: "Acessar Curso de Pintura", href: paintCourse ? `/catalogo/${paintCourse.id}` : "/catalogo" },
      ],
      cardRequests: paintCourse ? [{ type: "course", id: paintCourse.id }] : [],
      topic: "courses",
    };
  }

  // 15. Andaimes e Acesso Industrial (NR-18 e NR-35)
  if (/andaime|andaimes|acesso industrial|montador de andaime/i.test(normalized)) {
    const scafCourse = DEMO_COURSES.find((c) => c.id.includes("andaime"));
    return {
      text: "Temos o treinamento Montagem de Andaimes e Acesso Industrial (24 horas). Cobre montagem de estruturas tubulares e multidirecionais, cálculo de sobrecarga, travamento em diagonal, rodapés e inspeção com placas verde e vermelha.",
      suggestedActions: [
        { label: "Acessar Curso de Andaimes", href: scafCourse ? `/catalogo/${scafCourse.id}` : "/catalogo" },
      ],
      cardRequests: scafCourse ? [{ type: "course", id: scafCourse.id }] : [],
      topic: "courses",
    };
  }

  // 16. Eletricidade e Instalações Elétricas (NR-10)
  if (/eletric|nr\s*10|nr-10|choque|arco eletrico/i.test(normalized)) {
    const nr10Course = DEMO_COURSES.find((c) => c.id.includes("nr10"));
    return {
      text: "Temos o treinamento NR-10: Segurança em Instalações e Serviços em Eletricidade. Aborda desenergização em etapas formais, bloqueio com cadeados, vestimentas ATPV, proteção contra arco elétrico e zonas controladas.",
      suggestedActions: [
        { label: "Acessar Curso NR-10", href: nr10Course ? `/catalogo/${nr10Course.id}` : "/catalogo" },
      ],
      cardRequests: nr10Course ? [{ type: "course", id: nr10Course.id }] : [],
      topic: "courses",
    };
  }

  // 17. Movimentação de Cargas e Pontes Rolantes (NR-11)
  if (/ponte rolante|nr\s*11|nr-11|i[cç]amento|cabo de aco|manilha|linga/i.test(normalized)) {
    const nr11Course = DEMO_COURSES.find((c) => c.id.includes("nr11"));
    return {
      text: "Temos o treinamento NR-11: Operação Segura de Pontes Rolantes e Movimentação de Cargas (16 horas). Ensina critérios de descarte de cabos de aço e cintas sintéticas, amarração correta e comunicação por sinais com sinaleiro.",
      suggestedActions: [
        { label: "Acessar Curso NR-11", href: nr11Course ? `/catalogo/${nr11Course.id}` : "/catalogo" },
      ],
      cardRequests: nr11Course ? [{ type: "course", id: nr11Course.id }] : [],
      topic: "courses",
    };
  }

  // 18. Inflamáveis e Combustíveis (NR-20)
  if (/inflamave|combustiv|nr\s*20|nr-20|ponto de fulgor/i.test(normalized)) {
    const nr20Course = DEMO_COURSES.find((c) => c.id.includes("nr20"));
    return {
      text: "Temos o curso NR-20: Segurança com Inflamáveis e Combustíveis (16 horas). Ensina classificação de instalações, aterramento antiestático, controle de fontes de calor e resposta a vazamentos químicos.",
      suggestedActions: [
        { label: "Acessar Curso NR-20", href: nr20Course ? `/catalogo/${nr20Course.id}` : "/catalogo" },
      ],
      cardRequests: nr20Course ? [{ type: "course", id: nr20Course.id }] : [],
      topic: "courses",
    };
  }

  // 19. EPI e Equipamentos de Proteção (NR-6)
  if (/epi|equipamento de protecao|nr\s*6|nr-6|capacete|luva|oculos/i.test(normalized)) {
    const nr6Course = DEMO_COURSES.find((c) => c.id.includes("nr6"));
    return {
      text: "Temos o treinamento NR-06: Equipamentos de Proteção Individual (8 horas). Trata da seleção correta do Certificado de Aprovação (CA), higienização, guarda e responsabilidades de colaboradores e empregadores.",
      suggestedActions: [
        { label: "Acessar Curso NR-06", href: nr6Course ? `/catalogo/${nr6Course.id}` : "/catalogo" },
      ],
      cardRequests: nr6Course ? [{ type: "course", id: nr6Course.id }] : [],
      topic: "courses",
    };
  }

  // 20. Manutenção Industrial e Mecânica
  if (/mecanica|manutencao industrial|rolamento|redutor|bomba cent/i.test(normalized)) {
    const manCourse = DEMO_COURSES.find((c) => c.id.includes("manutencao"));
    return {
      text: "Temos o curso Manutenção Industrial e Mecânica Geral (40 horas). Abrange elementos de máquinas, tipos de rolamentos, gaxetas e selos mecânicos, bombas centrífugas e procedimentos de alinhamento.",
      suggestedActions: [
        { label: "Acessar Curso de Mecânica", href: manCourse ? `/catalogo/${manCourse.id}` : "/catalogo" },
      ],
      cardRequests: manCourse ? [{ type: "course", id: manCourse.id }] : [],
      topic: "courses",
    };
  }

  // 21. Planejamento e Controle de Manutenção (PCM)
  if (/pcm|planejamento.*manutencao|mtbf|mttr|confiabilidade/i.test(normalized)) {
    const pcmCourse = DEMO_COURSES.find((c) => c.id.includes("pcm"));
    return {
      text: "Temos o treinamento Planejamento e Controle de Manutenção - PCM (40 horas). Ensina cálculo de indicadores MTBF, MTTR, disponibilidade física, elaboração de cronogramas e gestão de sobressalentes para paradas de fábrica.",
      suggestedActions: [
        { label: "Acessar Curso de PCM", href: pcmCourse ? `/catalogo/${pcmCourse.id}` : "/catalogo" },
      ],
      cardRequests: pcmCourse ? [{ type: "course", id: pcmCourse.id }] : [],
      topic: "courses",
    };
  }

  // 22. Excel Corporativo e Ferramentas de Escritório
  if (/excel|planilha|procv|procx/i.test(normalized)) {
    const excelCourse = DEMO_COURSES.find((c) => c.id.includes("excel"));
    return {
      text: "Temos o curso Excel para Produtividade Operacional (30 horas). Focado no dia a dia da indústria: relatórios de campo, controle de horas, fórmulas de busca e tabelas dinâmicas.",
      suggestedActions: [
        { label: "Acessar Curso de Excel", href: excelCourse ? `/catalogo/${excelCourse.id}` : "/catalogo" },
      ],
      cardRequests: excelCourse ? [{ type: "course", id: excelCourse.id }] : [],
      topic: "courses",
    };
  }

  // 23. Power BI e Dashboards
  if (/power\s*bi|powerbi|dashboard|indicador visual/i.test(normalized)) {
    const biCourse = DEMO_COURSES.find((c) => c.id.includes("power-bi") || c.id.includes("powerbi"));
    return {
      text: "Temos o treinamento Power BI para Gestão e Indicadores Industriais (30 horas). Cobre tratamento de dados de manutenção e SST, modelagem e criação de painéis visuais para tomada de decisão.",
      suggestedActions: [
        { label: "Acessar Curso de Power BI", href: biCourse ? `/catalogo/${biCourse.id}` : "/catalogo" },
      ],
      cardRequests: biCourse ? [{ type: "course", id: biCourse.id }] : [],
      topic: "courses",
    };
  }

  // 24. Metodologia 5S e Qualidade
  if (/5s|seiri|seiton|seiso|shitsuke|qualidade/i.test(normalized)) {
    const qualCourse = DEMO_COURSES.find((c) => c.id.includes("qualidade"));
    return {
      text: "O método 5S é composto por cinco sensos práticos: Utilização, Ordenação, Limpeza, Padronização e Disciplina. Na indústria, ele reduz acidentes e organiza bancadas, ferramentas e frentes operacionais.",
      suggestedActions: [
        { label: "Ver Cursos de Gestão e Qualidade", href: qualCourse ? `/catalogo/${qualCourse.id}` : "/catalogo" },
      ],
      topic: "courses",
    };
  }

  // 25. Análise de Risco (APR) e Permissão de Trabalho (PT)
  if (/apr|analise preliminar|pt|permissao de trabalho|ordem de servico/i.test(normalized)) {
    return {
      text: "A Análise Preliminar de Risco (APR) e a Permissão de Trabalho (PT) são documentos mandatórios antes de iniciar qualquer serviço de risco. Nenhuma tarefa deve ser iniciada sem que todos os membros da equipe assinem e estejam cientes dos perigos e medidas de proteção.",
      suggestedActions: [
        { label: "Ver Cursos de Segurança", href: "/catalogo" },
      ],
      topic: "safety",
    };
  }

  // 26. Direito de Recusa
  if (/direito de recusa|posso me recusar|parar o trabalho|risco grave/i.test(normalized)) {
    return {
      text: "Conforme o item 1.4.3 da NR-01, todo trabalhador tem o direito legal de interromper sua atividade quando constatar risco grave e iminente à sua vida ou à integridade de seus colegas. Comunique imediatamente sua liderança e o técnico de segurança.",
      suggestedActions: [
        { label: "Ver Diretrizes de Segurança", href: "/catalogo" },
      ],
      topic: "safety",
    };
  }

  // 27. Detecção por qualquer NR com número específico
  const genericNrMatch = normalized.match(/nr\s*[-_]?\s*(\d{1,2})/i);
  if (genericNrMatch) {
    const nrNumber = genericNrMatch[1];
    const found = DEMO_COURSES.find((c) => {
      return (
        c.id.toLowerCase().includes(`nr${nrNumber}`) ||
        c.id.toLowerCase().includes(`nr-${nrNumber}`) ||
        (c.title["pt-BR"] || "").toLowerCase().includes(`nr-${nrNumber}`) ||
        (c.title["pt-BR"] || "").toLowerCase().includes(`nr ${nrNumber}`) ||
        (c.badgeCode || "").toLowerCase().includes(`nr-${nrNumber}`) ||
        (c.badgeCode || "").toLowerCase().includes(`nr${nrNumber}`)
      );
    });

    if (found) {
      return {
        text: `Sim! Temos o curso de ${found.title["pt-BR"]} com carga horária de ${found.workloadHours} horas. Você pode abrir o curso diretamente no card abaixo:`,
        suggestedActions: [
          { label: `Acessar ${found.title["pt-BR"]}`, href: `/catalogo/${found.id}` },
          { label: "Ver Catálogo Completo", href: "/catalogo" },
        ],
        cardRequests: [{ type: "course", id: found.id }],
        topic: "courses",
      };
    } else {
      return {
        text: `No momento não temos um curso exclusivo para a NR-${nrNumber}. No catálogo de normas regulamentadoras temos cursos para: NR-06, NR-10, NR-11, NR-12, NR-20 e NR-35.`,
        suggestedActions: [{ label: "Ver Catálogo de Cursos", href: "/catalogo" }],
        topic: "courses",
      };
    }
  }

  // 28. Busca semântica por palavras no catálogo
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

  // 29. Resposta padrão
  return {
    text: "Não encontrei uma resposta exata para essa dúvida. Você pode navegar diretamente pelo Catálogo de Cursos no menu ou me dizer o tema específico que você procura.",
    suggestedActions: [
      { label: "Ver Catálogo de Cursos", href: "/catalogo" },
      { label: "Meu Painel", href: "/dashboard" },
    ],
    topic: "general",
  };
}
