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
    prompt: "Onde acho os cursos disponíveis na plataforma e como me inscrevo?",
    category: "courses",
    iconName: "BookOpen",
  },
  {
    id: "how-certificates-work",
    title: "Como funcionam os Certificados?",
    prompt: "Como funciona a emissão e validação de certificados de conclusão teórica na plataforma RSS3 Treinamentos?",
    category: "certification",
    iconName: "Award",
  },
  {
    id: "nr-requirements",
    title: "Normas Regulamentadoras e Prática",
    prompt: "Qual a diferença entre a conclusão de cursos de NRs (como NR-35 ou NR-33) no portal e a habilitação prática presencial?",
    category: "safety",
    iconName: "ShieldAlert",
  },
  {
    id: "tubulacoes-pipes",
    title: "Identificação de Tubulações (NBR 6493)",
    prompt: "Como identificar o que circula em cada tubulação e quais cores representam vapor, água, químicos e incêndio?",
    category: "safety",
    iconName: "Pipette",
  },
  {
    id: "offline-mode",
    title: "Modo Offline e Campo",
    prompt: "Como funciona o modo offline para equipes em áreas operacionais ou frentes de trabalho externas?",
    category: "platform",
    iconName: "WifiOff",
  },
  {
    id: "nr12-lockout",
    title: "Segurança em Máquinas (NR-12 / LOTO)",
    prompt: "O que é bloqueio e etiquetagem (Lockout/Tagout - LOTO) e por que é fundamental na NR-12?",
    category: "safety",
    iconName: "Lock",
  },
];

interface KnowledgeSnippet {
  keywords: string[];
  patterns?: RegExp[];
  responses: string[];
  suggestedActions?: { label: string; href?: string; query?: string }[];
  cardAttachment?: { type: "course" | "mba" | "certificate" | "exam"; id: string };
}

export const AI_KNOWLEDGE_BASE: KnowledgeSnippet[] = [
  {
    keywords: [
      "onde acho os cursos",
      "onde acho curso",
      "onde estao os cursos",
      "onde vejo os cursos",
      "onde fica os cursos",
      "como acho os cursos",
      "onde encontro os cursos",
      "achar cursos",
      "ver cursos",
      "catalogo de cursos",
      "listar cursos",
      "cursos disponiveis",
      "quero fazer curso",
      "como me inscrevo",
    ],
    patterns: [
      /onde.*(acho|estao|fica|encontro|vejo|tem).*(curso|treinamento|aula)/i,
      /como.*(fazer|assistir|entrar|acessar).*(curso|treinamento|aula)/i,
    ],
    responses: [
      "Você encontra todos os nossos treinamentos diretamente no **Catálogo de Cursos** no menu superior (ou pelo link `/catalogo`)!\n\nLá você pode filtrar por área (Segurança, Hidrojato, Mecânica, Pintura Industrial, Gestão, etc.), ver a ementa detalhada de cada formação e começar a assistir na hora. Qual tema ou norma você gostaria de aprender hoje?",
      "Todos os cursos oficiais da RSS3 Treinamentos estão centralizados no **Catálogo** (`/catalogo`)!\n\nTemos treinamentos em Normas Regulamentadoras (NR-06, NR-10, NR-11, NR-12, NR-20, NR-35), operações especializadas de Hidrojateamento, Identificação de Tubulações industriais, Manutenção e ferramentas de produtividade. Você pode clicar no menu **Cursos** para navegar por todos eles!",
    ],
    suggestedActions: [
      { label: "Ir para o Catálogo de Cursos", href: "/catalogo" },
      { label: "Ver Meu Painel de Estudos", href: "/dashboard" },
    ],
  },
  {
    keywords: [
      "tubulacao",
      "tubulacoes",
      "cano",
      "canos",
      "efluente",
      "efluentes",
      "vapor",
      "nbr 6493",
      "cor de tubulacao",
      "cores das tubulacoes",
    ],
    patterns: [/tubula[cç]/i, /nbr\s*6493/i, /cor.*tub/i],
    responses: [
      "A identificação de tubulações industriais segue a **ABNT NBR 6493** e a **NR-26** com cores bem definidas:\n\n• **Vermelho:** Água e combate a incêndio (hidrantes, sprinklers)\n• **Verde:** Água em geral (potável, industrial, resfriamento)\n• **Azul:** Ar comprimido (serviço e instrumentos)\n• **Branco:** Vapor d'água superaquecido ou saturado\n• **Alaranjado:** Produtos químicos agressivos e ácidos\n• **Amarelo:** Gases industriais não liquefeitos (GLP, gás natural, nitrogênio)\n• **Alumínio / Preto:** Combustíveis líquidos (diesel, solventes, óleo pesado)\n• **Marrom:** Materiais fragmentados, rejeitos e efluentes industriais\n\n**Regra de ouro:** Nunca confie só na cor de longe! A identificação segura exige a **Cor + Nome do Fluido + Seta de Sentido de Fluxo** e conferência no P&ID da fábrica.",
    ],
    suggestedActions: [
      { label: "Acessar Curso de Tubulações Industriais", href: "/catalogo/c-identificacao-tubulacoes-fluidos-riscos" },
      { label: "Ver Catálogo Completo", href: "/catalogo" },
    ],
  },
  {
    keywords: ["certificado", "certificados", "diploma", "validacao", "validar", "hash", "autenticidade"],
    responses: [
      "Assim que você conclui as aulas teóricas e a avaliação de um curso (atingindo 70% ou mais de acerto), seu certificado fica disponível automaticamente na aba **Certificados** do menu superior!\n\nEle vem com autenticação criptográfica em duas camadas (hash canônico e validação pública por QR Code). Importante: para NRs que exigem operação física (como NR-35, NR-33 e NR-12), o certificado EAD comprova o conteúdo teórico, e a habilitação prática presencial é realizada em campo com instrutor credenciado e ASO vigente.",
      "Você pode consultar e baixar seus certificados em PDF direto na aba **Certificados**! Qualquer auditor pode verificar a autenticidade pelo código digitando em `/validar`. Precisa de suporte com algum certificado seu?",
    ],
    suggestedActions: [
      { label: "Ver Meus Certificados", href: "/certificados" },
      { label: "Validar Autenticidade Pública", href: "/validar" },
    ],
  },
  {
    keywords: [
      "nr",
      "norma",
      "regulamentadora",
      "nr-35",
      "nr 35",
      "nr-33",
      "nr 33",
      "nr-10",
      "nr 10",
      "nr-12",
      "nr 12",
      "nr-20",
      "nr 20",
      "altura",
      "confinado",
      "eletricidade",
      "maquinas",
      "pratica",
      "presencial",
      "habilitacao",
    ],
    responses: [
      "As Normas Regulamentadoras (NRs) são a espinha dorsal da segurança industrial:\n\n• **NR-35:** Trabalho em Altura (fator de queda, ZLC, cinto e ancoragem)\n• **NR-33:** Espaços Confinados (PET, medição contínua de gases e vigia)\n• **NR-12:** Máquinas e Equipamentos (proteções intertravadas e LOTO)\n• **NR-10:** Segurança em Eletricidade (5 passos de desenergização e arco)\n• **NR-20:** Inflamáveis e Combustíveis\n\nAqui na plataforma você realiza toda a capacitação teórica com provas situacionais. Para a habilitação prática legal, a etapa presencial é realizada com instrutores e validação médica ocupacional.",
    ],
    suggestedActions: [
      { label: "Ver Cursos de NRs no Catálogo", href: "/catalogo" },
      { label: "Treinar em Desafios Práticos", href: "/desafios" },
    ],
  },
  {
    keywords: ["hidrojato", "hidrojateamento", "hidrovacuo", "alta pressao", "uhp", "bico", "lanceiro"],
    responses: [
      "Nas operações pesadas de Hidrojateamento e Hidrovácuo onde a RSS3 é especialista, trabalhamos com pressões extremas que chegam de 1.000 até mais de 2.800 bar!\n\nIsso exige disciplina máxima: zona de exclusão balizada, cabos de segurança anti-chicoteamento (*whipchecks*) em 100% das conexões flexíveis, válvula de alívio rápido de pé (pedal homem-morto) e armadura completa de kevlar reforçado para o lanceiro. Qualquer microfuro corta como navalha!",
    ],
    suggestedActions: [
      { label: "Curso de Hidrojato de Alta Pressão", href: "/catalogo/c-hidrojato-seguranca" },
      { label: "Ver Catálogo Geral", href: "/catalogo" },
    ],
  },
  {
    keywords: ["loto", "bloqueio", "etiquetagem", "energia zero", "lockout", "tagout", "desenergizacao"],
    responses: [
      "O procedimento LOTO (Lockout/Tagout) é o método inegociável de isolamento de energias perigosas:\n\n1. Identificar todas as fontes de energia (elétrica, pneumática, hidráulica, vapor, cinética);\n2. Desligar e seccionar o equipamento;\n3. Aplicar o bloqueio físico com cadeado individual e etiqueta de identificação;\n4. Purgar/aliviar a energia residual (drenos, calços mecânicos);\n5. Testar o estado de energia zero antes de iniciar qualquer intervenção física.",
    ],
    suggestedActions: [
      { label: "Acessar Curso de NR-12 e Máquinas", href: "/catalogo/c-nr12-seguranca-maquinas-equipamentos" },
      { label: "Ir para o Catálogo", href: "/catalogo" },
    ],
  },
  {
    keywords: ["pintura", "industrial", "jateamento", "rugosidade", "tinta", "orvalho", "anticorrosiva"],
    responses: [
      "Na Pintura Industrial e Tratamento de Superfície, o controle técnico de qualidade é rigoroso: preparação mecânica Sa 2½ (metal quase branco) ou Sa 3 (metal branco), umidade relativa máxima de 85%, temperatura da chapa pelo menos 3 °C acima do Ponto de Orvalho e medição de película úmida (pente EPU) e seca (EPS).",
    ],
    suggestedActions: [
      { label: "Ver Curso de Pintura Industrial", href: "/catalogo/c-pintura-industrial" },
      { label: "Explorar Catálogo", href: "/catalogo" },
    ],
  },
  {
    keywords: ["offline", "sem internet", "sinal", "campo", "baixar", "salvar"],
    responses: [
      "A plataforma RSS3 Treinamentos possui suporte a **Modo Offline**! Você pode salvar seus cursos e guias de campo no dispositivo. Se o sinal cair na área operacional ou na parada de fábrica, suas leituras e progresso ficam guardados no aparelho e sincronizam automaticamente assim que a conexão retornar.",
    ],
    suggestedActions: [
      { label: "Ir para o Catálogo", href: "/catalogo" },
      { label: "Acessar Meu Painel", href: "/dashboard" },
    ],
  },
  {
    keywords: ["oi", "ola", "eai", "opa", "fala", "salve", "hey", "hello", "bom dia", "boa tarde", "boa noite"],
    responses: [
      "Olá! Tudo bem? Sou o Copiloto da RSS3 Treinamentos. Estou à disposição para tirar dúvidas sobre cursos, normas regulamentadoras, segurança operacional ou como navegar na plataforma. O que você gostaria de ver hoje?",
      "Fala aí! Tudo tranquilo por aqui. Como posso te dar uma mão hoje? Se quiser encontrar um curso, tirar dúvidas de campo ou entender sobre certificados, só falar!",
    ],
    suggestedActions: [
      { label: "Ver Catálogo de Cursos", href: "/catalogo" },
      { label: "Consultar Meus Certificados", href: "/certificados" },
      { label: "Fazer Desafios Práticos", href: "/desafios" },
    ],
  },
  {
    keywords: ["quem e voce", "quem e tu", "o que voce faz", "o que vc faz", "seu nome", "copiloto"],
    responses: [
      "Sou o **Copiloto Inteligente da RSS3 Treinamentos**! Meu papel é te ajudar a navegar por toda a plataforma, encontrar treinamentos, tirar dúvidas sobre normas técnicas (NRs, ABNT, procedimentos operacionais da RSS3 e de clientes como a CMPC) e apoiar sua formação contínua.",
    ],
    suggestedActions: [
      { label: "Explorar Cursos", href: "/catalogo" },
      { label: "Ver Meu Painel", href: "/dashboard" },
    ],
  },
  {
    keywords: ["ajuda", "socorro", "me ajuda", "duvida", "nao sei", "perdi"],
    responses: [
      "Estou aqui para te ajudar! Você pode me perguntar:\n\n• *'Onde acho os cursos da plataforma?'*\n• *'Como funciona a emissão de certificados?'*\n• *'Quais cores são usadas em tubulações industriais?'*\n• *'O que é LOTO na NR-12?'*\n• *'Como funciona o treinamento de Hidrojato ou Altura?'*\n\nMe conte o que você procura ou qual dúvida surgiu!",
    ],
    suggestedActions: [
      { label: "Ir para o Catálogo de Cursos", href: "/catalogo" },
      { label: "Acessar Central de Certificados", href: "/certificados" },
    ],
  },
];

/**
 * Motor local avançado com casamento difuso, correspondência por regex e busca semântica em cursos do catálogo
 */
export function getLocalAIResponse(userText: string, locale: "pt-BR" | "en" | "es" = "pt-BR"): {
  text: string;
  suggestedActions?: { label: string; href?: string; query?: string }[];
  topic?: "platform" | "safety" | "courses" | "general";
} {
  const raw = userText.trim().toLowerCase();
  const normalized = raw.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // 1. Verificação por padrões regex e palavras-chave específicas
  let bestMatch: KnowledgeSnippet | null = null;
  let maxScore = 0;

  for (const item of AI_KNOWLEDGE_BASE) {
    let score = 0;

    // Checa patterns regex primeiro
    if (item.patterns) {
      for (const pattern of item.patterns) {
        if (pattern.test(raw) || pattern.test(normalized)) {
          score += 15;
        }
      }
    }

    // Checa keywords
    for (const kw of item.keywords) {
      const normKw = kw.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      if (normalized === normKw) {
        score += 20;
      } else if (normalized.includes(normKw)) {
        score += normKw.length > 5 ? 8 : 4;
      }
    }

    if (score > maxScore) {
      maxScore = score;
      bestMatch = item;
    }
  }

  if (bestMatch && maxScore > 0 && bestMatch.responses.length > 0) {
    const randomIndex = Math.floor(Math.random() * bestMatch.responses.length);
    return {
      text: bestMatch.responses[randomIndex],
      suggestedActions: bestMatch.suggestedActions || [
        { label: "Ver Catálogo de Cursos", href: "/catalogo" },
        { label: "Meu Painel", href: "/dashboard" },
      ],
      topic: "general",
    };
  }

  // 2. Busca dinâmica inteligente no catálogo de cursos cadastrados
  const matchedCourses = DEMO_COURSES.filter((c) => {
    const title = (c.title[locale] || c.title["pt-BR"]).toLowerCase();
    const desc = (c.description[locale] || c.description["pt-BR"]).toLowerCase();
    const words = normalized.split(/\s+/).filter((w) => w.length > 3);
    return words.some((w) => title.includes(w) || desc.includes(w));
  });

  if (matchedCourses.length > 0) {
    const topCourses = matchedCourses.slice(0, 3);
    const courseListText = topCourses
      .map(
        (c) =>
          `• **${c.title[locale] || c.title["pt-BR"]}** (${c.workloadHours}h) — [Acessar curso](/catalogo/${c.id})`
      )
      .join("\n");

    return {
      text: `Encontrei treinamentos diretamente relacionados ao que você perguntou no nosso catálogo:\n\n${courseListText}\n\nVocê pode clicar em qualquer um deles para ver a ementa completa ou acessar o **Catálogo Geral** para ver todas as opções disponíveis!`,
      suggestedActions: [
        { label: "Ver Curso Sugerido", href: `/catalogo/${topCourses[0].id}` },
        { label: "Ver Catálogo Completo", href: "/catalogo" },
      ],
      topic: "courses",
    };
  }

  // 3. Fallback inteligente e humanizado
  return {
    text: "Entendi o que você escreveu! Sou o Copiloto da RSS3 Treinamentos e posso te ajudar a encontrar qualquer curso no catálogo, explicar procedimentos industriais, normas regulamentadoras ou falar sobre seus certificados. O que você gostaria de explorar agora?",
    suggestedActions: [
      { label: "Ver Catálogo de Cursos", href: "/catalogo" },
      { label: "Consultar Certificados", href: "/certificados" },
      { label: "Fazer Desafios Práticos", href: "/desafios" },
    ],
    topic: "general",
  };
}
