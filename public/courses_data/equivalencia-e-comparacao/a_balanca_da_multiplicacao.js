/**
 * Módulo de Lição Interativa: A Balança da Multiplicação
 * Curso: equivalencia-e-comparacao
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "equivalencia-e-comparacao",
  lessonId: "a-balanca-da-multiplicacao",
  title: "A Balança da Multiplicação",
  description: "Descubra como multiplicar o número de cima e o de baixo pelo mesmo valor mantém a sua porção exatamente do mesmo tamanho.",
  steps: [
    {
      stepId: "step-1-fatiar-barra",
      stepType: "svg_interactive",
      title: "Dividindo os pedaços ao meio",
      pedagogicalIntent: "Perceber visualmente e de forma tátil que subdividir cada pedaço de uma barra ao meio dobra tanto os pedaços que temos quanto o total de divisões.",
      hook: "Imagine que você tem 1 pedaço de uma barra de chocolate dividida em 3 partes iguais. E se cortarmos cada uma dessas partes ao meio?",
      instruction: "Arraste a lâmina horizontal para cortar a barra e veja o que acontece com a quantidade de pedaços destacados e com o total da barra.",
      fillBlankTarget: "",
      initialState: {"bladePosition": 60},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto';
svg.style.touchAction = 'none';

const isCut = state.bladePosition >= 115 && state.bladePosition <= 145;

const renderContent = () => {
  const cutActive = state.bladePosition >= 115 && state.bladePosition <= 145;
  const yBlade = state.bladePosition || 60;
  const numText = cutActive ? '2' : '1';
  const denText = cutActive ? '6' : '3';

  svg.innerHTML = `
    <!-- Trilho lateral para guiar a lâmina -->
    <line x1="330" y1="60" x2="330" y2="200" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round" stroke-dasharray="5,5" />
    <circle cx="330" cy="130" r="5" fill="#94a3b8" />

    <!-- Sombra base da barra -->
    <rect x="40" y="86" width="240" height="100" rx="10" fill="#cbd5e1" />

    <!-- Barra de chocolate base -->
    <rect x="40" y="80" width="240" height="100" rx="10" fill="#f8fafc" stroke="#334155" stroke-width="2.5" />

    <!-- Parte destacada (1/3 ou 2/6) -->
    <path d="M 50 80 L 120 80 L 120 180 L 50 180 A 10 10 0 0 1 40 170 L 40 90 A 10 10 0 0 1 50 80 Z" fill="#2563eb" />

    <!-- Divisórias verticais das 3 partes -->
    <line x1="120" y1="80" x2="120" y2="180" stroke="#1e293b" stroke-width="2.5" />
    <line x1="200" y1="80" x2="200" y2="180" stroke="#334155" stroke-width="2.5" />

    <!-- Guia central de corte -->
    <line x1="40" y1="130" x2="280" y2="130" stroke="${cutActive ? '#ffffff' : '#94a3b8'}" stroke-width="${cutActive ? '2.5' : '1.5'}" stroke-dasharray="${cutActive ? 'none' : '5,5'}" />
    ${cutActive ? '<line x1="120" y1="130" x2="280" y2="130" stroke="#1e293b" stroke-width="2.5" />' : ''}

    <!-- Rótulo de contagem dinâmico no topo -->
    <g transform="translate(160, 35)">
      <rect x="-55" y="-20" width="110" height="38" rx="8" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.5" />
      <text x="0" y="0" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#1e40af" text-anchor="middle" dominant-baseline="central">${numText} / ${denText}</text>
    </g>

    <!-- Lâmina de corte interativa -->
    <g id="bladeGroup" style="cursor: grab;">
      <line x1="28" y1="${yBlade}" x2="330" y2="${yBlade}" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round" />
      <circle cx="28" cy="${yBlade}" r="5" fill="#1e293b" />
      <!-- Alça de arrasto com touch target generoso -->
      <circle cx="330" cy="${yBlade}" r="28" fill="transparent" />
      <circle cx="330" cy="${yBlade}" r="22" fill="#2563eb" opacity="0.18" />
      <circle cx="330" cy="${yBlade}" r="18" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
      <path d="M 324 ${yBlade - 4} L 336 ${yBlade - 4} M 324 ${yBlade + 4} L 336 ${yBlade + 4}" stroke="#ffffff" stroke-width="2" stroke-linecap="round" />
    </g>
  `;
};

renderContent();
containerEl.appendChild(svg);

let isDragging = false;
let lastTickY = state.bladePosition || 60;

const getSvgY = (clientY) => {
  const rect = svg.getBoundingClientRect();
  const scaleY = 260 / rect.height;
  return (clientY - rect.top) * scaleY;
};

svg.addEventListener('pointerdown', (e) => {
  const y = getSvgY(e.clientY);
  if (Math.abs(y - (state.bladePosition || 60)) <= 36) {
    isDragging = true;
    svg.setPointerCapture(e.pointerId);
    helpers.playSound('grab');
  }
});

svg.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  let newY = getSvgY(e.clientY);
  newY = Math.max(60, Math.min(200, newY));

  if (Math.abs(newY - 130) <= 12) {
    if (Math.abs(state.bladePosition - 130) > 12) {
      helpers.playSound('snap');
    }
    newY = 130;
  } else if (Math.abs(newY - lastTickY) >= 15) {
    helpers.playSound('tick');
    lastTickY = newY;
  }

  state.bladePosition = Math.round(newY);
  renderContent();
  onInteract(Object.assign({}, state));
});

const endDrag = (e) => {
  if (!isDragging) return;
  isDragging = false;
  helpers.playSound('release');
  onInteract(Object.assign({}, state));
};

svg.addEventListener('pointerup', endDrag);
svg.addEventListener('pointercancel', endDrag);
},
      validate: function(state) {
const pos = state && typeof state.bladePosition === 'number' ? state.bladePosition : 60;
if (pos >= 115 && pos <= 145) {
  return {
    isCorrect: true,
    title: 'Corte perfeito',
    message: 'Observe com atenção: antes tínhamos 1 pedaço de 3. Agora temos 2 pedaços de 6. A quantidade de chocolate que você vai comer continua rigorosamente a mesma.'
  };
}
if (pos < 115 && pos > 70) {
  return {
    isCorrect: false,
    title: 'Puxe um pouco mais',
    message: 'Puxe a lâmina até o centro da barra para que todos os pedaços fiquem divididos em duas metades perfeitamente iguais.'
  };
}
return {
  isCorrect: false,
  title: 'Ajuste o corte',
  message: 'Posicione a lâmina bem no meio da barra para fatiar todos os pedaços de forma idêntica.'
};
}
    },
    {
      stepId: "step-2-contando-o-efeito",
      stepType: "fill_in_the_blank",
      title: "Contando os novos pedaços",
      pedagogicalIntent: "Conectar a ação geométrica de corte à operação aritmética de multiplicação tanto no numerador quanto no denominador.",
      hook: "Quando cortamos cada um dos 3 pedaços em 2 partes iguais, o que aconteceu com os números da nossa fração?",
      instruction: "Se começamos com 1 pedaço pintado de um total de 3, digite quantos pedaços pintados temos agora após o corte ao meio.",
      fillBlankTarget: "2",
      initialState: {"input_value": "", "error_count": 0},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto';

svg.innerHTML = `
  <!-- Sombra da barra -->
  <rect x="65" y="26" width="250" height="104" rx="10" fill="#cbd5e1" />
  <!-- Fundo da barra 2x3 -->
  <rect x="65" y="20" width="250" height="104" rx="10" fill="#f8fafc" stroke="#334155" stroke-width="2.5" />

  <!-- 2 blocos pintados na primeira coluna -->
  <path d="M 75 20 L 148 20 L 148 72 L 65 72 L 65 30 A 10 10 0 0 1 75 20 Z" fill="#2563eb" />
  <path d="M 65 72 L 148 72 L 148 124 L 75 124 A 10 10 0 0 1 65 114 Z" fill="#2563eb" />

  <!-- Linhas da grade 2x3 -->
  <line x1="65" y1="72" x2="148" y2="72" stroke="#ffffff" stroke-width="2.5" />
  <line x1="148" y1="72" x2="315" y2="72" stroke="#334155" stroke-width="2.5" />
  <line x1="148" y1="20" x2="148" y2="124" stroke="#1e293b" stroke-width="2.5" />
  <line x1="231" y1="20" x2="231" y2="124" stroke="#334155" stroke-width="2.5" />

  <!-- Indicadores numéricos comparativos -->
  <g transform="translate(115, 175)">
    <rect x="-65" y="-26" width="110" height="52" rx="10" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2" />
    <text x="-10" y="0" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">1 / 3</text>
  </g>

  <path d="M 178 175 L 204 175" stroke="#2563eb" stroke-width="3" stroke-linecap="round" />
  <path d="M 198 169 L 206 175 L 198 181" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />

  <g transform="translate(275, 175)">
    <rect x="-55" y="-26" width="110" height="52" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2" />
    <text x="0" y="0" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">? / 6</text>
  </g>
`;
containerEl.appendChild(svg);

const formWrap = document.createElement('div');
formWrap.className = 'statement-quote';
formWrap.style.display = 'flex';
formWrap.style.alignItems = 'center';
formWrap.style.justifyContent = 'center';
formWrap.style.gap = '12px';
formWrap.style.marginTop = '12px';
formWrap.style.fontSize = '18px';
formWrap.style.fontWeight = '600';

const labelPre = document.createElement('span');
labelPre.textContent = 'Depois do corte:';

const input = document.createElement('input');
input.type = 'text';
input.inputMode = 'numeric';
input.placeholder = '?';
input.value = state.input_value || '';
input.style.width = '76px';
input.style.height = '48px';
input.style.textAlign = 'center';
input.style.fontSize = '20px';
input.style.fontWeight = '700';
input.style.border = '2px solid #cbd5e1';
input.style.borderRadius = '10px';
input.style.color = '#0f172a';
input.style.background = '#ffffff';

const labelPost = document.createElement('span');
labelPost.textContent = 'de 6 pedaços';

input.addEventListener('input', (e) => {
  state.input_value = e.target.value;
  onInteract(Object.assign({}, state, { input_value: e.target.value }));
});

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    document.getElementById('btnCheckAnswer')?.click();
  }
});

formWrap.appendChild(labelPre);
formWrap.appendChild(input);
formWrap.appendChild(labelPost);
containerEl.appendChild(formWrap);
},
      validate: function(state) {
const rawVal = (state.input_value || state.input || '').trim().toLowerCase();
const normalizedVal = rawVal.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

if (!normalizedVal) {
  return {
    isCorrect: false,
    title: 'Digite um valor',
    message: 'Conte quantos pedaços azuis existem na barra e digite o número na caixa.'
  };
}

if (normalizedVal === '2') {
  return {
    isCorrect: true,
    title: 'Exatamente isso',
    message: 'Como cada pedaço virou 2, multiplicamos tanto a parte pintada por 2 (1 × 2 = 2) quanto o total por 2 (3 × 2 = 6). Ficamos com 2 pedaços de 6.'
  };
}

state.error_count = (state.error_count || 0) + 1;
if (state.error_count >= 3) {
  return {
    isCorrect: false,
    advance: true,
    title: 'Resposta Correta',
    message: 'A resposta correta é: 2. Como cada pedaço virou 2, multiplicamos tanto a parte pintada por 2 (1 × 2 = 2) quanto o total por 2 (3 × 2 = 6). Ficamos com 2 pedaços de 6.'
  };
}

if (normalizedVal === '6') {
  return {
    isCorrect: false,
    title: 'Atenção aos destacados',
    message: 'O número 6 representa todas as partes da barra. Quantas dessas partes estão coloridas em azul?'
  };
}

if (normalizedVal === '1') {
  return {
    isCorrect: false,
    title: 'Conte após a divisão',
    message: 'O pedaço único original foi cortado ao meio. Em quantas partes coloridas menores ele se transformou?'
  };
}

return {
  isCorrect: false,
  title: 'Observe a imagem',
  message: 'Conte apenas os quadradinhos coloridos que resultaram da divisão da barra.'
};
}
    },
    {
      stepId: "step-3-a-regra-de-ouro",
      stepType: "conceptual_screen",
      title: "A regra do equilíbrio",
      pedagogicalIntent: "Formalizar conceitualmente o princípio da equivalência: multiplicar numerador e denominador pelo mesmo número preserva a proporção total.",
      hook: "Multiplicar em cima e embaixo pelo mesmo número é como trocar uma nota por várias moedas de mesmo valor total.",
      instruction: "Observe como multiplicar os dois termos pelo mesmo fator mantém a balança da porção em perfeito equilíbrio.",
      fillBlankTarget: "",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto';

svg.innerHTML = `
  <defs>
    <marker id="arrowBlue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>

  <!-- Painel central das setas de multiplicação -->
  <rect x="115" y="14" width="150" height="86" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2" />
  <text x="150" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">1</text>
  <line x1="140" y1="57" x2="160" y2="57" stroke="#0f172a" stroke-width="2.5" />
  <text x="150" y="74" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">3</text>

  <text x="190" y="57" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">=</text>

  <text x="230" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">2</text>
  <line x1="220" y1="57" x2="240" y2="57" stroke="#2563eb" stroke-width="2.5" />
  <text x="230" y="74" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">6</text>

  <!-- Setas × 2 em cima e embaixo -->
  <path d="M 164 30 Q 190 14 214 30" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#arrowBlue)" />
  <text x="190" y="16" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#2563eb" text-anchor="middle">× 2</text>

  <path d="M 164 84 Q 190 100 214 84" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#arrowBlue)" />
  <text x="190" y="106" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#2563eb" text-anchor="middle">× 2</text>

  <!-- Balança Editorial Flat -->
  <!-- Sombra da base -->
  <rect x="130" y="240" width="120" height="12" rx="6" fill="#0f172a" />
  <!-- Base principal -->
  <rect x="130" y="234" width="120" height="12" rx="6" fill="#1e293b" />
  <!-- Coluna central -->
  <rect x="183" y="158" width="14" height="78" rx="4" fill="#334155" />
  <!-- Travessão horizontal em equilíbrio -->
  <rect x="55" y="160" width="270" height="10" rx="5" fill="#1e293b" />
  <!-- Mostrador central e ponteiro neutro -->
  <circle cx="190" cy="165" r="14" fill="#f8fafc" stroke="#1e293b" stroke-width="3" />
  <line x1="190" y1="165" x2="190" y2="153" stroke="#10b981" stroke-width="3" stroke-linecap="round" />
  <circle cx="190" cy="165" r="4" fill="#0f172a" />

  <!-- Prato Esquerdo (1/3) -->
  <line x1="85" y1="165" x2="85" y2="195" stroke="#94a3b8" stroke-width="3" />
  <path d="M 40 195 L 130 195 L 122 206 L 48 206 Z" fill="#334155" />
  <!-- Bloco 1/3 no prato esquerdo -->
  <rect x="53" y="133" width="64" height="24" rx="4" fill="#f8fafc" stroke="#334155" stroke-width="2" />
  <rect x="53" y="133" width="22" height="24" rx="3" fill="#2563eb" />
  <line x1="75" y1="133" x2="75" y2="157" stroke="#334155" stroke-width="1.5" />
  <line x1="96" y1="133" x2="96" y2="157" stroke="#334155" stroke-width="1.5" />

  <!-- Prato Direito (2/6) -->
  <line x1="295" y1="165" x2="295" y2="195" stroke="#94a3b8" stroke-width="3" />
  <path d="M 250 195 L 340 195 L 332 206 L 258 206 Z" fill="#334155" />
  <!-- Bloco 2/6 no prato direito -->
  <rect x="263" y="133" width="64" height="24" rx="4" fill="#f8fafc" stroke="#334155" stroke-width="2" />
  <rect x="263" y="133" width="22" height="24" rx="3" fill="#2563eb" />
  <line x1="263" y1="145" x2="285" y2="145" stroke="#ffffff" stroke-width="1.5" />
  <line x1="285" y1="145" x2="327" y2="145" stroke="#334155" stroke-width="1.5" />
  <line x1="285" y1="133" x2="285" y2="157" stroke="#334155" stroke-width="1.5" />
  <line x1="306" y1="133" x2="306" y2="157" stroke="#334155" stroke-width="1.5" />
`;
containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.textContent = 'Multiplicar o número de cima e o de baixo pelo mesmo valor divide os pedaços em partes menores, mantendo a quantidade total exatamente em equilíbrio.';
containerEl.appendChild(quote);
},
      validate: function(state) {
return {
  isCorrect: true,
  title: 'Princípio compreendido',
  message: 'Ao multiplicar o número de cima e o de baixo pelo mesmíssimo valor, você muda o tamanho dos pedaços, mas a quantidade total que você segura continua inalterada.'
};
}
    },
    {
      stepId: "step-4-quebrando-a-balanca",
      stepType: "multiple_choice",
      title: "E se multiplicarmos só um lado?",
      pedagogicalIntent: "Desconstruir o equívoco comum de multiplicar apenas um dos termos da fração, revelando como isso distorce a quantidade real.",
      hook: "O que aconteceria se a gente multiplicasse apenas o número de cima por 3, esquecendo de mexer no número de baixo?",
      instruction: "Pense no que significa mexer apenas no número de partes que você pega, mantendo a divisão da barra igual.",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto';

svg.innerHTML = `
  <!-- Base da balança -->
  <rect x="135" y="198" width="110" height="10" rx="5" fill="#0f172a" />
  <rect x="135" y="192" width="110" height="10" rx="5" fill="#1e293b" />
  <rect x="183" y="115" width="14" height="80" rx="4" fill="#334155" />

  <!-- Travessão inclinado para a esquerda (3/3 mais pesado que 1/3) -->
  <g transform="rotate(-14, 190, 120)">
    <rect x="50" y="115" width="280" height="10" rx="5" fill="#1e293b" />

    <!-- Prato Esquerdo (3/3) -->
    <line x1="75" y1="120" x2="75" y2="150" stroke="#94a3b8" stroke-width="3" />
    <path d="M 30 150 L 120 150 L 112 160 L 38 160 Z" fill="#334155" />
    <rect x="42" y="118" width="66" height="26" rx="4" fill="#2563eb" stroke="#1e293b" stroke-width="2" />
    <line x1="64" y1="118" x2="64" y2="144" stroke="#ffffff" stroke-width="2" />
    <line x1="86" y1="118" x2="86" y2="144" stroke="#ffffff" stroke-width="2" />
    <text x="75" y="102" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#ef4444" text-anchor="middle">3/3</text>

    <!-- Prato Direito (1/3) -->
    <line x1="305" y1="120" x2="305" y2="150" stroke="#94a3b8" stroke-width="3" />
    <path d="M 260 150 L 350 150 L 342 160 L 268 160 Z" fill="#334155" />
    <rect x="272" y="118" width="66" height="26" rx="4" fill="#f8fafc" stroke="#1e293b" stroke-width="2" />
    <rect x="272" y="118" width="22" height="26" rx="3" fill="#2563eb" />
    <line x1="294" y1="118" x2="294" y2="144" stroke="#1e293b" stroke-width="2" />
    <line x1="316" y1="118" x2="316" y2="144" stroke="#1e293b" stroke-width="2" />
    <text x="305" y="102" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#334155" text-anchor="middle">1/3</text>
  </g>

  <!-- Eixo e alerta de desequilíbrio -->
  <circle cx="190" cy="120" r="14" fill="#fef2f2" stroke="#ef4444" stroke-width="3" />
  <text x="190" y="120" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#ef4444" text-anchor="middle" dominant-baseline="central">!</text>

  <!-- Destaque superior da operação desequilibrada -->
  <g transform="translate(190, 35)">
    <rect x="-85" y="-20" width="170" height="40" rx="10" fill="#fef2f2" stroke="#fecaca" stroke-width="1.5" />
    <text x="0" y="0" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#ef4444" text-anchor="middle" dominant-baseline="central">× 3 só em cima?</text>
  </g>
`;
containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'A quantidade de chocolate aumenta, porque agora pegamos 3 pedaços do mesmo tamanho original.' },
  { id: 'opt-2', text: 'A quantidade continua igual, pois mudar números em frações nunca altera o valor.' },
  { id: 'opt-3', text: 'A quantidade diminui, pois os pedaços ficaram menores.' }
];

const grid = document.createElement('div');
grid.className = 'options-grid';
options.forEach(opt => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.setAttribute('data-opt-id', opt.id);
  btn.className = 'option-card' + (state.selectedOption === opt.id ? ' selected' : '');
  btn.innerHTML = '<span class="option-text">' + opt.text + '</span>';
  btn.addEventListener('click', () => {
    helpers.playSound('click');
    state.selectedOption = opt.id;
    onInteract(Object.assign({}, state, { selectedOption: opt.id }));
    grid.querySelectorAll('.option-card').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
  });
  grid.appendChild(btn);
});
containerEl.appendChild(grid);
},
      validate: function(state) {
if (!state || !state.selectedOption) {
  return {
    isCorrect: false,
    title: 'Selecione uma opção',
    message: 'Escolha uma das alternativas acima para verificar seu raciocínio.'
  };
}

if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: true,
    title: 'Excelente raciocínio',
    message: 'Perfeito. Se multiplicamos apenas em cima, pegamos 3 pedaços grandes em vez de 1, triplicando a porção. Para a porção continuar igual, teríamos que fatiar a barra inteira em pedaços 3 vezes menores também.'
  };
}

if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Pense nos pedaços reais',
    message: 'Se você tinha 1 pedaço grande na mão e de repente pega 3 pedaços daquele mesmo tamanho, você continua com a mesma comida?'
  };
}

if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Quem ficou menor?',
    message: 'Nós não mexemos no número de baixo, então o tamanho de cada fatia não encolheu. Só pegamos mais fatias.'
  };
}

return {
  isCorrect: false,
  title: 'Análise com cuidado',
  message: 'Lembre-se: o número de cima diz quantos pedaços você tem. Se ele aumenta sozinho, o que acontece com o seu prato?'
};
}
    },
    {
      stepId: "step-5-emparelhando-equivalencias",
      stepType: "drag_match",
      title: "Encontrando os pares perfeitos",
      pedagogicalIntent: "Reconhecer e conectar frações equivalentes geradas pela multiplicação simultânea por 2, 3 e 4.",
      hook: "Toda fração tem irmãs gêmeas que parecem diferentes por fora, mas valem exatamente a mesma porção.",
      instruction: "Arraste cada fração da coluna esquerda até a sua equivalente da coluna direita que foi multiplicada pelo mesmo fator.",
      fillBlankTarget: "",
      initialState: {"matches": {}, "poolItems": ["4/6", "2/4", "9/15"], "selectedItem": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 95');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 10px auto';

svg.innerHTML = `
  <!-- Miniatura 1/2 -->
  <g transform="translate(18, 12)">
    <text x="45" y="12" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#0f172a" text-anchor="middle">1/2</text>
    <rect x="5" y="22" width="80" height="26" rx="5" fill="#f8fafc" stroke="#334155" stroke-width="2" />
    <rect x="5" y="22" width="40" height="26" rx="4" fill="#2563eb" />
    <line x1="45" y1="22" x2="45" y2="48" stroke="#334155" stroke-width="2" />
  </g>
  <!-- Miniatura 2/3 -->
  <g transform="translate(145, 12)">
    <text x="45" y="12" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#0f172a" text-anchor="middle">2/3</text>
    <rect x="5" y="22" width="80" height="26" rx="5" fill="#f8fafc" stroke="#334155" stroke-width="2" />
    <rect x="5" y="22" width="53.3" height="26" rx="4" fill="#2563eb" />
    <line x1="31.6" y1="22" x2="31.6" y2="48" stroke="#ffffff" stroke-width="1.5" />
    <line x1="58.3" y1="22" x2="58.3" y2="48" stroke="#334155" stroke-width="2" />
  </g>
  <!-- Miniatura 3/5 -->
  <g transform="translate(272, 12)">
    <text x="45" y="12" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#0f172a" text-anchor="middle">3/5</text>
    <rect x="5" y="22" width="80" height="26" rx="5" fill="#f8fafc" stroke="#334155" stroke-width="2" />
    <rect x="5" y="22" width="48" height="26" rx="4" fill="#2563eb" />
    <line x1="21" y1="22" x2="21" y2="48" stroke="#ffffff" stroke-width="1.5" />
    <line x1="37" y1="22" x2="37" y2="48" stroke="#ffffff" stroke-width="1.5" />
    <line x1="53" y1="22" x2="53" y2="48" stroke="#334155" stroke-width="2" />
    <line x1="69" y1="22" x2="69" y2="48" stroke="#334155" stroke-width="2" />
  </g>
`;
containerEl.appendChild(svg);

if (!state.matches) state.matches = {};
if (!Array.isArray(state.poolItems)) state.poolItems = ['4/6', '2/4', '9/15'];

const targets = ['1/2', '2/3', '3/5'];
const allCards = ['4/6', '2/4', '9/15'];

const board = document.createElement('div');
board.className = 'match-board';

const pool = document.createElement('div');
pool.className = 'match-pool';

const slotsGrid = document.createElement('div');
slotsGrid.className = 'match-slots-grid';

const renderBoard = () => {
  pool.innerHTML = '';
  slotsGrid.innerHTML = '';

  const usedCards = Object.values(state.matches);
  const available = allCards.filter(c => !usedCards.includes(c));

  available.forEach(cardId => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'match-card' + (state.selectedItem === cardId ? ' selected' : '');
    card.textContent = cardId;
    card.style.touchAction = 'none';
    card.addEventListener('click', () => {
      if (state.selectedItem === cardId) {
        state.selectedItem = null;
        helpers.playSound('release');
      } else {
        state.selectedItem = cardId;
        helpers.playSound('grab');
      }
      renderBoard();
      onInteract(Object.assign({}, state));
    });
    pool.appendChild(card);
  });

  targets.forEach(targetId => {
    const row = document.createElement('div');
    row.className = 'match-pair-row';

    const label = document.createElement('div');
    label.className = 'match-target-label';
    label.textContent = targetId + '  =';

    const slot = document.createElement('div');
    slot.className = 'match-slot';
    slot.setAttribute('data-target-id', targetId);

    const matchedCardId = state.matches[targetId];
    if (matchedCardId) {
      const placedBtn = document.createElement('button');
      placedBtn.type = 'button';
      placedBtn.className = 'match-card';
      placedBtn.textContent = matchedCardId;
      placedBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (state.selectedItem) {
          state.matches[targetId] = state.selectedItem;
          state.selectedItem = null;
          helpers.playSound('snap');
        } else {
          delete state.matches[targetId];
          helpers.playSound('release');
        }
        renderBoard();
        onInteract(Object.assign({}, state));
      });
      slot.appendChild(placedBtn);
    } else {
      slot.textContent = state.selectedItem ? 'Toque para encaixar' : 'Espaço vazio';
      slot.addEventListener('click', () => {
        if (state.selectedItem) {
          state.matches[targetId] = state.selectedItem;
          state.selectedItem = null;
          helpers.playSound('snap');
          renderBoard();
          onInteract(Object.assign({}, state));
        }
      });
    }

    row.appendChild(label);
    row.appendChild(slot);
    slotsGrid.appendChild(row);
  });
};

renderBoard();
board.appendChild(pool);
board.appendChild(slotsGrid);
containerEl.appendChild(board);
},
      validate: function(state) {
const m = (state && state.matches) || {};
if (!m['1/2'] || !m['2/3'] || !m['3/5']) {
  return {
    isCorrect: false,
    title: 'Complete todos os pares',
    message: 'Associe cada uma das três frações à sua equivalente correspondente antes de verificar.'
  };
}

if (m['1/2'] === '2/4' && m['2/3'] === '4/6' && m['3/5'] === '9/15') {
  return {
    isCorrect: true,
    title: 'Pares em equilíbrio',
    message: 'Veja como cada par mantém o segredo: 1/2 multiplicou por 2 (virou 2/4), 2/3 multiplicou por 2 (virou 4/6) e 3/5 multiplicou por 3 (virou 9/15). Todos preservam o mesmo pedaço.'
  };
}

if (m['2/3'] === '2/4') {
  return {
    isCorrect: false,
    title: 'Verifique a multiplicação',
    message: 'Para uma fração ser equivalente, você precisa multiplicar em cima e embaixo pelo MESMO número. Em 2/3, se multiplicarmos por 2 em cima e embaixo, quanto obtemos?'
  };
}

return {
  isCorrect: false,
  title: 'Observe o fator de multiplicação',
  message: 'Descubra qual número multiplicou o valor de cima e veja se ele multiplicou exatamente o valor de baixo.'
};
}
    },
    {
      stepId: "step-6-o-grande-desafio",
      stepType: "fill_in_the_blank",
      title: "Descobrindo o valor que falta",
      pedagogicalIntent: "Aplicar de forma autônoma o princípio da multiplicação simultânea para completar uma fração equivalente com denominador ampliado.",
      hook: "Você quer dividir uma torta em 20 pedaços iguais, mas quer comer exatamente a mesma quantidade que 3 fatias de uma torta cortada em 4 pedaços (3/4).",
      instruction: "Descubra por qual número o 4 foi multiplicado para chegar a 20 e digite quantos pedaços da nova torta você deve pegar.",
      fillBlankTarget: "15",
      initialState: {"input_value": "", "error_count": 0},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 230');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto';

let lines20 = '';
for (let i = 0; i < 20; i++) {
  const angle = (i * 18 - 90) * (Math.PI / 180);
  const x2 = 285 + 52 * Math.cos(angle);
  const y2 = 75 + 52 * Math.sin(angle);
  const strokeColor = (i >= 15) ? '#334155' : '#ffffff';
  lines20 += `<line x1="285" y1="75" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${strokeColor}" stroke-width="1.2" />`;
}

svg.innerHTML = `
  <defs>
    <marker id="arrowBlueStep6" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>

  <!-- Torta da esquerda (3/4) -->
  <circle cx="95" cy="79" r="52" fill="#cbd5e1" />
  <circle cx="95" cy="75" r="52" fill="#f8fafc" stroke="#334155" stroke-width="2.5" />
  <path d="M 95 75 L 95 23 A 52 52 0 1 1 43 75 Z" fill="#f59e0b" />
  <line x1="95" y1="23" x2="95" y2="127" stroke="#334155" stroke-width="2" />
  <line x1="43" y1="75" x2="147" y2="75" stroke="#334155" stroke-width="2" />
  <circle cx="95" cy="75" r="52" fill="none" stroke="#334155" stroke-width="2.5" />

  <!-- Torta da direita (?/20) -->
  <circle cx="285" cy="79" r="52" fill="#cbd5e1" />
  <circle cx="285" cy="75" r="52" fill="#f8fafc" stroke="#334155" stroke-width="2.5" />
  <path d="M 285 75 L 285 23 A 52 52 0 1 1 233 75 Z" fill="#f59e0b" />
  ${lines20}
  <circle cx="285" cy="75" r="52" fill="none" stroke="#334155" stroke-width="2.5" />

  <!-- Equação visual abaixo das tortas -->
  <text x="95" y="154" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">3</text>
  <line x1="78" y1="172" x2="112" y2="172" stroke="#0f172a" stroke-width="2.5" />
  <text x="95" y="190" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">4</text>

  <text x="190" y="172" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">=</text>

  <text x="285" y="154" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">?</text>
  <line x1="268" y1="172" x2="302" y2="172" stroke="#2563eb" stroke-width="2.5" />
  <text x="285" y="190" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">20</text>

  <!-- Seta curva indicando × 5 no denominador -->
  <path d="M 118 196 Q 190 226 258 196" fill="none" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrowBlueStep6)" />
  <rect x="166" y="204" width="48" height="22" rx="6" fill="#eff6ff" />
  <text x="190" y="215" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">× 5</text>
`;
containerEl.appendChild(svg);

const formWrap = document.createElement('div');
formWrap.className = 'statement-quote';
formWrap.style.display = 'flex';
formWrap.style.alignItems = 'center';
formWrap.style.justifyContent = 'center';
formWrap.style.gap = '10px';
formWrap.style.marginTop = '10px';
formWrap.style.fontSize = '20px';
formWrap.style.fontWeight = '700';

const leftEq = document.createElement('span');
leftEq.textContent = '3 / 4  = ';

const input = document.createElement('input');
input.type = 'text';
input.inputMode = 'numeric';
input.placeholder = '?';
input.value = state.input_value || '';
input.style.width = '80px';
input.style.height = '48px';
input.style.textAlign = 'center';
input.style.fontSize = '20px';
input.style.fontWeight = '700';
input.style.border = '2px solid #cbd5e1';
input.style.borderRadius = '10px';
input.style.color = '#0f172a';
input.style.background = '#ffffff';

const rightEq = document.createElement('span');
rightEq.textContent = ' / 20';

input.addEventListener('input', (e) => {
  state.input_value = e.target.value;
  onInteract(Object.assign({}, state, { input_value: e.target.value }));
});

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    document.getElementById('btnCheckAnswer')?.click();
  }
});

formWrap.appendChild(leftEq);
formWrap.appendChild(input);
formWrap.appendChild(rightEq);
containerEl.appendChild(formWrap);
},
      validate: function(state) {
const rawVal = (state.input_value || state.input || '').trim().toLowerCase();
const normalizedVal = rawVal.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

if (!normalizedVal) {
  return {
    isCorrect: false,
    title: 'Digite sua resposta',
    message: 'Preencha o espaço com a quantidade de fatias da segunda torta para manter a igualdade.'
  };
}

if (normalizedVal === '15') {
  return {
    isCorrect: true,
    title: 'Domínio completo da balança',
    message: 'Sensacional. Como o número de fatias totais aumentou 5 vezes (4 × 5 = 20), você precisa de 5 vezes mais pedaços (3 × 5 = 15) para ter a mesma porção de torta.'
  };
}

state.error_count = (state.error_count || 0) + 1;
if (state.error_count >= 3) {
  return {
    isCorrect: false,
    advance: true,
    title: 'Resposta Correta',
    message: 'A resposta correta é: 15. Como o número de fatias totais aumentou 5 vezes (4 × 5 = 20), você precisa de 5 vezes mais pedaços (3 × 5 = 15) para ter a mesma porção de torta.'
  };
}

if (normalizedVal === '19') {
  return {
    isCorrect: false,
    title: 'Multiplicação, não soma',
    message: 'Lembre-se da nossa balança: nós cortamos os pedaços multiplicando, e não somando fatias soltas. Quantas vezes o 4 cabe dentro do 20?'
  };
}

if (normalizedVal === '5') {
  return {
    isCorrect: false,
    title: 'Quase lá',
    message: 'Você descobriu que o fator de corte é 5. Agora multiplique o número de cima (3) por esse mesmo 5.'
  };
}

return {
  isCorrect: false,
  title: 'Pense no equilíbrio',
  message: 'Descubra quantas vezes o 4 foi multiplicado para virar 20 e multiplique o número 3 por esse mesmo valor.'
};
}
    }
  ]
};
