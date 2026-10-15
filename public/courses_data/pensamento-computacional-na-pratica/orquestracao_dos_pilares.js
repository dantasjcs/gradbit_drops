/**
 * Módulo de Lição Interativa: A Conexão dos Quatro Pilares
 * Curso: pensamento-computacional-na-pratica
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "pensamento-computacional-na-pratica",
  lessonId: "orquestracao-dos-pilares",
  title: "A Conexão dos Quatro Pilares",
  description: "Descubra como dividir problemas, reconhecer padrões, focar no essencial e criar passos ordenados atuam juntos para solucionar desafios reais.",
  steps: [
    {
      stepId: "step-1-dividir-para-compreender",
      stepType: "multiple_choice",
      title: "O primeiro olhar sobre um grande desafio",
      hook: "Quando encaramos uma tarefa enorme de uma só vez, a mente tende a se sentir sobrecarregada.",
      instruction: "Imagine que voce precisa organizar uma biblioteca inteira com centenas de livros desordenados. Qual estratégia torna o trabalho imediatamente viável?",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';
svg.style.marginBottom = '16px';

svg.innerHTML = `
  <defs>
    <marker id="arrow-step1" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>
  <!-- Base line -->
  <line x1="20" y1="190" x2="150" y2="190" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round" />
  <!-- Messy pile of books on the left -->
  <g transform="translate(35, 168) rotate(-6)">
    <rect x="0" y="0" width="90" height="18" rx="3" fill="#475569" stroke="#1e293b" stroke-width="1.5" />
    <line x1="6" y1="5" x2="84" y2="5" stroke="#94a3b8" stroke-width="1.5" />
  </g>
  <g transform="translate(45, 148) rotate(8)">
    <rect x="0" y="0" width="82" height="16" rx="3" fill="#64748b" stroke="#334155" stroke-width="1.5" />
  </g>
  <g transform="translate(28, 132) rotate(-14)">
    <rect x="0" y="0" width="86" height="18" rx="3" fill="#2563eb" stroke="#1d4ed8" stroke-width="1.5" />
  </g>
  <g transform="translate(48, 108) rotate(12)">
    <rect x="0" y="0" width="76" height="16" rx="3" fill="#94a3b8" stroke="#475569" stroke-width="1.5" />
  </g>
  <g transform="translate(32, 92) rotate(-8)">
    <rect x="0" y="0" width="80" height="17" rx="3" fill="#334155" stroke="#0f172a" stroke-width="1.5" />
  </g>
  <g transform="translate(50, 68) rotate(18)">
    <rect x="0" y="0" width="72" height="16" rx="3" fill="#f59e0b" stroke="#d97706" stroke-width="1.5" />
  </g>
  
  <!-- Separation arrows in center -->
  <path d="M 155 115 C 185 115, 195 52, 230 52" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="5,5" marker-end="url(#arrow-step1)" />
  <path d="M 160 125 L 230 120" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="5,5" marker-end="url(#arrow-step1)" />
  <path d="M 155 135 C 185 135, 195 188, 230 188" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="5,5" marker-end="url(#arrow-step1)" />

  <!-- Three organized boxes on the right -->
  <!-- Box 1 -->
  <rect x="245" y="24" width="115" height="52" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <circle cx="272" cy="50" r="12" fill="#2563eb" />
  <rect x="298" y="38" width="46" height="9" rx="2" fill="#cbd5e1" />
  <rect x="298" y="52" width="46" height="9" rx="2" fill="#cbd5e1" />

  <!-- Box 2 -->
  <rect x="245" y="94" width="115" height="52" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <rect x="260" y="108" width="24" height="24" rx="4" fill="#0f172a" />
  <rect x="298" y="108" width="46" height="9" rx="2" fill="#cbd5e1" />
  <rect x="298" y="122" width="46" height="9" rx="2" fill="#cbd5e1" />

  <!-- Box 3 -->
  <rect x="245" y="164" width="115" height="52" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <polygon points="272,176 285,202 259,202" fill="#f59e0b" />
  <rect x="298" y="178" width="46" height="9" rx="2" fill="#cbd5e1" />
  <rect x="298" y="192" width="46" height="9" rx="2" fill="#cbd5e1" />
`;
containerEl.appendChild(svg);

const options = [
  {
    id: 'opt-1',
    text: 'Tentar memorizar a posição final de cada livro simultaneamente antes de tocar em qualquer um.'
  },
  {
    id: 'opt-2',
    text: 'Separar os livros em pilhas menores por temas ou formatos antes de organizá-los nas prateleiras.'
  },
  {
    id: 'opt-3',
    text: 'Mover todos os livros aleatoriamente até que se encaixem por acaso nas estantes.'
  }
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
if (!state || !state.selectedOption) {
  return {
    isCorrect: false,
    title: 'Reflita sobre a complexidade',
    message: 'Problemas complexos se tornam amigáveis quando encontramos uma forma de dividi-los em etapas que cabem na palma da mão.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: true,
    title: 'Uma divisão que gera clareza',
    message: 'Ao quebrar um problema volumoso em partes menores e mais fáceis de manusear, praticamos a decomposição. Cada parte menor exige menos esforço mental imediato do que o todo caótico.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Observe o limite da atenção',
    message: 'Tentar processar todas as variáveis ao mesmo tempo costuma gerar fadiga cognitiva. O que acontece quando isolamos apenas um grupo de elementos por vez?'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Pense no custo de tempo',
    message: 'A tentativa e erro desordenada consome energia sem garantia de progresso. Como poderíamos estruturar o problema antes de agir?'
  };
}
return {
  isCorrect: false,
  title: 'Reflita sobre a complexidade',
  message: 'Problemas complexos se tornam amigáveis quando encontramos uma forma de dividi-los em etapas que cabem na palma da mão.'
};
}
    },
    {
      stepId: "step-2-reconhecendo-regularidades",
      stepType: "svg_interactive",
      title: "Identificando o que se repete",
      hook: "Depois de separar os itens, nossos olhos buscam pistas visuais e regularidades que aceleram o trabalho.",
      instruction: "Clique nos dois grupos de caixas que compartilham o mesmo padrao estrutural de organizacao interna para conectá-los.",
      initialState: {"selectedBlocks": []},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 250');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';

const blocks = [
  { id: 'A', x: 12, y: 10, w: 172, h: 108, label: 'A' },
  { id: 'B', x: 196, y: 10, w: 172, h: 108, label: 'B' },
  { id: 'C', x: 12, y: 132, w: 172, h: 108, label: 'C' },
  { id: 'D', x: 196, y: 132, w: 172, h: 108, label: 'D' }
];

const connLine = document.createElementNS(svgNS, 'line');
connLine.setAttribute('stroke', '#2563eb');
connLine.setAttribute('stroke-width', '3');
connLine.setAttribute('stroke-dasharray', '5,5');
connLine.style.opacity = '0';
svg.appendChild(connLine);

const blockElements = {};

function updateVisuals() {
  const sel = state.selectedBlocks || [];
  blocks.forEach(b => {
    const isSelected = sel.includes(b.id);
    const el = blockElements[b.id];
    el.bg.setAttribute('fill', isSelected ? '#eff6ff' : '#f8fafc');
    el.bg.setAttribute('stroke', isSelected ? '#2563eb' : '#94a3b8');
    el.bg.setAttribute('stroke-width', isSelected ? '3' : '2');
    el.badge.setAttribute('fill', isSelected ? '#2563eb' : '#64748b');
    el.shapes.forEach(s => {
      s.setAttribute('fill', isSelected ? '#2563eb' : '#475569');
    });
  });

  if (sel.length === 2) {
    const b1 = blocks.find(b => b.id === sel[0]);
    const b2 = blocks.find(b => b.id === sel[1]);
    if (b1 && b2) {
      connLine.setAttribute('x1', b1.x + b1.w / 2);
      connLine.setAttribute('y1', b1.y + b1.h / 2);
      connLine.setAttribute('x2', b2.x + b2.w / 2);
      connLine.setAttribute('y2', b2.y + b2.h / 2);
      connLine.style.opacity = '1';
    }
  } else {
    connLine.style.opacity = '0';
  }
}

blocks.forEach(b => {
  const g = document.createElementNS(svgNS, 'g');
  g.style.cursor = 'pointer';
  g.setAttribute('class', 'interactive-piece');

  const bg = document.createElementNS(svgNS, 'rect');
  bg.setAttribute('x', b.x);
  bg.setAttribute('y', b.y);
  bg.setAttribute('width', b.w);
  bg.setAttribute('height', b.h);
  bg.setAttribute('rx', '10');
  g.appendChild(bg);

  const badge = document.createElementNS(svgNS, 'rect');
  badge.setAttribute('x', b.x + 10);
  badge.setAttribute('y', b.y + 10);
  badge.setAttribute('width', '28');
  badge.setAttribute('height', '28');
  badge.setAttribute('rx', '6');
  g.appendChild(badge);

  const label = document.createElementNS(svgNS, 'text');
  label.setAttribute('x', b.x + 24);
  label.setAttribute('y', b.y + 24);
  label.setAttribute('fill', '#ffffff');
  label.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  label.setAttribute('font-size', '18');
  label.setAttribute('font-weight', '700');
  label.setAttribute('text-anchor', 'middle');
  label.setAttribute('dominant-baseline', 'central');
  label.textContent = b.label;
  g.appendChild(label);

  const shapes = [];
  const baseLineY = b.y + 88;

  const shelf = document.createElementNS(svgNS, 'line');
  shelf.setAttribute('x1', b.x + 24);
  shelf.setAttribute('y1', baseLineY);
  shelf.setAttribute('x2', b.x + b.w - 18);
  shelf.setAttribute('y2', baseLineY);
  shelf.setAttribute('stroke', '#cbd5e1');
  shelf.setAttribute('stroke-width', '2');
  g.appendChild(shelf);

  if (b.id === 'A') {
    const radii = [8, 14, 21];
    const xs = [b.x + 52, b.x + 92, b.x + 138];
    radii.forEach((r, idx) => {
      const c = document.createElementNS(svgNS, 'circle');
      c.setAttribute('cx', xs[idx]);
      c.setAttribute('cy', baseLineY - r);
      c.setAttribute('r', r);
      g.appendChild(c);
      shapes.push(c);
    });
  } else if (b.id === 'B') {
    const radii = [14, 8, 21];
    const xs = [b.x + 52, b.x + 92, b.x + 138];
    radii.forEach((r, idx) => {
      const c = document.createElementNS(svgNS, 'circle');
      c.setAttribute('cx', xs[idx]);
      c.setAttribute('cy', baseLineY - r);
      c.setAttribute('r', r);
      g.appendChild(c);
      shapes.push(c);
    });
  } else if (b.id === 'C') {
    const heights = [44, 28, 14];
    const xs = [b.x + 44, b.x + 84, b.x + 124];
    heights.forEach((h, idx) => {
      const r = document.createElementNS(svgNS, 'rect');
      r.setAttribute('x', xs[idx]);
      r.setAttribute('y', baseLineY - h);
      r.setAttribute('width', '18');
      r.setAttribute('height', h);
      r.setAttribute('rx', '3');
      g.appendChild(r);
      shapes.push(r);
    });
  } else if (b.id === 'D') {
    const sides = [14, 24, 36];
    const xs = [b.x + 44, b.x + 76, b.x + 116];
    sides.forEach((s, idx) => {
      const r = document.createElementNS(svgNS, 'rect');
      r.setAttribute('x', xs[idx]);
      r.setAttribute('y', baseLineY - s);
      r.setAttribute('width', s);
      r.setAttribute('height', s);
      r.setAttribute('rx', '4');
      g.appendChild(r);
      shapes.push(r);
    });
  }

  blockElements[b.id] = { bg, badge, shapes };

  g.addEventListener('click', () => {
    helpers.playSound('click');
    let current = Array.isArray(state.selectedBlocks) ? state.selectedBlocks.slice() : [];
    const idx = current.indexOf(b.id);
    if (idx !== -1) {
      current.splice(idx, 1);
    } else {
      if (current.length >= 2) {
        current.shift();
      }
      current.push(b.id);
    }
    state.selectedBlocks = current;
    updateVisuals();
    onInteract(Object.assign({}, state, { selectedBlocks: current }));
  });

  svg.appendChild(g);
});

updateVisuals();
containerEl.appendChild(svg);
},
      validate: function(state) {
const sel = (state && Array.isArray(state.selectedBlocks)) ? state.selectedBlocks : [];
if (sel.length !== 2) {
  return {
    isCorrect: false,
    title: 'Foque na estrutura lógica',
    message: 'Selecione exatamente dois blocos e observe como os tamanhos evoluem passo a passo dentro de cada grupo.'
  };
}
const hasA = sel.includes('A');
const hasB = sel.includes('B');
const hasC = sel.includes('C');
const hasD = sel.includes('D');

if (hasA && hasD) {
  return {
    isCorrect: true,
    title: 'O olho clínico para regularidades',
    message: 'Embora um grupo use esferas e o outro use cubos, ambos seguem exatamente o mesmo padrão subjacente: a progressão crescente de tamanho. Reconhecer essa semelhança permite aplicar a mesma solução a objetos diferentes.'
  };
}
if (hasA && hasB) {
  return {
    isCorrect: false,
    title: 'Analise a ordem interna',
    message: 'Observe atentamente a disposição dos elementos da esquerda para a direita em cada um dos blocos. A regra de crescimento se mantém idêntica em ambos?'
  };
}
if (hasA && hasC) {
  return {
    isCorrect: false,
    title: 'A direção da regra importa',
    message: 'Enquanto um grupo cresce em dimensão, o outro diminui. Para que haja o mesmo padrão estrutural, a direção da transformação precisa coincidir.'
  };
}
return {
  isCorrect: false,
  title: 'Foque na estrutura lógica',
  message: 'Ignore o formato superficial das figuras e observe apenas como os tamanhos evoluem passo a passo dentro de cada grupo.'
};
}
    },
    {
      stepId: "step-3-o-poder-da-abstracao",
      stepType: "conceptual_screen",
      title: "O mapa nao é a cidade: o papel de abstrair",
      hook: "Para resolver um problema de transito em um mapa, nao precisamos saber a cor das casas ou o modelo de cada carro.",
      instruction: "Observe a ilustracao e compreenda como a simplificacao inteligente revela a essencia do problema antes de prosseguir.",
      initialState: {"viewed": true},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 230');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';
svg.style.marginBottom = '14px';

svg.innerHTML = `
  <defs>
    <marker id="arrow-step3" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>
  <!-- Left panel: Realidade -->
  <rect x="8" y="12" width="156" height="206" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <!-- Roads -->
  <rect x="10" y="118" width="152" height="28" fill="#cbd5e1" />
  <rect x="72" y="14" width="28" height="202" fill="#cbd5e1" />
  <line x1="14" y1="132" x2="158" y2="132" stroke="#ffffff" stroke-width="2" stroke-dasharray="5,5" />
  <line x1="86" y1="18" x2="86" y2="212" stroke="#ffffff" stroke-width="2" stroke-dasharray="5,5" />

  <!-- Buildings top-left -->
  <rect x="18" y="24" width="44" height="82" rx="3" fill="#475569" />
  <rect x="24" y="32" width="10" height="12" fill="#e2e8f0" />
  <rect x="42" y="32" width="10" height="12" fill="#e2e8f0" />
  <rect x="24" y="52" width="10" height="12" fill="#e2e8f0" />
  <rect x="42" y="52" width="10" height="12" fill="#e2e8f0" />
  <rect x="24" y="72" width="10" height="12" fill="#e2e8f0" />
  <rect x="42" y="72" width="10" height="12" fill="#e2e8f0" />

  <!-- Trees & Roof top-right -->
  <rect x="110" y="28" width="42" height="46" rx="3" fill="#64748b" />
  <circle cx="122" cy="94" r="11" fill="#10b981" />
  <circle cx="144" cy="92" r="9" fill="#10b981" />

  <!-- Buildings & Pedestrians bottom -->
  <rect x="18" y="156" width="44" height="50" rx="3" fill="#334155" />
  <circle cx="120" cy="174" r="12" fill="#10b981" />
  <!-- Low-fidelity pedestrian -->
  <circle cx="144" cy="168" r="5" fill="#0f172a" />
  <path d="M 144 174 L 144 192 M 138 180 L 150 180 M 144 192 L 139 204 M 144 192 L 149 204" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round" />
  <!-- Car on street -->
  <rect x="30" y="122" width="24" height="14" rx="4" fill="#f59e0b" />

  <!-- Transition arrow in center -->
  <line x1="170" y1="115" x2="206" y2="115" stroke="#2563eb" stroke-width="3" marker-end="url(#arrow-step3)" />

  <!-- Right panel: Modelo Abstrato -->
  <rect x="216" y="12" width="156" height="206" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <!-- Graph edges -->
  <line x1="294" y1="44" x2="294" y2="126" stroke="#2563eb" stroke-width="3" />
  <line x1="244" y1="126" x2="344" y2="126" stroke="#2563eb" stroke-width="3" />
  <line x1="294" y1="126" x2="294" y2="192" stroke="#2563eb" stroke-width="3" />
  
  <!-- Edge weights -->
  <text x="312" y="84" fill="#0f172a" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="central">4</text>
  <text x="266" y="108" fill="#0f172a" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="central">3</text>
  <text x="322" y="108" fill="#0f172a" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="central">5</text>
  <text x="312" y="160" fill="#0f172a" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="central">2</text>

  <!-- Graph nodes -->
  <circle cx="294" cy="44" r="13" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
  <circle cx="244" cy="126" r="13" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
  <circle cx="294" cy="126" r="15" fill="#0f172a" stroke="#ffffff" stroke-width="2.5" />
  <circle cx="344" cy="126" r="13" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
  <circle cx="294" cy="192" r="13" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
`;
containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.textContent = 'Abstrair é filtrar os detalhes que não influenciam na solução imediata (como fachadas e árvores) para focar apenas nas conexões e distâncias que definem a melhor rota.';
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
      stepId: "step-4-orquestrando-na-pratica",
      stepType: "drag_match",
      title: "Os quatro movimentos em açao",
      hook: "Nenhum pilar atua sozinho; eles funcionam como uma engrenagem contínua em qualquer solucao cotidiana.",
      instruction: "Arraste cada conceito até a sua açao correspondente em um aplicativo de rotas urbanas ou toque no cartao e depois no espaço correspondente.",
      initialState: {"matches": {}, "poolItems": ["padrao", "algoritmo", "decomposicao", "abstracao"], "selectedItem": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';

const cardsData = {
  'decomposicao': 'Decomposição',
  'padrao': 'Reconhecimento de Padrões',
  'abstracao': 'Abstração',
  'algoritmo': 'Algoritmo'
};

const targetsData = [
  { id: 't-trechos', label: 'Dividir a viagem em trechos' },
  { id: 't-horario', label: 'Notar congestionamento todo dia às 18h' },
  { id: 't-vias', label: 'Ignorar árvores e focar nas vias' },
  { id: 't-curvas', label: 'Instruir curva a curva o motorista' }
];

if (!state.matches) state.matches = {};
if (!state.poolItems) state.poolItems = ['padrao', 'algoritmo', 'decomposicao', 'abstracao'];

const board = document.createElement('div');
board.className = 'match-board';

const pool = document.createElement('div');
pool.className = 'match-pool';

const slotsGrid = document.createElement('div');
slotsGrid.className = 'match-slots-grid';

function assignCardToSlot(cardId, targetId) {
  for (const k in state.matches) {
    if (state.matches[k] === cardId) {
      delete state.matches[k];
    }
  }
  const existing = state.matches[targetId];
  if (existing && !state.poolItems.includes(existing)) {
    state.poolItems.push(existing);
  }
  state.matches[targetId] = cardId;
  state.poolItems = state.poolItems.filter(id => id !== cardId);
  state.selectedItem = null;
  helpers.playSound('snap');
  onInteract(Object.assign({}, state));
  renderBoard();
}

function returnCardToPool(cardId) {
  for (const k in state.matches) {
    if (state.matches[k] === cardId) {
      delete state.matches[k];
    }
  }
  if (!state.poolItems.includes(cardId)) {
    state.poolItems.push(cardId);
  }
  state.selectedItem = null;
  helpers.playSound('release');
  onInteract(Object.assign({}, state));
  renderBoard();
}

function createCardElement(cardId, inSlot) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'match-card' + (state.selectedItem === cardId ? ' selected' : '');
  btn.textContent = cardsData[cardId];
  btn.style.touchAction = 'none';
  btn.dataset.cardId = cardId;

  let startX = 0;
  let startY = 0;
  let isDragging = false;

  btn.addEventListener('pointerdown', (e) => {
    startX = e.clientX;
    startY = e.clientY;
    isDragging = false;
    btn.setPointerCapture(e.pointerId);
  });

  btn.addEventListener('pointermove', (e) => {
    if (!btn.hasPointerCapture(e.pointerId)) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.hypot(dx, dy) > 8) {
      isDragging = true;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
      btn.style.zIndex = '50';
    }
  });

  btn.addEventListener('pointerup', (e) => {
    if (!btn.hasPointerCapture(e.pointerId)) return;
    btn.releasePointerCapture(e.pointerId);
    if (isDragging) {
      btn.style.transform = '';
      btn.style.zIndex = '';
      const slots = slotsGrid.querySelectorAll('.match-slot');
      let droppedTarget = null;
      slots.forEach(s => {
        const r = s.getBoundingClientRect();
        if (e.clientX >= r.left - 12 && e.clientX <= r.right + 12 && e.clientY >= r.top - 12 && e.clientY <= r.bottom + 12) {
          droppedTarget = s.dataset.targetId;
        }
      });
      if (droppedTarget) {
        assignCardToSlot(cardId, droppedTarget);
      } else if (inSlot) {
        returnCardToPool(cardId);
      }
    } else {
      if (inSlot) {
        returnCardToPool(cardId);
      } else {
        helpers.playSound('grab');
        state.selectedItem = (state.selectedItem === cardId) ? null : cardId;
        onInteract(Object.assign({}, state));
        renderBoard();
      }
    }
  });

  return btn;
}

function renderBoard() {
  pool.innerHTML = '';
  slotsGrid.innerHTML = '';

  state.poolItems.forEach(cardId => {
    pool.appendChild(createCardElement(cardId, false));
  });

  targetsData.forEach(t => {
    const row = document.createElement('div');
    row.className = 'match-pair-row';

    const label = document.createElement('div');
    label.className = 'match-target-label';
    label.textContent = t.label;

    const slot = document.createElement('div');
    slot.className = 'match-slot';
    slot.dataset.targetId = t.id;

    const matchedCardId = state.matches[t.id];
    if (matchedCardId) {
      slot.appendChild(createCardElement(matchedCardId, true));
    } else {
      slot.textContent = 'Toque ou arraste aqui';
    }

    slot.addEventListener('click', (e) => {
      if (e.target !== slot) return;
      if (state.selectedItem) {
        assignCardToSlot(state.selectedItem, t.id);
      }
    });

    row.appendChild(label);
    row.appendChild(slot);
    slotsGrid.appendChild(row);
  });
}

renderBoard();
board.appendChild(pool);
board.appendChild(slotsGrid);
containerEl.appendChild(board);
},
      validate: function(state) {
const m = (state && state.matches) ? state.matches : {};
const requiredKeys = ['t-trechos', 't-horario', 't-vias', 't-curvas'];
const filledCount = requiredKeys.filter(k => Boolean(m[k])).length;

if (filledCount < 4) {
  return {
    isCorrect: false,
    title: 'Ajuste os pares conceituais',
    message: 'Associe todos os quatro cartões às suas ações correspondentes antes de verificar.'
  };
}

const isCorrect =
  m['t-trechos'] === 'decomposicao' &&
  m['t-horario'] === 'padrao' &&
  m['t-vias'] === 'abstracao' &&
  m['t-curvas'] === 'algoritmo';

if (isCorrect) {
  return {
    isCorrect: true,
    title: 'Engrenagens perfeitamente alinhadas',
    message: 'Você mapeou com precisão a sinergia dos pilares: quebramos a jornada, prevemos recorrências, filtramos o ruído e executamos o roteiro passo a passo.'
  };
}

if (m['t-trechos'] === 'abstracao' || m['t-vias'] === 'decomposicao') {
  return {
    isCorrect: false,
    title: 'Filtrar versus repartir',
    message: 'Decompor significa cortar um trajeto longo em segmentos menores. Abstrair significa decidir quais características visuais do ambiente merecem ou não entrar no mapa.'
  };
}

if (m['t-horario'] === 'algoritmo' || m['t-curvas'] === 'padrao') {
  return {
    isCorrect: false,
    title: 'Histórico versus instrução futura',
    message: 'Perceber horários habituais de lentidão vem da observação de repetições passadas. Já guiar o motorista virada por virada é a sequência de instruções que resolve o trajeto.'
  };
}

return {
  isCorrect: false,
  title: 'Ajuste os pares conceituais',
  message: 'Pense no propósito central de cada movimento mental: um divide, um reconhece repetições, um resume o essencial e o outro dita os passos da execução.'
};
}
    },
    {
      stepId: "step-5-a-ordem-do-pensamento",
      stepType: "drag_order",
      title: "A cadeia lógica de resoluçao",
      hook: "Quando recebemos uma missao inédita, existe um encadeamento natural e intuitivo para transformar confusao em solucao.",
      instruction: "Ordene as atitudes mentais na sequencia mais lógica para solucionar um problema complexo do início ao fim.",
      initialState: {"order": ["Criar instruções passo a passo", "Decompor em partes menores", "Filtrar os detalhes irrelevantes", "Identificar semelhanças e repetições"]},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';

if (!state.order || !Array.isArray(state.order)) {
  state.order = [
    'Criar instruções passo a passo',
    'Decompor em partes menores',
    'Filtrar os detalhes irrelevantes',
    'Identificar semelhanças e repetições'
  ];
}

const listEl = document.createElement('div');
listEl.className = 'order-list';

function moveItem(fromIdx, toIdx) {
  if (toIdx < 0 || toIdx >= state.order.length) return;
  const arr = state.order.slice();
  const temp = arr[fromIdx];
  arr[fromIdx] = arr[toIdx];
  arr[toIdx] = temp;
  state.order = arr;
  helpers.playSound('tick');
  onInteract(Object.assign({}, state, { order: arr }));
  renderList();
}

function renderList() {
  listEl.innerHTML = '';
  state.order.forEach((text, index) => {
    const item = document.createElement('div');
    item.className = 'order-item';
    item.style.touchAction = 'none';

    const left = document.createElement('div');
    left.className = 'order-item-left';

    const badge = document.createElement('span');
    badge.className = 'order-badge-idx';
    badge.textContent = String(index + 1);

    const textSpan = document.createElement('span');
    textSpan.className = 'order-item-text';
    textSpan.textContent = text;

    left.appendChild(badge);
    left.appendChild(textSpan);

    const controls = document.createElement('div');
    controls.className = 'order-controls';

    const btnUp = document.createElement('button');
    btnUp.type = 'button';
    btnUp.className = 'btn-order-move';
    btnUp.textContent = '▲';
    btnUp.disabled = index === 0;
    btnUp.addEventListener('click', (e) => {
      e.stopPropagation();
      moveItem(index, index - 1);
    });

    const btnDown = document.createElement('button');
    btnDown.type = 'button';
    btnDown.className = 'btn-order-move';
    btnDown.textContent = '▼';
    btnDown.disabled = index === state.order.length - 1;
    btnDown.addEventListener('click', (e) => {
      e.stopPropagation();
      moveItem(index, index + 1);
    });

    controls.appendChild(btnUp);
    controls.appendChild(btnDown);

    let startY = 0;
    let dragging = false;

    left.addEventListener('pointerdown', (e) => {
      startY = e.clientY;
      dragging = true;
      left.setPointerCapture(e.pointerId);
    });

    left.addEventListener('pointermove', (e) => {
      if (!dragging || !left.hasPointerCapture(e.pointerId)) return;
      const dy = e.clientY - startY;
      if (dy < -42 && index > 0) {
        dragging = false;
        left.releasePointerCapture(e.pointerId);
        moveItem(index, index - 1);
      } else if (dy > 42 && index < state.order.length - 1) {
        dragging = false;
        left.releasePointerCapture(e.pointerId);
        moveItem(index, index + 1);
      }
    });

    left.addEventListener('pointerup', (e) => {
      if (left.hasPointerCapture(e.pointerId)) {
        left.releasePointerCapture(e.pointerId);
      }
      dragging = false;
    });

    item.appendChild(left);
    item.appendChild(controls);
    listEl.appendChild(item);
  });
}

renderList();
containerEl.appendChild(listEl);
},
      validate: function(state) {
const ord = (state && Array.isArray(state.order)) ? state.order : [];
const target = [
  'Decompor em partes menores',
  'Identificar semelhanças e repetições',
  'Filtrar os detalhes irrelevantes',
  'Criar instruções passo a passo'
];

const isExact = ord.length === 4 && ord.every((val, i) => val === target[i]);
if (isExact) {
  return {
    isCorrect: true,
    title: 'Uma jornada mental coesa',
    message: 'Primeiro desmembramos a complexidade, depois encontramos regularidades úteis, simplificamos o que resta e, finalmente, formulamos os passos claros para a execução infalível.'
  };
}

const idxAlgoritmo = ord.indexOf('Criar instruções passo a passo');
const idxDecompor = ord.indexOf('Decompor em partes menores');

if (idxAlgoritmo !== -1 && idxDecompor !== -1 && idxAlgoritmo < idxDecompor) {
  return {
    isCorrect: false,
    title: 'O que vem antes da instrução?',
    message: 'Seria possível ditar um roteiro de solução claro para alguém antes mesmo de entender e desmembrar as partes do problema?'
  };
}

if (ord[0] === 'Filtrar os detalhes irrelevantes') {
  return {
    isCorrect: false,
    title: 'Reconhecendo o todo primeiro',
    message: 'Antes de saber o que descartar como detalhe secundário, costumamos primeiro desmontar o problema para visualizar todas as suas partes constituintes.'
  };
}

return {
  isCorrect: false,
  title: 'Repense a progressão natural',
  message: 'Considere o caminho que a mente percorre: da divisão do caos inicial até a prescrição clara das instruções finais de ação.'
};
}
    }
  ]
};
