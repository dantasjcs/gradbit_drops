/**
 * Módulo de Lição Interativa: Fronteiras Naturais: Onde Cortar o Problema
 * Curso: decomposicao-fatiar-problemas
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "decomposicao-fatiar-problemas",
  lessonId: "identificando-fronteiras",
  title: "Fronteiras Naturais: Onde Cortar o Problema",
  description: "Aprenda a identificar pontos de corte naturais em problemas complexos para isolar subproblemas totalmente independentes.",
  steps: [
    {
      stepId: "step-1-linhas-de-corte",
      stepType: "multiple_choice",
      title: "O ponto exato da divisão",
      hook: "Quando você decide arrumar uma mesa repleta de materiais, por onde faz mais sentido começar a separar?",
      instruction: "Analise o conjunto de itens espalhados e escolha qual critério divide a mesa em duas partes que não interferem uma na outra.",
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
  <!-- Bancada -->
  <rect x="25" y="25" width="330" height="165" rx="12" fill="none" stroke="#94a3b8" stroke-width="2" />
  <!-- Linha divisória central tracejada -->
  <line x1="190" y1="15" x2="190" y2="200" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5,5" />
  
  <!-- Caderno 1 (Azul) -->
  <g transform="translate(50, 45)">
    <rect x="0" y="0" width="54" height="68" rx="6" fill="#f8fafc" stroke="#2563eb" stroke-width="2.5" />
    <line x1="12" y1="0" x2="12" y2="68" stroke="#2563eb" stroke-width="2" />
    <line x1="22" y1="20" x2="44" y2="20" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" />
    <line x1="22" y1="32" x2="40" y2="32" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" />
  </g>

  <!-- Embalagem de lanche 1 (Laranja/Vermelho) -->
  <g transform="translate(125, 115)">
    <rect x="0" y="8" width="46" height="52" rx="6" fill="#f8fafc" stroke="#ef4444" stroke-width="2.5" />
    <path d="M 23 8 L 23 -4 L 33 -8" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
    <circle cx="23" cy="34" r="9" fill="#ef4444" opacity="0.2" />
  </g>

  <!-- Caderno 2 (Azul) -->
  <g transform="translate(215, 105)">
    <rect x="0" y="0" width="54" height="68" rx="6" fill="#f8fafc" stroke="#2563eb" stroke-width="2.5" />
    <line x1="12" y1="0" x2="12" y2="68" stroke="#2563eb" stroke-width="2" />
    <line x1="22" y1="20" x2="44" y2="20" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" />
    <line x1="22" y1="32" x2="40" y2="32" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" />
  </g>

  <!-- Embalagem de lanche 2 (Laranja/Vermelho) -->
  <g transform="translate(215, 38)">
    <path d="M 0 15 L 10 0 L 42 0 L 52 15 L 46 52 L 6 52 Z" fill="#f8fafc" stroke="#ef4444" stroke-width="2.5" stroke-linejoin="round" />
    <line x1="16" y1="26" x2="36" y2="26" stroke="#ef4444" stroke-width="2" stroke-linecap="round" />
  </g>

  <!-- Caderno 3 + Caneta (Azul) -->
  <g transform="translate(288, 65)">
    <rect x="0" y="0" width="48" height="62" rx="6" fill="#f8fafc" stroke="#2563eb" stroke-width="2.5" />
    <line x1="10" y1="0" x2="10" y2="62" stroke="#2563eb" stroke-width="2" />
    <line x1="56" y1="8" x2="56" y2="54" stroke="#2563eb" stroke-width="4" stroke-linecap="round" />
  </g>

  <!-- Legenda curta -->
  <circle cx="115" cy="208" r="5" fill="#2563eb" />
  <text x="126" y="208" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#475569" dominant-baseline="central">Estudo</text>
  <circle cx="215" cy="208" r="5" fill="#ef4444" />
  <text x="226" y="208" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#475569" dominant-baseline="central">Lanche</text>
`;
containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Separar os objetos pela cor predominante da capa ou rótulo.' },
  { id: 'opt-2', text: 'Separar os materiais de estudo dos resíduos de lanche a serem descartados.' },
  { id: 'opt-3', text: 'Dividir a mesa exatamente ao meio por uma linha reta geométrica imaginária.' }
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
    title: 'Selecione uma opção',
    message: 'Escolha um dos critérios de divisão para avaliar como organizar a bancada.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: true,
    title: 'Fronteira com propósito claro',
    message: 'Separar materiais de estudo de resíduos de comida cria duas tarefas com destinos e naturezas completamente distintos: uma vai para o lixo e a outra vai para a estante. O corte não é arbitrário, ele respeita o que cada parte realmente é.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Critério superficial',
    message: 'Agrupar pela cor pode juntar uma embalagem suja de suco com um caderno de anotações da mesma tonalidade. Esse critério resolve a destinação final de cada item de forma autônoma?'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Corte puramente espacial',
    message: 'Traçar uma linha no meio da mesa deixará metade do lixo e metade dos cadernos de cada lado. Isso cria dois subproblemas menores ou apenas repete a confusão em duas metades?'
  };
}
return {
  isCorrect: false,
  title: 'Busque a independência',
  message: 'Procure uma divisão em que resolver uma das partes não exija mexer na outra parte ao mesmo tempo.'
};
}
    },
    {
      stepId: "step-2-isolando-componentes",
      stepType: "svg_interactive",
      title: "Traçando a divisória de isolamento",
      hook: "Dois grupos de tarefas só estão bem separados quando o progresso de um não esbarra no progresso do outro.",
      instruction: "Arraste a barra divisória vertical neutra para a posição entre os blocos que separa perfeitamente a preparação dos ingredientes das tarefas de limpeza da bancada.",
      initialState: {"slider_position": 0},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 250');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

const snapX = [18, 104, 190, 276, 362];
const cards = [
  { x: 24, w: 74, l1: '1. Lavar', l2: 'tomates' },
  { x: 110, w: 74, l1: '2. Picar', l2: 'cebolas' },
  { x: 196, w: 74, l1: '3. Guardar', l2: 'tábuas' },
  { x: 282, w: 74, l1: '4. Secar', l2: 'bancada' }
];

let currentPos = typeof state.slider_position === 'number' ? state.slider_position : 0;

let cardsHtml = '';
cards.forEach((c) => {
  const cx = c.x + c.w / 2;
  cardsHtml += `
    <g class="task-card">
      <rect x="${c.x}" y="42" width="${c.w}" height="106" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
      <text x="${cx}" y="84" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">${c.l1}</text>
      <text x="${cx}" y="104" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">${c.l2}</text>
    </g>
  `;
});

let ticksHtml = '';
snapX.forEach((sx, idx) => {
  ticksHtml += `
    <g class="rail-station" data-idx="${idx}" style="cursor: pointer;">
      <circle cx="${sx}" cy="195" r="22" fill="transparent" />
      <circle cx="${sx}" cy="195" r="6" fill="#cbd5e1" />
    </g>
  `;
});

const initX = snapX[currentPos];

svg.innerHTML = `
  <!-- Trilho horizontal -->
  <line x1="18" y1="195" x2="362" y2="195" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="5,5" />
  ${ticksHtml}
  ${cardsHtml}
  <!-- Barra divisória arrastável -->
  <g id="divider-group" transform="translate(${initX}, 0)" style="cursor: grab; transition: transform 0.18s ease;">
    <line x1="0" y1="22" x2="0" y2="195" stroke="#2563eb" stroke-width="3.5" stroke-dasharray="6,4" />
    <rect x="-12" y="14" width="24" height="14" rx="4" fill="#2563eb" />
    <!-- Alça no trilho -->
    <circle cx="0" cy="195" r="28" fill="transparent" />
    <circle cx="0" cy="195" r="24" fill="#2563eb" opacity="0.18" />
    <circle cx="0" cy="195" r="18" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
    <line x1="-4" y1="190" x2="-4" y2="200" stroke="#ffffff" stroke-width="2" stroke-linecap="round" />
    <line x1="4" y1="190" x2="4" y2="200" stroke="#ffffff" stroke-width="2" stroke-linecap="round" />
  </g>
`;

containerEl.appendChild(svg);

const dividerGroup = svg.querySelector('#divider-group');
let isDragging = false;

function getSvgX(e) {
  const rect = svg.getBoundingClientRect();
  const clientX = e.touches && e.touches.length > 0 ? e.touches[0].clientX : e.clientX;
  return ((clientX - rect.left) / rect.width) * 380;
}

function findNearestIndex(x) {
  let bestIdx = 0;
  let minDist = Infinity;
  snapX.forEach((sx, idx) => {
    const d = Math.abs(x - sx);
    if (d < minDist) {
      minDist = d;
      bestIdx = idx;
    }
  });
  return bestIdx;
}

function setStation(idx, withSound) {
  dividerGroup.style.transition = 'transform 0.18s ease';
  dividerGroup.setAttribute('transform', 'translate(' + snapX[idx] + ', 0)');
  if (idx !== currentPos) {
    currentPos = idx;
    if (withSound) helpers.playSound('snap');
    state.slider_position = currentPos;
    onInteract(Object.assign({}, state, { slider_position: currentPos }));
  }
}

dividerGroup.addEventListener('pointerdown', (e) => {
  isDragging = true;
  dividerGroup.style.transition = 'none';
  dividerGroup.style.cursor = 'grabbing';
  if (dividerGroup.setPointerCapture) dividerGroup.setPointerCapture(e.pointerId);
  helpers.playSound('grab');
  e.preventDefault();
});

svg.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  const x = Math.max(18, Math.min(362, getSvgX(e)));
  dividerGroup.setAttribute('transform', 'translate(' + x + ', 0)');
  const nearest = findNearestIndex(x);
  if (nearest !== currentPos) {
    currentPos = nearest;
    helpers.playSound('tick');
    state.slider_position = currentPos;
    onInteract(Object.assign({}, state, { slider_position: currentPos }));
  }
});

function finishDrag(e) {
  if (!isDragging) return;
  isDragging = false;
  dividerGroup.style.cursor = 'grab';
  dividerGroup.style.transition = 'transform 0.18s ease';
  dividerGroup.setAttribute('transform', 'translate(' + snapX[currentPos] + ', 0)');
  helpers.playSound('snap');
  state.slider_position = currentPos;
  onInteract(Object.assign({}, state, { slider_position: currentPos }));
}

svg.addEventListener('pointerup', finishDrag);
svg.addEventListener('pointercancel', finishDrag);

svg.querySelectorAll('.rail-station').forEach(el => {
  el.addEventListener('click', () => {
    const idx = parseInt(el.getAttribute('data-idx'), 10);
    setStation(idx, true);
  });
});
},
      validate: function(state) {
const pos = state && typeof state.slider_position === 'number' ? state.slider_position : 0;
if (pos === 2) {
  return {
    isCorrect: true,
    title: 'Subproblemas isolados',
    message: 'Você identificou a fronteira natural: à esquerda estão todas as etapas de preparo dos alimentos; à direita, todas as etapas de fechamento e higienização do ambiente. As duas partes funcionam como blocos inteiros com objetivos consistentes.'
  };
}
if (pos === 1) {
  return {
    isCorrect: false,
    title: 'Corte antes da hora',
    message: 'Deixar o preparo de cebolas junto com as rotinas de limpeza mistura tarefas de cozinhar com tarefas de faxina. Ambas as etapas de ingredientes pertencem ao mesmo objetivo imediato?'
  };
}
if (pos === 3) {
  return {
    isCorrect: false,
    title: 'Mistura residual',
    message: 'Incluir Guardar tábuas no grupo dos ingredientes faz sentido, sendo que a preparação já encerrou e essa já é uma tarefa de arrumação?'
  };
}
return {
  isCorrect: false,
  title: 'Observe o objetivo de cada bloco',
  message: 'Agrupe as tarefas de modo que um grupo cuide exclusivamente da montagem da receita e o outro grupo cuide da organização da cozinha.'
};
}
    },
    {
      stepId: "step-3-o-teste-da-dependencia",
      stepType: "true_false",
      title: "O teste da independência",
      hook: "Como saber se o corte foi feito no lugar certo sem precisar executar o plano inteiro primeiro?",
      instruction: "Avalie a afirmação a seguir sobre a relação entre partes bem decompostas.",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.marginBottom = '14px';

svg.innerHTML = `
  <defs>
    <marker id="arrow-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>

  <!-- Módulo A -->
  <rect x="18" y="25" width="148" height="170" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <text x="92" y="52" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#1e293b" text-anchor="middle" dominant-baseline="central">Módulo A</text>
  <text x="92" y="74" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#64748b" text-anchor="middle" dominant-baseline="central">Cardápio</text>
  <circle cx="64" cy="135" r="16" fill="#f1f5f9" stroke="#2563eb" stroke-width="2.5" />
  <circle cx="120" cy="135" r="16" fill="#f1f5f9" stroke="#2563eb" stroke-width="2.5" />
  <line x1="82" y1="135" x2="100" y2="135" stroke="#2563eb" stroke-width="3" marker-end="url(#arrow-blue)" />

  <!-- Barreira Divisória -->
  <line x1="190" y1="12" x2="190" y2="208" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="5,5" />

  <!-- Módulo B -->
  <rect x="214" y="25" width="148" height="170" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <text x="288" y="52" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#1e293b" text-anchor="middle" dominant-baseline="central">Módulo B</text>
  <text x="288" y="74" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#64748b" text-anchor="middle" dominant-baseline="central">Louça</text>
  <circle cx="260" cy="135" r="16" fill="#f1f5f9" stroke="#2563eb" stroke-width="2.5" />
  <circle cx="316" cy="135" r="16" fill="#f1f5f9" stroke="#2563eb" stroke-width="2.5" />
  <line x1="278" y1="135" x2="296" y2="135" stroke="#2563eb" stroke-width="3" marker-end="url(#arrow-blue)" />
`;
containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.textContent = '"Duas partes estão bem separadas quando podemos resolver uma delas do início ao fim sem precisar parar a todo instante para alterar ou consultar a outra."';
containerEl.appendChild(quoteEl);

const rowEl = document.createElement('div');
rowEl.className = 'tf-options-row';

const tfOptions = [
  { id: 'opt-verdadeiro', label: 'Verdadeiro' },
  { id: 'opt-falso', label: 'Falso' }
];

tfOptions.forEach(opt => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'tf-card' + (state.selectedOption === opt.id ? ' selected' : '');
  btn.textContent = opt.label;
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
    title: 'Avalie a afirmação',
    message: 'Escolha Verdadeiro ou Falso para verificar sua análise sobre a independência entre módulos.'
  };
}
if (state.selectedOption === 'opt-verdadeiro') {
  return {
    isCorrect: true,
    title: 'Independência revelada',
    message: 'Se duas tarefas podem ser executadas por duas pessoas diferentes sem que uma precise parar para pedir instruções constantes à outra, você encontrou uma fronteira natural e autônoma.'
  };
}
return {
  isCorrect: false,
  title: 'Pense na comunicação entre as partes',
  message: 'Se uma parte depender a cada segundo das decisões tomadas dentro da outra, podemos dizer que elas foram realmente separadas em problemas menores e independentes?'
};
}
    },
    {
      stepId: "step-4-sintese-fronteiras-naturais",
      stepType: "conceptual_screen",
      title: "O que define uma fronteira natural",
      hook: "Cortar um problema não é passar uma lâmina qualquer sobre uma lista: é encontrar as juntas onde as peças já se articulam.",
      instruction: "Observe o diagrama de conexões e compreenda por que os cortes devem sempre passar onde existem menos ligações entre as partes.",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.marginBottom = '16px';

svg.innerHTML = `
  <!-- Ligações densas Grupo A -->
  <g stroke="#94a3b8" stroke-width="2.5">
    <line x1="55" y1="75" x2="125" y2="75" />
    <line x1="55" y1="75" x2="55" y2="155" />
    <line x1="55" y1="75" x2="125" y2="155" />
    <line x1="125" y1="75" x2="55" y2="155" />
    <line x1="125" y1="75" x2="125" y2="155" />
    <line x1="55" y1="155" x2="125" y2="155" />
  </g>

  <!-- Ligações densas Grupo B -->
  <g stroke="#94a3b8" stroke-width="2.5">
    <line x1="255" y1="75" x2="325" y2="75" />
    <line x1="255" y1="75" x2="255" y2="155" />
    <line x1="255" y1="75" x2="325" y2="155" />
    <line x1="325" y1="75" x2="255" y2="155" />
    <line x1="325" y1="75" x2="325" y2="155" />
    <line x1="255" y1="155" x2="325" y2="155" />
  </g>

  <!-- Ponte única central -->
  <line x1="125" y1="115" x2="255" y2="115" stroke="#94a3b8" stroke-width="3" />
  <line x1="125" y1="75" x2="125" y2="115" stroke="#94a3b8" stroke-width="2.5" />
  <line x1="255" y1="75" x2="255" y2="115" stroke="#94a3b8" stroke-width="2.5" />

  <!-- Nós Grupo A -->
  <circle cx="55" cy="75" r="16" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
  <circle cx="125" cy="75" r="16" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
  <circle cx="55" cy="155" r="16" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
  <circle cx="125" cy="155" r="16" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />

  <!-- Nós Grupo B -->
  <circle cx="255" cy="75" r="16" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
  <circle cx="325" cy="75" r="16" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
  <circle cx="255" cy="155" r="16" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
  <circle cx="325" cy="155" r="16" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />

  <!-- Linha de Corte Ideal -->
  <line x1="190" y1="25" x2="190" y2="195" stroke="#ef4444" stroke-width="3" stroke-dasharray="6,5" />
  <circle cx="190" cy="115" r="8" fill="#ef4444" stroke="#ffffff" stroke-width="2" />

  <!-- Rótulos grandes e nítidos -->
  <text x="90" y="215" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">Bloco 1</text>
  <text x="190" y="16" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#ef4444" text-anchor="middle" dominant-baseline="central">Corte Ideal</text>
  <text x="290" y="215" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">Bloco 2</text>
`;
containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.textContent = 'Fronteiras naturais surgem onde há o mínimo de entrelaçamento: ao cortar a única ponte entre dois grupos densos, cada bloco passa a ser resolvido de forma limpa e independente.';
containerEl.appendChild(quote);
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
      stepId: "step-5-desafio-da-bicicleta",
      stepType: "multiple_choice",
      title: "Diagnosticando um mecanismo",
      hook: "Uma bicicleta apresenta dois problemas: a corrente está caindo e o pneu traseiro está murcho.",
      instruction: "Identifique como decompor esse conserto em duas frentes com fronteiras autônomas.",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 230');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.marginBottom = '16px';

svg.innerHTML = `
  <!-- Rodas da bicicleta -->
  <circle cx="95" cy="145" r="48" fill="none" stroke="#64748b" stroke-width="4" />
  <circle cx="95" cy="145" r="6" fill="#64748b" />
  <circle cx="285" cy="145" r="48" fill="none" stroke="#64748b" stroke-width="4" />
  <circle cx="285" cy="145" r="6" fill="#64748b" />

  <!-- Quadro da bicicleta -->
  <g stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <line x1="95" y1="145" x2="175" y2="145" />
    <line x1="175" y1="145" x2="145" y2="75" />
    <line x1="95" y1="145" x2="145" y2="75" />
    <line x1="145" y1="75" x2="255" y2="75" />
    <line x1="175" y1="145" x2="255" y2="75" />
    <line x1="285" y1="145" x2="248" y2="55" />
    <line x1="235" y1="55" x2="262" y2="55" />
    <line x1="132" y1="75" x2="158" y2="75" stroke-width="5" />
  </g>

  <!-- Sistema de Transmissão (Coroa e Corrente) -->
  <circle cx="175" cy="145" r="16" fill="#f8fafc" stroke="#2563eb" stroke-width="2.5" />
  <circle cx="95" cy="145" r="10" fill="#f8fafc" stroke="#2563eb" stroke-width="2.5" />
  <line x1="95" y1="135" x2="175" y2="129" stroke="#2563eb" stroke-width="2" />
  <line x1="95" y1="155" x2="175" y2="161" stroke="#2563eb" stroke-width="2" />

  <!-- Moldura Área 1: Pneu/Ar -->
  <rect x="36" y="86" width="72" height="118" rx="8" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="5,4" />
  <text x="72" y="72" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#ef4444" text-anchor="middle" dominant-baseline="central">1. Pneu</text>

  <!-- Moldura Área 2: Tração/Corrente -->
  <rect x="116" y="116" width="84" height="58" rx="8" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,4" />
  <text x="162" y="192" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">2. Corrente</text>
`;
containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Tratar a tensão da corrente e a pressão do pneu como dois subsistemas separados, pois consertar um não altera a estrutura mecânica do outro.' },
  { id: 'opt-2', text: 'Tentar resolver tudo simultaneamente, pois ambos os componentes estão localizados na metade traseira da bicicleta.' },
  { id: 'opt-3', text: 'Desmontar o guidão e a roda dianteira primeiro para reduzir o peso total da bicicleta durante a análise.' }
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
    title: 'Escolha uma abordagem',
    message: 'Selecione uma das opções para definir como separar o conserto da bicicleta.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: true,
    title: 'Sistemas desacoplados',
    message: 'A transmissão de força e a retenção de ar são funções com regras físicas distintas. Isolar o reparo da corrente do enchimento da câmara permite solucionar cada falha com ferramentas e procedimentos independentes.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Proximidade não significa dependência',
    message: 'Embora a corrente e a roda traseira estejam perto uma da outra no espaço, a calibragem do ar depende do ajuste dos elos da corrente?'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Desvio do foco',
    message: 'Mexer em partes que já funcionam perfeitamente cria novos problemas em vez de delimitar e isolar o defeito existente.'
  };
}
return {
  isCorrect: false,
  title: 'Isole a causa de cada falha',
  message: 'Procure a divisão que trata cada função mecânica de modo autocontido, sem intervenções desnecessárias.'
};
}
    }
  ]
};
