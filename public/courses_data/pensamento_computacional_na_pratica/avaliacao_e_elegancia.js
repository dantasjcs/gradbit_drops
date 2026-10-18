/**
 * Módulo de Lição Interativa: Refinamento: O Raciocínio Elegante
 * Curso: pensamento-computacional-na-pratica
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "pensamento-computacional-na-pratica",
  lessonId: "avaliacao-e-elegancia",
  title: "Refinamento: O Raciocínio Elegante",
  description: "Aprenda a comparar diferentes soluções funcionais para o mesmo desafio avaliando clareza, economia de passos e adaptabilidade diante de mudanças.",
  steps: [
    {
      stepId: "step-1-intencao-e-resultado",
      stepType: "multiple_choice",
      title: "Funcionamento versus Eficiência",
      hook: "Dois caminhos distintos podem levar exatamente ao mesmo destino, mas será que ambos exigem o mesmo esforço?",
      instruction: "Observe os dois trajetos ilustrados para o robô coletor e assinale qual característica fundamental diferencia as duas abordagens, sabendo que ambas alcançam o objetivo final.",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 250');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.marginBottom = '16px';

const defs = document.createElementNS(svgNS, 'defs');
defs.innerHTML = `
  <marker id="arrow-a" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
    <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
  </marker>
  <marker id="arrow-b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
    <path d="M 0 1 L 10 5 L 0 9 z" fill="#8b5cf6" />
  </marker>
`;
svg.appendChild(defs);

const gridGroup = document.createElementNS(svgNS, 'g');
const startX = 45;
const startY = 20;
const cellSize = 48;

for (let r = 0; r < 4; r++) {
  for (let c = 0; c < 4; c++) {
    const rect = document.createElementNS(svgNS, 'rect');
    rect.setAttribute('x', startX + c * cellSize);
    rect.setAttribute('y', startY + r * cellSize);
    rect.setAttribute('width', cellSize);
    rect.setAttribute('height', cellSize);
    rect.setAttribute('rx', '6');
    rect.setAttribute('fill', '#f8fafc');
    rect.setAttribute('stroke', '#cbd5e1');
    rect.setAttribute('stroke-width', '1.5');
    gridGroup.appendChild(rect);
  }
}
svg.appendChild(gridGroup);

const cx = (col) => startX + col * cellSize + cellSize / 2;
const cy = (row) => startY + row * cellSize + cellSize / 2;

const pathA = document.createElementNS(svgNS, 'path');
const dA = `M ${cx(0)} ${cy(0) - 6} L ${cx(2) + 6} ${cy(0) - 6} L ${cx(2) + 6} ${cy(1)} L ${cx(1) - 6} ${cy(1)} L ${cx(1) - 6} ${cy(2)} L ${cx(3) + 6} ${cy(2)} L ${cx(3) + 6} ${cy(1) - 6} L ${cx(3) - 6} ${cy(1) - 6} L ${cx(3) - 6} ${cy(3) - 14}`;
pathA.setAttribute('d', dA);
pathA.setAttribute('fill', 'none');
pathA.setAttribute('stroke', '#2563eb');
pathA.setAttribute('stroke-width', '3');
pathA.setAttribute('stroke-dasharray', '5,4');
pathA.setAttribute('stroke-linejoin', 'round');
pathA.setAttribute('marker-end', 'url(#arrow-a)');
svg.appendChild(pathA);

const pathB = document.createElementNS(svgNS, 'path');
const dB = `M ${cx(0)} ${cy(0) + 6} L ${cx(0)} ${cy(3)} L ${cx(3) - 16} ${cy(3)}`;
pathB.setAttribute('d', dB);
pathB.setAttribute('fill', 'none');
pathB.setAttribute('stroke', '#8b5cf6');
pathB.setAttribute('stroke-width', '3.5');
pathB.setAttribute('stroke-linejoin', 'round');
pathB.setAttribute('marker-end', 'url(#arrow-b)');
svg.appendChild(pathB);

const robotG = document.createElementNS(svgNS, 'g');
robotG.innerHTML = `
  <rect x="${cx(0) - 14}" y="${cy(0) - 12}" width="28" height="24" rx="6" fill="#0f172a" stroke="#ffffff" stroke-width="2"/>
  <circle cx="${cx(0) - 5}" cy="${cy(0) - 2}" r="2.5" fill="#38bdf8"/>
  <circle cx="${cx(0) + 5}" cy="${cy(0) - 2}" r="2.5" fill="#38bdf8"/>
  <line x1="${cx(0)}" y1="${cy(0) - 12}" x2="${cx(0)}" y2="${cy(0) - 18}" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>
`;
svg.appendChild(robotG);

const pkgG = document.createElementNS(svgNS, 'g');
pkgG.innerHTML = `
  <rect x="${cx(3) - 13}" y="${cy(3) - 13}" width="26" height="26" rx="5" fill="#f59e0b" stroke="#ffffff" stroke-width="2"/>
  <line x1="${cx(3) - 13}" y1="${cy(3)}" x2="${cx(3) + 13}" y2="${cy(3)}" stroke="#fef3c7" stroke-width="2"/>
  <line x1="${cx(3)}" y1="${cy(3) - 13}" x2="${cx(3)}" y2="${cy(3) + 13}" stroke="#fef3c7" stroke-width="2"/>
`;
svg.appendChild(pkgG);

const legendG = document.createElementNS(svgNS, 'g');
legendG.innerHTML = `
  <rect x="252" y="35" width="116" height="64" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <line x1="264" y1="55" x2="290" y2="55" stroke="#2563eb" stroke-width="3" stroke-dasharray="4,3"/>
  <text x="310" y="55" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#2563eb" dominant-baseline="central" text-anchor="middle"> A </text>
  <text x="310" y="80" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#0f172a" dominant-baseline="central" text-anchor="middle">10 passos</text>

  <rect x="252" y="118" width="116" height="64" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <line x1="264" y1="138" x2="290" y2="138" stroke="#8b5cf6" stroke-width="3.5"/>
  <text x="310" y="138" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#8b5cf6" dominant-baseline="central" text-anchor="middle"> B </text>
  <text x="310" y="163" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#0f172a" dominant-baseline="central" text-anchor="middle">4 passos</text>
`;
svg.appendChild(legendG);

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'O Caminho A é o único válido, pois percorre mais áreas da grade antes de entregar o pacote.' },
  { id: 'opt-2', text: 'Ambos cumprem a tarefa, mas o Caminho B alcança o resultado realizando significativamente menos instruções.' },
  { id: 'opt-3', text: 'Os dois caminhos são idênticos em complexidade, pois terminam exatamente na mesma coordenada.' }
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
    title: 'Analise a contagem de instruções',
    message: 'Avalie o custo operacional de cada trajeto comparando quantos passos foram necessários para alcançar o objetivo em cada alternativa.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: true,
    title: 'Critério de economia',
    message: 'Resolver o problema é o primeiro requisito de qualquer algoritmo. Contudo, quando duas rotas chegam à mesma solução, a quantidade de instruções executadas revela qual estratégia consome menos recursos e tempo.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Mais passos significam melhor solução?',
    message: 'Pense no consumo de tempo e processamento. Realizar voltas desnecessárias agrega algum valor à entrega do pacote ou apenas desperdiça energia?'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Observe a extensão das instruções',
    message: 'Embora o destino final seja igual, conte a quantidade de comandos que o sistema precisou executar em cada um dos trajetos.'
  };
}
return {
  isCorrect: false,
  title: 'Analise a contagem de instruções',
  message: 'Avalie o custo operacional de cada trajeto comparando quantos passos foram necessários para alcançar o objetivo em cada alternativa.'
};
}
    },
    {
      stepId: "step-2-contagem-e-redundancia",
      stepType: "svg_interactive",
      title: "Identificando Redundâncias",
      hook: "Muitas vezes, uma sequência de instruções executa ações que anulam a si mesmas logo em seguida.",
      instruction: "Clique sobre os blocos de comando que representam passos redundantes que poderiam ser removidos sem alterar a posição final.",
      initialState: {"selectedBlocks": []},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
if (!Array.isArray(state.selectedBlocks)) {
  state.selectedBlocks = [];
}

const commands = [
  { id: 1, label: '1. Avançar 2 casas', type: 'move', val: 2 },
  { id: 2, label: '2. Virar à direita', type: 'turn', val: 90 },
  { id: 3, label: '3. Virar à esquerda', type: 'turn', val: -90 },
  { id: 4, label: '4. Avançar 1 casa', type: 'move', val: 1 },
  { id: 5, label: '5. Virar à esquerda', type: 'turn', val: -90 },
  { id: 6, label: '6. Virar à direita', type: 'turn', val: 90 }
];

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 120');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.marginBottom = '12px';

const renderSim = () => {
  svg.innerHTML = '';
  const kept = commands.filter(c => !state.selectedBlocks.includes(c.id));
  let angle = 0;
  let posX = 0;
  let posY = 0;
  kept.forEach(c => {
    if (c.type === 'turn') {
      angle = (angle + c.val + 360) % 360;
    } else if (c.type === 'move') {
      const rad = (angle * Math.PI) / 180;
      posX += Math.round(Math.cos(rad)) * c.val;
      posY += Math.round(Math.sin(rad)) * c.val;
    }
  });

  const trackPanel = document.createElementNS(svgNS, 'g');
  trackPanel.innerHTML = `
    <rect x="10" y="10" width="230" height="100" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
    <line x1="35" y1="60" x2="215" y2="60" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4,4"/>
  `;
  svg.appendChild(trackPanel);

  for (let i = 0; i <= 3; i++) {
    const cx = 45 + i * 52;
    const dot = document.createElementNS(svgNS, 'circle');
    dot.setAttribute('cx', cx);
    dot.setAttribute('cy', '60');
    dot.setAttribute('r', i === 3 ? '10' : '5');
    dot.setAttribute('fill', i === 3 ? '#fef3c7' : '#cbd5e1');
    if (i === 3) {
      dot.setAttribute('stroke', '#f59e0b');
      dot.setAttribute('stroke-width', '2');
    }
    svg.appendChild(dot);
  }

  const clampedX = Math.max(0, Math.min(3, posX));
  const clampedY = Math.max(-1, Math.min(1, posY));
  const robotX = 45 + clampedX * 52;
  const robotY = 60 + clampedY * 26;

  const robotGroup = document.createElementNS(svgNS, 'g');
  robotGroup.setAttribute('transform', `translate(${robotX}, ${robotY}) rotate(${angle})`);
  robotGroup.style.transition = 'transform 0.25s ease';
  robotGroup.innerHTML = `
    <circle cx="0" cy="0" r="16" fill="#2563eb" stroke="#ffffff" stroke-width="2.5"/>
    <polygon points="10,0 -4,-6 -4,6" fill="#ffffff"/>
  `;
  svg.appendChild(robotGroup);

  const statusPanel = document.createElementNS(svgNS, 'g');
  statusPanel.innerHTML = `
    <rect x="250" y="10" width="120" height="100" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
    <text x="310" y="45" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">${kept.length}</text>
    <text x="310" y="80" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#475569" text-anchor="middle" dominant-baseline="central">ativos</text>
  `;
  svg.appendChild(statusPanel);
};

renderSim();
containerEl.appendChild(svg);

const listEl = document.createElement('div');
listEl.style.display = 'flex';
listEl.style.flexDirection = 'column';
listEl.style.gap = '8px';

commands.forEach(cmd => {
  const isRemoved = state.selectedBlocks.includes(cmd.id);
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'option-card' + (isRemoved ? ' selected' : '');
  btn.style.minHeight = '48px';
  btn.style.padding = '10px 14px';
  btn.style.display = 'flex';
  btn.style.justifyContent = 'space-between';
  btn.style.alignItems = 'center';
  btn.style.transition = 'transform 0.15s ease, background-color 0.15s ease, border-color 0.15s ease';

  const updateBtnContent = (removed) => {
    btn.innerHTML = `
      <span class="option-text" style="font-weight: 600; ${removed ? 'text-decoration: line-through; opacity: 0.75;' : ''}">${cmd.label}</span>
      <span style="font-size: 13px; font-weight: 700; padding: 4px 10px; border-radius: 6px; background: ${removed ? '#dbeafe' : '#f1f5f9'}; color: ${removed ? '#1d4ed8' : '#475569'};">${removed ? 'Redundante' : 'Manter'}</span>
    `;
  };
  updateBtnContent(isRemoved);

  btn.addEventListener('click', () => {
    helpers.playSound('click');
    const idx = state.selectedBlocks.indexOf(cmd.id);
    if (idx >= 0) {
      state.selectedBlocks.splice(idx, 1);
      btn.classList.remove('selected');
      updateBtnContent(false);
    } else {
      state.selectedBlocks.push(cmd.id);
      btn.classList.add('selected');
      updateBtnContent(true);
    }
    renderSim();
    onInteract(Object.assign({}, state, { selectedBlocks: state.selectedBlocks.slice() }));
  });

  listEl.appendChild(btn);
});

containerEl.appendChild(listEl);
},
      validate: function(state) {
const sel = Array.isArray(state.selectedBlocks) ? state.selectedBlocks.slice().sort((a, b) => a - b) : [];
const isExact = sel.length === 4 && sel[0] === 2 && sel[1] === 3 && sel[2] === 5 && sel[3] === 6;

if (isExact) {
  return {
    isCorrect: true,
    title: 'Eliminação de desperdício',
    message: 'Ao virar para um lado e logo em seguida virar na direção oposta, o estado de orientação volta exatamente ao ponto de partida. Reconhecer cancelamentos mútuos permite enxugar o algoritmo sem perder o efeito pretendido.'
  };
}

if (sel.includes(1) || sel.includes(4)) {
  return {
    isCorrect: false,
    title: 'Distinguindo avanço de cancelamento',
    message: 'Avançar transporta o elemento pelo espaço. Observe os giros: o que acontece com a direção do agente quando ele vira à direita e imediatamente à esquerda?'
  };
}

const hasFirstPair = sel.includes(2) && sel.includes(3);
const hasSecondPair = sel.includes(5) && sel.includes(6);
if ((hasFirstPair && !hasSecondPair) || (!hasFirstPair && hasSecondPair)) {
  return {
    isCorrect: false,
    title: 'Examine toda a sequência',
    message: 'Existe mais de um momento na lista em que um giro é imediatamente desfeito pela ação contrária seguinte.'
  };
}

return {
  isCorrect: false,
  title: 'Localize ações que se anulam',
  message: 'Procure pares consecutivos de comandos cuja combinação líquida resulte em nenhuma alteração real de estado.'
};
}
    },
    {
      stepId: "step-3-clareza-e-legibilidade",
      stepType: "conceptual_screen",
      title: "Os Três Pilares da Elegância",
      hook: "Uma solução elegante não é apenas curta; ela precisa ser compreensível para outros seres humanos e resistente a imprevistos.",
      instruction: "Analise o diagrama comparativo dos três critérios de qualidade de uma solução e clique em Continuar para testar sua capacidade de avaliação.",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 230');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.marginBottom = '16px';

svg.innerHTML = `
  <!-- Coluna 1: Economia -->
  <g transform="translate(10, 15)">
    <rect x="0" y="0" width="112" height="200" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
    <circle cx="56" cy="58" r="30" fill="#eff6ff"/>
    <line x1="34" y1="58" x2="78" y2="58" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="40" cy="58" r="5" fill="#2563eb"/>
    <circle cx="72" cy="58" r="5" fill="#2563eb"/>
    <path d="M 40 58 C 45 34, 67 34, 72 58" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3,3"/>
    <line x1="50" y1="36" x2="62" y2="48" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="62" y1="36" x2="50" y2="48" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round"/>
    <text x="56" y="128" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">Economia</text>
    <text x="56" y="164" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">1</text>
  </g>

  <!-- Coluna 2: Clareza -->
  <g transform="translate(134, 15)">
    <rect x="0" y="0" width="112" height="200" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
    <circle cx="56" cy="58" r="30" fill="#eff6ff"/>
    <line x1="38" y1="46" x2="66" y2="46" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
    <line x1="38" y1="58" x2="62" y2="58" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
    <line x1="38" y1="70" x2="56" y2="70" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
    <circle cx="66" cy="64" r="11" fill="#ffffff" stroke="#2563eb" stroke-width="2.5"/>
    <line x1="74" y1="72" x2="82" y2="80" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
    <text x="56" y="128" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">Clareza</text>
    <text x="56" y="164" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">2</text>
  </g>

  <!-- Coluna 3: Adaptabilidade -->
  <g transform="translate(258, 15)">
    <rect x="0" y="0" width="112" height="200" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
    <circle cx="56" cy="58" r="30" fill="#fef3c7"/>
    <circle cx="38" cy="58" r="5" fill="#d97706"/>
    <path d="M 43 58 L 54 58 L 64 44 L 74 44" fill="none" stroke="#d97706" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M 54 58 L 74 58" fill="none" stroke="#d97706" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M 54 58 L 64 72 L 74 72" fill="none" stroke="#d97706" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="74" cy="44" r="3.5" fill="#d97706"/>
    <circle cx="74" cy="58" r="3.5" fill="#d97706"/>
    <circle cx="74" cy="72" r="3.5" fill="#d97706"/>
    <text x="56" y="128" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">Escala</text>
    <text x="56" y="164" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#d97706" text-anchor="middle" dominant-baseline="central">3</text>
  </g>
`;

containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.innerHTML = '<strong>1. Economia:</strong> menos passos desnecessários.<br><strong>2. Clareza:</strong> fácil de ler, entender e auditar.<br><strong>3. Adaptabilidade:</strong> continua viável mesmo se a escala aumentar.';
containerEl.appendChild(quoteEl);
},
      validate: function(state) {
return {
  isCorrect: true,
  title: 'Síntese consolidada',
  message: 'Na ciência da computação e na resolução sistemática de problemas, o algoritmo mais valioso equilibra economia de recursos com a facilidade de manutenção e a capacidade de expansão.'
};
}
    },
    {
      stepId: "step-4-teste-de-adaptabilidade",
      stepType: "multiple_choice",
      title: "O Desafio da Escala",
      hook: "Uma solução que funciona perfeitamente para 3 itens continuará viável se o volume subir repentinamente para 3.000 itens?",
      instruction: "Avalie duas estratégias para organizar uma lista de nomes em ordem alfabética. Qual delas demonstra maior adaptabilidade quando a lista cresce consideravelmente?",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.marginBottom = '16px';

const groupA = document.createElementNS(svgNS, 'g');
let linesA = '';
const ptsA = [
  [55, 85], [135, 85],
  [38, 135], [152, 135],
  [62, 185], [128, 185]
];
for (let i = 0; i < ptsA.length; i++) {
  for (let j = i + 1; j < ptsA.length; j++) {
    linesA += `<line x1="${ptsA[i][0]}" y1="${ptsA[i][1]}" x2="${ptsA[j][0]}" y2="${ptsA[j][1]}" stroke="#94a3b8" stroke-width="1.5" opacity="0.75"/>`;
  }
}
let circlesA = '';
ptsA.forEach(p => {
  circlesA += `<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="#475569" stroke="#ffffff" stroke-width="2"/>`;
});

groupA.innerHTML = `
  <rect x="12" y="15" width="168" height="210" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
  <text x="96" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">A</text>
  ${linesA}
  ${circlesA}
`;
svg.appendChild(groupA);

const groupB = document.createElementNS(svgNS, 'g');
groupB.innerHTML = `
  <rect x="200" y="15" width="168" height="210" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
  <text x="284" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">B</text>
  <circle cx="284" cy="78" r="10" fill="#2563eb" stroke="#ffffff" stroke-width="2"/>
  <path d="M 284 88 L 234 125" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M 284 88 L 284 125" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M 284 88 L 334 125" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round"/>

  <rect x="214" y="125" width="40" height="34" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
  <text x="234" y="142" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">A</text>

  <rect x="264" y="125" width="40" height="34" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
  <text x="284" y="142" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">B</text>

  <rect x="314" y="125" width="40" height="34" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
  <text x="334" y="142" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">C</text>

  <line x1="234" y1="159" x2="234" y2="184" stroke="#cbd5e1" stroke-width="2"/>
  <line x1="284" y1="159" x2="284" y2="184" stroke="#cbd5e1" stroke-width="2"/>
  <line x1="334" y1="159" x2="334" y2="184" stroke="#cbd5e1" stroke-width="2"/>

  <circle cx="226" cy="192" r="6" fill="#2563eb"/>
  <circle cx="242" cy="192" r="6" fill="#2563eb"/>
  <circle cx="276" cy="192" r="6" fill="#2563eb"/>
  <circle cx="292" cy="192" r="6" fill="#2563eb"/>
  <circle cx="326" cy="192" r="6" fill="#2563eb"/>
  <circle cx="342" cy="192" r="6" fill="#2563eb"/>
`;
svg.appendChild(groupB);
containerEl.appendChild(svg);

const options = [
  { id: 'opt-manual', text: 'Estratégia A: Comparar cada novo nome cadastrado diretamente com todos os nomes que já estavam na lista, um a um.' },
  { id: 'opt-dividida', text: 'Estratégia B: Agrupar os nomes por compartimentos alfabéticos antes de ordenar cada subgrupo isoladamente.' }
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
    title: 'Considere o comportamento diante do crescimento',
    message: 'Reflita sobre como o esforço de processamento se comporta quando o volume de dados é multiplicado por cem ou por mil.'
  };
}
if (state.selectedOption === 'opt-dividida') {
  return {
    isCorrect: true,
    title: 'Resistência à escala',
    message: 'Quando particionamos o problema em categorias menores, a quantidade de comparações necessárias não explode com o aumento dos dados. Essa estratégia sustenta a elegância mesmo sob grande volume de trabalho.'
  };
}
if (state.selectedOption === 'opt-manual') {
  return {
    isCorrect: false,
    title: 'Pense no crescimento do esforço',
    message: 'Imagine ter que comparar o nome número 3.000 contra 2.999 nomes já existentes. O que acontece com o tempo total gasto à medida que a lista continua crescendo sem uma estrutura de divisão?'
  };
}
return {
  isCorrect: false,
  title: 'Considere o comportamento diante do crescimento',
  message: 'Reflita sobre como o esforço de processamento se comporta quando o volume de dados é multiplicado por cem ou por mil.'
};
}
    },
    {
      stepId: "step-5-sintese-da-elegancia",
      stepType: "fill_in_the_blank",
      title: "Consolidação do Critério",
      hook: "Quando removemos tudo o que é supérfluo e mantemos apenas o estritamente essencial, alcançamos a máxima clareza.",
      instruction: "Complete a afirmação digitando o pilar que busca expressar uma solução sem rodeios, utilizando o mínimo de passos necessários para cumprir sua tarefa com precisão.",
      initialState: {"input_value": ""},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 230');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.marginBottom = '16px';

svg.innerHTML = `
  <!-- Base e coluna central da balança -->
  <line x1="130" y1="205" x2="250" y2="205" stroke="#475569" stroke-width="6" stroke-linecap="round"/>
  <path d="M 178 205 L 190 115 L 202 205 Z" fill="#94a3b8" stroke="#475569" stroke-width="2.5" stroke-linejoin="round"/>

  <!-- Haste inclinada mostrando o peso excessivo dos 18 passos -->
  <g transform="translate(190, 115) rotate(-12)">
    <line x1="-115" y1="0" x2="115" y2="0" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
    <circle cx="0" cy="0" r="7" fill="#2563eb" stroke="#ffffff" stroke-width="2"/>

    <!-- Prato Esquerdo (Pesado: 18 passos) -->
    <g transform="translate(-110, 0) rotate(12)">
      <line x1="0" y1="0" x2="-24" y2="38" stroke="#94a3b8" stroke-width="2"/>
      <line x1="0" y1="0" x2="24" y2="38" stroke="#94a3b8" stroke-width="2"/>
      <line x1="-38" y1="38" x2="38" y2="38" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
      <rect x="-34" y="-30" width="68" height="66" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="2.5"/>
      <text x="0" y="3" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">18</text>
    </g>

    <!-- Prato Direito (Leve e Elegante: 3 passos) -->
    <g transform="translate(110, 0) rotate(12)">
      <line x1="0" y1="0" x2="-24" y2="38" stroke="#94a3b8" stroke-width="2"/>
      <line x1="0" y1="0" x2="24" y2="38" stroke="#94a3b8" stroke-width="2"/>
      <line x1="-38" y1="38" x2="38" y2="38" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
      <rect x="-26" y="-10" width="52" height="46" rx="8" fill="#2563eb" stroke="#ffffff" stroke-width="2"/>
      <text x="0" y="13" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">3</text>
    </g>
  </g>
`;
containerEl.appendChild(svg);

const quoteBox = document.createElement('div');
quoteBox.className = 'statement-quote';
quoteBox.style.marginBottom = '16px';
quoteBox.innerHTML = 'Entre soluções equivalentes, aquela que atinge o objetivo sem desperdício de passos possui maior <strong>________</strong> operacional.';
containerEl.appendChild(quoteBox);

const inputWrap = document.createElement('div');
inputWrap.style.display = 'flex';
inputWrap.style.justifyContent = 'center';

const input = document.createElement('input');
input.type = 'text';
input.placeholder = 'Digite o conceito aqui...';
input.value = state.input_value || '';
input.autocomplete = 'off';
input.style.width = '100%';
input.style.minHeight = '50px';
input.style.padding = '10px 16px';
input.style.fontSize = '18px';
input.style.fontWeight = '600';
input.style.border = '2px solid #cbd5e1';
input.style.borderRadius = '10px';
input.style.outline = 'none';
input.style.color = '#0f172a';
input.style.boxSizing = 'border-box';

input.addEventListener('focus', () => {
  input.style.borderColor = '#2563eb';
});
input.addEventListener('blur', () => {
  input.style.borderColor = '#cbd5e1';
});
input.addEventListener('input', (e) => {
  state.input_value = e.target.value;
  onInteract(Object.assign({}, state, { input_value: e.target.value }));
});

inputWrap.appendChild(input);
containerEl.appendChild(inputWrap);
},
      validate: function(state) {
const raw = (state && state.input_value ? String(state.input_value) : '').trim().toLowerCase();
const normalized = raw.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

if (!normalized) {
  return {
    isCorrect: false,
    title: 'Pense no conceito de poupar recursos',
    message: 'Qual termo representa a característica de realizar uma tarefa sem gastar passos extras desnecessários?'
  };
}

if (normalized === 'economia' || normalized === 'eficiencia') {
  return {
    isCorrect: true,
    title: 'Raciocínio apurado',
    message: 'A economia de passos, combinada à clareza estrutural, define o refinamento de um raciocínio computacional elegante: entregar o máximo de eficácia com a menor complexidade possível.'
  };
}

if (normalized === 'velocidade' || normalized === 'forca' || normalized === 'rapidez') {
  return {
    isCorrect: false,
    title: 'Foco no uso criterioso de instruções',
    message: 'Não estamos tratando apenas de rapidez do relógio, mas de evitar o desperdício de comandos e recursos no algoritmo. Qual palavra expressa a gestão comedida e sem sobras?'
  };
}

if (normalized === 'complexidade') {
  return {
    isCorrect: false,
    title: 'Menos é mais',
    message: 'Uma solução elegante busca reduzir a complexidade, e não aumentá-la. Qual atributo positivo representa gastar apenas o necessário?'
  };
}

return {
  isCorrect: false,
  title: 'Pense no conceito de poupar recursos',
  message: 'Qual termo representa a característica de realizar uma tarefa sem gastar passos extras desnecessários?'
};
}
    }
  ]
};
