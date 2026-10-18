/**
 * Módulo de Lição Interativa: Recomposição: Da Parte ao Todo
 * Curso: decomposicao-fatiar-problemas
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "decomposicao-fatiar-problemas",
  lessonId: "remontando-a-solucao",
  title: "Recomposição: Da Parte ao Todo",
  description: "Aprenda a juntar os resultados de cada fração resolvida para garantir a solução coerente e funcional do desafio original.",
  steps: [
    {
      stepId: "step-1-o-encaixe-das-partes",
      stepType: "multiple_choice",
      title: "O Encaixe das Partes",
      hook: "Dividir um grande desafio em fatias menores torna cada pedaço simples. Mas o que garante que essas partes formem uma solução completa no final?",
      instruction: "Observe os dois trechos de ponte construídos por equipes diferentes na ilustração e assinale o que é indispensável para que a travessia funcione.",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.marginBottom = '16px';

svg.innerHTML = `
  <defs>
    <marker id="arrow-b1" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>
  <!-- Penhascos -->
  <path d="M 0 100 L 70 100 L 95 230 L 0 230 Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-linejoin="round"/>
  <path d="M 380 140 L 310 140 L 285 230 L 380 230 Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-linejoin="round"/>
  
  <!-- Pilares -->
  <rect x="105" y="100" width="18" height="130" rx="4" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
  <rect x="257" y="140" width="18" height="90" rx="4" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
  
  <!-- Trecho Esquerdo (A) -->
  <rect x="20" y="84" width="155" height="16" rx="4" fill="#2563eb"/>
  <line x1="114" y1="50" x2="155" y2="84" stroke="#94a3b8" stroke-width="2"/>
  <line x1="114" y1="50" x2="75" y2="84" stroke="#94a3b8" stroke-width="2"/>
  <rect x="109" y="45" width="10" height="55" rx="2" fill="#64748b"/>
  <text x="65" y="68" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#1e293b" text-anchor="middle" dominant-baseline="central">A</text>

  <!-- Trecho Direito (B) -->
  <rect x="205" y="124" width="155" height="16" rx="4" fill="#64748b"/>
  <line x1="266" y1="90" x2="225" y2="124" stroke="#94a3b8" stroke-width="2"/>
  <line x1="266" y1="90" x2="305" y2="124" stroke="#94a3b8" stroke-width="2"/>
  <rect x="261" y="85" width="10" height="55" rx="2" fill="#64748b"/>
  <text x="315" y="108" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#1e293b" text-anchor="middle" dominant-baseline="central">B</text>

  <!-- Indicador de Desalinhamento -->
  <line x1="175" y1="92" x2="215" y2="92" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4,4"/>
  <line x1="165" y1="132" x2="205" y2="132" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4,4"/>
  <line x1="190" y1="98" x2="190" y2="126" stroke="#2563eb" stroke-width="2.5" marker-start="url(#arrow-b1)" marker-end="url(#arrow-b1)"/>
  <circle cx="190" cy="58" r="16" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
  <text x="190" y="58" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">?</text>
`;
containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Basta que cada metade esteja firme em sua própria margem, independentemente do alinhamento central.' },
  { id: 'opt-2', text: 'Além de sólidas individualmente, as duas metades precisam casar perfeitamente no ponto de junção.' },
  { id: 'opt-3', text: 'Basta começar a travessia; a conexão se ajusta sozinha com o uso contínuo.' }
];

const grid = document.createElement('div');
grid.className = 'options-grid';
options.forEach(opt => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'option-card' + (state.selectedOption === opt.id ? ' selected' : '');
  btn.innerHTML = '<span class="option-indicator"></span><span class="option-text">' + opt.text + '</span>';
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
    title: 'Selecione uma alternativa',
    message: 'Escolha uma das opções acima para avaliar o que garante a travessia segura.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: true,
    title: 'Harmonia nas junções',
    message: 'Resolver cada fração isoladamente é muito eficaz, mas a solução global só existe quando as saídas de uma parte se conectam com precisão às entradas da outra.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Observe o ponto de contato',
    message: 'Pense no que aconteceria com um viajante ao chegar ao meio do caminho se as extremidades das duas pontes estiverem em patamares diferentes.'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Planejamento da integração',
    message: 'As soluções não se conectam sozinhas por acaso. O que precisa ser alinhado antes para que duas partes independentes operem em conjunto?'
  };
}
return {
  isCorrect: false,
  title: 'Reflita sobre a união',
  message: 'Avalie se ter duas partes bem-feitas é suficiente quando o objetivo depende da passagem contínua entre elas.'
};
}
    },
    {
      stepId: "step-2-ajustando-a-fronteira",
      stepType: "svg_interactive",
      title: "Ajustando a Fronteira",
      hook: "Quando dois subproblemas são resolvidos separadamente, eles precisam concordar no formato exato da informação que trocam entre si.",
      instruction: "Mova o seletor de saída do Bloco A até encontrar o formato que encaixa perfeitamente no receptáculo do Bloco B.",
      initialState: {"slider_value": 1, "handleX": 80},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

const stops = { 1: 80, 2: 190, 3: 300 };
let currentVal = state.slider_value || 1;
let currentX = typeof state.handleX === 'number' ? state.handleX : stops[currentVal];

function getProngPath(val) {
  if (val === 1) {
    return 'M 155 72 A 23 23 0 0 1 155 118 Z';
  } else if (val === 2) {
    return 'M 155 68 L 185 95 L 155 122 Z';
  } else {
    return 'M 155 67 L 177 67 L 177 79 L 155 79 L 155 89 L 177 89 L 177 101 L 155 101 L 155 111 L 177 111 L 177 123 L 155 123 Z';
  }
}

svg.innerHTML = `
  <defs>
    <marker id="arrow-b2" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>

  <!-- Linha guia central -->
  <line x1="155" y1="95" x2="225" y2="95" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4,4"/>
  <line x1="184" y1="42" x2="214" y2="42" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrow-b2)"/>

  <!-- Bloco A -->
  <g id="block-a">
    <rect x="45" y="45" width="110" height="100" rx="8" fill="#f8fafc" stroke="#2563eb" stroke-width="2.5"/>
    <text x="100" y="95" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">A</text>
    <path id="prong-shape" d="${getProngPath(currentVal)}" fill="#2563eb" stroke="#2563eb" stroke-width="2" stroke-linejoin="round"/>
  </g>

  <!-- Bloco B com receptáculo estriado -->
  <g id="block-b">
    <path d="M 225 45 L 335 45 Q 343 45 343 53 L 343 137 Q 343 145 335 145 L 225 145 L 225 123 L 247 123 L 247 111 L 225 111 L 225 101 L 247 101 L 247 89 L 225 89 L 225 79 L 247 79 L 247 67 L 225 67 Z" fill="#f8fafc" stroke="#64748b" stroke-width="2.5" stroke-linejoin="round"/>
    <text x="292" y="95" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">B</text>
  </g>

  <!-- Trilho do Slider -->
  <line x1="80" y1="205" x2="300" y2="205" stroke="#cbd5e1" stroke-width="6" stroke-linecap="round"/>
  
  <!-- Pontos de parada clicáveis -->
  <g class="slider-stop" data-val="1" style="cursor:pointer;">
    <circle cx="80" cy="205" r="24" fill="transparent"/>
    <circle cx="80" cy="205" r="6" fill="#94a3b8"/>
    <text x="80" y="238" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#64748b" text-anchor="middle" dominant-baseline="central">1</text>
  </g>
  <g class="slider-stop" data-val="2" style="cursor:pointer;">
    <circle cx="190" cy="205" r="24" fill="transparent"/>
    <circle cx="190" cy="205" r="6" fill="#94a3b8"/>
    <text x="190" y="238" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#64748b" text-anchor="middle" dominant-baseline="central">2</text>
  </g>
  <g class="slider-stop" data-val="3" style="cursor:pointer;">
    <circle cx="300" cy="205" r="24" fill="transparent"/>
    <circle cx="300" cy="205" r="6" fill="#94a3b8"/>
    <text x="300" y="238" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#64748b" text-anchor="middle" dominant-baseline="central">3</text>
  </g>

  <!-- Alça interativa -->
  <g id="slider-handle" transform="translate(${currentX}, 205)" style="cursor:grab;">
    <circle cx="0" cy="0" r="28" fill="transparent"/>
    <circle cx="0" cy="0" r="24" fill="#2563eb" opacity="0.18"/>
    <circle cx="0" cy="0" r="18" fill="#2563eb" stroke="#ffffff" stroke-width="2.5"/>
  </g>
`;

containerEl.appendChild(svg);

const handleEl = svg.querySelector('#slider-handle');
const prongEl = svg.querySelector('#prong-shape');

function updateVisuals(x, val, animate) {
  if (animate) {
    handleEl.style.transition = 'transform 0.18s ease';
  } else {
    handleEl.style.transition = 'none';
  }
  handleEl.setAttribute('transform', 'translate(' + x + ', 205)');
  prongEl.setAttribute('d', getProngPath(val));
}

let isDragging = false;
let lastTickVal = currentVal;

function getSvgX(e) {
  const rect = svg.getBoundingClientRect();
  const clientX = e.touches && e.touches.length > 0 ? e.touches[0].clientX : e.clientX;
  return ((clientX - rect.left) / rect.width) * 380;
}

function getNearestVal(x) {
  if (x < 135) return 1;
  if (x < 245) return 2;
  return 3;
}

handleEl.addEventListener('pointerdown', (e) => {
  isDragging = true;
  handleEl.setPointerCapture(e.pointerId);
  helpers.playSound('grab');
});

svg.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  const rawX = getSvgX(e);
  const clampedX = Math.max(80, Math.min(300, rawX));
  const nearestVal = getNearestVal(clampedX);
  if (nearestVal !== lastTickVal) {
    helpers.playSound('tick');
    lastTickVal = nearestVal;
  }
  currentX = clampedX;
  currentVal = nearestVal;
  updateVisuals(currentX, currentVal, false);
});

function endDrag() {
  if (!isDragging) return;
  isDragging = false;
  const snappedX = stops[currentVal];
  currentX = snappedX;
  helpers.playSound('snap');
  updateVisuals(snappedX, currentVal, true);
  state.slider_value = currentVal;
  state.handleX = snappedX;
  onInteract(Object.assign({}, state, { slider_value: currentVal, handleX: snappedX }));
}

svg.addEventListener('pointerup', endDrag);
svg.addEventListener('pointercancel', endDrag);

svg.querySelectorAll('.slider-stop').forEach(stopEl => {
  stopEl.addEventListener('click', () => {
    const val = parseInt(stopEl.getAttribute('data-val'), 10);
    currentVal = val;
    currentX = stops[val];
    lastTickVal = val;
    helpers.playSound('click');
    updateVisuals(currentX, currentVal, true);
    state.slider_value = currentVal;
    state.handleX = currentX;
    onInteract(Object.assign({}, state, { slider_value: currentVal, handleX: currentX }));
  });
});
},
      validate: function(state) {
const val = state && state.slider_value ? Number(state.slider_value) : 1;
const hx = state && typeof state.handleX === 'number' ? state.handleX : 80;
if (val === 3 || Math.abs(hx - 300) <= 25) {
  return {
    isCorrect: true,
    title: 'Contrato respeitado',
    message: 'Você garantiu a compatibilidade entre as partes. Na recomposição, essa superfície de contato compartilhada assegura que o resultado de uma etapa sirva de matéria-prima para a próxima.'
  };
}
return {
  isCorrect: false,
  title: 'Incompatibilidade de formato',
  message: 'Compare o contorno da extremidade gerada pelo Bloco A com a cavidade de entrada do Bloco B. Os formatos geométricos coincidem?'
};
}
    },
    {
      stepId: "step-3-o-poder-da-recomposicao",
      stepType: "conceptual_screen",
      title: "O Ciclo Completo da Resolução",
      hook: "Fatiar um problema complexo é apenas a primeira metade da jornada. A verdadeira conquista ocorre ao reunir as respostas.",
      instruction: "Analise o diagrama conceitual que resume o caminho da decomposição à recomposição e clique em Continuar para o próximo desafio.",
      initialState: {"viewed": true},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.marginBottom = '16px';

svg.innerHTML = `
  <defs>
    <marker id="arrow-b3" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>

  <!-- Contêiner 1: Decomposição -->
  <rect x="10" y="25" width="104" height="185" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
  <circle cx="62" cy="52" r="16" fill="#e2e8f0"/>
  <text x="62" y="52" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#1e293b" text-anchor="middle" dominant-baseline="central">1</text>
  <!-- Bloco inteiro dividindo-se -->
  <rect x="28" y="82" width="68" height="26" rx="4" fill="#94a3b8"/>
  <line x1="62" y1="114" x2="62" y2="134" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrow-b3)"/>
  <rect x="24" y="144" width="22" height="22" rx="4" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
  <rect x="51" y="144" width="22" height="22" rx="4" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
  <rect x="78" y="144" width="22" height="22" rx="4" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>

  <!-- Seta 1 -> 2 -->
  <line x1="118" y1="118" x2="134" y2="118" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrow-b3)"/>

  <!-- Contêiner 2: Resolução Autônoma -->
  <rect x="138" y="25" width="104" height="185" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
  <circle cx="190" cy="52" r="16" fill="#e2e8f0"/>
  <text x="190" y="52" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#1e293b" text-anchor="middle" dominant-baseline="central">2</text>
  <!-- 3 Módulos resolvidos isoladamente -->
  <rect x="154" y="85" width="26" height="26" rx="5" fill="#2563eb" opacity="0.85"/>
  <rect x="200" y="85" width="26" height="26" rx="5" fill="#2563eb" opacity="0.85"/>
  <rect x="177" y="135" width="26" height="26" rx="5" fill="#2563eb" opacity="0.85"/>
  <circle cx="167" cy="98" r="5" fill="#ffffff"/>
  <circle cx="213" cy="98" r="5" fill="#ffffff"/>
  <circle cx="190" cy="148" r="5" fill="#ffffff"/>

  <!-- Seta 2 -> 3 -->
  <line x1="246" y1="118" x2="262" y2="118" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrow-b3)"/>

  <!-- Contêiner 3: Recomposição -->
  <rect x="266" y="25" width="104" height="185" rx="10" fill="#f8fafc" stroke="#2563eb" stroke-width="2.5"/>
  <circle cx="318" cy="52" r="16" fill="#2563eb"/>
  <text x="318" y="52" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">3</text>
  <!-- 3 Módulos perfeitamente encaixados -->
  <rect x="280" y="110" width="24" height="32" rx="3" fill="#2563eb"/>
  <rect x="306" y="110" width="24" height="32" rx="3" fill="#2563eb"/>
  <rect x="332" y="110" width="24" height="32" rx="3" fill="#2563eb"/>
  <line x1="288" y1="126" x2="348" y2="126" stroke="#ffffff" stroke-width="2.5"/>
`;

containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.innerHTML = '<strong>1. Decomposição:</strong> dividir em partes menores.<br><strong>2. Resolução:</strong> solucionar cada fração com foco.<br><strong>3. Recomposição:</strong> integrar as interfaces em um todo coerente.';
containerEl.appendChild(quoteEl);
},
      validate: function(state) {
return {
  isCorrect: true,
  title: 'Conceito assimilado',
  message: 'Continue explorando os próximos passos.'
};
}
    },
    {
      stepId: "step-4-coerencia-global",
      stepType: "multiple_choice",
      title: "Coerência Global",
      hook: "Duas pessoas resolveram seus subproblemas com perfeição técnica individual. Mesmo assim, ao juntar as partes, o sistema travou.",
      instruction: "Considere o cenário e aponte o motivo mais provável para a falha durante a união dos módulos.",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.marginBottom = '16px';

svg.innerHTML = `
  <defs>
    <marker id="arrow-b4" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>

  <!-- Módulo A (24h) -->
  <rect x="12" y="45" width="136" height="125" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
  <text x="80" y="75" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">A (24h)</text>
  <rect x="26" y="100" width="108" height="46" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
  <text x="80" y="123" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">14:00</text>

  <!-- Conexão Central com Conflito -->
  <line x1="148" y1="123" x2="170" y2="123" stroke="#2563eb" stroke-width="3" marker-end="url(#arrow-b4)"/>
  <line x1="210" y1="123" x2="232" y2="123" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="4,4"/>
  <circle cx="190" cy="123" r="18" fill="#ef4444"/>
  <text x="190" y="123" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">!</text>

  <!-- Módulo B (AM/PM) -->
  <rect x="232" y="45" width="136" height="125" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
  <text x="300" y="75" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">B (12h)</text>
  <rect x="244" y="100" width="112" height="46" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="2"/>
  <text x="300" y="123" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#475569" text-anchor="middle" dominant-baseline="central">02:00 PM</text>
`;

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'O problema original era impossível de resolver por meio de partes menores.' },
  { id: 'opt-2', text: 'Cada solução usou convenções internas diferentes, gerando um conflito de interpretação na entrega dos dados.' },
  { id: 'opt-3', text: 'Um dos lados falhou em sua lógica interna e precisa ser descartado por completo.' }
];

const grid = document.createElement('div');
grid.className = 'options-grid';
options.forEach(opt => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'option-card' + (state.selectedOption === opt.id ? ' selected' : '');
  btn.innerHTML = '<span class="option-indicator"></span><span class="option-text">' + opt.text + '</span>';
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
    title: 'Escolha uma opção',
    message: 'Selecione a alternativa que explica a falha na união dos módulos.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: true,
    title: 'Padrões combinados',
    message: 'Mesmo quando cada fração está matematicamente correta, a falta de uma convenção comum na interface inviabiliza a montagem da solução final.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Avalie o método',
    message: 'Se ambos os módulos funcionam individualmente, o erro está na ideia de dividir ou na forma como eles se comunicam?'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Examine os valores',
    message: 'Tanto 14:00 quanto 02:00 PM indicam o mesmo momento do dia. O erro é de cálculo interno ou de padrão de comunicação?'
  };
}
return {
  isCorrect: false,
  title: 'Conflito na fronteira',
  message: 'Pense no que acontece quando dois sistemas corretos utilizam padrões de medição diferentes ao se conectarem.'
};
}
    },
    {
      stepId: "step-5-orquestrando-a-solucao",
      stepType: "svg_interactive",
      title: "Orquestrando a Linha de Montagem",
      hook: "Com todos os módulos compatíveis, o toque final da recomposição é encadear as partes na ordem lógica de dependência.",
      instruction: "Organize os três blocos na esteira de forma que a entrada de cada processo receba o resultado produzido pelo anterior.",
      initialState: {"slot_1": null, "slot_2": null, "slot_3": null, "selectedPiece": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.marginBottom = '12px';
svg.style.userSelect = 'none';

const slotCoords = {
  1: { x: 20, y: 38 },
  2: { x: 145, y: 38 },
  3: { x: 270, y: 38 }
};

const homeCoords = {
  'C': { x: 20, y: 162 },
  'A': { x: 145, y: 162 },
  'B': { x: 270, y: 162 }
};

svg.innerHTML = `
  <defs>
    <marker id="arrow-b5" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>

  <!-- Esteira e Setas de Fluxo -->
  <line x1="114" y1="76" x2="141" y2="76" stroke="#2563eb" stroke-width="3" marker-end="url(#arrow-b5)"/>
  <line x1="239" y1="76" x2="266" y2="76" stroke="#2563eb" stroke-width="3" marker-end="url(#arrow-b5)"/>

  <!-- Slots da Esteira (1, 2, 3) -->
  <g class="slot-target" data-slot="1" style="cursor:pointer;">
    <rect x="20" y="38" width="90" height="76" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5,5"/>
    <text x="65" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700" fill="#94a3b8" text-anchor="middle" dominant-baseline="central">1º</text>
  </g>
  <g class="slot-target" data-slot="2" style="cursor:pointer;">
    <rect x="145" y="38" width="90" height="76" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5,5"/>
    <text x="190" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700" fill="#94a3b8" text-anchor="middle" dominant-baseline="central">2º</text>
  </g>
  <g class="slot-target" data-slot="3" style="cursor:pointer;">
    <rect x="270" y="38" width="90" height="76" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5,5"/>
    <text x="315" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700" fill="#94a3b8" text-anchor="middle" dominant-baseline="central">3º</text>
  </g>

  <!-- Linha divisória da bancada -->
  <line x1="20" y1="138" x2="360" y2="138" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4,4"/>

  <!-- Bases originais na bancada -->
  <rect x="20" y="162" width="90" height="76" rx="8" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
  <rect x="145" y="162" width="90" height="76" rx="8" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
  <rect x="270" y="162" width="90" height="76" rx="8" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Peça C -->
  <g id="piece-C" class="module-piece" data-id="C" style="cursor:pointer; transition: transform 0.22s ease;">
    <rect class="piece-bg" x="0" y="0" width="90" height="76" rx="8" fill="#2563eb" stroke="#ffffff" stroke-width="2"/>
    <text x="45" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">C</text>
  </g>

  <!-- Peça A -->
  <g id="piece-A" class="module-piece" data-id="A" style="cursor:pointer; transition: transform 0.22s ease;">
    <rect class="piece-bg" x="0" y="0" width="90" height="76" rx="8" fill="#2563eb" stroke="#ffffff" stroke-width="2"/>
    <text x="45" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">A</text>
  </g>

  <!-- Peça B -->
  <g id="piece-B" class="module-piece" data-id="B" style="cursor:pointer; transition: transform 0.22s ease;">
    <rect class="piece-bg" x="0" y="0" width="90" height="76" rx="8" fill="#2563eb" stroke="#ffffff" stroke-width="2"/>
    <text x="45" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">B</text>
  </g>
`;

containerEl.appendChild(svg);

const legendEl = document.createElement('div');
legendEl.className = 'statement-quote';
legendEl.innerHTML = 'Toque em um módulo para encaixá-lo ou movê-lo na esteira:<br><strong>[A]</strong> Captar Água Bruta &bull; <strong>[C]</strong> Filtrar Impurezas &bull; <strong>[B]</strong> Clorar e Distribuir';
containerEl.appendChild(legendEl);

function getPieceCoords(id) {
  if (state.slot_1 === id) return slotCoords[1];
  if (state.slot_2 === id) return slotCoords[2];
  if (state.slot_3 === id) return slotCoords[3];
  return homeCoords[id];
}

function getPieceSlot(id) {
  if (state.slot_1 === id) return 1;
  if (state.slot_2 === id) return 2;
  if (state.slot_3 === id) return 3;
  return null;
}

function syncPositions() {
  ['A', 'B', 'C'].forEach(id => {
    const el = svg.querySelector('#piece-' + id);
    const bg = el.querySelector('.piece-bg');
    const pos = getPieceCoords(id);
    el.setAttribute('transform', 'translate(' + pos.x + ', ' + pos.y + ')');
    if (state.selectedPiece === id) {
      bg.setAttribute('stroke', '#0f172a');
      bg.setAttribute('stroke-width', '3.5');
    } else {
      bg.setAttribute('stroke', '#ffffff');
      bg.setAttribute('stroke-width', '2');
    }
  });
}

syncPositions();

svg.querySelectorAll('.module-piece').forEach(pieceEl => {
  pieceEl.addEventListener('click', (e) => {
    e.stopPropagation();
    const id = pieceEl.getAttribute('data-id');
    const currentSlot = getPieceSlot(id);

    if (state.selectedPiece && state.selectedPiece !== id) {
      const otherId = state.selectedPiece;
      const otherSlot = getPieceSlot(otherId);
      if (currentSlot !== null && otherSlot !== null) {
        state['slot_' + currentSlot] = otherId;
        state['slot_' + otherSlot] = id;
      } else if (currentSlot !== null && otherSlot === null) {
        state['slot_' + currentSlot] = otherId;
      } else if (currentSlot === null && otherSlot !== null) {
        state['slot_' + otherSlot] = id;
      }
      state.selectedPiece = null;
      helpers.playSound('snap');
    } else if (currentSlot !== null) {
      state['slot_' + currentSlot] = null;
      state.selectedPiece = null;
      helpers.playSound('release');
    } else {
      if (!state.slot_1) {
        state.slot_1 = id;
        state.selectedPiece = null;
        helpers.playSound('snap');
      } else if (!state.slot_2) {
        state.slot_2 = id;
        state.selectedPiece = null;
        helpers.playSound('snap');
      } else if (!state.slot_3) {
        state.slot_3 = id;
        state.selectedPiece = null;
        helpers.playSound('snap');
      } else {
        state.selectedPiece = state.selectedPiece === id ? null : id;
        helpers.playSound('click');
      }
    }
    syncPositions();
    onInteract(Object.assign({}, state));
  });
});

svg.querySelectorAll('.slot-target').forEach(slotEl => {
  slotEl.addEventListener('click', () => {
    const slotNum = parseInt(slotEl.getAttribute('data-slot'), 10);
    const key = 'slot_' + slotNum;
    if (state.selectedPiece) {
      const prevSlot = getPieceSlot(state.selectedPiece);
      const occupant = state[key];
      if (prevSlot !== null) {
        state['slot_' + prevSlot] = occupant || null;
      }
      state[key] = state.selectedPiece;
      state.selectedPiece = null;
      helpers.playSound('snap');
      syncPositions();
      onInteract(Object.assign({}, state));
    } else if (state[key]) {
      state[key] = null;
      helpers.playSound('release');
      syncPositions();
      onInteract(Object.assign({}, state));
    }
  });
});
},
      validate: function(state) {
if (!state || !state.slot_1 || !state.slot_2 || !state.slot_3) {
  return {
    isCorrect: false,
    title: 'Complete a esteira',
    message: 'Posicione os três módulos (A, B e C) nos espaços 1º, 2º e 3º da esteira antes de verificar.'
  };
}
if (state.slot_1 === 'A' && state.slot_2 === 'C' && state.slot_3 === 'B') {
  return {
    isCorrect: true,
    title: 'Solução recomposta',
    message: 'Você reconstruiu a cadeia de ponta a ponta: primeiro captar, depois filtrar o material colhido e, por fim, purificar para entrega. O problema inicial foi completamente dominado.'
  };
}
const posA = state.slot_1 === 'A' ? 1 : (state.slot_2 === 'A' ? 2 : 3);
const posC = state.slot_1 === 'C' ? 1 : (state.slot_2 === 'C' ? 2 : 3);
const posB = state.slot_1 === 'B' ? 1 : (state.slot_2 === 'B' ? 2 : 3);
if (posC < posA || posB < posC) {
  return {
    isCorrect: false,
    title: 'Ordem das dependências',
    message: 'É possível purificar ou filtrar um elemento antes de tê-lo captado na fonte? Relembre o fluxo natural de transformação dos insumos.'
  };
}
return {
  isCorrect: false,
  title: 'Sequência lógica',
  message: 'Verifique o que cada etapa consome e o que ela produz para garantir que nenhuma etapa dependa de algo que ainda não foi executado.'
};
}
    }
  ]
};
