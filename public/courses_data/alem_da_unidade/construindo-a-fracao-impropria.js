/**
 * Módulo de Lição Interativa: Passando de Uma Pizza Inteira
 * Curso: alem-da-unidade
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "alem-da-unidade",
  lessonId: "construindo-a-fracao-impropria",
  title: "Passando de Uma Pizza Inteira",
  description: "Descubra como continuar contando pedaços mesmo depois de esvaziar a primeira caixa e compreenda por que o número de cima pode superar o de baixo.",
  steps: [
    {
      stepId: "step-1-contando-fatias",
      stepType: "hotspot_click",
      title: "Fatias na mesa",
      pedagogicalIntent: "Perceber visual e fisicamente que a contagem de fatias continua de forma natural ao abrir uma segunda pizza, sem alterar o tamanho de cada fatia.",
      hook: "Uma pizza inteira cortada em quatro fatias acabou de ser devorada, mas a fome continua.",
      instruction: "Selecione fatias até juntar exatamente 5 pedaços de pizza na mesa.",
      fillBlankTarget: "",
      initialState: {"selectedHotspots": []},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
if (!Array.isArray(state.selectedHotspots)) state.selectedHotspots = [];

const styleId = 'step-1-pizza-styles';
if (!document.getElementById(styleId)) {
  const st = document.createElement('style');
  st.id = styleId;
  st.textContent = `
    .pizza-slice-zone { cursor: pointer; transition: filter 0.18s ease; }
    .pizza-slice-zone:hover { filter: brightness(1.06); }
  `;
  const targetParent = document.head || document.body || containerEl;
  if (targetParent) targetParent.appendChild(st);
}

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto';
svg.style.overflow = 'visible';

const pizzas = [
  { cx: 100, cy: 110, r: 72, prefix: 'p1', label: 'Caixa 1' },
  { cx: 280, cy: 110, r: 72, prefix: 'p2', label: 'Caixa 2' }
];

function polarToCartesian(cx, cy, r, angleInDegrees) {
  const rad = (angleInDegrees - 90) * Math.PI / 180.0;
  return {
    x: cx + (r * Math.cos(rad)),
    y: cy + (r * Math.sin(rad))
  };
}

function createSlicePath(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
  return [
    'M', cx, cy,
    'L', start.x, start.y,
    'A', r, r, 0, largeArcFlag, 0, end.x, end.y,
    'Z'
  ].join(' ');
}

function renderScene() {
  svg.innerHTML = '';

  pizzas.forEach((p) => {
    const boxShadow = document.createElementNS(svgNS, 'rect');
    boxShadow.setAttribute('x', p.cx - 82);
    boxShadow.setAttribute('y', p.cy - 78);
    boxShadow.setAttribute('width', '164');
    boxShadow.setAttribute('height', '164');
    boxShadow.setAttribute('rx', '16');
    boxShadow.setAttribute('fill', '#cbd5e1');
    svg.appendChild(boxShadow);

    const box = document.createElementNS(svgNS, 'rect');
    box.setAttribute('x', p.cx - 82);
    box.setAttribute('y', p.cy - 82);
    box.setAttribute('width', '164');
    box.setAttribute('height', '164');
    box.setAttribute('rx', '16');
    box.setAttribute('fill', '#f8fafc');
    box.setAttribute('stroke', '#94a3b8');
    box.setAttribute('stroke-width', '2');
    svg.appendChild(box);

    for (let i = 0; i < 4; i++) {
      const sliceId = p.prefix + '-s' + (i + 1);
      const isSelected = state.selectedHotspots.includes(sliceId);
      const startA = i * 90;
      const endA = (i + 1) * 90;

      const g = document.createElementNS(svgNS, 'g');
      g.setAttribute('class', 'hotspot-zone pizza-slice-zone' + (isSelected ? ' selected' : ''));
      g.setAttribute('data-hotspot-id', sliceId);

      const crustPath = document.createElementNS(svgNS, 'path');
      crustPath.setAttribute('d', createSlicePath(p.cx, p.cy, p.r, startA, endA));
      crustPath.setAttribute('fill', isSelected ? '#d97706' : '#e2e8f0');
      crustPath.setAttribute('stroke', '#1e293b');
      crustPath.setAttribute('stroke-width', '2.5');
      crustPath.setAttribute('stroke-linejoin', 'round');
      g.appendChild(crustPath);

      const cheesePath = document.createElementNS(svgNS, 'path');
      cheesePath.setAttribute('d', createSlicePath(p.cx, p.cy, p.r - 9, startA, endA));
      cheesePath.setAttribute('fill', isSelected ? '#f59e0b' : '#f1f5f9');
      cheesePath.setAttribute('stroke', '#1e293b');
      cheesePath.setAttribute('stroke-width', '1.8');
      cheesePath.setAttribute('stroke-linejoin', 'round');
      g.appendChild(cheesePath);

      if (isSelected) {
        const midAngle = startA + 45;
        const pepPos = polarToCartesian(p.cx, p.cy, p.r * 0.48, midAngle);
        const pep = document.createElementNS(svgNS, 'circle');
        pep.setAttribute('cx', pepPos.x);
        pep.setAttribute('cy', pepPos.y);
        pep.setAttribute('r', '7');
        pep.setAttribute('fill', '#dc2626');
        pep.setAttribute('stroke', '#991b1b');
        pep.setAttribute('stroke-width', '1.5');
        g.appendChild(pep);
      }

      g.addEventListener('click', () => {
        helpers.playSound('click');
        const idx = state.selectedHotspots.indexOf(sliceId);
        if (idx >= 0) {
          state.selectedHotspots.splice(idx, 1);
        } else {
          state.selectedHotspots.push(sliceId);
        }
        state.selectedHotspot = sliceId;
        onInteract(Object.assign({}, state));
        renderScene();
      });

      svg.appendChild(g);
    }
  });

  const badgeBg = document.createElementNS(svgNS, 'rect');
  badgeBg.setAttribute('x', '115');
  badgeBg.setAttribute('y', '202');
  badgeBg.setAttribute('width', '150');
  badgeBg.setAttribute('height', '32');
  badgeBg.setAttribute('rx', '16');
  badgeBg.setAttribute('fill', '#eff6ff');
  badgeBg.setAttribute('stroke', '#bfdbfe');
  badgeBg.setAttribute('stroke-width', '1.5');
  svg.appendChild(badgeBg);

  const countText = document.createElementNS(svgNS, 'text');
  countText.setAttribute('x', '190');
  countText.setAttribute('y', '218');
  countText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  countText.setAttribute('font-size', '18');
  countText.setAttribute('font-weight', '700');
  countText.setAttribute('fill', '#2563eb');
  countText.setAttribute('text-anchor', 'middle');
  countText.setAttribute('dominant-baseline', 'central');
  const total = state.selectedHotspots.length;
  countText.textContent = total + (total === 1 ? ' fatia' : ' fatias');
  svg.appendChild(countText);
}

renderScene();
containerEl.appendChild(svg);
},
      validate: function(state) {
const count = Array.isArray(state.selectedHotspots) ? state.selectedHotspots.length : 0;
if (count === 5) {
  return {
    isCorrect: true,
    title: 'Contagem direta',
    message: 'Você completou as 4 fatias da primeira pizza e pegou mais 1 fatia da segunda caixa. No total, você reuniu 5 pedaços do mesmo tamanho.'
  };
}
if (count < 5) {
  return {
    isCorrect: false,
    title: 'Ainda faltam pedaços',
    message: 'Conte quantas fatias você já separou. Lembre-se de que a meta é reunir 5 fatias completas entre as caixas disponíveis.'
  };
}
return {
  isCorrect: false,
  title: 'Passou da conta',
  message: 'Você pegou mais fatias do que o planejado. Clique sobre os pedaços excedentes para removê-los e manter exatamente 5 fatias.'
};
}
    },
    {
      stepId: "step-2-significado-denominador",
      stepType: "multiple_choice",
      title: "O papel do número de baixo",
      pedagogicalIntent: "Compreender que o número de baixo (denominador) indica o padrão de corte de UMA única pizza inteira, e não a soma de todas as fatias de todas as caixas.",
      hook: "Juntamos 5 pedaços, e cada pizza foi fatiada em 4 partes iguais.",
      instruction: "Para escrever essa quantidade como uma fração, qual número deve ficar na parte de baixo?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 12px auto';

function polarToCartesian(cx, cy, r, angleInDegrees) {
  const rad = (angleInDegrees - 90) * Math.PI / 180.0;
  return {
    x: cx + (r * Math.cos(rad)),
    y: cy + (r * Math.sin(rad))
  };
}

function createSlicePath(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  return ['M', cx, cy, 'L', start.x, start.y, 'A', r, r, 0, '0', 0, end.x, end.y, 'Z'].join(' ');
}

const bracketPath = document.createElementNS(svgNS, 'path');
bracketPath.setAttribute('d', 'M 40 48 L 40 38 L 160 38 L 160 48');
bracketPath.setAttribute('fill', 'none');
bracketPath.setAttribute('stroke', '#2563eb');
bracketPath.setAttribute('stroke-width', '2.5');
bracketPath.setAttribute('stroke-linecap', 'round');
svg.appendChild(bracketPath);

const labelTop = document.createElementNS(svgNS, 'text');
labelTop.setAttribute('x', '100');
labelTop.setAttribute('y', '20');
labelTop.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
labelTop.setAttribute('font-size', '18');
labelTop.setAttribute('font-weight', '700');
labelTop.setAttribute('fill', '#2563eb');
labelTop.setAttribute('text-anchor', 'middle');
labelTop.setAttribute('dominant-baseline', 'central');
labelTop.textContent = '1 inteira = 4 fatias';
svg.appendChild(labelTop);

const configs = [
  { cx: 100, cy: 130, r: 62, activeSlices: [true, true, true, true] },
  { cx: 280, cy: 130, r: 62, activeSlices: [true, false, false, false] }
];

configs.forEach((p) => {
  const basePlate = document.createElementNS(svgNS, 'circle');
  basePlate.setAttribute('cx', p.cx);
  basePlate.setAttribute('cy', p.cy + 4);
  basePlate.setAttribute('r', p.r + 8);
  basePlate.setAttribute('fill', '#cbd5e1');
  svg.appendChild(basePlate);

  const plate = document.createElementNS(svgNS, 'circle');
  plate.setAttribute('cx', p.cx);
  plate.setAttribute('cy', p.cy);
  plate.setAttribute('r', p.r + 8);
  plate.setAttribute('fill', '#f8fafc');
  plate.setAttribute('stroke', '#94a3b8');
  plate.setAttribute('stroke-width', '2');
  svg.appendChild(plate);

  for (let i = 0; i < 4; i++) {
    const isFilled = p.activeSlices[i];
    const startA = i * 90;
    const endA = (i + 1) * 90;

    const crust = document.createElementNS(svgNS, 'path');
    crust.setAttribute('d', createSlicePath(p.cx, p.cy, p.r, startA, endA));
    crust.setAttribute('fill', isFilled ? '#d97706' : '#e2e8f0');
    crust.setAttribute('stroke', '#1e293b');
    crust.setAttribute('stroke-width', '2');
    crust.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(crust);

    const cheese = document.createElementNS(svgNS, 'path');
    cheese.setAttribute('d', createSlicePath(p.cx, p.cy, p.r - 8, startA, endA));
    cheese.setAttribute('fill', isFilled ? '#f59e0b' : '#f1f5f9');
    cheese.setAttribute('stroke', '#1e293b');
    cheese.setAttribute('stroke-width', '1.5');
    cheese.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(cheese);
  }
});

containerEl.appendChild(svg);

const options = [
  {
    id: 'opt-1',
    text: '4, porque esse é o número de fatias que forma uma pizza inteira'
  },
  {
    id: 'opt-2',
    text: '8, porque somamos todas as fatias das duas caixas na mesa'
  },
  {
    id: 'opt-3',
    text: '5, porque esse é o total de fatias que nós separamos'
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
    title: 'Identificação precisa',
    message: 'O número de baixo funciona como a nossa unidade de medida: ele define o tamanho do pedaço dizendo em quantas partes uma pizza inteira foi dividida.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Observe uma única unidade',
    message: 'Se mudássemos o número de baixo para 8, estaríamos dizendo que cada fatia ficou menor, como se uma pizza inteira tivesse sido cortada em 8 pedaços. O corte de cada pizza mudou de tamanho?'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Atenção às posições',
    message: 'O total de fatias que pegamos responde à pergunta sobre quantos pedaços temos, que é o papel do número de cima. O que o número de baixo deve informar?'
  };
}
return {
  isCorrect: false,
  title: 'Pense no corte original',
  message: 'Pergunte a si mesmo: quantas fatias iguais precisamos juntar para formar exatamente uma pizza inteira?'
};
}
    },
    {
      stepId: "step-3-escrevendo-a-fracao",
      stepType: "fill_in_the_blank",
      title: "Registrando novas fatias",
      pedagogicalIntent: "Consolidar a escrita da fração onde o numerador supera o denominador a partir de uma nova situação prática com divisão em terços.",
      hook: "Agora as pizzas da cozinha são cortadas em 3 fatias grandes. A turma comeu 7 fatias dessas.",
      instruction: "Sabendo que cada pizza inteira tem 3 fatias, digite o número que deve ficar na parte de cima da fração para registrar essa refeição.",
      fillBlankTarget: "7",
      initialState: {"input_value": "", "error_count": 0},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 170');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 10px auto';

function polarToCartesian(cx, cy, r, angleInDegrees) {
  const rad = (angleInDegrees - 90) * Math.PI / 180.0;
  return {
    x: cx + (r * Math.cos(rad)),
    y: cy + (r * Math.sin(rad))
  };
}

function createSlicePath(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  return ['M', cx, cy, 'L', start.x, start.y, 'A', r, r, 0, '0', 0, end.x, end.y, 'Z'].join(' ');
}

const pizzas = [
  { cx: 70, cy: 85, r: 48, active: [true, true, true] },
  { cx: 190, cy: 85, r: 48, active: [true, true, true] },
  { cx: 310, cy: 85, r: 48, active: [true, false, false] }
];

pizzas.forEach((p) => {
  const shadow = document.createElementNS(svgNS, 'circle');
  shadow.setAttribute('cx', p.cx);
  shadow.setAttribute('cy', p.cy + 4);
  shadow.setAttribute('r', p.r + 6);
  shadow.setAttribute('fill', '#cbd5e1');
  svg.appendChild(shadow);

  const plate = document.createElementNS(svgNS, 'circle');
  plate.setAttribute('cx', p.cx);
  plate.setAttribute('cy', p.cy);
  plate.setAttribute('r', p.r + 6);
  plate.setAttribute('fill', '#f8fafc');
  plate.setAttribute('stroke', '#94a3b8');
  plate.setAttribute('stroke-width', '2');
  svg.appendChild(plate);

  for (let i = 0; i < 3; i++) {
    const isFilled = p.active[i];
    const startA = i * 120;
    const endA = (i + 1) * 120;

    const crust = document.createElementNS(svgNS, 'path');
    crust.setAttribute('d', createSlicePath(p.cx, p.cy, p.r, startA, endA));
    crust.setAttribute('fill', isFilled ? '#d97706' : '#e2e8f0');
    crust.setAttribute('stroke', '#1e293b');
    crust.setAttribute('stroke-width', '2');
    crust.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(crust);

    const cheese = document.createElementNS(svgNS, 'path');
    cheese.setAttribute('d', createSlicePath(p.cx, p.cy, p.r - 7, startA, endA));
    cheese.setAttribute('fill', isFilled ? '#f59e0b' : '#f1f5f9');
    cheese.setAttribute('stroke', '#1e293b');
    cheese.setAttribute('stroke-width', '1.5');
    cheese.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(cheese);
  }
});

containerEl.appendChild(svg);

const fracCard = document.createElement('div');
fracCard.style.display = 'flex';
fracCard.style.flexDirection = 'column';
fracCard.style.alignItems = 'center';
fracCard.style.justifyContent = 'center';
fracCard.style.background = '#ffffff';
fracCard.style.border = '2px solid #e2e8f0';
fracCard.style.borderRadius = '16px';
fracCard.style.padding = '18px 28px';
fracCard.style.maxWidth = '240px';
fracCard.style.margin = '0 auto';
fracCard.style.boxShadow = '0 4px 12px rgba(15, 23, 42, 0.04)';

const input = document.createElement('input');
input.type = 'text';
input.inputMode = 'numeric';
input.placeholder = '?';
input.value = state.input_value || '';
input.style.width = '88px';
input.style.height = '52px';
input.style.textAlign = 'center';
input.style.fontSize = '24px';
input.style.fontWeight = '700';
input.style.color = '#0f172a';
input.style.border = '2px solid #2563eb';
input.style.borderRadius = '10px';
input.style.background = '#eff6ff';
input.style.outline = 'none';

input.addEventListener('input', (e) => {
  state.input_value = e.target.value;
  onInteract(Object.assign({}, state, { input_value: e.target.value }));
});

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    document.getElementById('btnCheckAnswer')?.click();
  }
});

const bar = document.createElement('div');
bar.style.width = '88px';
bar.style.height = '4px';
bar.style.background = '#1e293b';
bar.style.borderRadius = '2px';
bar.style.margin = '10px 0';

const denom = document.createElement('div');
denom.textContent = '3';
denom.style.fontSize = '28px';
denom.style.fontWeight = '700';
denom.style.color = '#1e293b';
denom.style.lineHeight = '1';

fracCard.appendChild(input);
fracCard.appendChild(bar);
fracCard.appendChild(denom);
containerEl.appendChild(fracCard);
},
      validate: function(state) {
const rawVal = (state.input_value || state.input || '').trim().toLowerCase();
const normalizedVal = rawVal.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

if (!normalizedVal) {
  return {
    isCorrect: false,
    title: 'Digite um valor',
    message: 'Preencha o número que deve ocupar a parte de cima da fração antes de verificar.'
  };
}

if (normalizedVal === '7') {
  return {
    isCorrect: true,
    title: 'Registro correto',
    message: 'Você contou 7 fatias no total e cada pedaço vale um terço de pizza. Escrevemos 7 sobre 3: o número de cima conta os pedaços que temos, enquanto o de baixo mostra o tamanho de cada fatia.'
  };
}

state.error_count = (state.error_count || 0) + 1;

if (state.error_count >= 3) {
  return {
    isCorrect: false,
    advance: true,
    title: 'Resposta Correta',
    message: 'A resposta correta é: 7. Você contou 7 fatias no total e cada pedaço vale um terço de pizza, portanto escrevemos 7 sobre 3.'
  };
}

if (normalizedVal === '9') {
  return {
    isCorrect: false,
    title: 'Pedaços consumidos vs total existente',
    message: 'O número 9 representa todas as fatias das três caixas juntas. Mas quantos pedaços foram realmente comidos pela turma?'
  };
}

if (normalizedVal === '1') {
  return {
    isCorrect: false,
    title: 'Considere o conjunto completo',
    message: 'Foi consumida 1 fatia da última caixa, mas queremos registrar todas as fatias que a turma consumiu desde o início.'
  };
}

return {
  isCorrect: false,
  title: 'Conte os pedaços recolhidos',
  message: 'Quantas fatias foram consumidas ao todo? Esse total de fatias é o valor que deve ocupar o topo da nossa fração.'
};
}
    },
    {
      stepId: "step-4-formalizacao-impropria",
      stepType: "conceptual_screen",
      title: "Por que o topo pode ser maior",
      pedagogicalIntent: "Formalizar que uma fração com o número de cima maior que o de baixo simplesmente descreve uma quantidade que já ultrapassou um inteiro.",
      hook: "Frações não servem apenas para pedaços pequenos: elas medem qualquer quantidade contínua.",
      instruction: "Observe como os dois números da fração trabalham juntos de maneira independente e complementar.",
      fillBlankTarget: "",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 250');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 14px auto';

const defs = document.createElementNS(svgNS, 'defs');
const marker = document.createElementNS(svgNS, 'marker');
marker.setAttribute('id', 'arrow-blue');
marker.setAttribute('viewBox', '0 0 10 10');
marker.setAttribute('refX', '8');
marker.setAttribute('refY', '5');
marker.setAttribute('markerWidth', '6');
marker.setAttribute('markerHeight', '6');
marker.setAttribute('orient', 'auto-start-reverse');
const arrowPath = document.createElementNS(svgNS, 'path');
arrowPath.setAttribute('d', 'M 0 1 L 8 5 L 0 9 z');
arrowPath.setAttribute('fill', '#2563eb');
marker.appendChild(arrowPath);
defs.appendChild(marker);
svg.appendChild(defs);

function polarToCartesian(cx, cy, r, angleInDegrees) {
  const rad = (angleInDegrees - 90) * Math.PI / 180.0;
  return {
    x: cx + (r * Math.cos(rad)),
    y: cy + (r * Math.sin(rad))
  };
}

function createSlicePath(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  return ['M', cx, cy, 'L', start.x, start.y, 'A', r, r, 0, '0', 0, end.x, end.y, 'Z'].join(' ');
}

const boardShadow = document.createElementNS(svgNS, 'rect');
boardShadow.setAttribute('x', '16');
boardShadow.setAttribute('y', '18');
boardShadow.setAttribute('width', '180');
boardShadow.setAttribute('height', '220');
boardShadow.setAttribute('rx', '18');
boardShadow.setAttribute('fill', '#0f172a');
svg.appendChild(boardShadow);

const boardBody = document.createElementNS(svgNS, 'rect');
boardBody.setAttribute('x', '16');
boardBody.setAttribute('y', '12');
boardBody.setAttribute('width', '180');
boardBody.setAttribute('height', '220');
boardBody.setAttribute('rx', '18');
boardBody.setAttribute('fill', '#1e293b');
svg.appendChild(boardBody);

const boardInner = document.createElementNS(svgNS, 'rect');
boardInner.setAttribute('x', '26');
boardInner.setAttribute('y', '22');
boardInner.setAttribute('width', '160');
boardInner.setAttribute('height', '200');
boardInner.setAttribute('rx', '12');
boardInner.setAttribute('fill', '#f8fafc');
svg.appendChild(boardInner);

const miniPizzas = [
  { cx: 70, cy: 74, r: 32, active: [true, true, true, true] },
  { cx: 142, cy: 74, r: 32, active: [true, true, true, true] },
  { cx: 106, cy: 158, r: 32, active: [true, false, false, false] }
];

miniPizzas.forEach((p) => {
  for (let i = 0; i < 4; i++) {
    const isFilled = p.active[i];
    const startA = i * 90;
    const endA = (i + 1) * 90;
    const slice = document.createElementNS(svgNS, 'path');
    slice.setAttribute('d', createSlicePath(p.cx, p.cy, p.r, startA, endA));
    slice.setAttribute('fill', isFilled ? '#f59e0b' : '#e2e8f0');
    slice.setAttribute('stroke', '#1e293b');
    slice.setAttribute('stroke-width', '1.8');
    slice.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(slice);
  }
});

const cardShadow = document.createElementNS(svgNS, 'rect');
cardShadow.setAttribute('x', '236');
cardShadow.setAttribute('y', '48');
cardShadow.setAttribute('width', '128');
cardShadow.setAttribute('height', '156');
cardShadow.setAttribute('rx', '18');
cardShadow.setAttribute('fill', '#cbd5e1');
svg.appendChild(cardShadow);

const card = document.createElementNS(svgNS, 'rect');
card.setAttribute('x', '236');
card.setAttribute('y', '42');
card.setAttribute('width', '128');
card.setAttribute('height', '156');
card.setAttribute('rx', '18');
card.setAttribute('fill', '#ffffff');
card.setAttribute('stroke', '#2563eb');
card.setAttribute('stroke-width', '2.5');
svg.appendChild(card);

const topBadge = document.createElementNS(svgNS, 'rect');
topBadge.setAttribute('x', '252');
topBadge.setAttribute('y', '54');
topBadge.setAttribute('width', '96');
topBadge.setAttribute('height', '22');
topBadge.setAttribute('rx', '6');
topBadge.setAttribute('fill', '#eff6ff');
svg.appendChild(topBadge);

const topTag = document.createElementNS(svgNS, 'text');
topTag.setAttribute('x', '300');
topTag.setAttribute('y', '65');
topTag.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
topTag.setAttribute('font-size', '18');
topTag.setAttribute('font-weight', '700');
topTag.setAttribute('fill', '#2563eb');
topTag.setAttribute('text-anchor', 'middle');
topTag.setAttribute('dominant-baseline', 'central');
topTag.textContent = '9 fatias';
svg.appendChild(topTag);

const numText = document.createElementNS(svgNS, 'text');
numText.setAttribute('x', '300');
numText.setAttribute('y', '98');
numText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
numText.setAttribute('font-size', '32');
numText.setAttribute('font-weight', '700');
numText.setAttribute('fill', '#0f172a');
numText.setAttribute('text-anchor', 'middle');
numText.setAttribute('dominant-baseline', 'central');
numText.textContent = '9';
svg.appendChild(numText);

const fracLine = document.createElementNS(svgNS, 'line');
fracLine.setAttribute('x1', '268');
fracLine.setAttribute('y1', '122');
fracLine.setAttribute('x2', '332');
fracLine.setAttribute('y2', '122');
fracLine.setAttribute('stroke', '#0f172a');
fracLine.setAttribute('stroke-width', '4');
fracLine.setAttribute('stroke-linecap', 'round');
svg.appendChild(fracLine);

const denText = document.createElementNS(svgNS, 'text');
denText.setAttribute('x', '300');
denText.setAttribute('y', '146');
denText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
denText.setAttribute('font-size', '32');
denText.setAttribute('font-weight', '700');
denText.setAttribute('fill', '#2563eb');
denText.setAttribute('text-anchor', 'middle');
denText.setAttribute('dominant-baseline', 'central');
denText.textContent = '4';
svg.appendChild(denText);

const botBadge = document.createElementNS(svgNS, 'rect');
botBadge.setAttribute('x', '252');
botBadge.setAttribute('y', '168');
botBadge.setAttribute('width', '96');
botBadge.setAttribute('height', '22');
botBadge.setAttribute('rx', '6');
botBadge.setAttribute('fill', '#f1f5f9');
svg.appendChild(botBadge);

const botTag = document.createElementNS(svgNS, 'text');
botTag.setAttribute('x', '300');
botTag.setAttribute('y', '179');
botTag.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
botTag.setAttribute('font-size', '18');
botTag.setAttribute('font-weight', '700');
botTag.setAttribute('fill', '#334155');
botTag.setAttribute('text-anchor', 'middle');
botTag.setAttribute('dominant-baseline', 'central');
botTag.textContent = 'corte em 4';
svg.appendChild(botTag);

const connectArrow = document.createElementNS(svgNS, 'line');
connectArrow.setAttribute('x1', '200');
connectArrow.setAttribute('y1', '122');
connectArrow.setAttribute('x2', '230');
connectArrow.setAttribute('y2', '122');
connectArrow.setAttribute('stroke', '#2563eb');
connectArrow.setAttribute('stroke-width', '3');
connectArrow.setAttribute('marker-end', 'url(#arrow-blue)');
svg.appendChild(connectArrow);

containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.innerHTML = 'Na fração <strong>9/4</strong>, o número de cima (<strong>9</strong>) indica quantas fatias você acumulou ao todo, enquanto o número de baixo (<strong>4</strong>) informa em quantas partes cada pizza inteira foi cortada.';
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
      stepId: "step-5-desafio-integrador",
      stepType: "multiple_choice",
      title: "Decifrando uma encomenda",
      pedagogicalIntent: "Aplicar a lógica construída para identificar com segurança o significado físico de uma fração maior que 1 sem recorrer a truques mecânicos.",
      hook: "Uma lanchonete anota os pedidos usando frações. No quadro de pedidos está escrito: 11/6 de torta de morango.",
      instruction: "O que essa fração significa sobre a quantidade de tortas preparadas?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 200');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 12px auto';

const rail = document.createElementNS(svgNS, 'rect');
rail.setAttribute('x', '16');
rail.setAttribute('y', '14');
rail.setAttribute('width', '156');
rail.setAttribute('height', '12');
rail.setAttribute('rx', '6');
rail.setAttribute('fill', '#334155');
svg.appendChild(rail);

const ticketShadow = document.createElementNS(svgNS, 'rect');
ticketShadow.setAttribute('x', '28');
ticketShadow.setAttribute('y', '26');
ticketShadow.setAttribute('width', '132');
ticketShadow.setAttribute('height', '156');
ticketShadow.setAttribute('rx', '14');
ticketShadow.setAttribute('fill', '#cbd5e1');
svg.appendChild(ticketShadow);

const ticket = document.createElementNS(svgNS, 'rect');
ticket.setAttribute('x', '28');
ticket.setAttribute('y', '20');
ticket.setAttribute('width', '132');
ticket.setAttribute('height', '156');
ticket.setAttribute('rx', '14');
ticket.setAttribute('fill', '#ffffff');
ticket.setAttribute('stroke', '#94a3b8');
ticket.setAttribute('stroke-width', '2');
svg.appendChild(ticket);

const clip = document.createElementNS(svgNS, 'rect');
clip.setAttribute('x', '74');
clip.setAttribute('y', '10');
clip.setAttribute('width', '40');
clip.setAttribute('height', '20');
clip.setAttribute('rx', '5');
clip.setAttribute('fill', '#2563eb');
svg.appendChild(clip);

const numText = document.createElementNS(svgNS, 'text');
numText.setAttribute('x', '94');
numText.setAttribute('y', '68');
numText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
numText.setAttribute('font-size', '30');
numText.setAttribute('font-weight', '700');
numText.setAttribute('fill', '#0f172a');
numText.setAttribute('text-anchor', 'middle');
numText.setAttribute('dominant-baseline', 'central');
numText.textContent = '11';
svg.appendChild(numText);

const fracLine = document.createElementNS(svgNS, 'line');
fracLine.setAttribute('x1', '64');
fracLine.setAttribute('y1', '92');
fracLine.setAttribute('x2', '124');
fracLine.setAttribute('y2', '92');
fracLine.setAttribute('stroke', '#0f172a');
fracLine.setAttribute('stroke-width', '3.5');
fracLine.setAttribute('stroke-linecap', 'round');
svg.appendChild(fracLine);

const denText = document.createElementNS(svgNS, 'text');
denText.setAttribute('x', '94');
denText.setAttribute('y', '116');
denText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
denText.setAttribute('font-size', '30');
denText.setAttribute('font-weight', '700');
denText.setAttribute('fill', '#2563eb');
denText.setAttribute('text-anchor', 'middle');
denText.setAttribute('dominant-baseline', 'central');
denText.textContent = '6';
svg.appendChild(denText);

const itemLabel = document.createElementNS(svgNS, 'text');
itemLabel.setAttribute('x', '94');
itemLabel.setAttribute('y', '152');
itemLabel.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
itemLabel.setAttribute('font-size', '20');
itemLabel.setAttribute('font-weight', '700');
itemLabel.setAttribute('fill', '#334155');
itemLabel.setAttribute('text-anchor', 'middle');
itemLabel.setAttribute('dominant-baseline', 'central');
itemLabel.textContent = 'torta';
svg.appendChild(itemLabel);

function polarToCartesian(cx, cy, r, angleInDegrees) {
  const rad = (angleInDegrees - 90) * Math.PI / 180.0;
  return {
    x: cx + (r * Math.cos(rad)),
    y: cy + (r * Math.sin(rad))
  };
}

const pans = [
  { cx: 235, cy: 100, r: 44 },
  { cx: 330, cy: 100, r: 44 }
];

pans.forEach((p) => {
  const shadow = document.createElementNS(svgNS, 'circle');
  shadow.setAttribute('cx', p.cx);
  shadow.setAttribute('cy', p.cy + 4);
  shadow.setAttribute('r', p.r + 5);
  shadow.setAttribute('fill', '#cbd5e1');
  svg.appendChild(shadow);

  const outer = document.createElementNS(svgNS, 'circle');
  outer.setAttribute('cx', p.cx);
  outer.setAttribute('cy', p.cy);
  outer.setAttribute('r', p.r + 5);
  outer.setAttribute('fill', '#1e293b');
  svg.appendChild(outer);

  const inner = document.createElementNS(svgNS, 'circle');
  inner.setAttribute('cx', p.cx);
  inner.setAttribute('cy', p.cy);
  inner.setAttribute('r', p.r);
  inner.setAttribute('fill', '#eff6ff');
  inner.setAttribute('stroke', '#2563eb');
  inner.setAttribute('stroke-width', '2');
  svg.appendChild(inner);

  for (let i = 0; i < 3; i++) {
    const a1 = i * 60;
    const a2 = a1 + 180;
    const pt1 = polarToCartesian(p.cx, p.cy, p.r, a1);
    const pt2 = polarToCartesian(p.cx, p.cy, p.r, a2);
    const cutLine = document.createElementNS(svgNS, 'line');
    cutLine.setAttribute('x1', pt1.x);
    cutLine.setAttribute('y1', pt1.y);
    cutLine.setAttribute('x2', pt2.x);
    cutLine.setAttribute('y2', pt2.y);
    cutLine.setAttribute('stroke', '#2563eb');
    cutLine.setAttribute('stroke-width', '1.8');
    cutLine.setAttribute('stroke-dasharray', '4,4');
    svg.appendChild(cutLine);
  }
});

containerEl.appendChild(svg);

const options = [
  {
    id: 'opt-1',
    text: 'Temos 11 fatias, e cada torta inteira foi cortada em 6 pedaços iguais'
  },
  {
    id: 'opt-2',
    text: 'Temos 6 fatias completas retiradas de um total de 11 tortas inteiras'
  },
  {
    id: 'opt-3',
    text: 'Temos 11 fatias e precisamos somar os pedaços de 11 tortas para descobrir o corte'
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
    title: 'Leitura impecável',
    message: 'Exatamente! Cada torta inteira é dividida em 6 pedaços, e foram separadas 11 fatias desse tamanho, o que equivale a quase duas tortas inteiras.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Inversão de posições',
    message: 'Lembre-se do papel de cada posição: o número que conta quantas fatias temos fica sempre em cima, e o padrão de corte de uma unidade fica embaixo.'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Pense no corte de uma torta',
    message: 'O número de baixo (6) já revela diretamente em quantas fatias cada torta individual foi dividida, sem necessidade de somar caixas.'
  };
}
return {
  isCorrect: false,
  title: 'Retome os papéis da fração',
  message: 'Qual número informa quantos pedaços foram reunidos? E qual deles informa em quantas partes uma torta inteira foi cortada?'
};
}
    }
  ]
};
