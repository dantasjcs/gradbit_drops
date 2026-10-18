/**
 * Módulo de Lição Interativa: Bifurcações: Se Isto, Então Aquilo
 * Curso: algoritmos-o-roteiro-da-solucao
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "algoritmos-o-roteiro-da-solucao",
  lessonId: "bifurcacoes-e-condicoes",
  title: "Bifurcações: Se Isto, Então Aquilo",
  description: "Descubra como algoritmos tomam decisões inteligentes testando critérios que podem ser verdadeiros ou falsos em cenários mutáveis.",
  steps: [
    {
      stepId: "step-1-o-limite-da-linha-reta",
      stepType: "svg_interactive",
      title: "Quando o caminho muda",
      hook: "Uma lista fixa de passos funciona muito bem quando o mundo nunca muda. Mas e quando surge um imprevisto?",
      instruction: "Alterne a chave do sensor entre 'Pista Seca' e 'Chuva' para observar o que acontece com o veículo ao seguir sempre a mesma instrução fixa de velocidade máxima.",
      initialState: {"weather": "dry", "hasTestedRain": false},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.overflow = 'visible';

const isRain = state.weather === 'rain';

const svgContent = `
  <defs>
    <marker id="arrow-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
    </marker>
    <marker id="arrow-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ef4444" />
    </marker>
  </defs>

  <!-- Comando fixo no topo -->
  <rect x="65" y="12" width="250" height="36" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <text x="190" y="30" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">REGRA FIXA: VELOCIDADE MÁXIMA</text>

  <!-- Chuva esquemática -->
  <g id="rain-group" opacity="${isRain ? '1' : '0'}" style="transition: opacity 0.3s ease;">
    <line x1="70" y1="65" x2="62" y2="85" stroke="#60a5fa" stroke-width="2.5" stroke-linecap="round" />
    <line x1="120" y1="60" x2="112" y2="80" stroke="#60a5fa" stroke-width="2.5" stroke-linecap="round" />
    <line x1="170" y1="68" x2="162" y2="88" stroke="#60a5fa" stroke-width="2.5" stroke-linecap="round" />
    <line x1="220" y1="58" x2="212" y2="78" stroke="#60a5fa" stroke-width="2.5" stroke-linecap="round" />
    <line x1="270" y1="66" x2="262" y2="86" stroke="#60a5fa" stroke-width="2.5" stroke-linecap="round" />
    <line x1="320" y1="62" x2="312" y2="82" stroke="#60a5fa" stroke-width="2.5" stroke-linecap="round" />
  </g>

  <!-- Pista -->
  <rect x="15" y="105" width="350" height="76" rx="8" fill="#475569" />
  <line x1="25" y1="143" x2="355" y2="143" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="10,10" />

  <!-- Poça na pista -->
  <g id="puddle-group" opacity="${isRain ? '1' : '0'}" style="transition: opacity 0.3s ease;">
    <ellipse cx="205" cy="143" rx="38" ry="22" fill="#38bdf8" opacity="0.85" />
    <ellipse cx="198" cy="139" rx="22" ry="11" fill="#bae6fd" opacity="0.6" />
  </g>

  <!-- Trajetória normal vs derrapagem -->
  <g id="path-dry" opacity="${isRain ? '0' : '1'}" style="transition: opacity 0.25s ease;">
    <line x1="115" y1="143" x2="325" y2="143" stroke="#2563eb" stroke-width="3" marker-end="url(#arrow-blue)" />
  </g>

  <g id="path-rain" opacity="${isRain ? '1' : '0'}" style="transition: opacity 0.25s ease;">
    <path d="M 115 143 Q 190 143 235 182" fill="none" stroke="#ef4444" stroke-width="3" stroke-dasharray="5,4" marker-end="url(#arrow-red)" />
    <text x="285" y="205" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#ef4444" text-anchor="middle" dominant-baseline="central">DERRAPAGEM!</text>
  </g>

  <!-- Veículo estilizado -->
  <g id="car-el" transform="${isRain ? 'translate(225, 162) rotate(28)' : 'translate(80, 143) rotate(0)'}" style="transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);">
    <rect x="-32" y="-16" width="64" height="32" rx="8" fill="#2563eb" stroke="#ffffff" stroke-width="2" />
    <rect x="-12" y="-12" width="28" height="24" rx="4" fill="#93c5fd" />
    <circle cx="-18" cy="-17" r="4" fill="#0f172a" />
    <circle cx="18" cy="-17" r="4" fill="#0f172a" />
    <circle cx="-18" cy="17" r="4" fill="#0f172a" />
    <circle cx="18" cy="17" r="4" fill="#0f172a" />
  </g>
`;

svg.innerHTML = svgContent;
containerEl.appendChild(svg);

const controlsWrap = document.createElement('div');
controlsWrap.style.display = 'flex';
controlsWrap.style.justifyContent = 'center';
controlsWrap.style.gap = '12px';
controlsWrap.style.marginTop = '12px';

const modes = [
  { id: 'dry', label: 'Pista Seca' },
  { id: 'rain', label: 'Chuva' }
];

modes.forEach(m => {
  const btn = document.createElement('button');
  btn.type = 'button';
  const isSelected = state.weather === m.id;
  btn.style.minHeight = '48px';
  btn.style.padding = '0 22px';
  btn.style.borderRadius = '10px';
  btn.style.fontFamily = 'system-ui, -apple-system, sans-serif';
  btn.style.fontSize = '16px';
  btn.style.fontWeight = '700';
  btn.style.cursor = 'pointer';
  btn.style.transition = 'all 0.2s ease';
  btn.style.border = isSelected ? '2.5px solid #2563eb' : '2px solid #cbd5e1';
  btn.style.backgroundColor = isSelected ? '#eff6ff' : '#f8fafc';
  btn.style.color = isSelected ? '#1d4ed8' : '#334155';
  btn.textContent = 'Sensor: ' + m.label;

  btn.addEventListener('click', () => {
    helpers.playSound('click');
    state.weather = m.id;
    if (m.id === 'rain') {
      state.hasTestedRain = true;
    }
    onInteract(Object.assign({}, state));
    render_function_js(containerEl, state, onInteract, helpers);
  });

  controlsWrap.appendChild(btn);
});

containerEl.appendChild(controlsWrap);

function render_function_js(c, s, o, h) {
  const rainGroup = svg.querySelector('#rain-group');
  const puddleGroup = svg.querySelector('#puddle-group');
  const pathDry = svg.querySelector('#path-dry');
  const pathRain = svg.querySelector('#path-rain');
  const carEl = svg.querySelector('#car-el');
  const raining = s.weather === 'rain';

  rainGroup.setAttribute('opacity', raining ? '1' : '0');
  puddleGroup.setAttribute('opacity', raining ? '1' : '0');
  pathDry.setAttribute('opacity', raining ? '0' : '1');
  pathRain.setAttribute('opacity', raining ? '1' : '0');
  carEl.setAttribute('transform', raining ? 'translate(225, 162) rotate(28)' : 'translate(80, 143) rotate(0)');

  const buttons = controlsWrap.querySelectorAll('button');
  buttons.forEach((b, idx) => {
    const active = modes[idx].id === s.weather;
    b.style.border = active ? '2.5px solid #2563eb' : '2px solid #cbd5e1';
    b.style.backgroundColor = active ? '#eff6ff' : '#f8fafc';
    b.style.color = active ? '#1d4ed8' : '#334155';
  });
}
},
      validate: function(state) {
if (state.weather === 'rain' || state.hasTestedRain) {
  return {
    isCorrect: true,
    title: 'Cenários variáveis exigem flexibilidade',
    message: 'Executar rigorosamente os mesmos comandos sem verificar o estado do ambiente pode levar a falhas críticas. Precisamos ensinar o algoritmo a fazer uma checagem antes de agir.'
  };
}
return {
  isCorrect: false,
  title: 'Investigue o imprevisto',
  message: 'O que acontece com um motorista que mantém a mesma aceleração quando a pista de repente fica molhada? Alterne o interruptor para testar esse cenário.'
};
}
    },
    {
      stepId: "step-2-a-pergunta-binaria",
      stepType: "multiple_choice",
      title: "Avaliando uma afirmação",
      hook: "Para tomar uma decisão sem ambiguidades, a pergunta feita pelo algoritmo só pode admitir duas respostas absolutas.",
      instruction: "Analise as perguntas abaixo e escolha aquela que um computador consegue avaliar diretamente como estritamente verdadeira ou falsa, sem margem para opiniões.",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.style.width = '100%';
svg.style.height = 'auto';

svg.innerHTML = `
  <!-- Topo com interrogação lógica -->
  <circle cx="190" cy="36" r="20" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5" />
  <text x="190" y="37" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">?</text>

  <!-- Pilar central da balança -->
  <line x1="190" y1="56" x2="190" y2="185" stroke="#64748b" stroke-width="4" stroke-linecap="round" />
  <polygon points="160,195 220,195 190,175" fill="#475569" />

  <!-- Haste horizontal -->
  <line x1="75" y1="88" x2="305" y2="88" stroke="#334155" stroke-width="4" stroke-linecap="round" />
  <circle cx="190" cy="88" r="6" fill="#2563eb" />

  <!-- Prato esquerdo: VERDADEIRO -->
  <line x1="75" y1="88" x2="55" y2="135" stroke="#94a3b8" stroke-width="2" />
  <line x1="75" y1="88" x2="95" y2="135" stroke="#94a3b8" stroke-width="2" />
  <rect x="25" y="135" width="100" height="34" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="2" />
  <text x="75" y="152" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">VERDADEIRO</text>

  <!-- Prato direito: FALSO -->
  <line x1="305" y1="88" x2="285" y2="135" stroke="#94a3b8" stroke-width="2" />
  <line x1="305" y1="88" x2="325" y2="135" stroke="#94a3b8" stroke-width="2" />
  <rect x="255" y="135" width="100" height="34" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="2" />
  <text x="305" y="152" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">FALSO</text>
`;
containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'O dia está agradável para um passeio?' },
  { id: 'opt-2', text: 'O trânsito está muito estressante?' },
  { id: 'opt-3', text: 'O sensor de umidade acusa valor maior que 80%?' },
  { id: 'opt-4', text: 'A comida servida está saborosa?' }
];

const grid = document.createElement('div');
grid.className = 'options-grid';
options.forEach(opt => {
  const btn = document.createElement('button');
  btn.type = 'button';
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
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: true,
    title: 'Critério objetivo identificado',
    message: 'Afirmações como "o dia está agradável" ou "a comida está saborosa" dependem de gosto pessoal e interpretação subjetiva. Já uma comparação numérica direta só pode ter dois desfechos irrefutáveis: sim ou não.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Cuidado com a subjetividade',
    message: 'O que é agradável para uma pessoa que gosta de calor pode ser desconfortável para quem prefere frio. Como um circuito eletrônico decidiria isso sem uma régua clara?'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Critérios vagos geram dúvidas',
    message: 'Definir o que é "estressante" varia de motorista para motorista. Que tipo de dado mensurável permitiria responder com certeza absoluta?'
  };
}
return {
  isCorrect: false,
  title: 'Busque precisão matemática',
  message: 'Procure a alternativa que compara valores concretos que podem ser medidos por instrumentos, sem depender de juízos humanos.'
};
}
    },
    {
      stepId: "step-3-anatomia-da-bifurcacao",
      stepType: "conceptual_screen",
      title: "A estrutura Se-Então-Senão",
      hook: "Uma bifurcação não cria dois mundos paralelos ao mesmo tempo; ela escolhe exatamente uma entre duas trilhas possíveis.",
      instruction: "Observe o diagrama da bifurcação lógica e compreenda como a avaliação de uma condição direciona o fluxo para caminhos mutuamente exclusivos antes de prosseguir.",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';

svg.innerHTML = `
  <defs>
    <marker id="flow-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" />
    </marker>
    <marker id="flow-arrow-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>

  <!-- Bloco Início -->
  <rect x="125" y="8" width="130" height="30" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <text x="190" y="23" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">INÍCIO DO PASSO</text>

  <line x1="190" y1="38" x2="190" y2="56" stroke="#64748b" stroke-width="2" marker-end="url(#flow-arrow)" />

  <!-- Losango de Decisão -->
  <polygon points="190,60 285,95 190,130 95,95" fill="#334155" />
  <text x="190" y="95" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">CONDIÇÃO?</text>

  <!-- Ramo Esquerdo: NÃO -->
  <polyline points="95,95 55,95 55,142" fill="none" stroke="#64748b" stroke-width="2.5" marker-end="url(#flow-arrow)" />
  <text x="72" y="83" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#475569" text-anchor="middle" dominant-baseline="central">NÃO</text>
  <rect x="10" y="148" width="110" height="38" rx="8" fill="#f8fafc" stroke="#0284c7" stroke-width="2" />
  <text x="65" y="167" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#0284c7" text-anchor="middle" dominant-baseline="central">VELOC. PADRÃO</text>

  <!-- Ramo Direito: SIM -->
  <polyline points="285,95 325,95 325,142" fill="none" stroke="#2563eb" stroke-width="2.5" marker-end="url(#flow-arrow-blue)" />
  <text x="308" y="83" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">SIM</text>
  <rect x="260" y="148" width="110" height="38" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2" />
  <text x="315" y="167" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">CAUTELA</text>

  <!-- Convergência -->
  <polyline points="55,186 55,212 182,212" fill="none" stroke="#64748b" stroke-width="2" marker-end="url(#flow-arrow)" />
  <polyline points="325,186 325,212 198,212" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#flow-arrow-blue)" />

  <!-- Bloco Continuar -->
  <rect x="120" y="220" width="140" height="32" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <text x="190" y="236" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">CONTINUAR ROTA</text>
`;
containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.textContent = 'SE a condição for verdadeira, ENTÃO siga o ramo SIM; SENÃO, siga o ramo NÃO. Os dois ramos nunca são executados ao mesmo tempo.';
containerEl.appendChild(quote);
},
      validate: function(state) {
return {
  isCorrect: true,
  title: 'Fluxo compreendido',
  message: 'Quando a condição é verdadeira, o caminho do "Então" é percorrido e o do "Senão" é ignorado. Se a condição for falsa, ocorre o oposto. Jamais os dois caminhos acontecem simultaneamente.'
};
}
    },
    {
      stepId: "step-4-ajustando-a-bifurcacao",
      stepType: "svg_interactive",
      title: "O termostato inteligente",
      hook: "Uma estufa de plantas precisa manter sua temperatura sempre em patamares seguros.",
      instruction: "Arraste o marcador de limite de temperatura no painel para definir a regra correta: o sistema deve acionar o resfriamento apenas se a temperatura medida ultrapassar 28 graus.",
      initialState: {"threshold": 15},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 250');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

const minTemp = 10;
const maxTemp = 40;
const yTop = 35;
const yBottom = 205;
const currentTemp = 25;

function tempToY(t) {
  const ratio = (t - minTemp) / (maxTemp - minTemp);
  return yBottom - ratio * (yBottom - yTop);
}

function yToTemp(y) {
  const clamped = Math.max(yTop, Math.min(yBottom, y));
  const ratio = (yBottom - clamped) / (yBottom - yTop);
  return Math.round(minTemp + ratio * (maxTemp - minTemp));
}

const currentY = tempToY(currentTemp);
const handleY = tempToY(state.threshold);
const fanActive = currentTemp > state.threshold;

svg.innerHTML = `
  <!-- Estufa e planta à esquerda -->
  <path d="M 18 210 L 18 115 L 55 82 L 92 115 L 92 210 Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <rect x="43" y="178" width="24" height="22" rx="3" fill="#f59e0b" />
  <path d="M 55 178 L 55 145" stroke="#10b981" stroke-width="3.5" stroke-linecap="round" />
  <path d="M 55 162 Q 38 150 42 138 Q 55 145 55 162" fill="#10b981" />
  <path d="M 55 154 Q 72 142 68 130 Q 55 137 55 154" fill="#10b981" />
  <text x="55" y="62" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">25°C</text>
  <text x="55" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle" dominant-baseline="central">ESTUFA</text>

  <!-- Termômetro e trilho central -->
  <line x1="140" y1="${yTop}" x2="140" y2="${yBottom}" stroke="#cbd5e1" stroke-width="10" stroke-linecap="round" />
  <line x1="140" y1="${currentY}" x2="140" y2="${yBottom}" stroke="#f59e0b" stroke-width="6" stroke-linecap="round" />
  <circle cx="140" cy="${yBottom + 10}" r="11" fill="#f59e0b" />

  <!-- Marcações da escala -->
  <text x="116" y="${tempToY(40)}" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="end" dominant-baseline="central">40°</text>
  <text x="116" y="${tempToY(30)}" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="end" dominant-baseline="central">30°</text>
  <text x="116" y="${tempToY(20)}" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="end" dominant-baseline="central">20°</text>
  <text x="116" y="${tempToY(10)}" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="end" dominant-baseline="central">10°</text>

  <!-- Trilho do Limiar -->
  <line x1="195" y1="${yTop}" x2="195" y2="${yBottom}" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4,4" />

  <!-- Painel Digital de Limite à direita -->
  <rect x="245" y="28" width="120" height="64" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <text x="305" y="46" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle" dominant-baseline="central">LIMITE SE &gt;</text>
  <text id="threshold-display" x="305" y="72" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">${state.threshold}°C</text>

  <!-- Ventilador de Resfriamento -->
  <rect x="245" y="110" width="120" height="105" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <g id="fan-blades" transform="translate(305, 152) rotate(${fanActive ? 45 : 0})" style="transition: transform 0.3s ease;">
    <ellipse cx="0" cy="-16" rx="7" ry="14" fill="${fanActive ? '#2563eb' : '#94a3b8'}" />
    <ellipse cx="0" cy="16" rx="7" ry="14" fill="${fanActive ? '#2563eb' : '#94a3b8'}" />
    <ellipse cx="-16" cy="0" rx="14" ry="7" fill="${fanActive ? '#2563eb' : '#94a3b8'}" />
    <ellipse cx="16" cy="0" rx="14" ry="7" fill="${fanActive ? '#2563eb' : '#94a3b8'}" />
    <circle cx="0" cy="0" r="6" fill="#334155" />
  </g>
  <text id="fan-status" x="305" y="197" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="${fanActive ? '#2563eb' : '#64748b'}" text-anchor="middle" dominant-baseline="central">${fanActive ? 'LIGADO' : 'PARADO'}</text>

  <!-- Linha e Alça Arrastável do Limite -->
  <g id="handle-group" transform="translate(0, ${handleY})" style="cursor: grab;">
    <line x1="130" y1="0" x2="225" y2="0" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="4,3" />
    <circle cx="195" cy="0" r="28" fill="transparent" />
    <circle cx="195" cy="0" r="22" fill="#2563eb" opacity="0.18" />
    <circle cx="195" cy="0" r="18" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
    <path d="M 190 -4 L 195 -9 L 200 -4 M 190 4 L 195 9 L 200 4" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  </g>
`;

containerEl.appendChild(svg);

const handleGroup = svg.querySelector('#handle-group');
const thresholdDisplay = svg.querySelector('#threshold-display');
const fanBlades = svg.querySelector('#fan-blades');
const fanStatus = svg.querySelector('#fan-status');

let isDragging = false;
let lastTemp = state.threshold;
let spinAngle = 0;

function updateUI(newTemp) {
  const y = tempToY(newTemp);
  handleGroup.setAttribute('transform', `translate(0, ${y})`);
  thresholdDisplay.textContent = newTemp + '°C';
  const active = currentTemp > newTemp;
  spinAngle = active ? (spinAngle + 35) % 360 : 0;
  fanBlades.setAttribute('transform', `translate(305, 152) rotate(${spinAngle})`);
  fanBlades.querySelectorAll('ellipse').forEach(el => {
    el.setAttribute('fill', active ? '#2563eb' : '#94a3b8');
  });
  fanStatus.textContent = active ? 'LIGADO' : 'PARADO';
  fanStatus.setAttribute('fill', active ? '#2563eb' : '#64748b');
}

function getSvgY(clientY) {
  const rect = svg.getBoundingClientRect();
  const scaleY = 250 / rect.height;
  return (clientY - rect.top) * scaleY;
}

handleGroup.addEventListener('pointerdown', (e) => {
  isDragging = true;
  handleGroup.setPointerCapture(e.pointerId);
  helpers.playSound('grab');
});

handleGroup.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  const svgY = getSvgY(e.clientY);
  let newTemp = yToTemp(svgY);
  if (Math.abs(newTemp - 28) <= 1) {
    newTemp = 28;
  }
  if (newTemp !== lastTemp) {
    if (newTemp === 28) {
      helpers.playSound('snap');
    } else {
      helpers.playSound('tick');
    }
    lastTemp = newTemp;
    state.threshold = newTemp;
    updateUI(newTemp);
    onInteract(Object.assign({}, state, { threshold: newTemp }));
  }
});

const endDrag = (e) => {
  if (!isDragging) return;
  isDragging = false;
  helpers.playSound('release');
};

handleGroup.addEventListener('pointerup', endDrag);
handleGroup.addEventListener('pointercancel', endDrag);
},
      validate: function(state) {
const val = Number(state.threshold);
if (Math.abs(val - 28) <= 1) {
  return {
    isCorrect: true,
    title: 'Regra calibrada com sucesso',
    message: 'Ao colocar o ponto de teste em 28 graus, qualquer medição igual ou inferior resulta em "Falso" para a ordem de resfriamento, preservando a temperatura ideal sem desperdício de energia.'
  };
}
if (val < 25) {
  return {
    isCorrect: false,
    title: 'Acionamento precoce',
    message: 'Com o limite abaixo de 25 graus, a afirmação "a temperatura passou de 28 graus" já seria dada como verdadeira mesmo com a estufa fria? Releia o objetivo da regra.'
  };
}
if (val > 35) {
  return {
    isCorrect: false,
    title: 'Alerta tardio',
    message: 'Se o alarme só disparar acima de 35 graus, o que acontecerá com as plantas sensíveis que sofrem com temperaturas acima de 28 graus?'
  };
}
return {
  isCorrect: false,
  title: 'Verifique o número no mostrador',
  message: 'Mova o seletor até que o número de comparação corresponda exatamente ao requisito estipulado na instrução (28 graus).'
};
}
    },
    {
      stepId: "step-5-o-caso-esquecido",
      stepType: "multiple_choice",
      title: "O perigo do caminho ausente",
      hook: "O que acontece quando dizemos o que fazer se algo for verdade, mas esquecemos completamente de dizer o que fazer se for falso?",
      instruction: "Considere o algoritmo: 'Se a cancela do estacionamento detectar um cartão válido, então levante a cancela'. Um carro com cartão inválido se aproxima. Qual é o problema fundamental desta instrução?",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 210');
svg.style.width = '100%';
svg.style.height = 'auto';

svg.innerHTML = `
  <!-- Piso -->
  <line x1="15" y1="178" x2="365" y2="178" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round" />

  <!-- Carro aguardando -->
  <g transform="translate(85, 152)">
    <rect x="-45" y="-12" width="90" height="26" rx="7" fill="#2563eb" />
    <path d="M -26 -12 L -14 -28 L 20 -28 L 32 -12 Z" fill="#1d4ed8" />
    <polygon points="-21,-12 -12,-24 4,-24 4,-12" fill="#93c5fd" />
    <polygon points="8,-12 8,-24 18,-24 27,-12" fill="#93c5fd" />
    <circle cx="-26" cy="16" r="10" fill="#0f172a" stroke="#ffffff" stroke-width="2" />
    <circle cx="26" cy="16" r="10" fill="#0f172a" stroke="#ffffff" stroke-width="2" />
  </g>

  <!-- Totem leitor de cartão -->
  <rect x="185" y="118" width="28" height="60" rx="4" fill="#475569" />
  <circle cx="199" cy="134" r="6" fill="#94a3b8" />
  <rect x="191" y="148" width="16" height="4" rx="2" fill="#cbd5e1" />

  <!-- Base da cancela -->
  <rect x="235" y="108" width="32" height="70" rx="5" fill="#334155" />

  <!-- Haste da cancela levantada (estado anterior) -->
  <g transform="translate(251, 122) rotate(-55)">
    <rect x="0" y="-6" width="110" height="12" rx="4" fill="#64748b" />
  </g>

  <!-- Haste tracejada indicando incerteza -->
  <g transform="translate(251, 122) rotate(0)">
    <rect x="0" y="-6" width="110" height="12" rx="4" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5,5" />
  </g>

  <!-- Ponto de interrogação indicando falta de instrução -->
  <circle cx="315" cy="72" r="20" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,4" />
  <text x="315" y="73" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#475569" text-anchor="middle" dominant-baseline="central">?</text>
`;
containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'A cancela quebra porque não sabe ler cartões.' },
  { id: 'opt-2', text: 'O sistema não tem nenhuma instrução explícita sobre o que fazer no caso contrário, podendo travar ou manter o estado anterior indefinidamente.' },
  { id: 'opt-3', text: 'O algoritmo automaticamente chama a polícia quando o cartão falha.' }
];

const grid = document.createElement('div');
grid.className = 'options-grid';
options.forEach(opt => {
  const btn = document.createElement('button');
  btn.type = 'button';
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
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: true,
    title: 'A importância da cláusula Senão',
    message: 'Computadores não inferem intenções humanas. Se você não especificar o que acontece quando o critério é falso, o sistema simplesmente não sabe como proceder ou permanece no último estado conhecido.'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Computadores não adivinham',
    message: 'Um computador pode tomar uma atitude drástica como chamar a polícia por conta própria se ninguém programou essa instrução específica?'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Falha lógica, não mecânica',
    message: 'O leitor lê o cartão perfeitamente e identifica que ele é inválido. A questão é: o que o texto do algoritmo ordenou fazer com essa constatação?'
  };
}
return {
  isCorrect: false,
  title: 'Pense na lacuna da regra',
  message: 'Observe que a regra só ofereceu um caminho para o caso verdadeiro. O que ficou faltando para o caso oposto?'
};
}
    },
    {
      stepId: "step-6-construindo-o-fluxo-completo",
      stepType: "drag_order",
      title: "Montando a decisão completa",
      hook: "Uma decisão lógica completa conecta teste, ramificação positiva e ramificação negativa em uma ordem irretocável.",
      instruction: "Organize as etapas da tomada de decisão de um robô aspirador na sequência lógica correta, do primeiro estímulo até o desfecho da ação.",
      initialState: {"order": ["item-desvio-se-verdadeiro", "item-linha-reta-senao", "item-testar-condicao", "item-ler-sensor"]},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 140');
svg.style.width = '100%';
svg.style.height = 'auto';

svg.innerHTML = `
  <!-- Feixe cônico de leitura do sensor -->
  <polygon points="135,70 265,22 265,118" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="4,4" />
  <path d="M 205 46 A 35 35 0 0 1 205 94" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="3,3" />
  <path d="M 235 35 A 55 55 0 0 1 235 105" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="3,3" />

  <!-- Obstáculo -->
  <rect x="275" y="42" width="36" height="56" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="2.5" />
  <text x="293" y="70" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#475569" text-anchor="middle" dominant-baseline="central">10cm</text>

  <!-- Robô aspirador circular -->
  <circle cx="105" cy="70" r="42" fill="#1e293b" stroke="#475569" stroke-width="3" />
  <circle cx="105" cy="70" r="26" fill="#334155" />
  <path d="M 132 45 A 38 38 0 0 1 132 95" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" />
  <circle cx="105" cy="70" r="6" fill="#2563eb" />
`;
containerEl.appendChild(svg);

const itemsMap = {
  'item-ler-sensor': 'Ler o sensor de proximidade',
  'item-testar-condicao': 'SE obstáculo a menos de 10 cm?',
  'item-desvio-se-verdadeiro': 'ENTÃO: Executar desvio de rota',
  'item-linha-reta-senao': 'SENÃO: Continuar em linha reta'
};

const listEl = document.createElement('div');
listEl.className = 'order-list';
containerEl.appendChild(listEl);

function renderList() {
  listEl.innerHTML = '';
  state.order.forEach((itemId, index) => {
    const row = document.createElement('div');
    row.className = 'order-item';
    row.style.touchAction = 'none';

    const left = document.createElement('div');
    left.className = 'order-item-left';

    const badge = document.createElement('span');
    badge.className = 'order-badge-idx';
    badge.textContent = String(index + 1);

    const text = document.createElement('span');
    text.className = 'order-item-text';
    text.textContent = itemsMap[itemId] || itemId;

    left.appendChild(badge);
    left.appendChild(text);

    const controls = document.createElement('div');
    controls.className = 'order-controls';

    const btnUp = document.createElement('button');
    btnUp.type = 'button';
    btnUp.className = 'btn-order-move';
    btnUp.textContent = '▲';
    btnUp.disabled = index === 0;
    btnUp.addEventListener('click', (e) => {
      e.stopPropagation();
      if (index > 0) {
        const arr = state.order.slice();
        const temp = arr[index - 1];
        arr[index - 1] = arr[index];
        arr[index] = temp;
        state.order = arr;
        helpers.playSound('tick');
        onInteract(Object.assign({}, state, { order: arr }));
        renderList();
      }
    });

    const btnDown = document.createElement('button');
    btnDown.type = 'button';
    btnDown.className = 'btn-order-move';
    btnDown.textContent = '▼';
    btnDown.disabled = index === state.order.length - 1;
    btnDown.addEventListener('click', (e) => {
      e.stopPropagation();
      if (index < state.order.length - 1) {
        const arr = state.order.slice();
        const temp = arr[index + 1];
        arr[index + 1] = arr[index];
        arr[index] = temp;
        state.order = arr;
        helpers.playSound('tick');
        onInteract(Object.assign({}, state, { order: arr }));
        renderList();
      }
    });

    controls.appendChild(btnUp);
    controls.appendChild(btnDown);

    row.appendChild(left);
    row.appendChild(controls);

    let startY = 0;
    let dragging = false;
    left.style.cursor = 'grab';
    left.addEventListener('pointerdown', (e) => {
      dragging = true;
      startY = e.clientY;
      left.setPointerCapture(e.pointerId);
      helpers.playSound('grab');
    });
    left.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dy = e.clientY - startY;
      if (dy < -36 && index > 0) {
        dragging = false;
        const arr = state.order.slice();
        const temp = arr[index - 1];
        arr[index - 1] = arr[index];
        arr[index] = temp;
        state.order = arr;
        helpers.playSound('tick');
        onInteract(Object.assign({}, state, { order: arr }));
        renderList();
      } else if (dy > 36 && index < state.order.length - 1) {
        dragging = false;
        const arr = state.order.slice();
        const temp = arr[index + 1];
        arr[index + 1] = arr[index];
        arr[index] = temp;
        state.order = arr;
        helpers.playSound('tick');
        onInteract(Object.assign({}, state, { order: arr }));
        renderList();
      }
    });
    left.addEventListener('pointerup', () => {
      if (dragging) {
        dragging = false;
        helpers.playSound('release');
      }
    });

    listEl.appendChild(row);
  });
}

renderList();
},
      validate: function(state) {
const target = ['item-ler-sensor', 'item-testar-condicao', 'item-desvio-se-verdadeiro', 'item-linha-reta-senao'];
const current = state.order || [];
const isExact = target.length === current.length && target.every((id, i) => current[i] === id);

if (isExact) {
  return {
    isCorrect: true,
    title: 'Cadeia decisória impecável',
    message: 'Primeiro coletamos a informação do ambiente. Em seguida, comparamos a informação com o critério pré-determinado. Por fim, executamos a resposta correspondente conforme o resultado tenha sido verdadeiro ou falso.'
  };
}

const idxLer = current.indexOf('item-ler-sensor');
const idxTestar = current.indexOf('item-testar-condicao');
const idxDesvio = current.indexOf('item-desvio-se-verdadeiro');

if (idxDesvio < idxLer || idxDesvio < idxTestar) {
  return {
    isCorrect: false,
    title: 'Ação antes da verificação',
    message: 'É possível reagir a um obstáculo antes mesmo de consultar o sensor para saber se há algo no caminho?'
  };
}

if (idxTestar < idxLer) {
  return {
    isCorrect: false,
    title: 'Dados necessários para testar',
    message: 'Para responder se a distância é menor que 10 cm, precisamos ter em mãos o valor medido pelo sensor primeiro.'
  };
}

return {
  isCorrect: false,
  title: 'Siga o fluxo natural da percepção',
  message: 'Lembre-se da ordem natural: primeiro observar o fato, depois testar a condição (SE), seguido da ação positiva (ENTÃO) e da alternativa (SENÃO).'
};
}
    }
  ]
};
