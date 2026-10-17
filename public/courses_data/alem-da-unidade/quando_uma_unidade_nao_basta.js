/**
 * Módulo de Lição Interativa: Quando Uma Pizza Não Chega
 * Curso: alem-da-unidade
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "alem-da-unidade",
  lessonId: "quando-uma-unidade-nao-basta",
  title: "Quando Uma Pizza Não Chega",
  description: "Descubra como representar fatias e quantidades quando uma única pizza inteira não é suficiente para a turma.",
  steps: [
    {
      stepId: "step-1-a-primeira-pizza-acabou",
      stepType: "hotspot_click",
      title: "A turma comeu demais",
      pedagogicalIntent: "",
      hook: "Uma pizza de 4 fatias chegou quentinha na mesa, mas a fome da turma era maior: eles comeram todas as fatias e ainda pediram mais uma fatia de uma segunda caixa.",
      instruction: "Toque na fatia da segunda caixa que completa o pedido da turma de 5 fatias no total.",
      fillBlankTarget: "",
      initialState: {"selectedHotspot": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';

const style = document.createElement('style');
style.textContent = `
  .hotspot-zone { cursor: pointer; transition: filter 0.18s ease; }
  .hotspot-zone:hover { filter: brightness(1.04); }
  .hotspot-zone.selected .slice-crust { fill: #2563eb !important; stroke: #1e40af !important; }
  .hotspot-zone.selected .slice-cheese { fill: #93c5fd !important; }
  .hotspot-zone.selected .slice-pep { fill: #1e40af !important; }
  .hotspot-zone.selected .spot-indicator { fill: #2563eb !important; stroke: #ffffff !important; }
`;
svg.appendChild(style);

function createBox(cx, cy, labelText, subText) {
  const g = document.createElementNS(svgNS, 'g');
  const shadow = document.createElementNS(svgNS, 'rect');
  shadow.setAttribute('x', cx - 76);
  shadow.setAttribute('y', cy - 70);
  shadow.setAttribute('width', '152');
  shadow.setAttribute('height', '152');
  shadow.setAttribute('rx', '16');
  shadow.setAttribute('fill', '#0f172a');
  shadow.setAttribute('opacity', '0.12');
  g.appendChild(shadow);

  const box = document.createElementNS(svgNS, 'rect');
  box.setAttribute('x', cx - 76);
  box.setAttribute('y', cy - 76);
  box.setAttribute('width', '152');
  box.setAttribute('height', '152');
  box.setAttribute('rx', '16');
  box.setAttribute('fill', '#f8fafc');
  box.setAttribute('stroke', '#94a3b8');
  box.setAttribute('stroke-width', '2.5');
  g.appendChild(box);

  const inner = document.createElementNS(svgNS, 'rect');
  inner.setAttribute('x', cx - 68);
  inner.setAttribute('y', cy - 68);
  inner.setAttribute('width', '136');
  inner.setAttribute('height', '136');
  inner.setAttribute('rx', '12');
  inner.setAttribute('fill', '#f1f5f9');
  inner.setAttribute('stroke', '#cbd5e1');
  inner.setAttribute('stroke-width', '1.5');
  g.appendChild(inner);

  const lbl = document.createElementNS(svgNS, 'text');
  lbl.setAttribute('x', cx);
  lbl.setAttribute('y', cy - 88);
  lbl.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  lbl.setAttribute('font-size', '15');
  lbl.setAttribute('font-weight', '700');
  lbl.setAttribute('fill', '#1e293b');
  lbl.setAttribute('text-anchor', 'middle');
  lbl.textContent = labelText;
  g.appendChild(lbl);

  const sub = document.createElementNS(svgNS, 'text');
  sub.setAttribute('x', cx);
  sub.setAttribute('y', cy + 96);
  sub.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  sub.setAttribute('font-size', '14');
  sub.setAttribute('font-weight', '700');
  sub.setAttribute('fill', '#475569');
  sub.setAttribute('text-anchor', 'middle');
  sub.textContent = subText;
  g.appendChild(sub);

  return g;
}

const box1 = createBox(100, 120, 'Caixa 1', '4 fatias comidas');
svg.appendChild(box1);

const box2 = createBox(280, 120, 'Caixa 2', 'Toque em 1 fatia');
svg.appendChild(box2);

const eatenPaths = [
  'M 98 118 L 98 62 A 56 56 0 0 0 42 118 Z',
  'M 102 118 L 158 118 A 56 56 0 0 0 102 62 Z',
  'M 102 122 L 102 178 A 56 56 0 0 0 158 122 Z',
  'M 98 122 L 42 122 A 56 56 0 0 0 98 178 Z'
];
eatenPaths.forEach(d => {
  const p = document.createElementNS(svgNS, 'path');
  p.setAttribute('d', d);
  p.setAttribute('fill', '#e2e8f0');
  p.setAttribute('fill-opacity', '0.45');
  p.setAttribute('stroke', '#94a3b8');
  p.setAttribute('stroke-width', '2');
  p.setAttribute('stroke-dasharray', '4,4');
  svg.appendChild(p);
});

const badgeG = document.createElementNS(svgNS, 'g');
const badgeBg = document.createElementNS(svgNS, 'rect');
badgeBg.setAttribute('x', '66');
badgeBg.setAttribute('y', '106');
badgeBg.setAttribute('width', '68');
badgeBg.setAttribute('height', '28');
badgeBg.setAttribute('rx', '8');
badgeBg.setAttribute('fill', '#1e293b');
badgeG.appendChild(badgeBg);
const badgeTxt = document.createElementNS(svgNS, 'text');
badgeTxt.setAttribute('x', '100');
badgeTxt.setAttribute('y', '120');
badgeTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
badgeTxt.setAttribute('font-size', '16');
badgeTxt.setAttribute('font-weight', '700');
badgeTxt.setAttribute('fill', '#ffffff');
badgeTxt.setAttribute('text-anchor', 'middle');
badgeTxt.setAttribute('dominant-baseline', 'central');
badgeTxt.textContent = '4 / 4';
badgeG.appendChild(badgeTxt);
svg.appendChild(badgeG);

const slicesData = [
  {
    id: 'spot-1',
    crust: 'M 278 118 L 278 60 A 58 58 0 0 0 220 118 Z',
    cheese: 'M 278 118 L 278 68 A 50 50 0 0 0 228 118 Z',
    pep: [256, 96],
    touch: [252, 92]
  },
  {
    id: 'spot-2',
    crust: 'M 282 118 L 340 118 A 58 58 0 0 0 282 60 Z',
    cheese: 'M 282 118 L 332 118 A 50 50 0 0 0 282 68 Z',
    pep: [304, 96],
    touch: [308, 92]
  },
  {
    id: 'spot-3',
    crust: 'M 282 122 L 282 180 A 58 58 0 0 0 340 122 Z',
    cheese: 'M 282 122 L 282 172 A 50 50 0 0 0 332 122 Z',
    pep: [304, 144],
    touch: [308, 148]
  },
  {
    id: 'spot-4',
    crust: 'M 278 122 L 220 122 A 58 58 0 0 0 278 180 Z',
    cheese: 'M 278 122 L 228 122 A 50 50 0 0 0 278 172 Z',
    pep: [256, 144],
    touch: [252, 148]
  }
];

slicesData.forEach(s => {
  const g = document.createElementNS(svgNS, 'g');
  g.setAttribute('class', 'hotspot-zone' + (state.selectedHotspot === s.id ? ' selected' : ''));
  g.setAttribute('data-hotspot-id', s.id);

  const crust = document.createElementNS(svgNS, 'path');
  crust.setAttribute('class', 'slice-crust');
  crust.setAttribute('d', s.crust);
  crust.setAttribute('fill', '#d97706');
  crust.setAttribute('stroke', '#b45309');
  crust.setAttribute('stroke-width', '2');
  crust.setAttribute('stroke-linejoin', 'round');
  g.appendChild(crust);

  const cheese = document.createElementNS(svgNS, 'path');
  cheese.setAttribute('class', 'slice-cheese');
  cheese.setAttribute('d', s.cheese);
  cheese.setAttribute('fill', '#fbbf24');
  g.appendChild(cheese);

  const pep = document.createElementNS(svgNS, 'circle');
  pep.setAttribute('class', 'slice-pep');
  pep.setAttribute('cx', s.pep[0]);
  pep.setAttribute('cy', s.pep[1]);
  pep.setAttribute('r', '7');
  pep.setAttribute('fill', '#ef4444');
  g.appendChild(pep);

  const indicator = document.createElementNS(svgNS, 'circle');
  indicator.setAttribute('class', 'spot-indicator');
  indicator.setAttribute('cx', s.touch[0]);
  indicator.setAttribute('cy', s.touch[1]);
  indicator.setAttribute('r', '10');
  indicator.setAttribute('fill', '#ffffff');
  indicator.setAttribute('fill-opacity', '0.85');
  indicator.setAttribute('stroke', '#2563eb');
  indicator.setAttribute('stroke-width', '2.5');
  g.appendChild(indicator);

  const hit = document.createElementNS(svgNS, 'circle');
  hit.setAttribute('cx', s.touch[0]);
  hit.setAttribute('cy', s.touch[1]);
  hit.setAttribute('r', '28');
  hit.setAttribute('fill', 'transparent');
  g.appendChild(hit);

  g.addEventListener('click', () => {
    helpers.playSound('click');
    state.selectedHotspot = s.id;
    onInteract(Object.assign({}, state, { selectedHotspot: s.id }));
    svg.querySelectorAll('.hotspot-zone').forEach(el => {
      el.classList.toggle('selected', el.getAttribute('data-hotspot-id') === s.id);
    });
  });

  svg.appendChild(g);
});

containerEl.appendChild(svg);
},
      validate: function(state) {
if (!state || !state.selectedHotspot) {
  return {
    isCorrect: false,
    title: 'Escolha uma fatia',
    message: 'A primeira pizza já acabou inteira. Toque em qualquer uma das fatias da segunda pizza para pegar a quinta fatia.'
  };
}
const valid = ['spot-1', 'spot-2', 'spot-3', 'spot-4'];
if (valid.includes(state.selectedHotspot)) {
  return {
    isCorrect: true,
    title: 'Excelente observação',
    message: 'A turma comeu as 4 fatias da primeira pizza e mais 1 fatia da segunda. No total, foram 5 fatias do mesmo tamanho consumidas.'
  };
}
return {
  isCorrect: false,
  title: 'Escolha uma fatia',
  message: 'A primeira pizza já acabou inteira. Toque em qualquer uma das fatias da segunda pizza para pegar a quinta fatia.'
};
}
    },
    {
      stepId: "step-2-o-tamanho-de-cada-pedaço",
      stepType: "multiple_choice",
      title: "O que mede cada pedaço",
      pedagogicalIntent: "",
      hook: "Cada pizza inteira veio cortada em exatamente 4 partes iguais. Isso define o tamanho de cada fatia individual.",
      instruction: "Como chamamos matematicamente 1 única fatia dessa pizza em relação a uma pizza inteira?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';
svg.style.marginBottom = '12px';

const trayShadow = document.createElementNS(svgNS, 'circle');
trayShadow.setAttribute('cx', '175');
trayShadow.setAttribute('cy', '118');
trayShadow.setAttribute('r', '86');
trayShadow.setAttribute('fill', '#0f172a');
trayShadow.setAttribute('opacity', '0.1');
svg.appendChild(trayShadow);

const tray = document.createElementNS(svgNS, 'circle');
tray.setAttribute('cx', '175');
tray.setAttribute('cy', '112');
tray.setAttribute('r', '86');
tray.setAttribute('fill', '#f8fafc');
tray.setAttribute('stroke', '#cbd5e1');
tray.setAttribute('stroke-width', '2.5');
svg.appendChild(tray);

const normalSlices = [
  { d: 'M 172 109 L 172 39 A 70 70 0 0 0 102 109 Z', pep: [142, 82] },
  { d: 'M 178 115 L 178 185 A 70 70 0 0 0 248 115 Z', pep: [208, 142] },
  { d: 'M 172 115 L 102 115 A 70 70 0 0 0 172 185 Z', pep: [142, 142] }
];

normalSlices.forEach(s => {
  const p = document.createElementNS(svgNS, 'path');
  p.setAttribute('d', s.d);
  p.setAttribute('fill', '#fef3c7');
  p.setAttribute('stroke', '#f59e0b');
  p.setAttribute('stroke-width', '2');
  p.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(p);

  const c = document.createElementNS(svgNS, 'circle');
  c.setAttribute('cx', s.pep[0]);
  c.setAttribute('cy', s.pep[1]);
  c.setAttribute('r', '7');
  c.setAttribute('fill', '#fcd34d');
  svg.appendChild(c);
});

const highlightG = document.createElementNS(svgNS, 'g');
const hShadow = document.createElementNS(svgNS, 'path');
hShadow.setAttribute('d', 'M 188 104 L 258 104 A 70 70 0 0 0 188 34 Z');
hShadow.setAttribute('fill', '#0f172a');
hShadow.setAttribute('opacity', '0.16');
highlightG.appendChild(hShadow);

const hCrust = document.createElementNS(svgNS, 'path');
hCrust.setAttribute('d', 'M 186 100 L 256 100 A 70 70 0 0 0 186 30 Z');
hCrust.setAttribute('fill', '#d97706');
hCrust.setAttribute('stroke', '#b45309');
hCrust.setAttribute('stroke-width', '2.5');
hCrust.setAttribute('stroke-linejoin', 'round');
highlightG.appendChild(hCrust);

const hCheese = document.createElementNS(svgNS, 'path');
hCheese.setAttribute('d', 'M 186 100 L 246 100 A 60 60 0 0 0 186 40 Z');
hCheese.setAttribute('fill', '#fbbf24');
highlightG.appendChild(hCheese);

const hPep = document.createElementNS(svgNS, 'circle');
hPep.setAttribute('cx', '212');
hPep.setAttribute('cy', '74');
hPep.setAttribute('r', '8');
hPep.setAttribute('fill', '#ef4444');
highlightG.appendChild(hPep);
svg.appendChild(highlightG);

const calloutLine = document.createElementNS(svgNS, 'path');
calloutLine.setAttribute('d', 'M 235 58 L 268 42 L 285 42');
calloutLine.setAttribute('fill', 'none');
calloutLine.setAttribute('stroke', '#2563eb');
calloutLine.setAttribute('stroke-width', '2.5');
calloutLine.setAttribute('stroke-linecap', 'round');
svg.appendChild(calloutLine);

const calloutDot = document.createElementNS(svgNS, 'circle');
calloutDot.setAttribute('cx', '235');
calloutDot.setAttribute('cy', '58');
calloutDot.setAttribute('r', '4.5');
calloutDot.setAttribute('fill', '#2563eb');
svg.appendChild(calloutDot);

const tagRect = document.createElementNS(svgNS, 'rect');
tagRect.setAttribute('x', '285');
tagRect.setAttribute('y', '24');
tagRect.setAttribute('width', '82');
tagRect.setAttribute('height', '36');
tagRect.setAttribute('rx', '8');
tagRect.setAttribute('fill', '#eff6ff');
tagRect.setAttribute('stroke', '#2563eb');
tagRect.setAttribute('stroke-width', '2');
svg.appendChild(tagRect);

const tagText = document.createElementNS(svgNS, 'text');
tagText.setAttribute('x', '326');
tagText.setAttribute('y', '42');
tagText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
tagText.setAttribute('font-size', '18');
tagText.setAttribute('font-weight', '700');
tagText.setAttribute('fill', '#2563eb');
tagText.setAttribute('text-anchor', 'middle');
tagText.setAttribute('dominant-baseline', 'central');
tagText.textContent = '1 fatia';
svg.appendChild(tagText);

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: '1/4 da pizza' },
  { id: 'opt-2', text: '1/5 da pizza' },
  { id: 'opt-3', text: '4/1 da pizza' }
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
    title: 'Exatamente isso',
    message: 'Como uma pizza inteira foi dividida em 4 fatias iguais, cada fatia representa 1/4 da pizza inteira. O número de baixo indica em quantas partes o inteiro foi cortado.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Pense no corte de uma pizza',
    message: 'A quantidade que a turma comeu no total não muda o tamanho com que a pizzaria corta cada pizza. Em quantas fatias uma pizza inteira foi fatiada?'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Observe a posição dos números',
    message: 'O número inferior indica em quantas partes o objeto inteiro foi dividido, enquanto o superior indica quantas partes você está considerando.'
  };
}
return {
  isCorrect: false,
  title: 'Relembre a divisão',
  message: 'Se você divide uma unidade inteira em 4 pedaços iguais, qual fração representa um único pedaço?'
};
}
    },
    {
      stepId: "step-3-reunindo-as-fatias",
      stepType: "fill_in_the_blank",
      title: "Contando os quartos",
      pedagogicalIntent: "",
      hook: "Se cada fatia é 1/4 de pizza e a turma comeu 5 fatias ao todo, estamos simplesmente juntando cinco pedaços de tamanho 1/4.",
      instruction: "Digite o número total de quartos (fatias de 1/4) que a turma comeu para completar a fração sobre 4.",
      fillBlankTarget: "5",
      initialState: {"input_value": "", "error_count": 0},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 210');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';
svg.style.marginBottom = '12px';

const boardShadow = document.createElementNS(svgNS, 'rect');
boardShadow.setAttribute('x', '14');
boardShadow.setAttribute('y', '22');
boardShadow.setAttribute('width', '352');
boardShadow.setAttribute('height', '130');
boardShadow.setAttribute('rx', '16');
boardShadow.setAttribute('fill', '#0f172a');
boardShadow.setAttribute('opacity', '0.1');
svg.appendChild(boardShadow);

const board = document.createElementNS(svgNS, 'rect');
board.setAttribute('x', '14');
board.setAttribute('y', '16');
board.setAttribute('width', '352');
board.setAttribute('height', '130');
board.setAttribute('rx', '16');
board.setAttribute('fill', '#f8fafc');
board.setAttribute('stroke', '#cbd5e1');
board.setAttribute('stroke-width', '2');
svg.appendChild(board);

const centers = [52, 121, 190, 259, 328];
centers.forEach(cx => {
  const g = document.createElementNS(svgNS, 'g');

  const crust = document.createElementNS(svgNS, 'path');
  crust.setAttribute('d', `M ${cx} 96 L ${cx - 24} 42 A 48 48 0 0 1 ${cx + 24} 42 Z`);
  crust.setAttribute('fill', '#d97706');
  crust.setAttribute('stroke', '#b45309');
  crust.setAttribute('stroke-width', '2');
  crust.setAttribute('stroke-linejoin', 'round');
  g.appendChild(crust);

  const cheese = document.createElementNS(svgNS, 'path');
  cheese.setAttribute('d', `M ${cx} 96 L ${cx - 20} 50 A 42 42 0 0 1 ${cx + 20} 50 Z`);
  cheese.setAttribute('fill', '#fbbf24');
  g.appendChild(cheese);

  const pep = document.createElementNS(svgNS, 'circle');
  pep.setAttribute('cx', cx);
  pep.setAttribute('cy', '66');
  pep.setAttribute('r', '5.5');
  pep.setAttribute('fill', '#ef4444');
  g.appendChild(pep);

  const tag = document.createElementNS(svgNS, 'text');
  tag.setAttribute('x', cx);
  tag.setAttribute('y', '122');
  tag.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  tag.setAttribute('font-size', '18');
  tag.setAttribute('font-weight', '700');
  tag.setAttribute('fill', '#1e293b');
  tag.setAttribute('text-anchor', 'middle');
  tag.setAttribute('dominant-baseline', 'central');
  tag.textContent = '1/4';
  g.appendChild(tag);

  svg.appendChild(g);
});

const brace = document.createElementNS(svgNS, 'path');
brace.setAttribute('d', 'M 32 154 C 32 168, 175 160, 190 174 C 205 160, 348 168, 348 154');
brace.setAttribute('fill', 'none');
brace.setAttribute('stroke', '#2563eb');
brace.setAttribute('stroke-width', '2.5');
brace.setAttribute('stroke-linecap', 'round');
svg.appendChild(brace);

const qBadge = document.createElementNS(svgNS, 'rect');
qBadge.setAttribute('x', '156');
qBadge.setAttribute('y', '176');
qBadge.setAttribute('width', '68');
qBadge.setAttribute('height', '30');
qBadge.setAttribute('rx', '8');
qBadge.setAttribute('fill', '#eff6ff');
qBadge.setAttribute('stroke', '#2563eb');
qBadge.setAttribute('stroke-width', '2');
svg.appendChild(qBadge);

const qText = document.createElementNS(svgNS, 'text');
qText.setAttribute('x', '190');
qText.setAttribute('y', '191');
qText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
qText.setAttribute('font-size', '18');
qText.setAttribute('font-weight', '700');
qText.setAttribute('fill', '#2563eb');
qText.setAttribute('text-anchor', 'middle');
qText.setAttribute('dominant-baseline', 'central');
qText.textContent = '? / 4';
svg.appendChild(qText);

containerEl.appendChild(svg);

const formWrap = document.createElement('div');
formWrap.className = 'statement-quote';
formWrap.style.display = 'flex';
formWrap.style.alignItems = 'center';
formWrap.style.justifyContent = 'center';
formWrap.style.gap = '14px';
formWrap.style.padding = '18px';

const labelLeft = document.createElement('span');
labelLeft.style.fontWeight = '700';
labelLeft.style.fontSize = '18px';
labelLeft.style.color = '#1e293b';
labelLeft.textContent = 'Total consumido =';

const fracCol = document.createElement('div');
fracCol.style.display = 'inline-flex';
fracCol.style.flexDirection = 'column';
fracCol.style.alignItems = 'center';
fracCol.style.gap = '6px';

const input = document.createElement('input');
input.type = 'text';
input.inputMode = 'numeric';
input.placeholder = '?';
input.value = state.input_value || '';
input.style.width = '76px';
input.style.height = '48px';
input.style.textAlign = 'center';
input.style.fontSize = '22px';
input.style.fontWeight = '700';
input.style.color = '#0f172a';
input.style.border = '2px solid #2563eb';
input.style.borderRadius = '10px';
input.style.background = '#ffffff';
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

const fracBar = document.createElement('div');
fracBar.style.width = '76px';
fracBar.style.height = '4px';
fracBar.style.background = '#1e293b';
fracBar.style.borderRadius = '2px';

const denom = document.createElement('div');
denom.style.fontSize = '24px';
denom.style.fontWeight = '700';
denom.style.color = '#1e293b';
denom.textContent = '4';

fracCol.appendChild(input);
fracCol.appendChild(fracBar);
fracCol.appendChild(denom);

const labelRight = document.createElement('span');
labelRight.style.fontWeight = '700';
labelRight.style.fontSize = '18px';
labelRight.style.color = '#1e293b';
labelRight.textContent = 'de pizza';

formWrap.appendChild(labelLeft);
formWrap.appendChild(fracCol);
formWrap.appendChild(labelRight);
containerEl.appendChild(formWrap);
},
      validate: function(state) {
const rawVal = (state.input_value || state.input || '').trim().toLowerCase();
const normalizedVal = rawVal.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

if (!normalizedVal) {
  return {
    isCorrect: false,
    title: 'Campo vazio',
    message: 'Digite a quantidade de fatias de 1/4 consumidas pela turma antes de verificar.'
  };
}

if (normalizedVal === '5' || normalizedVal === 'cinco') {
  return {
    isCorrect: true,
    title: 'Raciocínio perfeito',
    message: 'Juntando cinco fatias de tamanho 1/4, obtemos 5/4 de pizza. O número de cima pode sim ser maior que o de baixo quando temos mais de um inteiro.'
  };
}

state.error_count = (state.error_count || 0) + 1;

if (state.error_count >= 3) {
  return {
    isCorrect: false,
    advance: true,
    title: 'Resposta Correta',
    message: 'A resposta correta é: 5. Juntando cinco fatias de tamanho 1/4, obtemos 5/4 de pizza. O número de cima pode ser maior que o de baixo quando temos mais de um inteiro.'
  };
}

if (normalizedVal === '1' || normalizedVal === 'um' || normalizedVal === 'uma') {
  return {
    isCorrect: false,
    title: 'Conte todas as fatias comidas',
    message: 'A turma comeu todas as 4 fatias da primeira pizza e mais 1 fatia da segunda pizza. Quantas fatias foram comidas no total?'
  };
}

if (normalizedVal === '8' || normalizedVal === 'oito') {
  return {
    isCorrect: false,
    title: 'Atenção ao que foi consumido',
    message: 'O número 8 seria o total se as duas pizzas estivessem completas. Quantas fatias a turma efetivamente comeu?'
  };
}

return {
  isCorrect: false,
  title: 'Conte as partes',
  message: 'Conte quantas fatias de 1/4 foram reunidas para descobrir o numerador da fração.'
};
}
    },
    {
      stepId: "step-4-duas-formas-de-ver",
      stepType: "conceptual_screen",
      title: "Uma pizza inteira e mais um pedaço",
      pedagogicalIntent: "",
      hook: "Cinco fatias de 1/4 representam exatamente a mesma quantidade que 1 pizza inteira mais 1/4 de outra pizza.",
      instruction: "Observe como uma mesma quantidade além de um inteiro pode ser escrita como 5/4 ou como 1 inteiro e 1/4.",
      fillBlankTarget: "",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';
svg.style.marginBottom = '12px';

function drawEditorialBox(cx, cy, badgeStr) {
  const g = document.createElementNS(svgNS, 'g');
  const sh = document.createElementNS(svgNS, 'rect');
  sh.setAttribute('x', cx - 68);
  sh.setAttribute('y', cy - 60);
  sh.setAttribute('width', '136');
  sh.setAttribute('height', '136');
  sh.setAttribute('rx', '16');
  sh.setAttribute('fill', '#0f172a');
  sh.setAttribute('opacity', '0.14');
  g.appendChild(sh);

  const bg = document.createElementNS(svgNS, 'rect');
  bg.setAttribute('x', cx - 68);
  bg.setAttribute('y', cy - 66);
  bg.setAttribute('width', '136');
  bg.setAttribute('height', '136');
  bg.setAttribute('rx', '16');
  bg.setAttribute('fill', '#f8fafc');
  bg.setAttribute('stroke', '#334155');
  bg.setAttribute('stroke-width', '2.5');
  g.appendChild(bg);

  const topTag = document.createElementNS(svgNS, 'text');
  topTag.setAttribute('x', cx);
  topTag.setAttribute('y', cy - 80);
  topTag.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  topTag.setAttribute('font-size', '16');
  topTag.setAttribute('font-weight', '700');
  topTag.setAttribute('fill', '#1e293b');
  topTag.setAttribute('text-anchor', 'middle');
  topTag.textContent = badgeStr;
  g.appendChild(topTag);
  return g;
}

svg.appendChild(drawEditorialBox(98, 102, '4/4 = 1 inteira'));
svg.appendChild(drawEditorialBox(282, 102, '+ 1/4 de pizza'));

const plusSign = document.createElementNS(svgNS, 'text');
plusSign.setAttribute('x', '190');
plusSign.setAttribute('y', '102');
plusSign.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
plusSign.setAttribute('font-size', '28');
plusSign.setAttribute('font-weight', '700');
plusSign.setAttribute('fill', '#2563eb');
plusSign.setAttribute('text-anchor', 'middle');
plusSign.setAttribute('dominant-baseline', 'central');
plusSign.textContent = '+';
svg.appendChild(plusSign);

const leftQuads = [
  { d: 'M 96 100 L 96 50 A 50 50 0 0 0 46 100 Z', pep: [76, 80] },
  { d: 'M 100 100 L 150 100 A 50 50 0 0 0 100 50 Z', pep: [120, 80] },
  { d: 'M 100 104 L 100 154 A 50 50 0 0 0 150 104 Z', pep: [120, 124] },
  { d: 'M 96 104 L 46 104 A 50 50 0 0 0 96 154 Z', pep: [76, 124] }
];
leftQuads.forEach(q => {
  const p = document.createElementNS(svgNS, 'path');
  p.setAttribute('d', q.d);
  p.setAttribute('fill', '#f59e0b');
  p.setAttribute('stroke', '#b45309');
  p.setAttribute('stroke-width', '2');
  p.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(p);

  const c = document.createElementNS(svgNS, 'circle');
  c.setAttribute('cx', q.pep[0]);
  c.setAttribute('cy', q.pep[1]);
  c.setAttribute('r', '6');
  c.setAttribute('fill', '#ef4444');
  svg.appendChild(c);
});

const rightFilled = document.createElementNS(svgNS, 'path');
rightFilled.setAttribute('d', 'M 280 100 L 280 50 A 50 50 0 0 0 230 100 Z');
rightFilled.setAttribute('fill', '#f59e0b');
rightFilled.setAttribute('stroke', '#b45309');
rightFilled.setAttribute('stroke-width', '2');
rightFilled.setAttribute('stroke-linejoin', 'round');
svg.appendChild(rightFilled);

const rightPep = document.createElementNS(svgNS, 'circle');
rightPep.setAttribute('cx', '260');
rightPep.setAttribute('cy', '80');
rightPep.setAttribute('r', '6');
rightPep.setAttribute('fill', '#ef4444');
svg.appendChild(rightPep);

const rightEmpty = [
  'M 284 100 L 334 100 A 50 50 0 0 0 284 50 Z',
  'M 284 104 L 284 154 A 50 50 0 0 0 334 104 Z',
  'M 280 104 L 230 104 A 50 50 0 0 0 280 154 Z'
];
rightEmpty.forEach(d => {
  const p = document.createElementNS(svgNS, 'path');
  p.setAttribute('d', d);
  p.setAttribute('fill', '#eff6ff');
  p.setAttribute('stroke', '#cbd5e1');
  p.setAttribute('stroke-width', '2');
  p.setAttribute('stroke-dasharray', '4,4');
  svg.appendChild(p);
});

const bannerShadow = document.createElementNS(svgNS, 'rect');
bannerShadow.setAttribute('x', '22');
bannerShadow.setAttribute('y', '194');
bannerShadow.setAttribute('width', '336');
bannerShadow.setAttribute('height', '52');
bannerShadow.setAttribute('rx', '14');
bannerShadow.setAttribute('fill', '#0f172a');
svg.appendChild(bannerShadow);

const banner = document.createElementNS(svgNS, 'rect');
banner.setAttribute('x', '22');
banner.setAttribute('y', '188');
banner.setAttribute('width', '336');
banner.setAttribute('height', '52');
banner.setAttribute('rx', '14');
banner.setAttribute('fill', '#1e293b');
svg.appendChild(banner);

const eqText = document.createElementNS(svgNS, 'text');
eqText.setAttribute('x', '190');
eqText.setAttribute('y', '214');
eqText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
eqText.setAttribute('font-size', '22');
eqText.setAttribute('font-weight', '700');
eqText.setAttribute('fill', '#f8fafc');
eqText.setAttribute('text-anchor', 'middle');
eqText.setAttribute('dominant-baseline', 'central');
eqText.textContent = '5/4 = 1 inteira + 1/4';
svg.appendChild(eqText);

containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.textContent = 'Quando o numerador é maior que o denominador, a fração representa mais do que 1 unidade inteira: 4/4 formam 1 pizza completa e sobra 1/4 da segunda pizza.';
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
      stepId: "step-5-o-grande-dilema-do-denominador",
      stepType: "multiple_choice",
      title: "Por que não chamamos de 5/8?",
      pedagogicalIntent: "",
      hook: "Algumas pessoas olham para as duas caixas de pizza, contam 8 fatias no total das duas caixas e pensam: 'Se comemos 5 fatias de 8 disponíveis, comemos 5/8'.",
      instruction: "Por que dizer que a turma comeu 5/8 de pizza estaria completamente incorreto nessa situação?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 210');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';
svg.style.marginBottom = '12px';

const rulerBg = document.createElementNS(svgNS, 'rect');
rulerBg.setAttribute('x', '24');
rulerBg.setAttribute('y', '14');
rulerBg.setAttribute('width', '156');
rulerBg.setAttribute('height', '34');
rulerBg.setAttribute('rx', '8');
rulerBg.setAttribute('fill', '#eff6ff');
rulerBg.setAttribute('stroke', '#2563eb');
rulerBg.setAttribute('stroke-width', '2');
svg.appendChild(rulerBg);

const rulerTxt = document.createElementNS(svgNS, 'text');
rulerTxt.setAttribute('x', '102');
rulerTxt.setAttribute('y', '31');
rulerTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
rulerTxt.setAttribute('font-size', '15');
rulerTxt.setAttribute('font-weight', '700');
rulerTxt.setAttribute('fill', '#2563eb');
rulerTxt.setAttribute('text-anchor', 'middle');
rulerTxt.setAttribute('dominant-baseline', 'central');
rulerTxt.textContent = '1 unidade = 4 fatias';
svg.appendChild(rulerTxt);

const arrow1 = document.createElementNS(svgNS, 'path');
arrow1.setAttribute('d', 'M 36 56 L 168 56 M 36 50 L 36 62 M 168 50 L 168 62');
arrow1.setAttribute('stroke', '#2563eb');
arrow1.setAttribute('stroke-width', '2.5');
arrow1.setAttribute('stroke-linecap', 'round');
svg.appendChild(arrow1);

function drawPizza(cx, cy, filledCount) {
  const quads = [
    'M ' + (cx - 2) + ' ' + (cy - 2) + ' L ' + (cx - 2) + ' ' + (cy - 52) + ' A 50 50 0 0 0 ' + (cx - 52) + ' ' + (cy - 2) + ' Z',
    'M ' + (cx + 2) + ' ' + (cy - 2) + ' L ' + (cx + 52) + ' ' + (cy - 2) + ' A 50 50 0 0 0 ' + (cx + 2) + ' ' + (cy - 52) + ' Z',
    'M ' + (cx + 2) + ' ' + (cy + 2) + ' L ' + (cx + 2) + ' ' + (cy + 52) + ' A 50 50 0 0 0 ' + (cx + 52) + ' ' + (cy + 2) + ' Z',
    'M ' + (cx - 2) + ' ' + (cy + 2) + ' L ' + (cx - 52) + ' ' + (cy + 2) + ' A 50 50 0 0 0 ' + (cx - 2) + ' ' + (cy + 52) + ' Z'
  ];
  quads.forEach((d, idx) => {
    const p = document.createElementNS(svgNS, 'path');
    p.setAttribute('d', d);
    if (idx < filledCount) {
      p.setAttribute('fill', '#f59e0b');
      p.setAttribute('stroke', '#b45309');
      p.setAttribute('stroke-width', '2');
    } else {
      p.setAttribute('fill', '#f8fafc');
      p.setAttribute('stroke', '#cbd5e1');
      p.setAttribute('stroke-width', '2');
      p.setAttribute('stroke-dasharray', '4,4');
    }
    svg.appendChild(p);
  });
}

drawPizza(102, 124, 4);
drawPizza(278, 124, 1);

const lbl1 = document.createElementNS(svgNS, 'text');
lbl1.setAttribute('x', '102');
lbl1.setAttribute('y', '194');
lbl1.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
lbl1.setAttribute('font-size', '16');
lbl1.setAttribute('font-weight', '700');
lbl1.setAttribute('fill', '#1e293b');
lbl1.setAttribute('text-anchor', 'middle');
lbl1.textContent = '1 pizza inteira';
svg.appendChild(lbl1);

const lbl2 = document.createElementNS(svgNS, 'text');
lbl2.setAttribute('x', '278');
lbl2.setAttribute('y', '194');
lbl2.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
lbl2.setAttribute('font-size', '16');
lbl2.setAttribute('font-weight', '700');
lbl2.setAttribute('fill', '#1e293b');
lbl2.setAttribute('text-anchor', 'middle');
lbl2.textContent = 'Mais 1 fatia';
svg.appendChild(lbl2);

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Porque 5/8 significaria comer menos de 1 pizza, mas a turma comeu mais de 1 pizza inteira.' },
  { id: 'opt-2', text: 'Porque não podemos somar fatias que estão em caixas diferentes.' },
  { id: 'opt-3', text: 'Porque frações nunca podem ter o número de baixo par.' }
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
    title: 'Brilhante dedução',
    message: 'Se disséssemos 5/8, estaríamos dizendo que nem sequer terminamos 1 pizza inteira. O denominador sempre indica o tamanho da unidade de referência: como cada pizza tem 4 fatias, a nossa régua é o quarto (1/4).'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Pense na quantidade de comida',
    message: 'Fatias iguais têm o mesmo tamanho, estejam na mesma caixa ou em caixas separadas. O que determina o denominador de uma fração?'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Analise a proporção',
    message: 'Denominadores podem ser pares ou ímpares. Compare a quantidade real de comida: a turma comeu mais de uma pizza inteira ou menos de uma pizza inteira?'
  };
}
return {
  isCorrect: false,
  title: 'Compare com a pizza inteira',
  message: 'Pense no que aconteceria se você pedisse 5/8 de uma pizza na pizzaria: você receberia mais de uma caixa ou menos de uma caixa?'
};
}
    }
  ]
};
