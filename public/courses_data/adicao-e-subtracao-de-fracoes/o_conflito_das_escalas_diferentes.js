/**
 * Módulo de Lição Interativa: O Dilema dos Pedaços Diferentes
 * Curso: adicao-e-subtracao-de-fracoes
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "adicao-e-subtracao-de-fracoes",
  lessonId: "o-conflito-das-escalas-diferentes",
  title: "O Dilema dos Pedaços Diferentes",
  description: "Descubra por que não podemos simplesmente juntar pedaços de tamanhos diferentes e entenda a confusão de tentar somar metade com um terço.",
  steps: [
    {
      stepId: "step-1-o-banquete-desigual",
      stepType: "conceptual_screen",
      title: "Duas fatias sobre a mesa",
      pedagogicalIntent: "Ativar a intuição visual de que tamanhos desiguais geram uma soma ambígua quando tentamos contar apenas o número de fatias.",
      hook: "Imagine que restou exatamente meia pizza de queijo é um terço de pizza de tomate.",
      instruction: "Observe o prato com as duas sobras e perceba como os dois pedaços contam histórias de cortes completamente diferentes.",
      fillBlankTarget: "",
      initialState: {"viewed":true},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '460px';
svg.style.display = 'block';
svg.style.margin = '0 auto';

svg.innerHTML = `
  <!-- Prato Esquerdo (1/2) -->
  <g transform="translate(105, 115)">
    <!-- Sombra do prato -->
    <circle cx="0" cy="6" r="76" fill="#cbd5e1" />
    <!-- Corpo do prato -->
    <circle cx="0" cy="0" r="76" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5" />
    <circle cx="0" cy="0" r="62" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="5,5" />
    
    <!-- Fatia 1/2 (180 graus: lado esquerdo) -->
    <path d="M 0,-60 A 60,60 0 0,0 0,60 Z" fill="#d97706" />
    <path d="M 0,-54 A 54,54 0 0,0 0,54 Z" fill="#fbbf24" stroke="#b45309" stroke-width="2" />
    <!-- Detalhes de queijo -->
    <circle cx="-24" cy="-22" r="6" fill="#f59e0b" />
    <circle cx="-34" cy="8" r="7" fill="#f59e0b" />
    <circle cx="-16" cy="28" r="5" fill="#f59e0b" />
    <circle cx="-18" cy="-2" r="4.5" fill="#d97706" opacity="0.5" />
  </g>

  <!-- Prato Direito (1/3) -->
  <g transform="translate(275, 115)">
    <!-- Sombra do prato -->
    <circle cx="0" cy="6" r="76" fill="#cbd5e1" />
    <!-- Corpo do prato -->
    <circle cx="0" cy="0" r="76" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5" />
    <circle cx="0" cy="0" r="62" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="5,5" />
    <!-- Linhas de referência de terços -->
    <line x1="0" y1="0" x2="0" y2="-62" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4,4" />
    <line x1="0" y1="0" x2="53.7" y2="31" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4,4" />
    <line x1="0" y1="0" x2="-53.7" y2="31" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4,4" />

    <!-- Fatia 1/3 (120 graus: de -90deg a +30deg) -->
    <path d="M 0,0 L 0,-60 A 60,60 0 0,1 51.96,30 Z" fill="#b91c1c" />
    <path d="M 0,0 L 0,-54 A 54,54 0 0,1 46.76,27 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2" />
    <!-- Rodelas de tomate -->
    <circle cx="20" cy="-18" r="6.5" fill="#dc2626" stroke="#fca5a5" stroke-width="1.5" />
    <circle cx="28" cy="8" r="6" fill="#dc2626" stroke="#fca5a5" stroke-width="1.5" />
    <circle cx="12" cy="2" r="5" fill="#dc2626" stroke="#fca5a5" stroke-width="1.5" />
  </g>

  <!-- Rótulos inferiores em pílulas editoriais -->
  <g transform="translate(105, 222)">
    <rect x="-68" y="-18" width="136" height="34" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="2" />
    <text x="0" y="0" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#1e40af" text-anchor="middle" dominant-baseline="central">1 fatia de 2</text>
  </g>
  <g transform="translate(275, 222)">
    <rect x="-68" y="-18" width="136" height="34" rx="10" fill="#fef2f2" stroke="#fca5a5" stroke-width="2" />
    <text x="0" y="0" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#991b1b" text-anchor="middle" dominant-baseline="central">1 fatia de 3</text>
  </g>
`;

containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.textContent = 'Embora tenhamos exatamente 2 fatias sobre a mesa, cada uma nasceu de um corte diferente: a metade é visivelmente mais larga do que o terço.';
containerEl.appendChild(quote);
},
      validate: function(state) {
return { isCorrect: true, title: 'Primeiro olhar atento', message: 'Você percebeu que temos dois pedaços, mas cada um veio de uma partilha diferente. Vamos ver o que acontece se tentarmos juntá-los.' };
}
    },
    {
      stepId: "step-2-o-mito-dos-dois-quintos",
      stepType: "multiple_choice",
      title: "A armadilha da soma direta",
      pedagogicalIntent: "Desconstruir frontalmente a armadilha intuitiva de somar números de cima com números de cima e números de baixo com números de baixo (1/2 + 1/3 = 2/5).",
      hook: "Temos 1 pedaço de uma pizza e 1 pedaço de outra. Será que isso dá 2 pedaços de um total de 5?",
      instruction: "Análise a ideia de dizer que 1/2 somado com 1/3 resulta em 2/5 e escolha a melhor constatação.",
      fillBlankTarget: "",
      initialState: {"selectedOption":null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '460px';
svg.style.display = 'block';
svg.style.margin = '0 auto 12px auto';

svg.innerHTML = `
  <!-- Rótulo e Barra de 1/2 (50% = 130px de 260px) -->
  <text x="42" y="62" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#1e293b" text-anchor="middle" dominant-baseline="central">1/2</text>
  <rect x="80" y="38" width="260" height="48" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <rect x="80" y="38" width="130" height="48" rx="8" fill="#2563eb" />
  <line x1="210" y1="38" x2="210" y2="86" stroke="#1e40af" stroke-width="2" />

  <!-- Rótulo e Barra de 2/5 (40% = 104px de 260px, cada quinto = 52px) -->
  <text x="42" y="152" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#1e293b" text-anchor="middle" dominant-baseline="central">2/5</text>
  <rect x="80" y="128" width="260" height="48" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <rect x="80" y="128" width="104" height="48" rx="8" fill="#64748b" />
  <!-- Divisórias de quintos (52px cada) -->
  <line x1="132" y1="128" x2="132" y2="176" stroke="#cbd5e1" stroke-width="2" />
  <line x1="184" y1="128" x2="184" y2="176" stroke="#475569" stroke-width="2" />
  <line x1="236" y1="128" x2="236" y2="176" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,4" />
  <line x1="288" y1="128" x2="288" y2="176" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,4" />

  <!-- Linha vertical de referência marcando a metade (x = 210) -->
  <line x1="210" y1="20" x2="210" y2="196" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="5,5" />
  <circle cx="210" cy="20" r="5" fill="#ef4444" />
  <circle cx="210" cy="196" r="5" fill="#ef4444" />
`;

containerEl.appendChild(svg);

const options = [
  {
    id: 'opt-1',
    text: 'Isso está errado, porque 2/5 é menor do que a própria metade que já tínhamos no início!'
  },
  {
    id: 'opt-2',
    text: 'Isso está certo, pois somamos 1 com 1 em cima e 2 com 3 embaixo perfeitamente.'
  },
  {
    id: 'opt-3',
    text: 'Isso só daria certo se a pizza de tomate fosse maior do que a de queijo.'
  }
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
    title: 'Olhar cirúrgico',
    message: 'Exatamente! Como poderíamos começar com meia pizza inteira, acrescentar mais um pedaço e terminar com menos do que a metade inicial? Somar em cima e embaixo cria um absurdo no prato.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Pense no prato real',
    message: 'Se você já tinha meia pizza inteira e comeu mais um terço, o total de comida aumentou ou diminuiu? Duas fatias de uma pizza cortada em cinco representam menos da metade.'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Considere o mesmo tamanho',
    message: 'As frações estão comparando pizzas de mesmo tamanho total. O problema não é a forma da pizza, mas tentar misturar fatias de medidas incompatíveis.'
  };
}
return {
  isCorrect: false,
  title: 'Verifique o total',
  message: 'Compare a barra de metade com a barra de dois quintos. Juntar comida nunca pode resultar em uma quantidade menor do que o pedaço que você já segurava.'
};
}
    },
    {
      stepId: "step-3-tentativa-de-encaixe",
      stepType: "svg_interactive",
      title: "Juntando na mesma bandeja",
      pedagogicalIntent: "Vivenciar sensorialmente a impossibilidade de medir o total reunido usando apenas a escala de metades ou a escala de terços.",
      hook: "Quando colocamos a metade e o terço lado a lado na mesma forma, quanto da forma eles cobrem juntos?",
      instruction: "Arraste a fatia de um terço até encostá-la na metade para ver o espaço que as duas ocupam juntas.",
      fillBlankTarget: "",
      initialState: {"pieceX":270,"pieceY":130,"isSnappedToTray":false},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '460px';
svg.style.display = 'block';
svg.style.margin = '0 auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

const trayX = 125;
const trayY = 130;
const radius = 84;

svg.innerHTML = `
  <!-- Bandeja Circular Central -->
  <g id="tray-group" transform="translate(${trayX}, ${trayY})">
    <circle cx="0" cy="5" r="${radius + 8}" fill="#cbd5e1" />
    <circle cx="0" cy="0" r="${radius + 8}" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5" />
    <circle cx="0" cy="0" r="${radius}" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5,5" />
    
    <!-- Guia sutil de encaixe à direita -->
    <line x1="0" y1="0" x2="0" y2="-${radius}" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4,4" />
    <line x1="0" y1="0" x2="0" y2="${radius}" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4,4" />

    <!-- Metade Esquerda Fixa (1/2 em Azul #2563eb) -->
    <path d="M 0,-${radius} A ${radius},${radius} 0 0,0 0,${radius} Z" fill="#2563eb" stroke="#1e40af" stroke-width="2" />
    <text x="-42" y="0" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">1/2</text>
  </g>

  <!-- Trilho pontilhado indicando movimento -->
  <line id="guide-rail" x1="165" y1="112" x2="300" y2="112" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5,5" />

  <!-- Fatia de 1/3 Arrastável (120 graus: de -90deg a +30deg) -->
  <g id="draggable-slice" style="cursor: grab;">
    <!-- Fatia de 1/3: vértice em (0,0), arco de (0,-84) até (72.75, 42) -->
    <path id="slice-path" d="M 0,0 L 0,-84 A 84,84 0 0,1 72.75,42 Z" fill="#f97316" stroke="#c2410c" stroke-width="2" />
    <text x="36" y="-34" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">1/3</text>
    
    <!-- Alça Tátil no Baricentro da Fatia (cx=38, cy=-14) -->
    <g transform="translate(38, -14)">
      <circle cx="0" cy="0" r="28" fill="transparent" />
      <circle cx="0" cy="0" r="22" fill="#2563eb" opacity="0.18" />
      <circle cx="0" cy="0" r="16" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
      <!-- Ícone de setas horizontais de arrasto dentro da alça -->
      <path d="M -6,0 L 6,0 M -3,-3 L -6,0 L -3,3 M 3,-3 L 6,0 L 3,3" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />
    </g>
  </g>
`;

containerEl.appendChild(svg);

const sliceGroup = svg.querySelector('#draggable-slice');

function updateVisuals() {
  const x = typeof state.pieceX === 'number' ? state.pieceX : 270;
  const y = typeof state.pieceY === 'number' ? state.pieceY : 130;
  sliceGroup.setAttribute('transform', `translate(${x}, ${y})`);
}

updateVisuals();

let isDragging = false;
let startPointerX = 0;
let startPointerY = 0;
let startPieceX = 0;
let startPieceY = 0;
let lastTickX = 0;

function getSVGCoords(e) {
  const rect = svg.getBoundingClientRect();
  const scaleX = 380 / rect.width;
  const scaleY = 260 / rect.height;
  return {
    x: (e.clientX - rect.left) * scaleX,
    y: (e.clientY - rect.top) * scaleY
  };
}

sliceGroup.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  isDragging = true;
  sliceGroup.setPointerCapture(e.pointerId);
  sliceGroup.style.cursor = 'grabbing';
  helpers.playSound('grab');
  const pt = getSVGCoords(e);
  startPointerX = pt.x;
  startPointerY = pt.y;
  startPieceX = typeof state.pieceX === 'number' ? state.pieceX : 270;
  startPieceY = typeof state.pieceY === 'number' ? state.pieceY : 130;
  lastTickX = startPieceX;
});

sliceGroup.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  e.preventDefault();
  const pt = getSVGCoords(e);
  const dx = pt.x - startPointerX;
  const dy = pt.y - startPointerY;

  let newX = Math.max(115, Math.min(285, startPieceX + dx));
  let newY = Math.max(95, Math.min(165, startPieceY + dy));

  const distToTray = Math.hypot(newX - trayX, newY - trayY);
  if (distToTray <= 32) {
    if (!state.isSnappedToTray) {
      helpers.playSound('snap');
    }
    newX = trayX;
    newY = trayY;
    state.isSnappedToTray = true;
  } else {
    state.isSnappedToTray = false;
    if (Math.abs(newX - lastTickX) >= 18) {
      helpers.playSound('tick');
      lastTickX = newX;
    }
  }

  state.pieceX = Math.round(newX);
  state.pieceY = Math.round(newY);
  updateVisuals();
  onInteract(Object.assign({}, state));
});

function endDrag(e) {
  if (!isDragging) return;
  isDragging = false;
  sliceGroup.style.cursor = 'grab';
  if (!state.isSnappedToTray) {
    helpers.playSound('release');
  }
  onInteract(Object.assign({}, state));
}

sliceGroup.addEventListener('pointerup', endDrag);
sliceGroup.addEventListener('pointercancel', endDrag);

// Também permite clicar na bandeja para mover suavemente em telas pequenas
const trayGroup = svg.querySelector('#tray-group');
trayGroup.style.cursor = 'pointer';
trayGroup.addEventListener('click', () => {
  if (!state.isSnappedToTray) {
    helpers.playSound('snap');
    state.pieceX = trayX;
    state.pieceY = trayY;
    state.isSnappedToTray = true;
    updateVisuals();
    onInteract(Object.assign({}, state));
  }
});
},
      validate: function(state) {
const isSnapped = Boolean(state && (state.isSnappedToTray || (typeof state.pieceX === 'number' && Math.abs(state.pieceX - 125) <= 28)));
if (isSnapped) {
  return {
    isCorrect: true,
    title: 'Pedaços reunidos',
    message: 'As duas fatias cobrem quase a forma inteira, restando apenas um pequeno vão vazio. Mas como podemos dar um nome exato a esse total se uma fatia é larga e a outra é média?'
  };
}
return {
  isCorrect: false,
  title: 'Posicione a fatia',
  message: 'Arraste a fatia laranja até o interior da forma para juntá-la diretamente com a fatia azul.'
};
}
    },
    {
      stepId: "step-4-o-papel-do-denominador",
      stepType: "true_false",
      title: "O segredo do número de baixo",
      pedagogicalIntent: "Compreender que o número de baixo de uma fração define a régua ou padrão de medida e que não faz sentido contar itens medidos por réguas diferentes sem alinhá-los.",
      hook: "Na Lição 1, vimos que só podemos somar direto quando os números de baixo são rigorosamente iguais.",
      instruction: "Avalie a afirmação abaixo levando em conta o que o número de baixo representa na vida real.",
      fillBlankTarget: "",
      initialState: {"selectedOption":null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 200');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '460px';
svg.style.display = 'block';
svg.style.margin = '0 auto 12px auto';

svg.innerHTML = `
  <!-- Fita Métrica / Régua de Medida no Topo -->
  <rect x="40" y="14" width="300" height="24" rx="5" fill="#fef3c7" stroke="#f59e0b" stroke-width="2" />
  <line x1="90" y1="14" x2="90" y2="26" stroke="#d97706" stroke-width="2" />
  <line x1="140" y1="14" x2="140" y2="30" stroke="#d97706" stroke-width="2" />
  <line x1="190" y1="14" x2="190" y2="26" stroke="#d97706" stroke-width="2" />
  <line x1="240" y1="14" x2="240" y2="30" stroke="#d97706" stroke-width="2" />
  <line x1="290" y1="14" x2="290" y2="26" stroke="#d97706" stroke-width="2" />

  <!-- Bloco 1: Escala 2 (Metades = 150px cada) -->
  <g transform="translate(40, 56)">
    <rect x="0" y="4" width="300" height="46" rx="8" fill="#0f172a" opacity="0.12" />
    <rect x="0" y="0" width="300" height="46" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="2" />
    <rect x="0" y="0" width="150" height="46" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2" />
    <line x1="150" y1="0" x2="150" y2="46" stroke="#1e40af" stroke-width="2.5" />
    <text x="75" y="23" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#1e40af" text-anchor="middle" dominant-baseline="central">Escala 2</text>
    <text x="225" y="23" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#64748b" text-anchor="middle" dominant-baseline="central">1/2</text>
  </g>

  <!-- Bloco 2: Escala 3 (Terços = 100px cada) -->
  <g transform="translate(40, 124)">
    <rect x="0" y="4" width="300" height="46" rx="8" fill="#0f172a" opacity="0.12" />
    <rect x="0" y="0" width="300" height="46" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="2" />
    <rect x="0" y="0" width="100" height="46" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="2" />
    <line x1="100" y1="0" x2="100" y2="46" stroke="#c2410c" stroke-width="2.5" />
    <line x1="200" y1="0" x2="200" y2="46" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,4" />
    <text x="50" y="23" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#9a3412" text-anchor="middle" dominant-baseline="central">Escala 3</text>
    <text x="150" y="23" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#64748b" text-anchor="middle" dominant-baseline="central">1/3</text>
    <text x="250" y="23" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#64748b" text-anchor="middle" dominant-baseline="central">1/3</text>
  </g>

  <!-- Conector de Desalinhamento -->
  <line x1="190" y1="102" x2="140" y2="124" stroke="#ef4444" stroke-width="2" stroke-dasharray="3,3" />
`;

containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.textContent = '"O número de baixo indica o tamanho da fatia; por isso, não podemos somar diretamente quantidades de fatias quando elas têm tamanhos diferentes."';
containerEl.appendChild(quoteEl);

const rowEl = document.createElement('div');
rowEl.className = 'tf-options-row';

const tfOptions = [
  { id: 'opt-1', label: 'Verdadeiro' },
  { id: 'opt-2', label: 'Falso' }
];

tfOptions.forEach(opt => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.setAttribute('data-opt-id', opt.id);
  btn.className = 'tf-card option-card' + (state.selectedOption === opt.id ? ' selected' : '');
  btn.innerHTML = '<span class="option-text">' + opt.label + '</span>';
  btn.addEventListener('click', () => {
    helpers.playSound('click');
    state.selectedOption = opt.id;
    onInteract(Object.assign({}, state, { selectedOption: opt.id }));
    rowEl.querySelectorAll('.tf-card').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
  });
  rowEl.appendChild(btn);
});

containerEl.appendChild(rowEl);
},
      validate: function(state) {
if (!state || !state.selectedOption) {
  return {
    isCorrect: false,
    title: 'Selecione uma opção',
    message: 'Escolha entre Verdadeiro ou Falso para avaliar a afirmação.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: true,
    title: 'Conexão perfeita',
    message: 'O número de baixo diz em quantos pedaços iguais o inteiro foi fatiado. Se os pedaços têm tamanhos distintos, contar simplesmente 1 pedaço mais 1 pedaço é como misturar moedas de 1 real com notas de 10 reais e dizer que temos apenas duas notas.'
  };
}
return {
  isCorrect: false,
  title: 'Pense no nome da fatia',
  message: 'Lembre-se: terço e metade são nomes de tamanhos. Se você junta uma moeda com uma barra de ouro, você tem duas coisas, mas não duas moedas nem duas barras. O número de baixo dá o nome e a medida da fatia.'
};
}
    },
    {
      stepId: "step-5-reconhecendo-o-conflito",
      stepType: "categorize_buckets",
      title: "Separando contas fáceis de dilemas",
      pedagogicalIntent: "Diferenciar intuitivamente operações imediatas (mesmo tamanho de fatia) de operações que entram em conflito de tamanho e exigem novo ajuste.",
      hook: "Algumas somas de frações são imediatas como na Lição 1, enquanto outras entram no mesmo conflito da metade com o terço.",
      instruction: "Classifique cada expressão na categoria correta de acordo com os tamanhos das fatias envolvidas.",
      fillBlankTarget: "",
      initialState: {"pool":["1/4 + 2/4","1/5 + 1/2","2/7 + 3/7","1/3 + 1/4"],"buckets":{"balde-iguais":[],"balde-diferentes":[]},"selectedItem":null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';

if (!Array.isArray(state.pool)) {
  state.pool = ['1/4 + 2/4', '1/5 + 1/2', '2/7 + 3/7', '1/3 + 1/4'];
}
if (!state.buckets) {
  state.buckets = { 'balde-iguais': [], 'balde-diferentes': [] };
}

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 90');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '460px';
svg.style.display = 'block';
svg.style.margin = '0 auto 8px auto';

svg.innerHTML = `
  <!-- Ícone Esquerdo: Fatias Iguais -->
  <g transform="translate(95, 45)">
    <rect x="-75" y="-32" width="150" height="64" rx="12" fill="#f0fdf4" stroke="#10b981" stroke-width="2" />
    <rect x="-50" y="-14" width="42" height="28" rx="5" fill="#10b981" />
    <rect x="8" y="-14" width="42" height="28" rx="5" fill="#10b981" />
  </g>
  <!-- Ícone Direito: Fatias Diferentes -->
  <g transform="translate(285, 45)">
    <rect x="-75" y="-32" width="150" height="64" rx="12" fill="#fffbeb" stroke="#f59e0b" stroke-width="2" />
    <rect x="-54" y="-18" width="56" height="36" rx="6" fill="#f59e0b" />
    <rect x="16" y="-10" width="30" height="20" rx="4" fill="#d97706" />
  </g>
`;
containerEl.appendChild(svg);

const board = document.createElement('div');
board.className = 'buckets-board';
containerEl.appendChild(board);

function renderBucketsUI() {
  board.innerHTML = '';

  const poolEl = document.createElement('div');
  poolEl.className = 'buckets-pool';
  poolEl.style.minHeight = '64px';
  poolEl.style.display = 'flex';
  poolEl.style.flexWrap = 'wrap';
  poolEl.style.gap = '10px';
  poolEl.style.justifyContent = 'center';
  poolEl.style.padding = '12px';
  poolEl.style.marginBottom = '16px';
  poolEl.style.border = '2px dashed #cbd5e1';
  poolEl.style.borderRadius = '12px';
  poolEl.style.background = '#f8fafc';

  if (state.pool.length === 0) {
    const emptyHint = document.createElement('span');
    emptyHint.style.color = '#64748b';
    emptyHint.style.fontSize = '15px';
    emptyHint.style.fontWeight = '600';
    emptyHint.textContent = 'Todas as expressões foram classificadas. Toque em uma expressão nos baldes se quiser movê-la.';
    poolEl.appendChild(emptyHint);
  }

  state.pool.forEach(itemText => {
    const itemBtn = document.createElement('button');
    itemBtn.type = 'button';
    itemBtn.className = 'bucket-item' + (state.selectedItem === itemText ? ' selected' : '');
    itemBtn.textContent = itemText;
    itemBtn.style.minHeight = '48px';
    itemBtn.style.padding = '8px 16px';
    itemBtn.style.fontSize = '17px';
    itemBtn.style.fontWeight = '700';
    itemBtn.style.borderRadius = '10px';
    itemBtn.style.border = state.selectedItem === itemText ? '2px solid #2563eb' : '2px solid #cbd5e1';
    itemBtn.style.background = state.selectedItem === itemText ? '#eff6ff' : '#ffffff';
    itemBtn.style.color = '#0f172a';
    itemBtn.style.cursor = 'pointer';

    itemBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      helpers.playSound('grab');
      state.selectedItem = state.selectedItem === itemText ? null : itemText;
      onInteract(Object.assign({}, state));
      renderBucketsUI();
    });
    poolEl.appendChild(itemBtn);
  });

  board.appendChild(poolEl);

  const gridEl = document.createElement('div');
  gridEl.className = 'buckets-grid';
  gridEl.style.display = 'grid';
  gridEl.style.gridTemplateColumns = '1fr 1fr';
  gridEl.style.gap = '12px';

  const bucketDefs = [
    { id: 'balde-iguais', title: 'Mesmo tamanho de fatia (fácil somar)' },
    { id: 'balde-diferentes', title: 'Tamanhos diferentes (conflito de escala)' }
  ];

  bucketDefs.forEach(def => {
    const col = document.createElement('div');
    col.className = 'bucket-col';
    col.style.display = 'flex';
    col.style.flexDirection = 'column';
    col.style.border = state.selectedItem ? '2px dashed #2563eb' : '2px solid #e2e8f0';
    col.style.borderRadius = '12px';
    col.style.background = '#ffffff';
    col.style.overflow = 'hidden';
    col.style.cursor = state.selectedItem ? 'pointer' : 'default';

    const header = document.createElement('div');
    header.className = 'bucket-header';
    header.textContent = def.title;
    header.style.padding = '10px 8px';
    header.style.background = '#f1f5f9';
    header.style.fontWeight = '700';
    header.style.fontSize = '14px';
    header.style.textAlign = 'center';
    header.style.color = '#1e293b';
    header.style.borderBottom = '1px solid #e2e8f0';
    col.appendChild(header);

    const zone = document.createElement('div');
    zone.className = 'bucket-zone';
    zone.setAttribute('data-bucket-id', def.id);
    zone.style.minHeight = '120px';
    zone.style.padding = '10px';
    zone.style.display = 'flex';
    zone.style.flexDirection = 'column';
    zone.style.gap = '8px';
    zone.style.alignItems = 'center';
    zone.style.justifyContent = 'flex-start';

    const allocated = state.buckets[def.id] || [];
    allocated.forEach(itemText => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'bucket-item';
      chip.textContent = itemText;
      chip.style.minHeight = '44px';
      chip.style.width = '100%';
      chip.style.padding = '6px 10px';
      chip.style.fontSize = '16px';
      chip.style.fontWeight = '700';
      chip.style.borderRadius = '8px';
      chip.style.border = '2px solid #2563eb';
      chip.style.background = '#eff6ff';
      chip.style.color = '#1e40af';
      chip.style.cursor = 'pointer';

      chip.addEventListener('click', (e) => {
        e.stopPropagation();
        helpers.playSound('release');
        state.buckets[def.id] = state.buckets[def.id].filter(x => x !== itemText);
        if (!state.pool.includes(itemText)) {
          state.pool.push(itemText);
        }
        onInteract(Object.assign({}, state));
        renderBucketsUI();
      });
      zone.appendChild(chip);
    });

    if (allocated.length === 0) {
      const placeholder = document.createElement('span');
      placeholder.style.color = '#94a3b8';
      placeholder.style.fontSize = '13px';
      placeholder.style.marginTop = '28px';
      placeholder.style.textAlign = 'center';
      placeholder.textContent = state.selectedItem ? 'Toque aqui para colocar' : 'Balde vazio';
      zone.appendChild(placeholder);
    }

    col.addEventListener('click', () => {
      if (state.selectedItem) {
        const item = state.selectedItem;
        state.pool = state.pool.filter(x => x !== item);
        if (!state.buckets[def.id].includes(item)) {
          state.buckets[def.id].push(item);
        }
        state.selectedItem = null;
        helpers.playSound('snap');
        onInteract(Object.assign({}, state));
        renderBucketsUI();
      }
    });

    col.appendChild(zone);
    gridEl.appendChild(col);
  });

  board.appendChild(gridEl);
}

renderBucketsUI();
},
      validate: function(state) {
if (!state || !state.buckets) {
  return {
    isCorrect: false,
    title: 'Classifique as expressões',
    message: 'Toque em cada expressão e coloque-a no balde correspondente.'
  };
}
const bIguais = state.buckets['balde-iguais'] || [];
const bDif = state.buckets['balde-diferentes'] || [];

if (bIguais.length + bDif.length < 4) {
  return {
    isCorrect: false,
    title: 'Classificação incompleta',
    message: 'Coloque todas as quatro expressões nos baldes antes de verificar sua resposta.'
  };
}

if (bIguais.includes('1/5 + 1/2')) {
  return {
    isCorrect: false,
    title: 'Observe os denominadores',
    message: 'Em 1/5 e 1/2, os números de baixo são 5 e 2. Isso significa que uma fatia veio de uma divisão em 5 partes e a outra de uma divisão em 2. Elas têm o mesmo tamanho?'
  };
}

if (bIguais.includes('1/3 + 1/4')) {
  return {
    isCorrect: false,
    title: 'Verifique a partilha',
    message: 'Fatias de terços e fatias de quartos vêm de cortes diferentes. Elas pertencem ao grupo de tamanhos diferentes.'
  };
}

const isCorrect =
  bIguais.length === 2 &&
  bDif.length === 2 &&
  bIguais.includes('1/4 + 2/4') &&
  bIguais.includes('2/7 + 3/7') &&
  bDif.includes('1/5 + 1/2') &&
  bDif.includes('1/3 + 1/4');

if (isCorrect) {
  return {
    isCorrect: true,
    title: 'Diagnóstico certeiro',
    message: 'Você identificou imediatamente a raiz da questão: quando o número de baixo é idêntico, apenas juntamos as fatias; quando é diferente, temos tamanhos desiguais que não podem ser somados sem uma estratégia nova.'
  };
}

return {
  isCorrect: false,
  title: 'Olhe para a base',
  message: 'Verifique sempre se os números inferiores são iguais ou diferentes antes de classificar.'
};
}
    },
    {
      stepId: "step-6-o-caminho-para-a-solucao",
      stepType: "conceptual_screen",
      title: "O mistério que vem a seguir",
      pedagogicalIntent: "Concluir a lição gerando a necessidade lógica de refatiar os pedaços desiguais em fatias menores e iguais, preparando perfeitamente a próxima lição.",
      hook: "Para somar metade com um terço, o único jeito honesto é encontrar uma fatia menor que caiba com perfeição dentro das duas.",
      instruction: "Observe como uma mesma forma pode ser subdividida em pedacinhos menores para criar uma medida comum entre a metade e o terço.",
      fillBlankTarget: "",
      initialState: {"viewed":true},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 250');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '460px';
svg.style.display = 'block';
svg.style.margin = '0 auto';

svg.innerHTML = `
  <!-- Forma Central Subdividida em 6 Fatias Iguais de 60 graus -->
  <g transform="translate(190, 118)">
    <!-- Sombra base -->
    <circle cx="0" cy="6" r="88" fill="#cbd5e1" />
    <circle cx="0" cy="0" r="88" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5" />

    <!-- 3 Fatias Azuis formando a Metade Esquerda (90 a 270 graus) -->
    <!-- Fatia 1: 90 a 150 graus -->
    <path d="M 0,0 L 0,80 A 80,80 0 0,1 -69.28,40 Z" fill="#2563eb" stroke="#ffffff" stroke-width="2" />
    <!-- Fatia 2: 150 a 210 graus -->
    <path d="M 0,0 L -69.28,40 A 80,80 0 0,1 -69.28,-40 Z" fill="#2563eb" stroke="#ffffff" stroke-width="2" />
    <!-- Fatia 3: 210 a 270 graus -->
    <path d="M 0,0 L -69.28,-40 A 80,80 0 0,1 0,-80 Z" fill="#2563eb" stroke="#ffffff" stroke-width="2" />

    <!-- 2 Fatias Laranjas formando o Terço Direito (-90 a +30 graus) -->
    <!-- Fatia 4: -90 a -30 graus -->
    <path d="M 0,0 L 0,-80 A 80,80 0 0,1 69.28,-40 Z" fill="#f97316" stroke="#ffffff" stroke-width="2" />
    <!-- Fatia 5: -30 a +30 graus -->
    <path d="M 0,0 L 69.28,-40 A 80,80 0 0,1 69.28,40 Z" fill="#f97316" stroke="#ffffff" stroke-width="2" />

    <!-- 1 Fatia Vazia Restante (+30 a +90 graus) -->
    <path d="M 0,0 L 69.28,40 A 80,80 0 0,1 0,80 Z" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,4" />
  </g>

  <!-- Etiquetas Laterais Nítidas -->
  <g transform="translate(52, 66)">
    <rect x="-44" y="-18" width="88" height="36" rx="9" fill="#eff6ff" stroke="#93c5fd" stroke-width="2" />
    <text x="0" y="0" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#1e40af" text-anchor="middle" dominant-baseline="central">3 de 6</text>
  </g>

  <g transform="translate(328, 66)">
    <rect x="-44" y="-18" width="88" height="36" rx="9" fill="#fff7ed" stroke="#fdba74" stroke-width="2" />
    <text x="0" y="0" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#c2410c" text-anchor="middle" dominant-baseline="central">2 de 6</text>
  </g>
`;

containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.textContent = 'Se cortarmos em fatias menores de mesmo tamanho, o conflito desaparece: a metade vira 3 pedacinhos e o terço vira 2 pedacinhos idênticos!';
containerEl.appendChild(quote);
},
      validate: function(state) {
return { isCorrect: true, title: 'Pronto para o próximo passo', message: 'Você descobriu o grande segredo: para juntar pedaços desiguais, precisamos fatiá-los até que todos falem a mesma língua. Na próxima lição, vamos aprender a encontrar essa fatia comum!' };
}
    }
  ]
};
