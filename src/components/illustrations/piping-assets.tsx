import React from "react";

interface IllustrationProps {
  className?: string;
}

/**
 * Ilustração 1: Cenário Industrial com Múltiplas Linhas de Tubulação Instaladas
 */
export function DiagramIndustrialPipeRack({ className = "w-full max-w-2xl mx-auto" }: IllustrationProps) {
  return (
    <div className={`p-4 bg-slate-900 rounded-2xl border border-slate-800 shadow-md ${className}`}>
      <svg viewBox="0 0 680 340" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="pipeRed" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f87171" />
            <stop offset="50%" stopColor="#dc2626" />
            <stop offset="100%" stopColor="#991b1b" />
          </linearGradient>
          <linearGradient id="pipeGreen" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="50%" stopColor="#16a34a" />
            <stop offset="100%" stopColor="#14532d" />
          </linearGradient>
          <linearGradient id="pipeBlue" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="50%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#1e3a8a" />
          </linearGradient>
          <linearGradient id="pipeWhite" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#e2e8f0" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>
          <linearGradient id="pipeOrange" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fb923c" />
            <stop offset="50%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#9a3412" />
          </linearGradient>
          <linearGradient id="pipeAluminum" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#cbd5e1" />
            <stop offset="50%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
          <linearGradient id="pipeBrown" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#a16207" />
            <stop offset="50%" stopColor="#78350f" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>
        </defs>

        {/* Estrutura de Pipe-Rack metálico */}
        <rect x="40" y="260" width="600" height="16" fill="#334155" rx="3" />
        <rect x="70" y="30" width="16" height="230" fill="#475569" />
        <rect x="594" y="30" width="16" height="230" fill="#475569" />
        <rect x="332" y="30" width="16" height="230" fill="#475569" />
        <line x1="78" y1="90" x2="602" y2="90" stroke="#64748b" strokeWidth="6" strokeDasharray="6 4" />
        <line x1="78" y1="170" x2="602" y2="170" stroke="#64748b" strokeWidth="6" strokeDasharray="6 4" />

        {/* Tubulação 1: Água de Incêndio (Vermelho) */}
        <g transform="translate(50, 40)">
          <rect x="0" y="0" width="580" height="24" rx="6" fill="url(#pipeRed)" />
          {/* Anéis de flange */}
          <rect x="180" y="-3" width="8" height="30" rx="2" fill="#7f1d1d" />
          <rect x="420" y="-3" width="8" height="30" rx="2" fill="#7f1d1d" />
          {/* Etiqueta e seta */}
          <rect x="230" y="2" width="140" height="20" rx="4" fill="#ffffff" stroke="#991b1b" strokeWidth="1" />
          <text x="285" y="16" fill="#dc2626" fontSize="10" fontWeight="900" textAnchor="middle">ÁGUA INCÊNDIO</text>
          <path d="M 380 12 L 400 12 M 394 7 L 401 12 L 394 17" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Tubulação 2: Vapor Saturado (Branco com anel isolante) */}
        <g transform="translate(50, 75)">
          <rect x="0" y="0" width="580" height="28" rx="6" fill="url(#pipeWhite)" stroke="#64748b" strokeWidth="1" />
          <rect x="220" y="3" width="150" height="22" rx="4" fill="#0f172a" />
          <text x="285" y="18" fill="#ffffff" fontSize="10" fontWeight="900" textAnchor="middle">VAPOR ALTA PRESSÃO</text>
          <path d="M 385 14 L 405 14 M 399 9 L 406 14 L 399 19" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Tubulação 3: Ar Comprimido (Azul) */}
        <g transform="translate(50, 115)">
          <rect x="0" y="0" width="580" height="20" rx="5" fill="url(#pipeBlue)" />
          <rect x="230" y="2" width="130" height="16" rx="3" fill="#ffffff" />
          <text x="285" y="14" fill="#1e3a8a" fontSize="9" fontWeight="900" textAnchor="middle">AR COMPRIMIDO</text>
          <path d="M 375 10 L 395 10 M 389 6 L 396 10 L 389 14" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Tubulação 4: Produtos Químicos Líquidos (Alaranjado) */}
        <g transform="translate(50, 147)">
          <rect x="0" y="0" width="580" height="22" rx="5" fill="url(#pipeOrange)" />
          <rect x="210" y="2" width="170" height="18" rx="3" fill="#ffffff" />
          <text x="285" y="15" fill="#c2410c" fontSize="9" fontWeight="900" textAnchor="middle">PROD. QUÍMICO / ÁCIDO</text>
          <path d="M 390 11 L 410 11 M 404 7 L 411 11 L 404 15" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Tubulação 5: Água Industrial / Bruta (Verde) */}
        <g transform="translate(50, 180)">
          <rect x="0" y="0" width="580" height="24" rx="6" fill="url(#pipeGreen)" />
          <rect x="230" y="3" width="130" height="18" rx="3" fill="#ffffff" />
          <text x="285" y="16" fill="#15803d" fontSize="9" fontWeight="900" textAnchor="middle">ÁGUA INDUSTRIAL</text>
          <path d="M 375 12 L 395 12 M 389 8 L 396 12 L 389 16" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Tubulação 6: Efluentes / Lamas / Rejeitos (Marrom) */}
        <g transform="translate(50, 215)">
          <rect x="0" y="0" width="580" height="24" rx="6" fill="url(#pipeBrown)" />
          <rect x="220" y="3" width="150" height="18" rx="3" fill="#ffffff" />
          <text x="285" y="16" fill="#78350f" fontSize="9" fontWeight="900" textAnchor="middle">EFLUENTE INDUSTRIAL</text>
          <path d="M 385 12 L 405 12 M 399 8 L 406 12 L 399 16" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Legenda de apoio inferior */}
        <g transform="translate(50, 285)">
          <text x="0" y="16" fill="#94a3b8" fontSize="11" fontWeight="600">
            • ABNT NBR 6493 & NR-26: Identificação por cores de fundo + setas de fluxo + rótulo complementar do fluido.
          </text>
          <text x="0" y="34" fill="#fb923c" fontSize="10" fontWeight="bold">
            • REGRA DE OURO: Nunca confie apenas na cor. Valide com a plaqueta oficial e o fluxograma (P&ID) da unidade!
          </text>
        </g>
      </svg>
    </div>
  );
}

/**
 * Ilustração 2: Comparativo dos Três Elementos Mandatórios de Identificação
 */
export function DiagramPipeIdentificationElements({ className = "w-full max-w-xl mx-auto" }: IllustrationProps) {
  return (
    <div className={`p-4 bg-slate-900 rounded-2xl border border-slate-800 shadow-md ${className}`}>
      <svg viewBox="0 0 540 240" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg">
        {/* Tubo de amostra */}
        <rect x="30" y="80" width="480" height="50" rx="10" fill="#2563eb" stroke="#1d4ed8" strokeWidth="2" />

        {/* Faixa / Placa de Identificação com Nome Químico e GHS */}
        <rect x="150" y="85" width="220" height="40" rx="6" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
        <text x="260" y="103" fill="#0f172a" fontSize="11" fontWeight="900" textAnchor="middle">
          SODA CÁUSTICA 50% (NaOH)
        </text>
        <text x="260" y="117" fill="#dc2626" fontSize="9" fontWeight="bold" textAnchor="middle">
          PERIGO: CORROSIVO • PRESSÃO: 4.5 BAR
        </text>

        {/* Setas indicando sentido de escoamento */}
        <g transform="translate(400, 95)">
          <rect x="0" y="0" width="70" height="20" rx="4" fill="#ffffff" />
          <path d="M 12 10 L 52 10 M 42 4 L 54 10 L 42 16" fill="none" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* Destaque 1: Cor Base */}
        <path d="M 90 60 L 90 76" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrow)" />
        <rect x="40" y="25" width="110" height="32" rx="6" fill="#1e293b" stroke="#3b82f6" strokeWidth="1" />
        <text x="95" y="45" fill="#93c5fd" fontSize="10" fontWeight="bold" textAnchor="middle">1. Cor de Fundo</text>

        {/* Destaque 2: Rótulo Nominal */}
        <path d="M 260 60 L 260 80" stroke="#f59e0b" strokeWidth="2" />
        <rect x="190" y="25" width="140" height="32" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1" />
        <text x="260" y="45" fill="#fde68a" fontSize="10" fontWeight="bold" textAnchor="middle">2. Nome do Fluido</text>

        {/* Destaque 3: Seta de Fluxo */}
        <path d="M 435 60 L 435 90" stroke="#10b981" strokeWidth="2" />
        <rect x="370" y="25" width="130" height="32" rx="6" fill="#1e293b" stroke="#10b981" strokeWidth="1" />
        <text x="435" y="45" fill="#a7f3d0" fontSize="10" fontWeight="bold" textAnchor="middle">3. Sentido do Fluxo</text>

        {/* Alerta inferior */}
        <rect x="30" y="165" width="480" height="50" rx="8" fill="#1e1e38" stroke="#f97316" strokeWidth="1" />
        <text x="270" y="186" fill="#fed7aa" fontSize="11" fontWeight="bold" textAnchor="middle">
          Identificação Tríplice Mandatória:
        </text>
        <text x="270" y="202" fill="#cbd5e1" fontSize="10" textAnchor="middle">
          Cor Primária (ABNT NBR 6493) + Identificação Nominal do Fluido + Seta de Direção do Escoamento
        </text>
      </svg>
    </div>
  );
}

/**
 * Ilustração 3: Matriz de Cores e Fluidos da ABNT NBR 6493
 */
export function DiagramColorTableNBR6493({ className = "w-full max-w-2xl mx-auto" }: IllustrationProps) {
  const colorItems = [
    { color: "#16a34a", text: "Verde-emblema", fluid: "Água (potável, industrial, resfriamento)", risk: "Baixo a moderado (pressão/inundação)" },
    { color: "#dc2626", text: "Vermelho", fluid: "Água e agentes para combate a incêndio", risk: "Uso exclusivo de emergência" },
    { color: "#2563eb", text: "Azul-segurança", fluid: "Ar comprimido industrial e instrumentação", risk: "Alta pressão mecânica e desprendimento" },
    { color: "#eab308", text: "Amarelo", fluid: "Gases industriais não liquefeitos (GLP, GN)", risk: "Asfixia, inflamabilidade ou pressão" },
    { color: "#ea580c", text: "Alaranjado", fluid: "Produtos químicos agressivos e ácidos", risk: "Corrosão severa, queimadura química" },
    { color: "#94a3b8", text: "Cor-de-Alumínio", fluid: "Combustíveis inflamáveis (diesel, querosene)", risk: "Incêndio, explosão e toxicidade" },
    { color: "#1e293b", text: "Preto", fluid: "Óleo combustível pesado e alcatrão", risk: "Alta temperatura, queima e viscosidade" },
    { color: "#f8fafc", text: "Branco", fluid: "Vapor de água superaquecido ou saturado", risk: "Queimadura térmica grave e ruptura" },
    { color: "#78350f", text: "Marrom", fluid: "Materiais fragmentados, efluentes e minérios", risk: "Contaminação ambiental e abrasão" },
  ];

  return (
    <div className={`p-4 bg-slate-900 rounded-2xl border border-slate-800 shadow-md ${className}`}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {colorItems.map((item, idx) => (
          <div key={idx} className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-start gap-3">
            <div
              className="w-8 h-8 rounded-lg shrink-0 border border-white/20 shadow-xs flex items-center justify-center font-bold text-xs"
              style={{ backgroundColor: item.color, color: item.color === "#f8fafc" ? "#0f172a" : "#ffffff" }}
            >
              {idx + 1}
            </div>
            <div className="min-w-0">
              <span className="text-xs font-bold text-white block truncate">{item.text}</span>
              <p className="text-[11px] text-blue-300 font-medium line-clamp-1">{item.fluid}</p>
              <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">{item.risk}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="text-[11px] text-slate-400 mt-3 text-center italic">
        Fonte oficial: ABNT NBR 6493 e NR-26 (Sinalização de Segurança do MTE).
      </p>
    </div>
  );
}

/**
 * Ilustração 4: Fluxograma de Ação Diante de Vazamentos Industriais (O que fazer e o que NUNCA fazer)
 */
export function DiagramLeakEmergencyAction({ className = "w-full max-w-xl mx-auto" }: IllustrationProps) {
  return (
    <div className={`p-4 bg-slate-900 rounded-2xl border border-slate-800 shadow-md ${className}`}>
      <svg viewBox="0 0 520 280" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg">
        {/* 1. Detecção do Vazamento */}
        <g transform="translate(160, 15)">
          <rect width="200" height="45" rx="8" fill="#dc2626" stroke="#fca5a5" strokeWidth="1.5" />
          <text x="100" y="22" fill="#ffffff" fontSize="12" fontWeight="900" textAnchor="middle">
            1. VAZAMENTO DETECTADO
          </text>
          <text x="100" y="37" fill="#fef2f2" fontSize="9" textAnchor="middle">
            Gotejamento, spray, névoa ou silvo de gás
          </text>
        </g>

        {/* Linhas de divisão */}
        <path d="M 260 60 L 260 85 M 260 85 L 120 100 M 260 85 L 400 100" fill="none" stroke="#64748b" strokeWidth="2" />

        {/* O que NUNCA FAZER (Esquerda) */}
        <g transform="translate(20, 105)">
          <rect width="210" height="115" rx="10" fill="#450a0a" stroke="#ef4444" strokeWidth="1.5" />
          <text x="105" y="24" fill="#fca5a5" fontSize="12" fontWeight="bold" textAnchor="middle">
            NUNCA FAÇA (PROIBIDO)
          </text>
          <text x="15" y="48" fill="#fecaca" fontSize="9.5">❌ Não tente tapar o furo com as mãos</text>
          <text x="15" y="68" fill="#fecaca" fontSize="9.5">❌ Não aperte flanges ou parafusos</text>
          <text x="15" y="88" fill="#fecaca" fontSize="9.5">❌ Não tente fechar válvulas desconhecidas</text>
          <text x="15" y="105" fill="#fecaca" fontSize="9.5">❌ Não inale fumaças ou vapores</text>
        </g>

        {/* O que FAZER CORRETAMENTE (Direita) */}
        <g transform="translate(290, 105)">
          <rect width="210" height="115" rx="10" fill="#064e3b" stroke="#10b981" strokeWidth="1.5" />
          <text x="105" y="24" fill="#a7f3d0" fontSize="12" fontWeight="bold" textAnchor="middle">
            CONDUTA CORRETA
          </text>
          <text x="15" y="48" fill="#d1fae5" fontSize="9.5">✅ Afaste-se na direção contra o vento</text>
          <text x="15" y="68" fill="#d1fae5" fontSize="9.5">✅ Isole a área e impeça o acesso</text>
          <text x="15" y="88" fill="#d1fae5" fontSize="9.5">✅ Acione a Sala de Controle / Líder</text>
          <text x="15" y="105" fill="#d1fae5" fontSize="9.5">✅ Comunique SST e Brigada de Emergência</text>
        </g>

        {/* Rodapé institucional */}
        <rect x="20" y="235" width="480" height="32" rx="6" fill="#1e293b" />
        <text x="260" y="255" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">
          Segurança Primeiro: Apenas pessoal qualificado com LOTO e PT pode intervir na linha!
        </text>
      </svg>
    </div>
  );
}

/**
 * Ilustração 5: Comparativo Prático de Tubulação Correta vs Tubulação Incorreta / Irregular
 */
export function DiagramCorrectVsIncorrectPipe({ className = "w-full max-w-xl mx-auto" }: IllustrationProps) {
  return (
    <div className={`p-4 bg-slate-900 rounded-2xl border border-slate-800 shadow-md ${className}`}>
      <svg viewBox="0 0 540 260" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg">
        {/* Caso Correto (Topo) */}
        <g transform="translate(20, 20)">
          <rect width="500" height="100" rx="10" fill="#064e3b" stroke="#10b981" strokeWidth="1.5" />
          <text x="20" y="25" fill="#6ee7b7" fontSize="12" fontWeight="bold">
            PADRÃO CORRETO (CONFORME NBR 6493 & NR-26)
          </text>
          {/* Tubo verde com etiqueta e seta */}
          <rect x="20" y="40" width="460" height="32" rx="6" fill="#15803d" stroke="#22c55e" strokeWidth="1" />
          <rect x="140" y="44" width="180" height="24" rx="4" fill="#ffffff" />
          <text x="230" y="60" fill="#14532d" fontSize="10" fontWeight="900" textAnchor="middle">
            ÁGUA DE RESFRIAMENTO
          </text>
          {/* Seta clara */}
          <path d="M 360 56 L 410 56 M 400 50 L 412 56 L 400 62" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
          <text x="20" y="90" fill="#a7f3d0" fontSize="9.5">
            ✔ Cor padrão íntegra • ✔ Nome do fluido legível • ✔ Direção do fluxo indicada com clareza
          </text>
        </g>

        {/* Caso Incorreto (Baixo) */}
        <g transform="translate(20, 140)">
          <rect width="500" height="100" rx="10" fill="#450a0a" stroke="#ef4444" strokeWidth="1.5" />
          <text x="20" y="25" fill="#fca5a5" fontSize="12" fontWeight="bold">
            PADRÃO IRREGULAR / PERIGOSO (DESVIO GRAVE)
          </text>
          {/* Tubo desbotado/manchado sem seta */}
          <rect x="20" y="40" width="460" height="32" rx="6" fill="#713f12" stroke="#eab308" strokeWidth="1" strokeDasharray="6 4" />
          <text x="180" y="60" fill="#fef08a" fontSize="10" fontWeight="bold">
            [IDENTIFICAÇÃO DESBOTADA / ILEGÍVEL]
          </text>
          <text x="380" y="60" fill="#fca5a5" fontSize="11" fontWeight="bold">
            SEM SETA DE FLUXO!
          </text>
          <text x="20" y="90" fill="#fecaca" fontSize="9.5">
            ✖ Cor duvidosa/desbotada • ✖ Sem rótulo nominal • ✖ Risco de manobra incorreta e contaminação
          </text>
        </g>
      </svg>
    </div>
  );
}

/**
 * Mapa central de assets visuais para o curso de tubulações
 */
export const PIPING_VISUAL_ASSETS: Record<string, React.FC<IllustrationProps>> = {
  "pipe-rack-overview": DiagramIndustrialPipeRack,
  "pipe-identification-elements": DiagramPipeIdentificationElements,
  "color-table-nbr6493": DiagramColorTableNBR6493,
  "leak-emergency-action": DiagramLeakEmergencyAction,
  "correct-vs-incorrect-pipe": DiagramCorrectVsIncorrectPipe,
};
