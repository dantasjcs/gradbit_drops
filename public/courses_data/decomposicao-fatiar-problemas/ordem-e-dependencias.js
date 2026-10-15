/**
 * Módulo de Lição Interativa: O Que Vem Primeiro? Dependências
 * Curso: decomposicao-fatiar-problemas
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "decomposicao-fatiar-problemas",
  lessonId: "ordem-e-dependencias",
  title: "O Que Vem Primeiro? Dependências",
  description: "Descubra como identificar quais tarefas exigem pré-requisitos obrigatórios antes de começarem, evitando retrabalho e bloqueios.",
  steps: [
    {
      stepId: "step-1-sequencia-cotidiana",
      stepType: "multiple_choice",
      title: "A Ordem Natural dos Fatos",
      hook: "Depois de fatiar um grande problema em pedaços menores, surge uma dúvida crucial: podemos resolver as partes em qualquer ordem?",
      instruction: "Pense no ato de se calçar pela manhã. Se você tiver diante de si as tarefas de colocar as meias e calçar os sapatos, qual sequência evita que você tenha que desfazer o trabalho já feito?",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 200');
svg.style.width = '100%';
svg.style.height = 'auto';

svg.innerHTML = `
  <defs>
    <marker id="arrow1" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>
  <line x1="40" y1="165" x2="340" y2="165" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5,5" />
  <g transform="translate(55, 35)">
    <path d="M 25 10 L 55 10 L 55 75 C 55 92 75 95 85 100 C 95 105 95 120 75 120 L 25 120 C 15 120 15 105 15 90 Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5" stroke-linejoin="round" />
    <path d="M 25 25 L 55 25 M 25 34 L 55 34" stroke="#2563eb" stroke-width="3" />
    <path d="M 65 98 C 88 98 92 120 72 120" fill="none" stroke="#cbd5e1" stroke-width="2" />
    <text x="52" y="152" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#334155" text-anchor="middle">Meia</text>
  </g>
  <line x1="165" y1="105" x2="215" y2="105" stroke="#2563eb" stroke-width="3" marker-end="url(#arrow1)" />
  <g transform="translate(225, 45)">
    <path d="M 15 35 L 45 35 L 55 60 L 95 68 C 110 72 112 95 95 95 L 15 95 C 8 95 8 75 15 35 Z" fill="#f8fafc" stroke="#475569" stroke-width="2.5" stroke-linejoin="round" />
    <rect x="8" y="95" width="100" height="12" rx="5" fill="#94a3b8" stroke="#475569" stroke-width="2" />
    <line x1="46" y1="45" x2="60" y2="40" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round" />
    <line x1="51" y1="55" x2="65" y2="50" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round" />
    <text x="58" y="142" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#334155" text-anchor="middle">Sapato</text>
  </g>
`;
containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Calçar os sapatos primeiro e, em seguida, vestir as meias por cima.' },
  { id: 'opt-2', text: 'Vestir as meias primeiro e, logo depois, calçar os sapatos.' },
  { id: 'opt-3', text: 'A ordem é indiferente, pois o resultado final de conforto e ajuste será idêntico.' }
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
  return { isCorrect: false, title: 'Selecione uma opção', message: 'Escolha uma das alternativas para verificar a sequência lógica.' };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: true,
    title: 'Percepção imediata',
    message: 'Determinadas tarefas exigem que o estado do mundo mude antes que a próxima etapa faça sentido físico. O sapato cobre o pé, de modo que a meia precisa entrar antes para não gerar retrabalho.'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Pense no encaixe físico',
    message: 'Se você prender o sapato no pé primeiro, o que aconteceria se tentasse vestir a meia por baixo dele? Seria possível sem tirar o sapato novamente?'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Observe a sobreposição',
    message: 'Vestir a meia sobre o sapato cumpre o mesmo objetivo de conforto e proteção do pé? O que você precisaria fazer para corrigir isso?'
  };
}
return {
  isCorrect: false,
  title: 'Analise a precedência',
  message: 'Observe qual das duas ações depende da posição direta em contato com a pele antes de receber a camada externa.'
};
}
    },
    {
      stepId: "step-2-construcao-da-parede",
      stepType: "svg_interactive",
      title: "A Armadilha do Retrabalho",
      hook: "Em uma obra, uma equipe foi contratada para pintar uma parede de tijolos e passar a massa corrida de acabamento.",
      instruction: "Arraste os três blocos de processo para a esteira numerada (Posições 1, 2 e 3) organizando a ordem lógica da construção para que nenhuma etapa precise ser refeita.",
      initialState: {"pos_1": "Pintura final com tinta", "pos_2": "Assentamento dos tijolos", "pos_3": "Aplicação da massa de reboco"},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

const slotY = [24, 102, 180];
const slotH = 56;
const slotX = 62;
const slotW = 302;

for (let i = 0; i < 3; i++) {
  const gSlot = document.createElementNS(svgNS, 'g');
  const badge = document.createElementNS(svgNS, 'circle');
  badge.setAttribute('cx', '30');
  badge.setAttribute('cy', String(slotY[i] + slotH / 2));
  badge.setAttribute('r', '20');
  badge.setAttribute('fill', '#f1f5f9');
  badge.setAttribute('stroke', '#94a3b8');
  badge.setAttribute('stroke-width', '2');
  gSlot.appendChild(badge);

  const num = document.createElementNS(svgNS, 'text');
  num.setAttribute('x', '30');
  num.setAttribute('y', String(slotY[i] + slotH / 2));
  num.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  num.setAttribute('font-size', '20');
  num.setAttribute('font-weight', '700');
  num.setAttribute('fill', '#334155');
  num.setAttribute('text-anchor', 'middle');
  num.setAttribute('dominant-baseline', 'central');
  num.textContent = String(i + 1);
  gSlot.appendChild(num);

  const rect = document.createElementNS(svgNS, 'rect');
  rect.setAttribute('x', String(slotX));
  rect.setAttribute('y', String(slotY[i]));
  rect.setAttribute('width', String(slotW));
  rect.setAttribute('height', String(slotH));
  rect.setAttribute('rx', '10');
  rect.setAttribute('fill', '#f8fafc');
  rect.setAttribute('stroke', '#cbd5e1');
  rect.setAttribute('stroke-width', '2');
  rect.setAttribute('stroke-dasharray', '5,5');
  gSlot.appendChild(rect);

  svg.appendChild(gSlot);
}

const items = [
  'Pintura final com tinta',
  'Assentamento dos tijolos',
  'Aplicação da massa de reboco'
];

const cardElements = {};

function getSlotOfItem(itemText) {
  if (state.pos_1 === itemText) return 0;
  if (state.pos_2 === itemText) return 1;
  return 2;
}

items.forEach(itemText => {
  const slotIdx = getSlotOfItem(itemText);
  const gCard = document.createElementNS(svgNS, 'g');
  gCard.style.cursor = 'grab';
  gCard.style.transition = 'transform 0.2s ease';
  gCard.setAttribute('transform', `translate(${slotX}, ${slotY[slotIdx]})`);

  const bg = document.createElementNS(svgNS, 'rect');
  bg.setAttribute('x', '0');
  bg.setAttribute('y', '0');
  bg.setAttribute('width', String(slotW));
  bg.setAttribute('height', String(slotH));
  bg.setAttribute('rx', '10');
  bg.setAttribute('fill', '#334155');
  bg.setAttribute('stroke', '#2563eb');
  bg.setAttribute('stroke-width', '2');
  gCard.appendChild(bg);

  const handleCircle = document.createElementNS(svgNS, 'circle');
  handleCircle.setAttribute('cx', String(slotW - 28));
  handleCircle.setAttribute('cy', String(slotH / 2));
  handleCircle.setAttribute('r', '16');
  handleCircle.setAttribute('fill', '#2563eb');
  handleCircle.setAttribute('stroke', '#ffffff');
  handleCircle.setAttribute('stroke-width', '2');
  gCard.appendChild(handleCircle);

  const cy = slotH / 2;
  const cx = slotW - 24;
  handleCircle.setAttribute('cx', String(cx));
  handleCircle.setAttribute('cy', String(cy));
  handleCircle.setAttribute('r', '15');
  const gripLines = document.createElementNS(svgNS, 'path');
  gripLines.setAttribute('d', `M ${cx - 4} ${cy - 4} L ${cx + 4} ${cy - 4} M ${cx - 4} ${cy} L ${cx + 4} ${cy} M ${cx - 4} ${cy + 4} L ${cx + 4} ${cy + 4}`);
  gripLines.setAttribute('stroke', '#ffffff');
  gripLines.setAttribute('stroke-width', '2');
  gripLines.setAttribute('stroke-linecap', 'round');
  gCard.appendChild(gripLines);

  const label = document.createElementNS(svgNS, 'text');
  label.setAttribute('x', '14');
  label.setAttribute('y', String(slotH / 2));
  label.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  label.setAttribute('font-size', '13.5');
  label.setAttribute('font-weight', '600');
  label.setAttribute('fill', '#ffffff');
  label.setAttribute('dominant-baseline', 'central');
  label.textContent = itemText;
  gCard.appendChild(label);

  cardElements[itemText] = gCard;
  svg.appendChild(gCard);

  let isDragging = false;
  let startY = 0;
  let initialSlot = 0;

  gCard.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    isDragging = true;
    initialSlot = getSlotOfItem(itemText);
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    startY = svgP.y - slotY[initialSlot];
    gCard.style.transition = 'none';
    gCard.style.cursor = 'grabbing';
    svg.appendChild(gCard);
    gCard.setPointerCapture(e.pointerId);
    helpers.playSound('grab');
  });

  gCard.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    const newY = Math.max(8, Math.min(200, svgP.y - startY));
    gCard.setAttribute('transform', `translate(${slotX}, ${newY})`);
  });

  const finishDrag = (e) => {
    if (!isDragging) return;
    isDragging = false;
    gCard.style.cursor = 'grab';
    gCard.style.transition = 'transform 0.2s ease';

    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    const currentCenterY = svgP.y - startY + slotH / 2;

    let closestSlot = 0;
    let minDist = Infinity;
    for (let i = 0; i < 3; i++) {
      const dist = Math.abs(currentCenterY - (slotY[i] + slotH / 2));
      if (dist < minDist) {
        minDist = dist;
        closestSlot = i;
      }
    }

    if (closestSlot !== initialSlot) {
      const keys = ['pos_1', 'pos_2', 'pos_3'];
      const otherItem = state[keys[closestSlot]];
      state[keys[closestSlot]] = itemText;
      state[keys[initialSlot]] = otherItem;
      helpers.playSound('snap');
      onInteract(Object.assign({}, state));
    } else {
      helpers.playSound('release');
    }

    items.forEach(txt => {
      const sIdx = getSlotOfItem(txt);
      cardElements[txt].setAttribute('transform', `translate(${slotX}, ${slotY[sIdx]})`);
    });
  };

  gCard.addEventListener('pointerup', finishDrag);
  gCard.addEventListener('pointercancel', finishDrag);
});

containerEl.appendChild(svg);
},
      validate: function(state) {
if (state.pos_1 === 'Assentamento dos tijolos' && state.pos_2 === 'Aplicação da massa de reboco' && state.pos_3 === 'Pintura final com tinta') {
  return {
    isCorrect: true,
    title: 'Construção sólida',
    message: 'Não há onde aplicar massa se não houver tijolos erguidos, e pintar sobre o tijolo antes da massa significaria perder toda a tinta quando a massa viesse por cima. Cada etapa prepara a superfície necessária para a seguinte.'
  };
}

const order = [state.pos_1, state.pos_2, state.pos_3];
const idxTijolos = order.indexOf('Assentamento dos tijolos');
const idxMassa = order.indexOf('Aplicação da massa de reboco');
const idxPintura = order.indexOf('Pintura final com tinta');

if (idxMassa < idxTijolos) {
  return {
    isCorrect: false,
    title: 'Cadê a sustentação?',
    message: 'A massa precisa de uma superfície física para ser espalhada. Onde ela se sustentaria se os tijolos ainda não estivessem no lugar?'
  };
}

if (idxPintura < idxMassa) {
  return {
    isCorrect: false,
    title: 'Pense no destino do material',
    message: 'Se você passar a tinta colorida diretamente no tijolo e depois cobrir tudo com a massa de reboco cinza, o que acontecerá com a camada de tinta que você acabou de aplicar?'
  };
}

return {
  isCorrect: false,
  title: 'Examine as bases',
  message: 'Pergunte-se: qual dessas tarefas cria a base estrutural que permite a existência de todas as outras?'
};
}
    },
    {
      stepId: "step-3-o-conceito-de-dependencia",
      stepType: "conceptual_screen",
      title: "O Conceito de Dependência",
      hook: "Quando uma tarefa só pode começar após outra estar pronta, dizemos que existe uma dependência entre elas.",
      instruction: "Observe o diagrama e compreenda a relação fundamental de pré-requisito antes de prosseguir.",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.style.width = '100%';
svg.style.height = 'auto';

svg.innerHTML = `
  <defs>
    <marker id="arrowDep" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>
  <line x1="55" y1="115" x2="325" y2="115" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4,4" />
  <line x1="105" y1="115" x2="138" y2="115" stroke="#2563eb" stroke-width="3" marker-end="url(#arrowDep)" />
  <line x1="235" y1="115" x2="268" y2="115" stroke="#2563eb" stroke-width="3" marker-end="url(#arrowDep)" />
  <g transform="translate(60, 115)">
    <circle cx="0" cy="0" r="42" fill="#f8fafc" stroke="#64748b" stroke-width="2.5" />
    <text x="0" y="-10" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">A</text>
    <text x="0" y="14" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">Fundação</text>
  </g>
  <g transform="translate(190, 115)">
    <circle cx="0" cy="0" r="42" fill="#f8fafc" stroke="#64748b" stroke-width="2.5" />
    <text x="0" y="-10" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">B</text>
    <text x="0" y="14" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">Paredes</text>
  </g>
  <g transform="translate(320, 115)">
    <circle cx="0" cy="0" r="42" fill="#f8fafc" stroke="#64748b" stroke-width="2.5" />
    <text x="0" y="-10" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">C</text>
    <text x="0" y="14" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">Telhado</text>
  </g>
  <text x="190" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#475569" text-anchor="middle">Fluxo de Pré-requisitos</text>
`;
containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.textContent = 'Cada seta indica que a próxima etapa requer a conclusão da anterior: as paredes dependem da fundação pronta, e o telhado depende das paredes erguidas.';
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
      stepId: "step-4-identificando-o-bloqueio",
      stepType: "multiple_choice",
      title: "Quem Bloqueia Quem?",
      hook: "Imagine que você está preparando um bolo. Você já separou os ingredientes e untou a forma, mas a massa ainda está crua na tigela.",
      instruction: "Se o forno ainda estiver desligado e frio, qual é a dependência direta necessária para que a etapa 'Colocar a massa para assar' possa ter sucesso?",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 210');
svg.style.width = '100%';
svg.style.height = 'auto';

svg.innerHTML = `
  <defs>
    <marker id="arrow4" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>
  <g transform="translate(18, 60)">
    <path d="M 10 35 L 85 35 C 85 75 68 88 47.5 88 C 27 88 10 75 10 35 Z" fill="#f8fafc" stroke="#64748b" stroke-width="2.5" />
    <path d="M 15 45 Q 30 52 47.5 45 T 80 45" fill="none" stroke="#2563eb" stroke-width="2.5" />
    <text x="47.5" y="115" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#334155" text-anchor="middle">Massa</text>
  </g>
  <line x1="112" y1="105" x2="135" y2="105" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrow4)" />
  <g transform="translate(142, 35)">
    <rect x="0" y="15" width="96" height="90" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="2.5" />
    <rect x="12" y="35" width="72" height="52" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2" />
    <circle cx="26" cy="25" r="4" fill="#64748b" />
    <circle cx="48" cy="25" r="4" fill="#64748b" />
    <circle cx="70" cy="25" r="4" fill="#64748b" />
    <rect x="43" y="44" width="10" height="28" rx="5" fill="#ffffff" stroke="#475569" stroke-width="1.5" />
    <circle cx="48" cy="70" r="7" fill="#2563eb" />
    <text x="48" y="138" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#334155" text-anchor="middle">Forno Frio</text>
  </g>
  <line x1="245" y1="105" x2="268" y2="105" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrow4)" />
  <g transform="translate(275, 55)">
    <rect x="12" y="42" width="70" height="38" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5" />
    <path d="M 12 54 Q 25 62 36 54 T 60 54 T 82 54" fill="none" stroke="#94a3b8" stroke-width="2" />
    <line x1="4" y1="80" x2="90" y2="80" stroke="#64748b" stroke-width="3" stroke-linecap="round" />
    <text x="47" y="120" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#334155" text-anchor="middle">Bolo</text>
  </g>
`;
containerEl.appendChild(svg);

const options = [
  { id: 'opt-confeitar', text: 'A etapa de confeitar e decorar o bolo precisa estar terminada.' },
  { id: 'opt-preaquecer', text: 'O forno precisa ter atingido a temperatura adequada de cozimento.' },
  { id: 'opt-lavar', text: 'Todas as louças da cozinha precisam ter sido lavadas e guardadas.' },
  { id: 'opt-cortar', text: 'O bolo precisa ter sido fatiado em pedaços individuais.' }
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
  return { isCorrect: false, title: 'Selecione uma alternativa', message: 'Escolha qual pré-requisito permite que a massa asse corretamente.' };
}
if (state.selectedOption === 'opt-preaquecer') {
  return {
    isCorrect: true,
    title: 'Causa e efeito claros',
    message: 'A massa crua não se transforma em bolo se colocada em um compartimento frio. O estado térmico do forno é um pré-requisito indispensável para a ação de assar.'
  };
}
if (state.selectedOption === 'opt-confeitar') {
  return {
    isCorrect: false,
    title: 'Pense no estado da matéria',
    message: 'Como seria possível espalhar cobertura sobre uma massa que ainda está em estado líquido na tigela?'
  };
}
if (state.selectedOption === 'opt-lavar') {
  return {
    isCorrect: false,
    title: 'Diferencie independência de dependência',
    message: 'Lavar a louça usada afeta diretamente a temperatura interna da massa no forno, ou é uma tarefa paralela que não altera o cozimento?'
  };
}
return {
  isCorrect: false,
  title: 'Examine a condição necessária',
  message: 'Pergunte-se: qual elemento do ambiente precisa mudar para que a massa crua comece a assar no instante em que entrar no forno?'
};
}
    },
    {
      stepId: "step-5-tarefas-independentes-vs-dependentes",
      stepType: "svg_interactive",
      title: "Paralelo ou Obrigatório?",
      hook: "Nem tudo no mundo precisa esperar. Descobrir tarefas independentes poupa tempo valioso.",
      instruction: "Conecte as tarefas que DEPENDEM da conclusão de 'Lavar as Maçãs' arrastando o conector de ligação até elas. Deixe livres as tarefas que podem acontecer de forma independente.",
      initialState: {"connected_targets": []},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

const srcAnchor = { x: 122, y: 130 };
const targets = [
  { id: 'Cortar as Maçãs', lines: ['Cortar as', 'Maçãs'], y: 20, anchorY: 48 },
  { id: 'Comprar o Açúcar', lines: ['Comprar o', 'Açúcar'], y: 102, anchorY: 130 },
  { id: 'Comer a Maçã com Casca', lines: ['Comer a Maçã', 'com Casca'], y: 184, anchorY: 212 }
];
const targetAnchorX = 212;

const linesGroup = document.createElementNS(svgNS, 'g');
svg.appendChild(linesGroup);

const dragLine = document.createElementNS(svgNS, 'line');
dragLine.setAttribute('x1', String(srcAnchor.x));
dragLine.setAttribute('y1', String(srcAnchor.y));
dragLine.setAttribute('x2', String(srcAnchor.x));
dragLine.setAttribute('y2', String(srcAnchor.y));
dragLine.setAttribute('stroke', '#2563eb');
dragLine.setAttribute('stroke-width', '3');
dragLine.setAttribute('stroke-dasharray', '5,5');
dragLine.style.display = 'none';
svg.appendChild(dragLine);

const srcBox = document.createElementNS(svgNS, 'g');
srcBox.innerHTML = `
  <rect x="10" y="92" width="112" height="76" rx="10" fill="#475569" stroke="#334155" stroke-width="2" />
  <text x="66" y="120" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">Lavar as</text>
  <text x="66" y="142" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">Maçãs</text>
`;
svg.appendChild(srcBox);

const targetCircles = {};

targets.forEach(t => {
  const gT = document.createElementNS(svgNS, 'g');
  gT.style.cursor = 'pointer';

  const rect = document.createElementNS(svgNS, 'rect');
  rect.setAttribute('x', String(targetAnchorX));
  rect.setAttribute('y', String(t.y));
  rect.setAttribute('width', '158');
  rect.setAttribute('height', '56');
  rect.setAttribute('rx', '10');
  rect.setAttribute('fill', '#334155');
  rect.setAttribute('stroke', '#94a3b8');
  rect.setAttribute('stroke-width', '2');
  gT.appendChild(rect);

  const t1 = document.createElementNS(svgNS, 'text');
  t1.setAttribute('x', String(targetAnchorX + 84));
  t1.setAttribute('y', String(t.y + 19));
  t1.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  t1.setAttribute('font-size', '17');
  t1.setAttribute('font-weight', '700');
  t1.setAttribute('fill', '#ffffff');
  t1.setAttribute('text-anchor', 'middle');
  t1.setAttribute('dominant-baseline', 'central');
  t1.textContent = t.lines[0];
  gT.appendChild(t1);

  const t2 = document.createElementNS(svgNS, 'text');
  t2.setAttribute('x', String(targetAnchorX + 84));
  t2.setAttribute('y', String(t.y + 39));
  t2.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  t2.setAttribute('font-size', '17');
  t2.setAttribute('font-weight', '700');
  t2.setAttribute('fill', '#ffffff');
  t2.setAttribute('text-anchor', 'middle');
  t2.setAttribute('dominant-baseline', 'central');
  t2.textContent = t.lines[1];
  gT.appendChild(t2);

  const anchor = document.createElementNS(svgNS, 'circle');
  anchor.setAttribute('cx', String(targetAnchorX));
  anchor.setAttribute('cy', String(t.anchorY));
  anchor.setAttribute('r', '14');
  anchor.setAttribute('fill', '#f8fafc');
  anchor.setAttribute('stroke', '#94a3b8');
  anchor.setAttribute('stroke-width', '2.5');
  gT.appendChild(anchor);

  const touchArea = document.createElementNS(svgNS, 'circle');
  touchArea.setAttribute('cx', String(targetAnchorX));
  touchArea.setAttribute('cy', String(t.anchorY));
  touchArea.setAttribute('r', '28');
  touchArea.setAttribute('fill', 'transparent');
  gT.appendChild(touchArea);

  targetCircles[t.id] = { anchor, rect };

  gT.addEventListener('click', () => {
    toggleTarget(t.id);
  });

  svg.appendChild(gT);
});

const srcHandleGroup = document.createElementNS(svgNS, 'g');
srcHandleGroup.style.cursor = 'grab';
srcHandleGroup.innerHTML = `
  <circle cx="${srcAnchor.x}" cy="${srcAnchor.y}" r="28" fill="transparent" />
  <circle cx="${srcAnchor.x}" cy="${srcAnchor.y}" r="22" fill="#2563eb" opacity="0.18" />
  <circle cx="${srcAnchor.x}" cy="${srcAnchor.y}" r="16" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
`;
svg.appendChild(srcHandleGroup);

function updateConnectionsUI() {
  linesGroup.innerHTML = '';
  const connected = Array.isArray(state.connected_targets) ? state.connected_targets : [];
  targets.forEach(t => {
    const isConn = connected.includes(t.id);
    const ui = targetCircles[t.id];
    if (isConn) {
      ui.anchor.setAttribute('fill', '#2563eb');
      ui.anchor.setAttribute('stroke', '#ffffff');
      ui.rect.setAttribute('stroke', '#2563eb');
      const l = document.createElementNS(svgNS, 'line');
      l.setAttribute('x1', String(srcAnchor.x));
      l.setAttribute('y1', String(srcAnchor.y));
      l.setAttribute('x2', String(targetAnchorX));
      l.setAttribute('y2', String(t.anchorY));
      l.setAttribute('stroke', '#2563eb');
      l.setAttribute('stroke-width', '3.5');
      linesGroup.appendChild(l);
    } else {
      ui.anchor.setAttribute('fill', '#f8fafc');
      ui.anchor.setAttribute('stroke', '#94a3b8');
      ui.rect.setAttribute('stroke', '#94a3b8');
    }
  });
}

function toggleTarget(targetId) {
  const list = Array.isArray(state.connected_targets) ? state.connected_targets.slice() : [];
  const idx = list.indexOf(targetId);
  if (idx >= 0) {
    list.splice(idx, 1);
    helpers.playSound('click');
  } else {
    list.push(targetId);
    helpers.playSound('snap');
  }
  state.connected_targets = list;
  onInteract(Object.assign({}, state, { connected_targets: list }));
  updateConnectionsUI();
}

let dragging = false;
srcHandleGroup.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  dragging = true;
  dragLine.style.display = 'block';
  dragLine.setAttribute('x2', String(srcAnchor.x));
  dragLine.setAttribute('y2', String(srcAnchor.y));
  srcHandleGroup.setPointerCapture(e.pointerId);
  helpers.playSound('grab');
});

srcHandleGroup.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
  dragLine.setAttribute('x2', String(svgP.x));
  dragLine.setAttribute('y2', String(svgP.y));
});

const endDrag = (e) => {
  if (!dragging) return;
  dragging = false;
  dragLine.style.display = 'none';
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());

  let hitTarget = null;
  targets.forEach(t => {
    const inBox = svgP.x >= targetAnchorX - 35 && svgP.x <= targetAnchorX + 160 && svgP.y >= t.y - 12 && svgP.y <= t.y + 68;
    if (inBox) hitTarget = t.id;
  });

  if (hitTarget) {
    toggleTarget(hitTarget);
  } else {
    helpers.playSound('release');
  }
};

srcHandleGroup.addEventListener('pointerup', endDrag);
srcHandleGroup.addEventListener('pointercancel', endDrag);

updateConnectionsUI();
containerEl.appendChild(svg);
},
      validate: function(state) {
const conn = Array.isArray(state.connected_targets) ? state.connected_targets : [];
const hasCortar = conn.includes('Cortar as Maçãs');
const hasComer = conn.includes('Comer a Maçã com Casca');
const hasAcucar = conn.includes('Comprar o Açúcar');

if (hasCortar && hasComer && !hasAcucar) {
  return {
    isCorrect: true,
    title: 'Discernimento preciso',
    message: 'Você só deve cortar ou comer maçãs limpas se quiser evitar contaminação. No entanto, comprar o açúcar no mercado independe totalmente de as maçãs estarem lavadas na pia da cozinha.'
  };
}

if (hasAcucar) {
  return {
    isCorrect: false,
    title: 'Pense no local e nos recursos',
    message: 'Para que alguém no supermercado compre açúcar, é indispensável que a torneira da pia da cozinha esteja ligada lavando maçãs naquele mesmo instante?'
  };
}

if (!hasCortar) {
  return {
    isCorrect: false,
    title: 'Observe a higiene do corte',
    message: 'Se cortarmos a fruta antes de limpá-la, a lâmina da faca não levará as impurezas da casca para dentro da polpa?'
  };
}

return {
  isCorrect: false,
  title: 'Avalie a exigência real',
  message: 'Analise cada ação separadamente: ela fica fisicamente inviabilizada ou prejudicada se a fruta ainda estiver suja?'
};
}
    },
    {
      stepId: "step-6-sintese-da-decomposicao-ordenada",
      stepType: "fill_in_the_blank",
      title: "A Linha de Chegada do Planejamento",
      hook: "Quando fatiamos um grande problema, cada pedaço recebe um papel. Mas uma tarefa que precisa de um resultado prévio é chamada de...",
      instruction: "Complete a afirmação fundamental sobre a relação entre etapas sucessivas.",
      initialState: {"value": ""},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 185');
svg.style.width = '100%';
svg.style.height = 'auto';

svg.innerHTML = `
  <defs>
    <marker id="arrowGear" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>
  <line x1="45" y1="92" x2="335" y2="92" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5,5" />
  <g transform="translate(135, 92)">
    <circle cx="0" cy="0" r="46" fill="none" stroke="#475569" stroke-width="12" stroke-dasharray="14,10" />
    <circle cx="0" cy="0" r="38" fill="#f8fafc" stroke="#475569" stroke-width="3" />
    <circle cx="0" cy="0" r="14" fill="#2563eb" />
    <text x="0" y="68" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#334155" text-anchor="middle">Etapa 1</text>
  </g>
  <g transform="translate(238, 92)">
    <circle cx="0" cy="0" r="46" fill="none" stroke="#64748b" stroke-width="12" stroke-dasharray="14,10" stroke-dashoffset="12" />
    <circle cx="0" cy="0" r="38" fill="#f8fafc" stroke="#64748b" stroke-width="3" />
    <circle cx="0" cy="0" r="14" fill="#2563eb" />
    <text x="0" y="68" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#334155" text-anchor="middle">Etapa 2</text>
  </g>
  <path d="M 110 32 Q 186 8 262 32" fill="none" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrowGear)" />
`;
containerEl.appendChild(svg);

const quoteBox = document.createElement('div');
quoteBox.className = 'statement-quote';
quoteBox.style.display = 'flex';
quoteBox.style.flexDirection = 'column';
quoteBox.style.gap = '12px';

const sentence = document.createElement('div');
sentence.innerHTML = 'Uma etapa que não pode começar antes da conclusão de outra possui uma <strong>________</strong> em relação a ela.';
quoteBox.appendChild(sentence);

const input = document.createElement('input');
input.type = 'text';
input.placeholder = 'Digite a palavra...';
input.value = state.value || '';
input.autocomplete = 'off';
input.style.width = '100%';
input.style.minHeight = '48px';
input.style.padding = '10px 14px';
input.style.fontSize = '18px';
input.style.fontWeight = '700';
input.style.borderRadius = '10px';
input.style.border = '2px solid #94a3b8';
input.style.backgroundColor = '#ffffff';
input.style.color = '#1e293b';
input.style.boxSizing = 'border-box';

input.addEventListener('input', (e) => {
  state.value = e.target.value;
  onInteract(Object.assign({}, state, { value: e.target.value }));
});

input.addEventListener('focus', () => {
  input.style.borderColor = '#2563eb';
  helpers.playSound('click');
});

input.addEventListener('blur', () => {
  input.style.borderColor = '#94a3b8';
});

quoteBox.appendChild(input);
containerEl.appendChild(quoteBox);
},
      validate: function(state) {
const val = (state.value || '').trim().toLowerCase();
if (!val) {
  return {
    isCorrect: false,
    title: 'Campo em branco',
    message: 'Preencha a lacuna com o conceito central estudado nesta lição.'
  };
}
if (val === 'dependência' || val === 'dependencia' || val === 'dependências' || val === 'dependencias') {
  return {
    isCorrect: true,
    title: 'Raciocínio consolidado',
    message: 'Reconhecer as dependências entre os pedaços de um problema garante que sua energia seja gasta naquilo que já pode ser feito agora, eliminando desperdício e retrabalho.'
  };
}
if (val === 'independência' || val === 'independencia') {
  return {
    isCorrect: false,
    title: 'Observe o sentido oposto',
    message: 'Se uma etapa precisa esperar pela outra para funcionar, ela é livre dessa outra ou está atrelada à sua conclusão?'
  };
}
if (val === 'preferência' || val === 'preferencia' || val === 'escolha') {
  return {
    isCorrect: false,
    title: 'Não é apenas questão de gosto',
    message: 'Quando falamos de regras lógicas ou físicas inescapáveis, como secar uma parede antes de pintá-la, trata-se de um vínculo necessário, não de uma mera escolha.'
  };
}
return {
  isCorrect: false,
  title: 'Termo de conexão',
  message: 'Lembre-se da palavra que usamos para descrever quando uma coisa depende diretamente da outra para acontecer.'
};
}
    }
  ]
};
