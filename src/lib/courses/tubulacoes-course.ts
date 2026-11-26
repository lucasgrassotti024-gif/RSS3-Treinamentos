import { CourseDemonstration } from "@/types";

/**
 * CURSO: Identificação de Tubulações Industriais: Fluidos, Riscos e Prevenção Operacional
 * Padrão: ABNT NBR 6493 e NR-26 (MTE) com foco em segurança industrial e operações em clientes de alta criticidade (ex: CMPC)
 */
export const tubulacoesCourseData: CourseDemonstration = {
  id: "c-identificacao-tubulacoes-fluidos-riscos",
  slug: "identificacao-de-tubulacoes-fluidos-efluentes-e-riscos-industriais",
  title: {
    "pt-BR": "Identificação de Tubulações: O que circula em cada uma e quais são seus riscos?",
    "en": "Industrial Piping Identification: Fluid Contents, Hazards & Safe Protocols",
    "es": "Identificación de Tuberías Industriales: Fluidos, Riesgos y Protocolos Seguros",
  },
  description: {
    "pt-BR": "Aprenda a reconhecer o conteúdo de tubulações industriais através da ABNT NBR 6493 e NR-26, compreendendo os riscos de pressão, produtos químicos, gases, vapor e efluentes, com condutas seguras em vazamentos e proibição de intervenção não autorizada.",
    "en": "Learn to identify industrial piping contents per ABNT NBR 6493 & NR-26, understanding hazards of high pressure, chemicals, industrial gases, steam, and effluents with strict leak protocols and unauthorized tampering bans.",
    "es": "Aprenda a identificar el contenido de tuberías industriales según ABNT NBR 6493 y NR-26, comprendiendo los riesgos de presión, químicos, gases, vapor y efluentes con protocolos de fuga seguros.",
  },
  longDescription: {
    "pt-BR": "Nas plantas industriais de grande porte e alta criticidade onde a RSS3 opera (incluindo operações em clientes como a CMPC), milhares de metros de tubulações transportam fluidos essenciais e potencialmente perigosos sob diversas condições termodinâmicas. Este treinamento capacita o colaborador a interpretar com clareza o sistema de identificação tríplice (cor de fundo conforme ABNT NBR 6493, rótulo nominal e setas de direção de fluxo), reconhecendo os riscos de queimadura térmica por vapor, desprendimento mecânico por ar comprimido, toxicidade e corrosão química por ácidos e álcalis, asfixia por gases e contaminação por efluentes. O curso estabelece regras inegociáveis de segurança: a obrigatoriedade de consultar a documentação técnica oficial (P&ID) e a proibição absoluta de abrir, bater, manipular ou desconectar qualquer tubulação sem Permissão de Trabalho (PT) e bloqueio LOTO comprovados.",
    "en": "Across high-criticality industrial plants where RSS3 operates, extensive piping networks convey vital and hazardous fluids under severe pressure and temperatures. This training equips field personnel to interpret the triple identification system (ABNT NBR 6493 base color, fluid name tag, and flow direction arrows), recognizing hazards of thermal burns from steam, mechanical shock from compressed air, chemical corrosion, gas asphyxiation, and effluent contamination. Establishes mandatory rules: never tamper with lines without Work Permits (PT) and LOTO lockout.",
    "es": "En plantas industriales de alta criticidad, extensas redes de tuberías transportan fluidos bajo diversas presiones y temperaturas. Esta capacitación prepara al trabajador para interpretar la señalización según ABNT NBR 6493 y NR-26, comprendiendo los riesgos de vapor, aire comprimido, químicos y efluentes, con prohibición total de manipular tuberías sin autorización formal.",
  },
  schoolId: "seguranca-epi",
  schoolName: {
    "pt-BR": "Segurança do Trabalho e Equipamentos de Proteção",
    "en": "Occupational Safety & Personal Protective Equipment",
    "es": "Seguridad Laboral y Equipos de Protección",
  },
  workloadHours: 8,
  level: "basic",
  modality: "online",
  isMandatory: true,
  mandatoryFor: [
    "Ajudante Industrial",
    "Operador de Hidrojato",
    "Operador de Hidrovácuo",
    "Mecânico Industrial",
    "Caldeireiro Industrial",
    "Pintor Industrial",
    "Montador de Andaimes",
    "Técnico de Segurança do Trabalho",
    "Líder de Frente Operacional",
  ],
  targetAudience: {
    "pt-BR": "Colaboradores operacionais de campo, ajudantes, operadores de hidrojateamento e hidrovácuo, mecânicos, encanadores/tubistas, caldeireiros, pintores industriais, montadores de andaimes e supervisores de frente industrial.",
    "en": "Field operators, hydroblasting/vacuum technicians, mechanics, pipefitters, scaffolders, industrial painters, and safety coordinators.",
    "es": "Operadores de campo, técnicos de hidrojet y vacío, mecánicos, tuberos, caldereros, pintores y supervisores.",
  },
  prerequisites: {
    "pt-BR": "Treinamento de integração de segurança da RSS3 e leitura das diretrizes básicas de prevenção e EPIs.",
    "en": "RSS3 safety site induction and basic PPE knowledge.",
    "es": "Inducción de seguridad RSS3 y nociones básicas de EPP.",
  },
  modulesCount: 5,
  lessonsCount: 10,
  thumbnailGradient: "from-sky-900 via-blue-900 to-slate-950",
  coverImage: "/images/courses/hidrojato.jpg",
  categories: ["nr-regulamentar", "conhecimento-operacional"],
  badgeCode: "TUB-01",
  updatedAtDate: "2026-11-26",
  finalAssessment: {
    id: "exam-tubulacoes-geral",
    order: 1,
    title: {
      "pt-BR": "Avaliação Oficial: Identificação de Tubulações, Fluidos e Resposta a Riscos",
      "en": "Official Assessment: Piping Identification, Fluid Hazards & Emergency Protocols",
      "es": "Evaluación Oficial: Identificación de Tuberías, Fluidos y Respuesta a Riesgos",
    },
    description: {
      "pt-BR": "Avaliação teórica com 10 questões situacionais de campo sobre cores ABNT NBR 6493, riscos de vapor, pressão, químicos, gases, efluentes e condutas de emergência.",
      "en": "Theoretical assessment with 10 situational field questions on ABNT NBR 6493 colors, steam, pressure, chemicals, gases, effluents, and emergency protocols.",
      "es": "Evaluación teórica con 10 preguntas situacionales sobre colores ABNT NBR 6493, riesgos y protocolos de emergencia.",
    },
    scope: "course",
    passingScorePercent: 70,
    estimatedMinutes: 20,
    questionsCount: 10,
    maxAttempts: 3,
    isAvailable: true,
    availabilityNotice: {
      "pt-BR": "Avaliação liberada após a conclusão dos 5 módulos teóricos do treinamento.",
      "en": "Assessment unlocked after completing all 5 theoretical modules.",
      "es": "Evaluación disponible tras completar los 5 módulos teóricos.",
    },
  },
  modules: [
    /* =========================================================
     * MÓDULO 1: INTRODUÇÃO À IDENTIFICAÇÃO DE TUBULAÇÕES
     * ========================================================= */
    {
      id: "mod-tub-1",
      order: 1,
      title: {
        "pt-BR": "Módulo 1: Fundamentos da Identificação de Tubulações Industriais",
        "en": "Module 1: Fundamentals of Industrial Piping Identification",
        "es": "Módulo 1: Fundamentos de la Identificación de Tuberías Industriales",
      },
      description: {
        "pt-BR": "Por que as tubulações são identificadas, a importância de conhecer o conteúdo transportado e os graves acidentes decorrentes de identificação incorreta ou ausente.",
        "en": "Why piping networks require standard identification, the criticality of fluid awareness, and major industrial catastrophes caused by misidentification.",
        "es": "Por qué se identifican las tuberías, la importancia de conocer su contenido y los graves accidentes por errores de identificación.",
      },
      lessons: [
        {
          id: "les-tub-1-1",
          order: 1,
          title: {
            "pt-BR": "Aula 01: A Importância Vital da Identificação de Tubulações",
            "en": "Lesson 01: The Vital Importance of Industrial Pipe Identification",
            "es": "Clase 01: La Importancia Vital de Identificar las Tuberías",
          },
          durationMinutes: 15,
          contentType: "text",
          contentDetail: {
            objective: {
              "pt-BR": "Compreender a razão técnica e legal pela qual todas as tubulações industriais devem ser claramente identificadas nos canteiros e fábricas.",
              "en": "Understand the technical and legal imperative for clearly identifying every pipe in plant facilities.",
              "es": "Comprender la necesidad técnica y legal de identificar todas las tuberías industriales.",
            },
            introduction: {
              "pt-BR": "Em qualquer planta industrial pesada — como unidades de celulose, petroquímicas e refinarias —, milhares de metros de tubulações cruzam passarelas, pipe-racks e canteiros. Por dentro delas circulam substâncias que mantêm a fábrica em operação, mas que também podem causar fatalidades se forem violadas.",
              "en": "Inside large industrial complexes, thousands of meters of piping carry fluids under extreme conditions. While essential to production, these fluids pose immediate life threats if released unexpectedly.",
              "es": "En plantas industriales, miles de metros de tuberías conducen sustancias vitales pero peligrosas bajo presión o temperatura extrema.",
            },
            visualAsset: {
              id: "va-pipe-rack",
              type: "diagram",
              componentKey: "pipe-rack-overview",
              title: {
                "pt-BR": "Cenário Industrial: Pipe-Rack com Linhas de Tubulação Múltiplas",
                "en": "Industrial Scenario: Pipe-Rack Multi-Line Arrangement",
                "es": "Escenario Industrial: Líneas Múltiples en Pipe-Rack",
              },
              caption: {
                "pt-BR": "Vista esquemática de um pipe-rack industrial demonstrando a coexistência de água de incêndio (vermelho), vapor (branco), ar comprimido (azul), químicos (laranja), água bruta (verde) e efluentes (marrom).",
                "en": "Schematic diagram of an industrial pipe-rack showing coexistence of firewater, steam, compressed air, chemicals, raw water, and effluents.",
                "es": "Esquema de pipe-rack con líneas de incendio, vapor, aire comprimido, químicos y efluentes.",
              },
              alt: {
                "pt-BR": "Ilustração de um pipe-rack com tubulações identificadas por cores conforme norma",
                "en": "Illustration of an industrial pipe-rack with standardized color-coded lines",
                "es": "Ilustración de pipe-rack con tuberías identificadas por colores",
              },
            },
            sections: [
              {
                title: {
                  "pt-BR": "Por que as tubulações são identificadas?",
                  "en": "Why Are Piping Networks Identified?",
                  "es": "¿Por qué se identifican las tuberías?",
                },
                body: {
                  "pt-BR": "A identificação padronizada serve a três propósitos inegociáveis: 1) Proteger a vida dos trabalhadores contra exposições fatais; 2) Orientar as equipes de emergência e brigadas para respostas rápidas sem hesitação; 3) Garantir que equipes de manutenção não cortem, desparafusem ou intervenham na linha errada durante paradas de fábrica.",
                  "en": "Piping identification fulfills three vital missions: life safety, instantaneous emergency response, and preventing catastrophic maintenance intervention on the wrong line.",
                  "es": "La identificación cumple tres misiones: proteger vidas, agilizar la respuesta de emergencia y evitar intervenciones en líneas equivocadas.",
                },
              },
              {
                title: {
                  "pt-BR": "Conhecer o conteúdo transportado: O primeiro passo da prevenção",
                  "en": "Understanding Contents: The First Pillar of Risk Prevention",
                  "es": "Conocer el contenido: Primer paso de la prevención",
                },
                body: {
                  "pt-BR": "Um tubo metálico por fora parece apenas um pedaço de aço rígido. No entanto, o seu interior pode conter vapor a 250 °C sob 40 bar de pressão, ou ácido sulfúrico concentrado pronto para causar queimaduras químicas irreversíveis. Saber o que está lá dentro muda completamente a forma como você se posiciona e se protege no ambiente de trabalho.",
                  "en": "Externally, a pipe appears to be inert steel. Yet inside, it may contain 250°C superheated steam at 40 bar, or concentrated acid. Knowing the internal fluid dictates your distance and safety awareness.",
                  "es": "Por fuera parece acero inerte, pero por dentro puede haber vapor a 250 °C o ácido corrosivo. Conocer el contenido define la conducta segura.",
                },
              },
            ],
            summaryPoints: [
              {
                "pt-BR": "Tubulações transportam fluidos essenciais, mas frequentemente tóxicos, inflamáveis ou sob extrema pressão.",
                "en": "Piping networks convey vital fluids that are often toxic, flammable, or under extreme pressure.",
                "es": "Las tuberías conducen fluidos esenciales pero frecuentemente tóxicos o presurizados.",
              },
              {
                "pt-BR": "A identificação clara é exigência legal da NR-26 e da ABNT NBR 6493 para prevenir mortes e acidentes graves.",
                "en": "Clear identification is mandated by NR-26 and ABNT NBR 6493 to prevent serious injuries and fatalities.",
                "es": "La identificación clara es obligatoria por NR-26 y ABNT NBR 6493.",
              },
              {
                "pt-BR": "Toda tubulação deve ser tratada como ativa, energizada e perigosa até que haja liberação formal de bloqueio.",
                "en": "Every pipe must be treated as live, pressurized, and hazardous until proven isolated.",
                "es": "Toda tubería debe tratarse como presurizada y peligrosa hasta su bloqueo formal.",
              },
            ],
          },
        },
        {
          id: "les-tub-1-2",
          order: 2,
          title: {
            "pt-BR": "Aula 02: Acidentes Reais Decorrentes de Erros de Identificação",
            "en": "Lesson 02: Real Industrial Disasters from Misidentification",
            "es": "Clase 02: Accidentes Reales por Errores de Identificación",
          },
          durationMinutes: 15,
          contentType: "text",
          contentDetail: {
            objective: {
              "pt-BR": "Analisar cenários de acidentes na indústria para reconhecer os impactos humanos, operacionais e ambientais da confusão entre linhas de tubulação.",
              "en": "Analyze historical industrial incidents to understand the severe consequences of pipe line confusion.",
              "es": "Analizar incidentes industriales para comprender las consecuencias de confundir tuberías.",
            },
            introduction: {
              "pt-BR": "A história da segurança industrial registra inúmeros acidentes graves onde profissionais experientes intervieram na tubulação errada porque a linha estava com a pintura desbotada, sem seta de direção ou porque o colaborador supôs o conteúdo sem confirmar o fluxograma técnico.",
              "en": "Industrial safety history records tragic events where seasoned workers intervened on the wrong line due to faded paint, missing arrows, or unjustified assumptions.",
              "es": "La historia industrial registra graves accidentes provocados por pintar con colores erróneos o intervenir en líneas sin verificar.",
            },
            visualAsset: {
              id: "va-correct-incorrect",
              type: "diagram",
              componentKey: "correct-vs-incorrect-pipe",
              title: {
                "pt-BR": "Padrão Correto vs Padrão Irregular / Perigoso",
                "en": "Compliant Standard vs Hazardous Defect Scenario",
                "es": "Estándar Conforme vs Desviación Peligrosa",
              },
              caption: {
                "pt-BR": "Comparação entre uma tubulação devidamente identificada (cor íntegra, rótulo nominal e seta) e uma tubulação com desvios graves (tinta desbotada, sem identificação e sem indicação de fluxo).",
                "en": "Comparison between a compliant line (intact paint, fluid name, arrow) and an unmaintained hazardous line.",
                "es": "Comparación entre una línea correctamente identificada y una tubería defectuosa sin flechas ni rótulo.",
              },
              alt: {
                "pt-BR": "Comparativo de tubulação com identificação correta versus tubulação desbotada perigosa",
                "en": "Visual comparison between properly labeled pipe and hazardous unlabeled line",
                "es": "Comparativa entre tubería conforme y tubería defectuosa",
              },
            },
            practicalExample: {
              title: {
                "pt-BR": "Estudo de Caso de Campo: Desconexão de Flange sem Identificação",
                "en": "Field Case Study: Flange Disconnection on Unlabeled Line",
                "es": "Caso Práctico: Desconexión de Brida en Línea no Identificada",
              },
              scenario: {
                "pt-BR": "Durante uma parada programada de fábrica, dois mecânicos receberam a tarefa de desacoplar uma linha de água de descarte. Ao chegar ao local, encontraram duas tubulações paralelas com a pintura cinza suja e sem etiquetas nominais. Assumiram que a tubulação de maior diâmetro era a de água e iniciaram o afrouxamento dos parafusos do flange.",
                "en": "During a planned outage, mechanics were tasked with opening a wastewater line. They found two adjacent lines with faded paint and no tags. Assuming the larger pipe was wastewater, they unbolted its flange.",
                "es": "Durante una parada de planta, mecánicos debían abrir una línea de agua residual. Encontraron dos tubos sin placas y abrieron el de mayor diámetro suponiendo que era agua.",
              },
              analysis: {
                "pt-BR": "A linha desparafusada era na verdade um duto de vapor de retorno a 160 °C sob 6 bar. Ao folgar o último parafuso, uma névoa pressurizada espirrou violentamente, causando queimaduras graves de 2º e 3º grau no rosto e membros dos executores. O erro crítico: confiar na suposição visual e não validar o P&ID nem conferir o bloqueio LOTO individual antes da abertura.",
                "en": "The line was actually a condensate steam return at 160°C and 6 bar. Scalding steam escaped instantly upon bolt release. Root cause: visual guesswork instead of P&ID validation and zero-energy LOTO verification.",
                "es": "La línea era en realidad vapor condensado a 160 °C. Se produjo una fuga violenta con graves quemaduras. Causa: suponer el fluido en lugar de verificar el P&ID y el bloqueo LOTO.",
              },
            },
            sections: [
              {
                title: {
                  "pt-BR": "Os 3 erros fatais na interpretação de tubulações",
                  "en": "The Three Fatal Errors in Pipe Identification",
                  "es": "Los 3 errores fatales en tuberías",
                },
                body: {
                  "pt-BR": "1) 'Achar' que sabe o que tem dentro pela proximidade de outra máquina; 2) Acreditar que toda tubulação verde é sempre água potável (pode ser água bruta, efluente tratado ou solução industrial segundo normas internas da unidade); 3) Presumir que tubulação fria ao toque está sem pressão interna.",
                  "en": "1) Assuming contents based on machine proximity; 2) Believing every green pipe is drinking water; 3) Assuming a cold pipe holds zero internal pressure.",
                  "es": "1) Creer que se conoce el fluido por intuición; 2) Creer que todo tubo verde es agua potable; 3) Creer que un tubo frío no tiene presión.",
                },
              },
            ],
            summaryPoints: [
              {
                "pt-BR": "A ausência ou desbotamento de placas em tubulações é uma condição de risco intolerável e deve ser reportada de imediato.",
                "en": "Faded or missing pipe labels represent an intolerable hazard and must be reported immediately.",
                "es": "Placas ilegibles o ausentes representan una condición de riesgo que debe reportarse de inmediato.",
              },
              {
                "pt-BR": "Nunca desparafuse, perfure ou corte tubulações sem a conferência física da Permissão de Trabalho (PT) e bloqueio LOTO.",
                "en": "Never unbolt, drill, or cut piping without verified Work Permits (PT) and locked LOTO tags.",
                "es": "Nunca desatornille ni corte tuberías sin Permiso de Trabajo (PT) y bloqueo LOTO comprobado.",
              },
            ],
          },
        },
      ],
    },

    /* =========================================================
     * MÓDULO 2: IDENTIFICAÇÃO POR CORES (ABNT NBR 6493 E NR-26)
     * ========================================================= */
    {
      id: "mod-tub-2",
      order: 2,
      title: {
        "pt-BR": "Módulo 2: O Sistema de Identificação por Cores e Sinalização",
        "en": "Module 2: Color Coding System & Safety Signage",
        "es": "Módulo 2: Sistema de Identificación por Colores y Señalización",
      },
      description: {
        "pt-BR": "A tabela oficial de cores da ABNT NBR 6493, a função das setas de direção de fluxo e a regra de ouro que diferencia a norma do padrão específico de cada fábrica.",
        "en": "Official ABNT NBR 6493 color standards, flow arrow mechanics, and the crucial distinction between national codes and site-specific plant standards.",
        "es": "Tabla oficial de colores ABNT NBR 6493, flechas de flujo y la diferencia entre la norma general y el estándar específico de la fábrica.",
      },
      lessons: [
        {
          id: "les-tub-2-1",
          order: 1,
          title: {
            "pt-BR": "Aula 03: A Tabela Oficial de Cores (ABNT NBR 6493)",
            "en": "Lesson 03: The Official Color Code Table (ABNT NBR 6493)",
            "es": "Clase 03: Tabla Oficial de Colores (ABNT NBR 6493)",
          },
          durationMinutes: 15,
          contentType: "text",
          contentDetail: {
            objective: {
              "pt-BR": "Dominar a correlação técnica entre as cores básicas padronizadas pela ABNT NBR 6493 / NR-26 e as categorias de fluidos industriais.",
              "en": "Master the technical correlation between standardized ABNT NBR 6493 colors and industrial fluid classes.",
              "es": "Dominar los colores estandarizados por ABNT NBR 6493 / NR-26 y sus clases de fluidos.",
            },
            introduction: {
              "pt-BR": "No Brasil, a Norma Regulamentadora NR-26 estabelece a obrigação legal da sinalização de tubulações, e a ABNT NBR 6493 é a norma técnica de engenharia que define quais cores representam cada classe de substância.",
              "en": "In Brazil, regulatory standard NR-26 requires pipe signaling, while ABNT NBR 6493 provides technical color codes for each fluid classification.",
              "es": "En Brasil, la NR-26 exige señalización y la ABNT NBR 6493 define los colores estándar para cada tipo de fluido.",
            },
            visualAsset: {
              id: "va-color-table",
              type: "diagram",
              componentKey: "color-table-nbr6493",
              title: {
                "pt-BR": "Matriz de Cores Básicas Conforme ABNT NBR 6493",
                "en": "Standard Color Matrix per ABNT NBR 6493",
                "es": "Matriz de Colores según ABNT NBR 6493",
              },
              caption: {
                "pt-BR": "Cores de referência da norma brasileira: Verde (Água), Vermelho (Incêndio), Azul (Ar comprimido), Amarelo (Gases), Alaranjado (Químicos), Alumínio/Preto (Combustíveis), Branco (Vapor) e Marrom (Efluentes).",
                "en": "Official Brazilian reference colors for industrial piping fluids and containment hazards.",
                "es": "Colores oficiales de referencia para tuberías industriales según norma brasileña.",
              },
              alt: {
                "pt-BR": "Tabela com cartela de cores e fluidos da norma NBR 6493",
                "en": "Color chart and fluid descriptions according to NBR 6493",
                "es": "Carta de colores y fluidos según NBR 6493",
              },
            },
            table: {
              headers: [
                { "pt-BR": "Cor Básica", en: "Base Color", es: "Color Base" },
                { "pt-BR": "Classe de Fluido (NBR 6493)", en: "Fluid Class", es: "Clase de Fluido" },
                { "pt-BR": "Exemplos Comuns em Fábricas", en: "Common Examples", es: "Ejemplos en Planta" },
                { "pt-BR": "Nível de Criticidade", en: "Hazard Level", es: "Nivel de Criticidad" },
              ],
              rows: [
                [
                  { "pt-BR": "Vermelho", en: "Red", es: "Rojo" },
                  { "pt-BR": "Água e agentes para combate a incêndio", en: "Firefighting agents", es: "Sistemas contra incendios" },
                  { "pt-BR": "Hidrantes, sprinklers, linhas de espuma", en: "Hydrants, deluge", es: "Hidrantes, rociadores" },
                  { "pt-BR": "Emergência Extrema", en: "Critical Emergency", es: "Emergencia Crítica" },
                ],
                [
                  { "pt-BR": "Verde-emblema", en: "Green", es: "Verde" },
                  { "pt-BR": "Água (exceto combate a incêndio)", en: "Water (general)", es: "Agua (general)" },
                  { "pt-BR": "Água potável, água industrial, resfriamento", en: "Potable, cooling water", es: "Potable, industrial, torres" },
                  { "pt-BR": "Baixo a Moderado", en: "Low to Moderate", es: "Bajo a Moderado" },
                ],
                [
                  { "pt-BR": "Azul-segurança", en: "Blue", es: "Azul" },
                  { "pt-BR": "Ar comprimido", en: "Compressed air", es: "Aire comprimido" },
                  { "pt-BR": "Ar de serviço, ar de instrumentos", en: "Plant air, instrument air", es: "Aire de servicio e instrumentos" },
                  { "pt-BR": "Alto (Pressão Mecânica)", en: "High (Pressure)", es: "Alto (Presión Mecánica)" },
                ],
                [
                  { "pt-BR": "Branco", en: "White", es: "Blanco" },
                  { "pt-BR": "Vapor de água", en: "Steam", es: "Vapor de agua" },
                  { "pt-BR": "Vapor de alta, média e baixa pressão", en: "High/low pressure steam", es: "Vapor alta y baja presión" },
                  { "pt-BR": "Altíssimo (Queimadura Térmica)", en: "Extreme (Thermal)", es: "Extremo (Quemadura Térmica)" },
                ],
                [
                  { "pt-BR": "Alaranjado", en: "Orange", es: "Naranja" },
                  { "pt-BR": "Produtos químicos corrosivos e ácidos", en: "Corrosive chemicals & acids", es: "Químicos corrosivos y ácidos" },
                  { "pt-BR": "Ácido sulfúrico, soda cáustica líquida", en: "Sulfuric acid, liquid caustic", es: "Ácido sulfúrico, soda cáustica" },
                  { "pt-BR": "Extremo (Corrosão & Toxicidade)", en: "Extreme (Toxicity)", es: "Extremo (Corrosión y Toxicidad)" },
                ],
                [
                  { "pt-BR": "Amarelo-segurança", en: "Yellow", es: "Amarillo" },
                  { "pt-BR": "Gases industriais não liquefeitos", en: "Non-liquefied gases", es: "Gases industriales" },
                  { "pt-BR": "Gás natural, nitrogênio gasoso, GLP", en: "Natural gas, nitrogen, LPG", es: "Gas natural, nitrógeno, GLP" },
                  { "pt-BR": "Altíssimo (Asfixia & Inflamabilidade)", en: "High (Asphyxiation)", es: "Altísimo (Asfixia e Inflamable)" },
                ],
                [
                  { "pt-BR": "Cor-de-Alumínio", en: "Aluminum", es: "Aluminio" },
                  { "pt-BR": "Gases liquefeitos e combustíveis leves", en: "Flammables & fuels", es: "Combustibles livianos" },
                  { "pt-BR": "Óleo diesel, gasolina, solventes", en: "Diesel fuel, solvents", es: "Diésel, solventes" },
                  { "pt-BR": "Altíssimo (Incêndio & Explosão)", en: "Extreme (Explosion)", es: "Altísimo (Fuego y Explosión)" },
                ],
                [
                  { "pt-BR": "Marrom-canalização", en: "Brown", es: "Marrón" },
                  { "pt-BR": "Materiais fragmentados, efluentes e minérios", en: "Effluents, slurry, ores", es: "Efluentes, lodos y minerales" },
                  { "pt-BR": "Efluente bruto, lamas industriais, lixívia", en: "Industrial effluent, sludge", es: "Efluentes, lodos y residuos" },
                  { "pt-BR": "Alto (Contaminação Ambiental)", en: "High (Environmental)", es: "Alto (Contaminación Ambiental)" },
                ],
              ],
            },
            sections: [
              {
                title: {
                  "pt-BR": "Diferença Crítica: Padrão Normativo Geral vs Padrão Interno da Unidade",
                  "en": "Crucial Distinction: General Standards vs Site-Specific Codes",
                  "es": "Diferencia Crítica: Norma General vs Estándar de la Planta",
                },
                body: {
                  "pt-BR": "ATENÇÃO OBRIGATÓRIA: A ABNT NBR 6493 fornece a diretriz nacional de referência. Contudo, grandes indústrias (como plantas de papel e celulose, metalúrgicas ou químicas) possuem padrões internos complementares ou específicos aprovados em seus manuais de engenharia (ex: faixas adicionais, códigos de lixívia branca, verde ou preta, dióxido de cloro, etc.). NUNCA assuma uma tubulação apenas pela cor geral: valide sempre com a documentação do cliente ou consulte a liderança operacional!",
                  "en": "MANDATORY CAUTION: NBR 6493 serves as the national foundation. However, major industrial plants (e.g. pulp & paper mills) enforce internal standards for specialized liquors and chemicals. Always cross-check against site engineering documentation (P&ID) and supervisor directives.",
                  "es": "ATENCIÓN: La NBR 6493 es la base nacional. Sin embargo, grandes plantas industriales utilizan códigos internos específicos para licores y químicos de proceso. Valide siempre con la documentación oficial del cliente.",
                },
              },
            ],
            summaryPoints: [
              {
                "pt-BR": "Cada cor de fundo possui um significado regulamentar estrito para alertar sobre a natureza do perigo.",
                "en": "Each base color communicates specific regulatory hazard categories.",
                "es": "Cada color comunica una categoría reglamentaria de riesgo específica.",
              },
              {
                "pt-BR": "A identificação normativa não substitui as especificações particulares de cada unidade industrial.",
                "en": "National codes do not override site-specific plant engineering standards.",
                "es": "Las normas generales no reemplazan los estándares internos de cada fábrica.",
              },
            ],
          },
        },
        {
          id: "les-tub-2-2",
          order: 2,
          title: {
            "pt-BR": "Aula 04: Sentido de Fluxo, Rótulos Nominais e GHS",
            "en": "Lesson 04: Flow Direction Arrows, Labels & GHS Symbols",
            "es": "Clase 04: Sentido de Flujo, Rótulos y Símbolos GHS",
          },
          durationMinutes: 15,
          contentType: "text",
          contentDetail: {
            objective: {
              "pt-BR": "Identificar os componentes complementares que devem acompanhar a cor da tubulação: setas de escoamento, pressão de trabalho e pictogramas de perigo GHS.",
              "en": "Identify complementary labeling elements: flow direction arrows, operating pressures, and GHS hazard pictograms.",
              "es": "Identificar los componentes complementarios: flechas de flujo, presión de trabajo y pictogramas GHS.",
            },
            introduction: {
              "pt-BR": "Pintar uma tubulação com a cor de fundo é apenas o primeiro terço da sinalização. A identificação técnica completa exige a indicação inconfundível de para onde o fluido corre e o nome exato da substância transportada.",
              "en": "Base painting represents only one third of proper pipe labeling. Complete technical signaling requires fluid nameplates and flow direction indicators.",
              "es": "El color de fondo es solo una parte. La señalización completa exige el nombre exacto del fluido y el sentido de escoamiento.",
            },
            visualAsset: {
              id: "va-pipe-elements",
              type: "diagram",
              componentKey: "pipe-identification-elements",
              title: {
                "pt-BR": "Identificação Tríplice Mandatória de Tubulações",
                "en": "Mandatory Triple Identification Standard",
                "es": "Identificación Triple Obligatoria de Tuberías",
              },
              caption: {
                "pt-BR": "Esquema visual mostrando os três requisitos inseparáveis de segurança: Cor de Fundo + Nome Completo do Fluido / Concentração + Seta de Direção do Escoamento.",
                "en": "Visual diagram demonstrating the three inseparable requirements: Base Color + Full Chemical Name/Concentration + Flow Arrow.",
                "es": "Esquema de los tres requisitos: Color Base + Nombre del Fluido + Flecha de Dirección.",
              },
              alt: {
                "pt-BR": "Diagrama dos três elementos de identificação de tubulações industriais",
                "en": "Diagram showing the three components of pipe labeling",
                "es": "Diagrama de los tres elementos de identificación de tuberías",
              },
            },
            sections: [
              {
                title: {
                  "pt-BR": "A função indispensável da seta de sentido de fluxo",
                  "en": "The Critical Role of Flow Direction Arrows",
                  "es": "La función indispensable de la flecha de flujo",
                },
                body: {
                  "pt-BR": "A seta indica para onde o fluido está se deslocando. Essa informação é vital em manobras de bloqueio, alívio de pressão e emergências. Ao bloquear uma linha, a equipe precisa saber exatamente qual válvula está a montante (antes) e qual está a jusante (depois) para garantir o isolamento correto das energias perigosas.",
                  "en": "Flow arrows show movement direction, vital for isolation and emergency depressurization. Mechanics must distinguish upstream from downstream valves to ensure effective zero-energy LOTO.",
                  "es": "La flecha muestra hacia dónde va el fluido. Es vital para saber qué válvula está aguas arriba y cuál aguas abajo al realizar un bloqueo LOTO.",
                },
              },
              {
                title: {
                  "pt-BR": "Por que a cor sozinha nunca é suficiente?",
                  "en": "Why Color Alone is Insufficient",
                  "es": "¿Por qué el color solo nunca es suficiente?",
                },
                body: {
                  "pt-BR": "Uma tubulação pintada de alaranjado indica 'produto químico corrosivo', mas NÃO informa se ali corre ácido clorídrico 37%, ácido sulfúrico 98% ou soda cáustica líquida. Cada substância exige um EPI específico (luvas de neoprene, viton ou PVC), procedimentos de neutralização diferentes e reage de forma distinta. A plaqueta com o nome exato é indispensável para a sua vida!",
                  "en": "An orange pipe indicates corrosive chemical, but does not disclose whether it contains 37% hydrochloric acid or concentrated caustic soda. Each requires distinct PPE and neutralizers. Chemical names are mandatory.",
                  "es": "El color naranja indica químico corrosivo, pero no dice si es ácido o soda cáustica. Cada producto exige un EPP diferente. El rótulo con el nombre es indispensable.",
                },
              },
            ],
            summaryPoints: [
              {
                "pt-BR": "A identificação segura é tríplice: Cor + Nome do Fluido + Seta de Escoamento.",
                "en": "Safe signaling requires three items: Base Color + Fluid Name + Direction Arrow.",
                "es": "La señalización segura es triple: Color + Nombre del Fluido + Flecha.",
              },
              {
                "pt-BR": "Nunca tome decisões operacionais baseando-se unicamente na tonalidade da tinta da tubulação.",
                "en": "Never execute operational tasks based solely on pipe paint shade.",
                "es": "Nunca tome decisiones operativas guiándose solo por el color de la pintura.",
              },
            ],
          },
        },
      ],
    },

    /* =========================================================
     * MÓDULO 3: O QUE CIRCULA NAS TUBULAÇÕES INDUSTRIAIS
     * ========================================================= */
    {
      id: "mod-tub-3",
      order: 3,
      title: {
        "pt-BR": "Módulo 3: Fluidos, Produtos e Efluentes Transportados",
        "en": "Module 3: Industrial Fluids, Chemicals & Effluents in Transit",
        "es": "Módulo 3: Fluidos, Químicos y Efluentes en Tránsito",
      },
      description: {
        "pt-BR": "Detalhamento de cada conteúdo: água potável, industrial e incêndio, ar comprimido, vapor, gases, produtos químicos, combustíveis e efluentes industriais.",
        "en": "Comprehensive study of fluids: industrial/potable/fire water, compressed air, high-pressure steam, gases, chemicals, fuels, and process effluents.",
        "es": "Estudio detallado de fluidos: agua, aire comprimido, vapor, gases, químicos, combustibles y efluentes industriales.",
      },
      lessons: [
        {
          id: "les-tub-3-1",
          order: 1,
          title: {
            "pt-BR": "Aula 05: Águas, Ar Comprimido e Vapor Industrial",
            "en": "Lesson 05: Water Systems, Compressed Air & Industrial Steam",
            "es": "Clase 05: Sistemas de Agua, Aire Comprimido y Vapor Industrial",
          },
          durationMinutes: 15,
          contentType: "text",
          contentDetail: {
            objective: {
              "pt-BR": "Distinguir as três principais categorias de água industrial, compreender o perigo oculto do ar comprimido e os riscos severos de linhas de vapor saturado/superaquecido.",
              "en": "Distinguish between industrial water classes, understand compressed air kinetic hazards, and master thermal dangers of steam lines.",
              "es": "Diferenciar los tipos de agua, comprender el peligro del aire comprimido y los riesgos térmicos del vapor.",
            },
            introduction: {
              "pt-BR": "São as utilidades mais comuns em qualquer planta fabril, mas frequentemente subestimadas pelos colaboradores devido ao convívio diário com essas tubulações.",
              "en": "These utility lines are universal in manufacturing plants, but frequently underestimated due to familiarity.",
              "es": "Son los servicios más comunes en cualquier planta, pero muchas veces subestimados por la rutina.",
            },
            sections: [
              {
                title: {
                  "pt-BR": "1. Águas Industriais: Potável vs Industrial vs Incêndio",
                  "en": "1. Industrial Waters: Potable vs Process vs Fire Protection",
                  "es": "1. Aguas Industriales: Potable vs Industrial vs Incendio",
                },
                body: {
                  "pt-BR": "• Água Potável: Destinada ao consumo humano, banheiros e vestiários. Jamais conecte mangueiras de hidrojato ou processos químicos nessa rede.\n• Água Industrial / Bruta: Usada para lavagem pesada, resfriamento e processos fabris. Pode conter minerais, biocidas ou bactérias; NÃO É POTÁVEL.\n• Água de Incêndio (Vermelho): Mantida sob pressurização constante (redes com bombas jóquei a 10-14 bar) para combate exclusivo a sinistros. É proibido utilizar a rede de hidrantes para lavagem de piso ou enchimento de tanques sem autorização formal do SESMT/Brigada.",
                  "en": "• Potable Water: For human consumption only. Never connect process hoses to it.\n• Process Water: For industrial cooling and washing. Contains biocides and chemicals; NOT DRINKABLE.\n• Firewater (Red): Pressurized at 10-14 bar for emergency firefighting only. Using hydrants for cleaning is strictly prohibited.",
                  "es": "• Agua Potable: Solo para consumo humano.\n• Agua Industrial: Para procesos y enfriamiento; NO ES POTABLE.\n• Agua de Incendio (Rojo): Red presurizada exclusiva para emergencias. Prohibido usar hidrantes para lavar pisos.",
                },
              },
              {
                title: {
                  "pt-BR": "2. Ar Comprimido (Azul): A Energia Cinética Oculta",
                  "en": "2. Compressed Air (Blue): The Hidden Kinetic Force",
                  "es": "2. Aire Comprimido (Azul): Energía Cinética Oculta",
                },
                body: {
                  "pt-BR": "O ar comprimido opera tipicamente entre 6 e 10 bar (podendo atingir pressões muito mais altas em linhas especiais). O perigo não é químico, mas puramente mecânico: rompimento de conexões (efeito 'chicote' de mangueiras), desprendimento de partículas metálicas nos olhos e penetração de bolhas de ar na corrente sanguínea (embolia gasosa fatal) se apontado contra o corpo para 'limpar poeira do uniforme'.",
                  "en": "Compressed air operates at 6-10 bar. Hazards are mechanical: whip action from detached hoses, airborne metal projectiles, and fatal gas embolism if used to blow dust off clothes.",
                  "es": "Opera a 6-10 bar. Peligros mecánicos: efecto látigo de mangueras, partículas en los ojos y embolia gaseosa mortal si se usa para limpiar ropa.",
                },
              },
              {
                title: {
                  "pt-BR": "3. Vapor Industrial (Branco): O Perigo da Queimadura Invisível",
                  "en": "3. Steam Lines (White): The Invisible Thermal Threat",
                  "es": "3. Vapor Industrial (Blanco): Peligro Térmico Invisible",
                },
                body: {
                  "pt-BR": "Tubulações de vapor conduzem água em fase gasosa a temperaturas entre 140 °C e mais de 350 °C, sob pressões de até 60 bar ou mais. O vapor superaquecido de alta pressão pode vazar sem cor ou névoa visível nos primeiros centímetros, cortando como uma lâmina e cozinhando tecidos biológicos instantaneamente. As tubulações devem contar com isolamento térmico impecável para evitar queimaduras de contato.",
                  "en": "Steam lines operate between 140°C and 350°C+ under pressures up to 60+ bar. High-pressure steam leaks can be invisible near the orifice, acting like a scalding thermal blade. Thermal insulation is mandatory.",
                  "es": "Transporta vapor entre 140 °C y más de 350 °C hasta 60 bar. Las fugas de vapor supercaliente pueden ser invisibles y cortar la piel al instante.",
                },
              },
            ],
            summaryPoints: [
              {
                "pt-BR": "Nunca utilize a rede de combate a incêndio para fins operacionais rotineiros.",
                "en": "Never tap into firewater networks for routine operational tasks.",
                "es": "Nunca use la red de incendio para tareas operativas comunes.",
              },
              {
                "pt-BR": "Ar comprimido nunca deve ser direcionado ao corpo para higiene de uniformes.",
                "en": "Compressed air must never be directed at human bodies for cleaning.",
                "es": "El aire comprimido nunca debe dirigirse hacia el cuerpo humano.",
              },
              {
                "pt-BR": "Linhas de vapor exigem atenção redobrada: risco de queimaduras gravíssimas mesmo à distância.",
                "en": "Steam lines pose severe burn hazards even without direct pipe contact.",
                "es": "Líneas de vapor presentan peligro extremo de quemaduras térmicas.",
              },
            ],
          },
        },
        {
          id: "les-tub-3-2",
          order: 2,
          title: {
            "pt-BR": "Aula 06: Químicos, Gases, Combustíveis e Efluentes",
            "en": "Lesson 06: Chemicals, Industrial Gases, Fuels & Effluents",
            "es": "Clase 06: Químicos, Gases, Combustibles y Efluentes",
          },
          durationMinutes: 15,
          contentType: "text",
          contentDetail: {
            objective: {
              "pt-BR": "Compreender as características e riscos de tubulações de produtos químicos agressivos, combustíveis pesados, gases asfixiantes e efluentes de processo.",
              "en": "Understand characteristics of aggressive chemicals, fuels, asphyxiating gases, and process effluents.",
              "es": "Comprender los riesgos de tuberías químicas, combustibles, gases asfixiantes y efluentes.",
            },
            introduction: {
              "pt-BR": "Nas áreas de processo de plantas pesadas, as tubulações transportam insumos químicos concentrados, combustíveis que alimentam fornos e caldeiras e efluentes que seguem para tratamento.",
              "en": "In heavy industrial plants, piping carries concentrated chemicals, boiler fuels, and wastewater heading to treatment plants.",
              "es": "En plantas pesadas, las tuberías conducen químicos concentrados, combustibles y efluentes hacia tratamiento.",
            },
            sections: [
              {
                title: {
                  "pt-BR": "1. Produtos Químicos e Ácidos (Alaranjado)",
                  "en": "1. Corrosive Chemicals & Acids (Orange)",
                  "es": "1. Químicos Corrosivos y Ácidos (Naranja)",
                },
                body: {
                  "pt-BR": "Tubulações com pintura alaranjada conduzem soluções ácidas (como ácido sulfúrico H2SO4 ou ácido clorídrico HCl) ou cáusticas (soda cáustica NaOH). O contato causa queimaduras químicas profundas, cegueira imediata e intoxicação sistêmica. Flanges dessas linhas devem possuir protetores contra respingos (flange shields) para impedir jatos direcionados em caso de fadiga de juntas.",
                  "en": "Orange lines carry acids or caustic solutions causing irreversible chemical burns and blindness. Flanges must feature spray shields to deflect pressurized chemical jets.",
                  "es": "Líneas naranja conducen ácidos y bases. El contacto causa quemaduras químicas graves y ceguera. Las bridas deben tener protectores antisalpicaduras.",
                },
              },
              {
                title: {
                  "pt-BR": "2. Gases Industriais e Combustíveis (Amarelo, Alumínio e Preto)",
                  "en": "2. Industrial Gases & Fuels (Yellow, Aluminum & Black)",
                  "es": "2. Gases Industriales y Combustibles (Amarillo, Aluminio y Negro)",
                },
                body: {
                  "pt-BR": "• Amarelo (Gases): Gás natural, GLP ou nitrogênio gasoso (N2). Atenção máxima ao nitrogênio: embora inerte e não inflamável, ele desloca o oxigênio atmosférico silenciosamente, causando desmaio em menos de 15 segundos e morte por asfixia sem cheiro nem aviso!\n• Alumínio e Preto (Combustíveis): Óleo diesel, gasolina, solventes, óleo BPF ou asfalto. Riscos imediatos de incêndio, explosão em caso de fagulhas e fumaça tóxica.",
                  "en": "• Yellow (Gases): Natural gas, LPG, or Nitrogen (N2). Crucial note on nitrogen: odorless and inert, it displaces oxygen within seconds, causing fatal asphyxiation without warning!\n• Aluminum & Black (Fuels): Diesel, gasoline, solvents, heavy fuel oil. High risk of explosion and fire.",
                  "es": "• Amarillo (Gases): Gas natural, GLP o nitrógeno (N2). El nitrógeno desplaza el oxígeno causando asfixia fulminante sin olor.\n• Aluminio y Negro (Combustibles): Diésel, solventes y fuel oil con alto riesgo de incendio.",
                },
              },
              {
                title: {
                  "pt-BR": "3. Efluentes Industriais e Esgoto (Marrom)",
                  "en": "3. Industrial Effluents & Slurry (Brown)",
                  "es": "3. Efluentes Industriales y Aguas Residuales (Marrón)",
                },
                body: {
                  "pt-BR": "Tubulações marrons transportam misturas líquidas com sólidos suspensos, resíduos químicos tratados ou brutos, lixívia, água de lavagem de caldeiras e esgoto sanitário. Riscos: contaminação biológica, presença de gás sulfídrico (H2S — altamente tóxico e letal), abrasão interna por sólidos e agressão ao meio ambiente em caso de vazamento.",
                  "en": "Brown lines convey wastewater, chemical sludge, and sanitary sewage. Hazards: biological contamination, toxic H2S sewer gas, and severe environmental release.",
                  "es": "Líneas marrones conducen efluentes con lodos y residuos químicos. Riesgos: contaminación biológica, gas sulfhídrico (H2S letal) e impacto ambiental.",
                },
              },
            ],
            summaryPoints: [
              {
                "pt-BR": "Tubulações de produtos químicos exigem protetores de flange contra respingos e EPIs específicos.",
                "en": "Chemical lines require flange spray shields and targeted chemical PPE.",
                "es": "Líneas de químicos exigen protectores de bridas y EPP específico.",
              },
              {
                "pt-BR": "O gás nitrogênio (amarelo) não tem cheiro nem cor e pode matar por asfixia instantânea.",
                "en": "Nitrogen gas (yellow) is odorless and can kill instantaneously by oxygen displacement.",
                "es": "El gas nitrógeno (amarillo) no tiene olor y puede causar asfixia fulminante.",
              },
              {
                "pt-BR": "Efluentes contêm misturas complexas e frequentemente liberam gases tóxicos e inflamáveis como H2S.",
                "en": "Effluents contain complex mixtures that often generate lethal H2S gas.",
                "es": "Los efluentes pueden liberar gases altamente letales como el sulfhídrico (H2S).",
              },
            ],
          },
        },
      ],
    },

    /* =========================================================
     * MÓDULO 4: RISCOS OPERACIONAIS E PREVENÇÃO
     * ========================================================= */
    {
      id: "mod-tub-4",
      order: 4,
      title: {
        "pt-BR": "Módulo 4: Mecânica dos Riscos e Diretrizes de Prevenção",
        "en": "Module 4: Hazard Mechanics & Operational Prevention",
        "es": "Módulo 4: Mecánica de Riesgos y Directrices de Prevención",
      },
      description: {
        "pt-BR": "Análise aprofundada dos 5 riscos fundamentais: químico, térmico, pressão/rompimento, gases/atmosferas perigosas e contaminação ambiental.",
        "en": "In-depth breakdown of the 5 core piping hazards: chemical contact, thermal burns, pressure rupture, dangerous atmospheres, and environmental contamination.",
        "es": "Análisis de los 5 riesgos principales: contacto químico, térmico, rotura por presión, atmósferas peligrosas y ambientales.",
      },
      lessons: [
        {
          id: "les-tub-4-1",
          order: 1,
          title: {
            "pt-BR": "Aula 07: Pressão Hidráulica/Pneumática e Rupturas Mecânicas",
            "en": "Lesson 07: Hydraulic/Pneumatic Pressure & Mechanical Ruptures",
            "es": "Clase 07: Presión Hidráulica/Neumática y Roturas Mecánicas",
          },
          durationMinutes: 15,
          contentType: "text",
          contentDetail: {
            objective: {
              "pt-BR": "Compreender como a energia acumulada sob pressão atua em tubulações industriais e as consequências de golpes de aríete e fadiga de materiais.",
              "en": "Understand stored pressure energy in industrial lines, water hammer shockwaves, and material fatigue failure.",
              "es": "Comprender la energía de presión acumulada, golpe de ariete y fatiga de materiales en tuberías.",
            },
            introduction: {
              "pt-BR": "Uma tubulação pressurizada é um reservatório contínuo de energia mecânica. Quando ocorre uma quebra ou abertura acidental, essa energia é liberada em fração de milissegundos com força comparável à detonação de um explosivo.",
              "en": "Pressurized piping stores massive mechanical energy. Accidental failure releases this force in milliseconds with explosive violence.",
              "es": "Una tubería presurizada contiene enorme energía mecánica. Su rotura libera fuerza explosiva en milisegundos.",
            },
            sections: [
              {
                title: {
                  "pt-BR": "O perigo do Golpe de Aríete (Water Hammer)",
                  "en": "The Water Hammer Shockwave Phenomenon",
                  "es": "El peligro del Golpe de Ariete (Water Hammer)",
                },
                body: {
                  "pt-BR": "Quando uma válvula é fechada ou aberta bruscamente em uma linha com líquido em velocidade, a inércia do fluido cria uma onda de choque de pressão altíssima que viaja pelo duto. Essa onda pode quebrar curvas, romper juntas soldadas, arrancar suportes metálicos e arremessar estilhaços com violência.",
                  "en": "Abrupt valve operation causes catastrophic kinetic shockwaves traveling through the system. This water hammer can shatter elbows, tear welds, and launch lethal metal shrapnel.",
                  "es": "Abrir o cerrar bruscamente una válvula crea una onda de choque hidráulica capaz de romper codos, soldaduras y lanzar metralla metálica.",
                },
              },
              {
                title: {
                  "pt-BR": "Linhas de Alta Pressão em Operações de Hidrojato e Hidrovácuo",
                  "en": "High-Pressure Lines in Hydroblasting & Vacuum Work",
                  "es": "Líneas de Alta Presión en Hidrojet e Hidrovacío",
                },
                body: {
                  "pt-BR": "Nas frentes de hidrojateamento onde a RSS3 é especialista, pressões de trabalho variam de 1.000 a mais de 2.800 bar. Nessas magnitudes, um furo microscópico ('pinhole') emite um jato d'água capaz de cortar aço, concreto e amputar membros humanos instantaneamente. Cabos de segurança anti-chicotear (whipchecks) são obrigatórios em todas as conexões flexíveis.",
                  "en": "In RSS3 hydroblasting projects, working pressures range from 1,000 to 2,800+ bar. A pinhole leak acts like a laser, cutting steel and amputating limbs instantly. Whipcheck cables are mandatory on all flexible joints.",
                  "es": "En faenas de hidrojet RSS3, la presión alcanza de 1.000 a 2.800+ bar. Un microorificio corta acero y amputa extremidades. El cable antichicoteo es obligatorio.",
                },
              },
            ],
            summaryPoints: [
              {
                "pt-BR": "Válvulas devem ser manobradas de forma lenta e controlada para evitar golpes de aríete destrutivos.",
                "en": "Valves must be operated smoothly and gradually to eliminate destructive water hammer shock.",
                "es": "Las válvulas deben operarse de forma lenta para evitar golpes de ariete.",
              },
              {
                "pt-BR": "Conexões flexíveis de alta pressão exigem cabos de segurança anti-chicotear inspecionados.",
                "en": "High-pressure flexible hoses strictly require inspected safety whipcheck restraints.",
                "es": "Mangueras de alta presión requieren cables antichicoteo certificados.",
              },
            ],
          },
        },
        {
          id: "les-tub-4-2",
          order: 2,
          title: {
            "pt-BR": "Aula 08: Atmosferas Perigosas, Gases Asfixiantes e Riscos Térmicos",
            "en": "Lesson 08: Dangerous Atmospheres, Asphyxiation & Thermal Risks",
            "es": "Clase 08: Atmósferas Peligrosas, Gases Asfixiantes y Riesgos Térmicos",
          },
          durationMinutes: 15,
          contentType: "text",
          contentDetail: {
            objective: {
              "pt-BR": "Identificar os perigos invisíveis de vazamentos de gases em ambientes confinados ou semiconfinados e os cuidados mandatórios com tubulações criogênicas e superaquecidas.",
              "en": "Recognize invisible gas release risks in confined spaces and safety protocols for cryogenic and superheated lines.",
              "es": "Reconocer riesgos invisibles de escape de gases en espacios confinados y precauciones en tuberías térmicas.",
            },
            introduction: {
              "pt-BR": "Muitos dos maiores acidentes em frentes industriais não envolvem fogo ou explosão visível, mas sim a alteração da composição do ar que os trabalhadores respiram ou choques térmicos com linhas industriais.",
              "en": "Many major industrial casualties involve neither fire nor explosion, but sudden oxygen depletion or severe thermal contact.",
              "es": "Muchos accidentes no involucran fuego, sino la pérdida súbita de oxígeno respirable o choques térmicos.",
            },
            sections: [
              {
                title: {
                  "pt-BR": "O perigo invisível do Nitrogênio (N2) e Dióxido de Carbono (CO2)",
                  "en": "Invisible Danger of Nitrogen (N2) and Carbon Dioxide (CO2)",
                  "es": "Peligro invisible del Nitrógeno (N2) y Dióxido de Carbono (CO2)",
                },
                body: {
                  "pt-BR": "O nitrogênio gasoso é largamente utilizado na indústria para inertizar tanques e tubulações (evitando explosões de vapores inflamáveis). Porém, um vazamento em canaletas, bacias de contenção ou locais com ventilação restrita reduz a taxa de oxigênio de 20,9% para menos de 16% sem cheiro, sem cor e sem ardência nos olhos. A vítima desmaia sem perceber e sofre parada cardiorrespiratória em poucos minutos.",
                  "en": "Nitrogen is widely used for purging and line inerting. A leak in trenches or enclosed sumps drops oxygen below 16% without smell, color, or eye irritation. Workers collapse instantly and suffer fatal brain hypoxia.",
                  "es": "El nitrógeno purga líneas para evitar explosiones. Una fuga en zanjas reduce el oxígeno bajo el 16% sin olor ni irritación, provocando desmayo y muerte rápida.",
                },
              },
              {
                title: {
                  "pt-BR": "Riscos Térmicos Extremos: Criogenia vs Superfícies Superaquecidas",
                  "en": "Extreme Thermal Hazards: Cryogenics vs Superheated Surfaces",
                  "es": "Riesgos Térmicos Extremos: Criogenia vs Superficies Calientes",
                },
                body: {
                  "pt-BR": "• Linhas de Gases Liquefeitos / Criogênicos (ex: oxigênio líquido, nitrogênio líquido a -196 °C): O contato causa necrose tecidual imediata por congelamento (queimadura fria severa). O metal fica frágil como vidro.\n• Linhas de Óleo Térmico e Vapor (até 350 °C+): Contato inadvertido causa queimadura de terceiro grau com destruição das camadas cutâneas. Nunca apoie mãos, ferramentas ou suba em tubulações industriais!",
                  "en": "• Cryogenic lines (-196°C liquid nitrogen): Contact freezes and destroys tissue instantaneously. Metal becomes brittle like glass.\n• Thermal oil & steam lines (up to 350°C+): Contact burns require skin grafting. Never step on or use pipes as climbing supports!",
                  "es": "• Líneas criogénicas (-196 °C): Congelan tejido al instante.\n• Líneas de vapor y aceite térmico (350 °C): Causan quemaduras profundas. Prohibido pisar o apoyarse en tuberías.",
                },
              },
            ],
            summaryPoints: [
              {
                "pt-BR": "Vazamentos de gases inertes criam atmosferas asfixiantes silenciosas e fatais.",
                "en": "Inert gas leaks create silent, lethal oxygen-deficient atmospheres.",
                "es": "Las fugas de gas inerte generan atmósferas asfixiantes letales sin aviso.",
              },
              {
                "pt-BR": "É expressamente proibido subir, pisar ou usar tubulações como apoio para andaimes ou escadas.",
                "en": "Stepping, climbing, or resting ladders on industrial pipes is strictly prohibited.",
                "es": "Está prohibido pararse, pisar o apoyar escaleras en tuberías industriales.",
              },
            ],
          },
        },
      ],
    },

    /* =========================================================
     * MÓDULO 5: COMO AGIR EM SITUAÇÕES DE RISCO E EMERGÊNCIAS
     * ========================================================= */
    {
      id: "mod-tub-5",
      order: 5,
      title: {
        "pt-BR": "Módulo 5: Conduta Operacional em Vazamentos e Emergências",
        "en": "Module 5: Operational Protocols for Leaks & Plant Emergencies",
        "es": "Módulo 5: Conducta Operativa en Fugas y Emergencias",
      },
      description: {
        "pt-BR": "O que fazer ao flagrar um vazamento, a comunicação imediata de ocorrência, por que nunca tentar consertar a linha e a aplicação do Direito de Recusa.",
        "en": "Standard response to pipe leakage, instant reporting channels, unauthorized tampering prohibitions, and the legal Right of Refusal.",
        "es": "Qué hacer ante una fuga, comunicación inmediata, prohibición de manipulación no autorizada y Derecho de Rechazo.",
      },
      lessons: [
        {
          id: "les-tub-5-1",
          order: 1,
          title: {
            "pt-BR": "Aula 09: Protocolo de Ação Diante de Vazamentos Industriais",
            "en": "Lesson 09: Emergency Protocol for Industrial Pipe Leakage",
            "es": "Clase 09: Protocolo de Acción ante Fugas Industriales",
          },
          durationMinutes: 15,
          contentType: "text",
          contentDetail: {
            objective: {
              "pt-BR": "Dominar o passo a passo correto de segurança ao detectar vazamentos, gotejamentos, névoas ou ruídos de pressão em linhas de tubulação.",
              "en": "Master the mandatory step-by-step safety sequence upon discovering leaks, mists, or pressure hissing on piping lines.",
              "es": "Dominar la secuencia de seguridad al detectar goteos, neblinas o silbidos en tuberías.",
            },
            introduction: {
              "pt-BR": "Diante de um vazamento em planta industrial, a postura do colaborador define a linha entre um incidente contido com segurança e uma tragédia coletiva.",
              "en": "When discovering a pipe breach, worker response dictates the boundary between a safely contained incident and a catastrophic disaster.",
              "es": "Ante una fuga en planta, la reacción del trabajador define la diferencia entre un incidente controlado y una catástrofe.",
            },
            visualAsset: {
              id: "va-leak-action",
              type: "diagram",
              componentKey: "leak-emergency-action",
              title: {
                "pt-BR": "Fluxograma de Emergência: O Que Fazer e o Que NUNCA Fazer",
                "en": "Emergency Flowchart: Correct Response vs Prohibited Actions",
                "es": "Flujograma de Emergencia: Qué Hacer y Qué NUNCA Hacer",
              },
              caption: {
                "pt-BR": "Diretrizes práticas: afaste-se contra o vento, isole a área e acione o canal de emergência. NUNCA tente estancar o vazamento ou fechar válvulas desconhecidas.",
                "en": "Practical directives: evacuate upwind, cordon off the area, call emergency radio. NEVER touch the leak or tamper with unknown valves.",
                "es": "Directrices: evacuar contra el viento, aislar el área y avisar a la Sala de Control. PROHIBIDO intentar tapar la fuga.",
              },
              alt: {
                "pt-BR": "Fluxograma com condutas certas e erradas diante de vazamento em tubulação",
                "en": "Flowchart showing correct and prohibited actions during pipe leaks",
                "es": "Flujograma de acciones correctas y prohibidas ante fugas",
              },
            },
            checklist: {
              title: {
                "pt-BR": "Checklist de Conduta Imediata ao Identificar Vazamento",
                "en": "Immediate Action Checklist Upon Leak Discovery",
                "es": "Lista de Verificación Inmediata ante Fuga",
              },
              items: [
                {
                  id: "chk-leak-1",
                  label: {
                    "pt-BR": "1. Afaste-se Imediatamente",
                    en: "1. Evacuate Immediately",
                    es: "1. Aléjese Inmediatamente",
                  },
                  criterion: {
                    "pt-BR": "Posicione-se em sentido contrário à direção do vento (UPWIND) e nunca permaneça em depressões, canaletas ou bacias.",
                    en: "Move upwind and crosswind from the release source; avoid ditches and low spots.",
                    es: "Colóquese en dirección contraria al viento (contra el viento) y evite zanjas o zonas bajas.",
                  },
                },
                {
                  id: "chk-leak-2",
                  label: {
                    "pt-BR": "2. Isole Visualmente o Perímetro",
                    en: "2. Secure the Perimeter",
                    es: "2. Aísle el Perímetro",
                  },
                  criterion: {
                    "pt-BR": "Avise verbalmente os colegas próximos e impeça o acesso de outros trabalhadores até a área de perigo.",
                    en: "Warn nearby colleagues verbally and block incoming personnel from entering the hazard zone.",
                    es: "Advierta a sus compañeros e impida el paso de personas hacia la zona de riesgo.",
                  },
                },
                {
                  id: "chk-leak-3",
                  label: {
                    "pt-BR": "3. Acione a Sala de Controle e a Liderança",
                    en: "3. Notify Control Room & Supervision",
                    es: "3. Avise a la Sala de Control y Supervisión",
                  },
                  criterion: {
                    "pt-BR": "Utilize rádio ou telefone de emergência: informe local exato, cor da tubulação, rótulo nominal visível e tipo de vazamento.",
                    en: "Transmit exact location, pipe label/color, and release type via emergency radio.",
                    es: "Informe por radio la ubicación exacta, color del tubo, rótulo del producto y tipo de fuga.",
                  },
                },
                {
                  id: "chk-leak-4",
                  label: {
                    "pt-BR": "4. Aguarde a Equipe Qualificada",
                    en: "4. Stand by for Emergency Teams",
                    es: "4. Espere al Equipo Calificado",
                  },
                  criterion: {
                    "pt-BR": "Não tente ser herói. O fechamento de válvulas de processo e contenção química cabe unicamente à brigada e operadores autorizados.",
                    en: "Do not attempt heroics. Valve isolation belongs strictly to qualified plant operators.",
                    es: "No intente ser héroe. El cierre de válvulas pertenece únicamente a operadores autorizados.",
                  },
                },
              ],
            },
            summaryPoints: [
              {
                "pt-BR": "Posicionamento contra o vento (upwind) é a primeira medida para evitar inalação tóxica.",
                "en": "Positioning yourself upwind is the primary rule to prevent toxic inhalation.",
                "es": "Posicionarse contra el viento es la primera medida para evitar intoxicación.",
              },
              {
                "pt-BR": "Jamais toque, aperte parafusos de flanges pressurizados ou tente tapar furos com a mão ou tecidos.",
                "en": "Never touch, torque pressurized bolts, or try plugging pipe breaches manually.",
                "es": "Jamás intente apretar pernos con presión ni tapar fugas con las manos.",
              },
            ],
          },
        },
        {
          id: "les-tub-5-2",
          order: 2,
          title: {
            "pt-BR": "Aula 10: Regra de Ouro — Proibição de Intervenção e Direito de Recusa",
            "en": "Lesson 10: Golden Rule — Unauthorized Tampering Ban & Right of Refusal",
            "es": "Clase 10: Regla de Oro — Prohibición de Intervención y Derecho de Rechazo",
          },
          durationMinutes: 15,
          contentType: "text",
          contentDetail: {
            objective: {
              "pt-BR": "Fixar a diretriz inegociável da RSS3 que proíbe qualquer manipulação de tubulações sem autorização formal e o exercício legal do Direito de Recusa.",
              "en": "Enforce the non-negotiable RSS3 standard banning pipe tampering and master the statutory Right of Refusal.",
              "es": "Fijar la regla innegociable de no manipular tuberías sin permiso formal y el ejercicio del Derecho de Rechazo.",
            },
            introduction: {
              "pt-BR": "A disciplina operacional em plantas de alta criticidade não admite improvisos. Abrir uma válvula errada ou desconectar uma mangueira pode causar a parada não programada de toda a fábrica, desastres ambientais e mortes.",
              "en": "Operational discipline in high-risk plants allows zero improvisation. Opening the wrong valve or breaking a connection can trigger plant shutdowns and fatalities.",
              "es": "La disciplina operativa no admite improvisaciones. Abrir una válvula equivocada puede paralizar la fábrica o causar muertes.",
            },
            sections: [
              {
                title: {
                  "pt-BR": "Por que NUNCA abrir, desconectar ou bater em tubulações sem autorização?",
                  "en": "Why Unauthorized Line Breaking is Strictly Banned",
                  "es": "¿Por qué NUNCA abrir o golpear tuberías sin autorización?",
                },
                body: {
                  "pt-BR": "Uma tubulação industrial só pode ser aberta ou desacoplada se estiver sob as seguintes 4 condições mandatórias:\n1. Permissão de Trabalho (PT / APR) emitida e assinada pelo responsável da área do cliente;\n2. Isolamento de Energias Perigosas (LOTO) com cadeado, etiqueta de bloqueio e teste de energia zero (pressão purgada e dreno conferido);\n3. Drenagem, despressurização e lavagem química comprovadas;\n4. Uso obrigatório de EPI específico para a linha (óculos de ampla visão, protetor facial, luvas químicas adequadas e vestimenta impermeável).",
                  "en": "Piping can only be opened when 4 mandatory conditions are fulfilled: formal Work Permit (PT), zero-energy LOTO verification, chemical flush/drainage confirmation, and full protective line-break PPE.",
                  "es": "Una tubería solo puede abrirse bajo 4 condiciones: Permiso de Trabajo (PT), bloqueo LOTO verificado, drenaje comprobado y EPP de apertura de línea.",
                },
              },
              {
                title: {
                  "pt-BR": "Exercício do Direito de Recusa (NR-01)",
                  "en": "Exercising the Legal Right of Refusal (NR-01)",
                  "es": "Ejercicio del Derecho de Rechazo (NR-01)",
                },
                body: {
                  "pt-BR": "Conforme o item 1.4.3 da NR-01 e as diretrizes do AGENTS.md da RSS3, todo colaborador tem o direito e o dever moral de interromper suas atividades e se recusar a intervir em tubulações quando constatar risco grave e iminente à sua vida ou à integridade de seus colegas (exemplo: linha com vibração anormal, sem identificação, com corrosão severa na parede do tubo ou sem comprovação de bloqueio LOTO).",
                  "en": "Under statutory regulation NR-01 item 1.4.3 and RSS3 AGENTS.md policy, every worker has the legal right and moral obligation to halt work when facing imminent peril (e.g. vibrating lines, unlabelled pipes, severe corrosion, unverified LOTO).",
                  "es": "Según la NR-01 y las directrices de RSS3, todo trabajador tiene el derecho y deber de detener la tarea si detecta riesgo grave e inminente.",
                },
              },
            ],
            summaryPoints: [
              {
                "pt-BR": "A regra de ouro é inegociável: intervenção em linhas exige PT, bloqueio LOTO e teste de pressão zero.",
                "en": "The golden rule is non-negotiable: intervention requires PT, LOTO, and verified zero pressure.",
                "es": "La regla de oro es innegociable: intervenir exige PT, bloqueo LOTO y presión cero.",
              },
              {
                "pt-BR": "Na dúvida, não mexa. Consulte a liderança e a documentação técnica (P&ID) da unidade.",
                "en": "When in doubt, stop. Consult supervision and plant P&ID documentation.",
                "es": "Ante la duda, deténgase y consulte la documentación técnica oficial.",
              },
            ],
          },
        },
      ],
    },
  ],
};
