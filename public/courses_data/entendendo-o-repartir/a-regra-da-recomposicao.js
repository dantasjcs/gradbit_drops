/**
 * Módulo de Lição Interativa: A Regra da Recomposição
 * Curso: entendendo-o-repartir
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "entendendo-o-repartir",
  lessonId: "a-regra-da-recomposicao",
  title: "A Regra da Recomposição",
  description: "Reconstrua o total original multiplicando os grupos formados e somando as fichas que sobraram.",
  steps: [
    {
      stepId: "step-1-reunindo-as-fichas",
      stepType: "svg_interactive",
      title: "O Caminho de Volta",
      pedagogicalIntent: "Vivenciar fisicamente o caminho inverso da partilha, percebendo que esvaziar as caixas e juntar as sobras restaura exatamente o total inicial.",
      hook: "Depois de repartir tudo em caixas iguais, sobrou um punhado de fichas na mesa. É possível saber quantas fichas existiam no começo sem ter que contar uma a uma no escuro?",
      instruction: "Arraste a alavanca central para a direita para devolver o conteúdo das caixas e as fichas soltas ao pote principal.",
      fillBlankTarget: "",
      initialState: {"sliderPosition": 0},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';
svg.style.touchAction = 'none';

// Pote superior (Editorial Flat)
const potShadow = document.createElementNS(svgNS, 'rect');
potShadow.setAttribute('x', '90');
potShadow.setAttribute('y', '16');
potShadow.setAttribute('width', '200');
potShadow.setAttribute('height', '86');
potShadow.setAttribute('rx', '16');
potShadow.setAttribute('fill', '#cbd5e1');
svg.appendChild(potShadow);

const potBody = document.createElementNS(svgNS, 'rect');
potBody.setAttribute('x', '90');
potBody.setAttribute('y', '12');
potBody.setAttribute('width', '200');
potBody.setAttribute('height', '86');
potBody.setAttribute('rx', '16');
potBody.setAttribute('fill', '#f8fafc');
potBody.setAttribute('stroke', '#94a3b8');
potBody.setAttribute('stroke-width', '2.5');
svg.appendChild(potBody);

// Visor do Pote
const visor = document.createElementNS(svgNS, 'rect');
visor.setAttribute('x', '224');
visor.setAttribute('y', '22');
visor.setAttribute('width', '54');
visor.setAttribute('height', '34');
visor.setAttribute('rx', '8');
visor.setAttribute('fill', '#0f172a');
svg.appendChild(visor);

const visorText = document.createElementNS(svgNS, 'text');
visorText.setAttribute('x', '251');
visorText.setAttribute('y', '39');
visorText.setAttribute('fill', '#f8fafc');
visorText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
visorText.setAttribute('font-size', '20');
visorText.setAttribute('font-weight', '700');
visorText.setAttribute('text-anchor', 'middle');
visorText.setAttribute('dominant-baseline', 'central');
visorText.textContent = '0';
svg.appendChild(visorText);

// 3 Caixas inferiores e prato da sobra
const boxPositions = [22, 108, 194];
boxPositions.forEach((bx) => {
  const bShadow = document.createElementNS(svgNS, 'rect');
  bShadow.setAttribute('x', String(bx));
  bShadow.setAttribute('y', '142');
  bShadow.setAttribute('width', '74');
  bShadow.setAttribute('height', '60');
  bShadow.setAttribute('rx', '10');
  bShadow.setAttribute('fill', '#0f172a');
  svg.appendChild(bShadow);

  const bBody = document.createElementNS(svgNS, 'rect');
  bBody.setAttribute('x', String(bx));
  bBody.setAttribute('y', '138');
  bBody.setAttribute('width', '74');
  bBody.setAttribute('height', '60');
  bBody.setAttribute('rx', '10');
  bBody.setAttribute('fill', '#1e293b');
  bBody.setAttribute('stroke', '#334155');
  bBody.setAttribute('stroke-width', '2');
  svg.appendChild(bBody);
});

// Bandeja da sobra
const tray = document.createElementNS(svgNS, 'rect');
tray.setAttribute('x', '284');
tray.setAttribute('y', '154');
tray.setAttribute('width', '74');
tray.setAttribute('height', '44');
tray.setAttribute('rx', '10');
tray.setAttribute('fill', '#e2e8f0');
tray.setAttribute('stroke', '#94a3b8');
tray.setAttribute('stroke-width', '2');
tray.setAttribute('stroke-dasharray', '4,4');
svg.appendChild(tray);

// Definição de origem e destino das 14 fichas
const tokensData = [
  // Caixa 1
  { sx: 45, sy: 156, ex: 112, ey: 38 },
  { sx: 73, sy: 156, ex: 132, ey: 38 },
  { sx: 45, sy: 180, ex: 152, ey: 38 },
  { sx: 73, sy: 180, ex: 172, ey: 38 },
  // Caixa 2
  { sx: 131, sy: 156, ex: 192, ey: 38 },
  { sx: 159, sy: 156, ex: 112, ey: 58 },
  { sx: 131, sy: 180, ex: 132, ey: 58 },
  { sx: 159, sy: 180, ex: 152, ey: 58 },
  // Caixa 3
  { sx: 217, sy: 156, ex: 172, ey: 58 },
  { sx: 245, sy: 156, ex: 192, ey: 58 },
  { sx: 217, sy: 180, ex: 112, ey: 78 },
  { sx: 245, sy: 180, ex: 132, ey: 78 },
  // 2 Soltas
  { sx: 307, sy: 176, ex: 162, ey: 78 },
  { sx: 335, sy: 176, ex: 182, ey: 78 }
];

const tokenElements = tokensData.map((d) => {
  const c = document.createElementNS(svgNS, 'circle');
  c.setAttribute('cx', String(d.sx));
  c.setAttribute('cy', String(d.sy));
  c.setAttribute('r', '8.5');
  c.setAttribute('fill', '#f59e0b');
  c.setAttribute('stroke', '#ffffff');
  c.setAttribute('stroke-width', '2');
  svg.appendChild(c);
  return c;
});

// Trilho de arrasto na base
const trackX1 = 60;
const trackX2 = 320;
const trackY = 232;

const trackBg = document.createElementNS(svgNS, 'line');
trackBg.setAttribute('x1', String(trackX1));
trackBg.setAttribute('y1', String(trackY));
trackBg.setAttribute('x2', String(trackX2));
trackBg.setAttribute('y2', String(trackY));
trackBg.setAttribute('stroke', '#cbd5e1');
trackBg.setAttribute('stroke-width', '8');
trackBg.setAttribute('stroke-linecap', 'round');
svg.appendChild(trackBg);

const trackFill = document.createElementNS(svgNS, 'line');
trackFill.setAttribute('x1', String(trackX1));
trackFill.setAttribute('y1', String(trackY));
trackFill.setAttribute('x2', String(trackX1));
trackFill.setAttribute('y2', String(trackY));
trackFill.setAttribute('stroke', '#2563eb');
trackFill.setAttribute('stroke-width', '8');
trackFill.setAttribute('stroke-linecap', 'round');
svg.appendChild(trackFill);

const handleGroup = document.createElementNS(svgNS, 'g');
handleGroup.style.cursor = 'grab';
handleGroup.style.touchAction = 'none';

const handleHalo = document.createElementNS(svgNS, 'circle');
handleHalo.setAttribute('cx', String(trackX1));
handleHalo.setAttribute('cy', String(trackY));
handleHalo.setAttribute('r', '24');
handleHalo.setAttribute('fill', '#2563eb');
handleHalo.setAttribute('opacity', '0.18');
handleGroup.appendChild(handleHalo);

const handleCircle = document.createElementNS(svgNS, 'circle');
handleCircle.setAttribute('cx', String(trackX1));
handleCircle.setAttribute('cy', String(trackY));
handleCircle.setAttribute('r', '18');
handleCircle.setAttribute('fill', '#2563eb');
handleCircle.setAttribute('stroke', '#ffffff');
handleCircle.setAttribute('stroke-width', '2.5');
handleGroup.appendChild(handleCircle);

const handleTouch = document.createElementNS(svgNS, 'circle');
handleTouch.setAttribute('cx', String(trackX1));
handleTouch.setAttribute('cy', String(trackY));
handleTouch.setAttribute('r', '28');
handleTouch.setAttribute('fill', 'transparent');
handleGroup.appendChild(handleTouch);

svg.appendChild(handleGroup);
containerEl.appendChild(svg);

function updateVisuals(pos) {
  const clamped = Math.max(0, Math.min(1, pos));
  const hx = trackX1 + clamped * (trackX2 - trackX1);
  handleHalo.setAttribute('cx', String(hx));
  handleCircle.setAttribute('cx', String(hx));
  handleTouch.setAttribute('cx', String(hx));
  trackFill.setAttribute('x2', String(hx));

  let insideCount = 0;
  tokensData.forEach((d, idx) => {
    const delay = idx * 0.03;
    const localT = Math.max(0, Math.min(1, (clamped - delay) / (1 - 13 * 0.03)));
    const easeT = localT * localT * (3 - 2 * localT);
    const cx = d.sx + easeT * (d.ex - d.sx);
    const cy = d.sy + easeT * (d.ey - d.sy);
    tokenElements[idx].setAttribute('cx', String(cx));
    tokenElements[idx].setAttribute('cy', String(cy));
    if (easeT > 0.75) insideCount++;
  });
  visorText.textContent = String(insideCount);
}

updateVisuals(state.sliderPosition || 0);

let isDragging = false;
let lastTickCount = 0;

handleGroup.addEventListener('pointerdown', (e) => {
  isDragging = true;
  handleGroup.setPointerCapture(e.pointerId);
  handleGroup.style.cursor = 'grabbing';
  helpers.playSound('grab');
});

handleGroup.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
  let rawRatio = (svgP.x - trackX1) / (trackX2 - trackX1);
  rawRatio = Math.max(0, Math.min(1, rawRatio));
  if (rawRatio > 0.94) {
    if ((state.sliderPosition || 0) <= 0.94) helpers.playSound('snap');
    rawRatio = 1;
  } else {
    const tickStep = Math.floor(rawRatio * 14);
    if (tickStep !== lastTickCount) {
      helpers.playSound('tick');
      lastTickCount = tickStep;
    }
  }
  state.sliderPosition = Number(rawRatio.toFixed(2));
  updateVisuals(state.sliderPosition);
  onInteract(Object.assign({}, state));
});

const endDrag = (e) => {
  if (!isDragging) return;
  isDragging = false;
  handleGroup.style.cursor = 'grab';
  helpers.playSound('release');
};
handleGroup.addEventListener('pointerup', endDrag);
handleGroup.addEventListener('pointercancel', endDrag);
},
      validate: function(state) {
const pos = state && typeof state.sliderPosition === 'number' ? state.sliderPosition : 0;
if (pos >= 0.92) {
  return {
    isCorrect: true,
    title: 'Total restaurado',
    message: 'Você reuniu as fichas que estavam guardadas nos grupos e somou as fichas que tinham sobrado soltas. Tudo o que existia no início voltou a ficar junto.'
  };
}
if (pos > 0.1) {
  return {
    isCorrect: false,
    title: 'Quase lá',
    message: 'Arraste a alavanca até o final para garantir que todo o conteúdo das caixas e as sobras entrem no pote.'
  };
}
return {
  isCorrect: false,
  title: 'Movimento incompleto',
  message: 'Desloque o controle até o fim do trilho para juntar todas as peças no recipiente superior.'
};
}
    },
    {
      stepId: "step-2-atalho-para-contar",
      stepType: "multiple_choice",
      title: "Um Atalho para o Total",
      pedagogicalIntent: "Deduzir que o total das caixas pode ser calculado rapidamente por multiplicação (número de caixas vezes itens por caixa), restando apenas somar a sobra.",
      hook: "Na etapa anterior, tínhamos 3 caixas com 4 fichas em cada uma, além de 2 fichas soltas na mesa.",
      instruction: "Qual expressão representa a maneira mais rápida de calcular o total de fichas sem precisar contar de uma em uma?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 175');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';
svg.style.marginBottom = '12px';

// 3 Caixas estilo Editorial Flat
const boxesX = [18, 98, 178];
boxesX.forEach((bx) => {
  const shadow = document.createElementNS(svgNS, 'rect');
  shadow.setAttribute('x', String(bx));
  shadow.setAttribute('y', '24');
  shadow.setAttribute('width', '68');
  shadow.setAttribute('height', '68');
  shadow.setAttribute('rx', '12');
  shadow.setAttribute('fill', '#0f172a');
  svg.appendChild(shadow);

  const box = document.createElementNS(svgNS, 'rect');
  box.setAttribute('x', String(bx));
  box.setAttribute('y', '18');
  box.setAttribute('width', '68');
  box.setAttribute('height', '68');
  box.setAttribute('rx', '12');
  box.setAttribute('fill', '#1e293b');
  box.setAttribute('stroke', '#334155');
  box.setAttribute('stroke-width', '2');
  svg.appendChild(box);

  // 4 fichas pequenas e rótulo 4
  const offsets = [[-15, -15], [15, -15], [-15, 15], [15, 15]];
  offsets.forEach(([ox, oy]) => {
    const dot = document.createElementNS(svgNS, 'circle');
    dot.setAttribute('cx', String(bx + 34 + ox));
    dot.setAttribute('cy', String(52 + oy));
    dot.setAttribute('r', '6');
    dot.setAttribute('fill', '#f59e0b');
    dot.setAttribute('opacity', '0.35');
    svg.appendChild(dot);
  });

  const num = document.createElementNS(svgNS, 'text');
  num.setAttribute('x', String(bx + 34));
  num.setAttribute('y', '52');
  num.setAttribute('fill', '#ffffff');
  num.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  num.setAttribute('font-size', '26');
  num.setAttribute('font-weight', '700');
  num.setAttribute('text-anchor', 'middle');
  num.setAttribute('dominant-baseline', 'central');
  num.textContent = '4';
  svg.appendChild(num);
});

// Chave inferior agrupando as 3 caixas
const brace = document.createElementNS(svgNS, 'path');
brace.setAttribute('d', 'M 22 102 L 22 112 L 242 112 L 242 102 M 132 112 L 132 122');
brace.setAttribute('fill', 'none');
brace.setAttribute('stroke', '#64748b');
brace.setAttribute('stroke-width', '2.5');
brace.setAttribute('stroke-linecap', 'round');
svg.appendChild(brace);

const braceLabel = document.createElementNS(svgNS, 'text');
braceLabel.setAttribute('x', '132');
braceLabel.setAttribute('y', '142');
braceLabel.setAttribute('fill', '#1e293b');
braceLabel.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
braceLabel.setAttribute('font-size', '18');
braceLabel.setAttribute('font-weight', '700');
braceLabel.setAttribute('text-anchor', 'middle');
braceLabel.setAttribute('dominant-baseline', 'central');
braceLabel.textContent = '3 caixas de 4';
svg.appendChild(braceLabel);

// Bandeja com 2 soltas
const plate = document.createElementNS(svgNS, 'rect');
plate.setAttribute('x', '274');
plate.setAttribute('y', '34');
plate.setAttribute('width', '88');
plate.setAttribute('height', '52');
plate.setAttribute('rx', '12');
plate.setAttribute('fill', '#eff6ff');
plate.setAttribute('stroke', '#93c5fd');
plate.setAttribute('stroke-width', '2');
svg.appendChild(plate);

[302, 334].forEach((cx) => {
  const c = document.createElementNS(svgNS, 'circle');
  c.setAttribute('cx', String(cx));
  c.setAttribute('cy', '60');
  c.setAttribute('r', '10');
  c.setAttribute('fill', '#f59e0b');
  c.setAttribute('stroke', '#ffffff');
  c.setAttribute('stroke-width', '2');
  svg.appendChild(c);
});

const looseLabel = document.createElementNS(svgNS, 'text');
looseLabel.setAttribute('x', '318');
looseLabel.setAttribute('y', '114');
looseLabel.setAttribute('fill', '#2563eb');
looseLabel.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
looseLabel.setAttribute('font-size', '18');
looseLabel.setAttribute('font-weight', '700');
looseLabel.setAttribute('text-anchor', 'middle');
looseLabel.setAttribute('dominant-baseline', 'central');
looseLabel.textContent = '+ 2 soltas';
svg.appendChild(looseLabel);

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: '(3 + 4) × 2' },
  { id: 'opt-2', text: '3 × 4 × 2' },
  { id: 'opt-3', text: '(3 × 4) + 2' },
  { id: 'opt-4', text: '3 + 4 + 2' }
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
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: true,
    title: 'Raciocínio certeiro',
    message: 'Como temos 3 grupos iguais com 4 fichas, calculamos 3 × 4 para descobrir o conteúdo das caixas. Depois, basta adicionar as 2 fichas que estavam fora.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Atenção ao papel da sobra',
    message: 'As 2 fichas restantes não formam novas caixas completas; elas são apenas peças soltas que sobraram. Será que devemos multiplicar ou somar o que restou?'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Observe o que se repete',
    message: 'O número 4 se repete 3 vezes porque são 3 caixas com 4 fichas. O número 2 representa apenas as fichas que ficaram de fora.'
  };
}
return {
  isCorrect: false,
  title: 'Pense no conteúdo das caixas',
  message: 'Se cada uma das 3 caixas tem 4 fichas, somar 3 + 4 consideraria apenas uma caixa e um número solto. Como calculamos o total de itens em grupos iguais?'
};
}
    },
    {
      stepId: "step-3-laboratorio-de-recomposicao",
      stepType: "svg_interactive",
      title: "Ajustando os Pacotes",
      pedagogicalIntent: "Constatar empiricamente que mudar a quantidade de itens por caixa altera o bloco multiplicado, mas a regra de somar a sobra permanece idêntica.",
      hook: "Imagine agora 4 caixas idênticas na bancada é uma sobra constante de 3 fichas sobre a mesa.",
      instruction: "Mova a alça da esteira para ajustar a quantidade de fichas em cada caixa até que o visor marque exatamente 23 fichas no total.",
      fillBlankTarget: "",
      initialState: {"fichasPorCaixa": 2},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';
svg.style.touchAction = 'none';

// Visor Digital Superior (Editorial Flat 2.5D)
const visorShadow = document.createElementNS(svgNS, 'rect');
visorShadow.setAttribute('x', '55');
visorShadow.setAttribute('y', '14');
visorShadow.setAttribute('width', '270');
visorShadow.setAttribute('height', '48');
visorShadow.setAttribute('rx', '12');
visorShadow.setAttribute('fill', '#334155');
svg.appendChild(visorShadow);

const visorBody = document.createElementNS(svgNS, 'rect');
visorBody.setAttribute('x', '55');
visorBody.setAttribute('y', '10');
visorBody.setAttribute('width', '270');
visorBody.setAttribute('height', '48');
visorBody.setAttribute('rx', '12');
visorBody.setAttribute('fill', '#0f172a');
visorBody.setAttribute('stroke', '#475569');
visorBody.setAttribute('stroke-width', '2');
svg.appendChild(visorBody);

const visorEquation = document.createElementNS(svgNS, 'text');
visorEquation.setAttribute('x', '190');
visorEquation.setAttribute('y', '34');
visorEquation.setAttribute('fill', '#f8fafc');
visorEquation.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
visorEquation.setAttribute('font-size', '22');
visorEquation.setAttribute('font-weight', '700');
visorEquation.setAttribute('text-anchor', 'middle');
visorEquation.setAttribute('dominant-baseline', 'central');
svg.appendChild(visorEquation);

// 4 Caixas na Bancada
const boxXList = [14, 82, 150, 218];
const boxTokenGroups = [];

boxXList.forEach((bx) => {
  const bShadow = document.createElementNS(svgNS, 'rect');
  bShadow.setAttribute('x', String(bx));
  bShadow.setAttribute('y', '84');
  bShadow.setAttribute('width', '62');
  bShadow.setAttribute('height', '78');
  bShadow.setAttribute('rx', '10');
  bShadow.setAttribute('fill', '#0f172a');
  svg.appendChild(bShadow);

  const bRect = document.createElementNS(svgNS, 'rect');
  bRect.setAttribute('x', String(bx));
  bRect.setAttribute('y', '80');
  bRect.setAttribute('width', '62');
  bRect.setAttribute('height', '78');
  bRect.setAttribute('rx', '10');
  bRect.setAttribute('fill', '#1e293b');
  bRect.setAttribute('stroke', '#334155');
  bRect.setAttribute('stroke-width', '2');
  svg.appendChild(bRect);

  const g = document.createElementNS(svgNS, 'g');
  svg.appendChild(g);
  boxTokenGroups.push({ bx, group: g });
});

// Bandeja de Sobra (+3)
const tray = document.createElementNS(svgNS, 'rect');
tray.setAttribute('x', '292');
tray.setAttribute('y', '94');
tray.setAttribute('width', '74');
tray.setAttribute('height', '64');
tray.setAttribute('rx', '10');
tray.setAttribute('fill', '#eff6ff');
tray.setAttribute('stroke', '#93c5fd');
tray.setAttribute('stroke-width', '2');
svg.appendChild(tray);

const remCoords = [[314, 114], [344, 114], [329, 138]];
remCoords.forEach(([cx, cy]) => {
  const c = document.createElementNS(svgNS, 'circle');
  c.setAttribute('cx', String(cx));
  c.setAttribute('cy', String(cy));
  c.setAttribute('r', '7.5');
  c.setAttribute('fill', '#f59e0b');
  c.setAttribute('stroke', '#ffffff');
  c.setAttribute('stroke-width', '1.8');
  svg.appendChild(c);
});

const trayLabel = document.createElementNS(svgNS, 'text');
trayLabel.setAttribute('x', '329');
trayLabel.setAttribute('y', '176');
trayLabel.setAttribute('fill', '#2563eb');
trayLabel.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
trayLabel.setAttribute('font-size', '18');
trayLabel.setAttribute('font-weight', '700');
trayLabel.setAttribute('text-anchor', 'middle');
trayLabel.setAttribute('dominant-baseline', 'central');
trayLabel.textContent = '+ 3';
svg.appendChild(trayLabel);

// Trilho graduado de 1 a 7
const trackX1 = 50;
const trackX2 = 330;
const trackY = 222;

const trackLine = document.createElementNS(svgNS, 'line');
trackLine.setAttribute('x1', String(trackX1));
trackLine.setAttribute('y1', String(trackY));
trackLine.setAttribute('x2', String(trackX2));
trackLine.setAttribute('y2', String(trackY));
trackLine.setAttribute('stroke', '#cbd5e1');
trackLine.setAttribute('stroke-width', '6');
trackLine.setAttribute('stroke-linecap', 'round');
svg.appendChild(trackLine);

for (let i = 1; i <= 7; i++) {
  const tx = trackX1 + ((i - 1) / 6) * (trackX2 - trackX1);
  const tick = document.createElementNS(svgNS, 'circle');
  tick.setAttribute('cx', String(tx));
  tick.setAttribute('cy', String(trackY));
  tick.setAttribute('r', '4');
  tick.setAttribute('fill', '#94a3b8');
  svg.appendChild(tick);

  const tLabel = document.createElementNS(svgNS, 'text');
  tLabel.setAttribute('x', String(tx));
  tLabel.setAttribute('y', String(trackY + 24));
  tLabel.setAttribute('fill', '#475569');
  tLabel.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  tLabel.setAttribute('font-size', '18');
  tLabel.setAttribute('font-weight', '700');
  tLabel.setAttribute('text-anchor', 'middle');
  tLabel.setAttribute('dominant-baseline', 'central');
  tLabel.textContent = String(i);
  svg.appendChild(tLabel);
}

const handleGroup = document.createElementNS(svgNS, 'g');
handleGroup.style.cursor = 'grab';
handleGroup.style.touchAction = 'none';

const handleHalo = document.createElementNS(svgNS, 'circle');
handleHalo.setAttribute('cx', String(trackX1));
handleHalo.setAttribute('cy', String(trackY));
handleHalo.setAttribute('r', '24');
handleHalo.setAttribute('fill', '#2563eb');
handleHalo.setAttribute('opacity', '0.18');
handleGroup.appendChild(handleHalo);

const handleVisual = document.createElementNS(svgNS, 'circle');
handleVisual.setAttribute('cx', String(trackX1));
handleVisual.setAttribute('cy', String(trackY));
handleVisual.setAttribute('r', '18');
handleVisual.setAttribute('fill', '#2563eb');
handleVisual.setAttribute('stroke', '#ffffff');
handleVisual.setAttribute('stroke-width', '2.5');
handleGroup.appendChild(handleVisual);

const handleTouch = document.createElementNS(svgNS, 'circle');
handleTouch.setAttribute('cx', String(trackX1));
handleTouch.setAttribute('cy', String(trackY));
handleTouch.setAttribute('r', '28');
handleTouch.setAttribute('fill', 'transparent');
handleGroup.appendChild(handleTouch);

svg.appendChild(handleGroup);
containerEl.appendChild(svg);

// Posições internas de até 7 fichas dentro de cada caixa (62x78)
const slotOffsets = [
  [18, 20], [44, 20],
  [18, 40], [44, 40],
  [18, 60], [44, 60],
  [31, 30]
];

function renderTokensAndDisplay(val) {
  const n = Math.max(1, Math.min(7, Math.round(val)));
  const hx = trackX1 + ((n - 1) / 6) * (trackX2 - trackX1);
  handleHalo.setAttribute('cx', String(hx));
  handleVisual.setAttribute('cx', String(hx));
  handleTouch.setAttribute('cx', String(hx));

  const total = 4 * n + 3;
  visorEquation.textContent = '(4 × ' + n + ') + 3 = ' + total;

  boxTokenGroups.forEach(({ bx, group }) => {
    group.innerHTML = '';
    for (let k = 0; k < n; k++) {
      const [ox, oy] = slotOffsets[k];
      const c = document.createElementNS(svgNS, 'circle');
      c.setAttribute('cx', String(bx + ox));
      c.setAttribute('cy', String(80 + oy));
      c.setAttribute('r', '7');
      c.setAttribute('fill', '#f59e0b');
      c.setAttribute('stroke', '#ffffff');
      c.setAttribute('stroke-width', '1.6');
      group.appendChild(c);
    }
  });
}

renderTokensAndDisplay(state.fichasPorCaixa || 2);

let isDragging = false;
handleGroup.addEventListener('pointerdown', (e) => {
  isDragging = true;
  handleGroup.setPointerCapture(e.pointerId);
  handleGroup.style.cursor = 'grabbing';
  helpers.playSound('grab');
});

handleGroup.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
  const ratio = Math.max(0, Math.min(1, (svgP.x - trackX1) / (trackX2 - trackX1)));
  const stepped = Math.round(1 + ratio * 6);
  if (stepped !== state.fichasPorCaixa) {
    state.fichasPorCaixa = stepped;
    helpers.playSound('tick');
    renderTokensAndDisplay(stepped);
    onInteract(Object.assign({}, state));
  }
});

const stopDrag = () => {
  if (!isDragging) return;
  isDragging = false;
  handleGroup.style.cursor = 'grab';
  helpers.playSound('release');
};
handleGroup.addEventListener('pointerup', stopDrag);
handleGroup.addEventListener('pointercancel', stopDrag);
},
      validate: function(state) {
const n = state && typeof state.fichasPorCaixa === 'number' ? state.fichasPorCaixa : 2;
if (n === 5) {
  return {
    isCorrect: true,
    title: 'Equilíbrio perfeito',
    message: 'Com 5 fichas em cada uma das 4 caixas, temos 4 × 5 = 20 fichas guardadas. Somando as 3 fichas da sobra, alcançamos exatamente o total de 23 fichas.'
  };
}
if (n === 6) {
  return {
    isCorrect: false,
    title: 'Passou do ponto',
    message: 'Com 6 fichas em 4 caixas já temos 24 fichas, e ao adicionar a sobra de 3 chegamos a 27. Reduza um pouco a quantidade em cada caixa.'
  };
}
if (n === 4) {
  return {
    isCorrect: false,
    title: 'Falta um pouco',
    message: 'Com 4 fichas em cada caixa temos 16 fichas. Mesmo somando as 3 fichas que sobraram, chegamos apenas a 19. Experimente colocar mais fichas em cada caixa.'
  };
}
return {
  isCorrect: false,
  title: 'Observe a conta no visor',
  message: 'Lembre-se de que são 4 caixas com a mesma quantidade de fichas, mais 3 fichas soltas que sempre se somam no final.'
};
}
    },
    {
      stepId: "step-4-montando-a-regra-geral",
      stepType: "formula_builder",
      title: "A Estrutura da Recomposição",
      pedagogicalIntent: "Formalizar ativamente a estrutura da recomposição conectando os termos conceituais nos seus devidos lugares operatórios.",
      hook: "Percebeu o padrão que funcionou em todas as nossas experiências até aqui?",
      instruction: "Arraste os blocos conceituais para os espaços vazios e monte a regra que reconstrói qualquer total original.",
      fillBlankTarget: "",
      initialState: {"slots": {"slot-1": null, "slot-2": null, "slot-3": null}, "selectedToken": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const allTokens = ['Número de Caixas', 'Fichas por Caixa', 'Sobra', 'Total de Fichas'];

const board = document.createElement('div');
board.className = 'formula-board';
containerEl.appendChild(board);

function rebuildUI() {
  board.innerHTML = '';
  const currentSlots = Object.assign({ 'slot-1': null, 'slot-2': null, 'slot-3': null }, state.slots || {});
  const usedTokens = Object.values(currentSlots).filter(Boolean);

  const eqWrapper = document.createElement('div');
  eqWrapper.className = 'formula-equation-wrapper';
  eqWrapper.style.display = 'flex';
  eqWrapper.style.flexWrap = 'wrap';
  eqWrapper.style.alignItems = 'center';
  eqWrapper.style.justifyContent = 'center';
  eqWrapper.style.gap = '8px';

  const addSymbol = (txt) => {
    const span = document.createElement('span');
    span.className = 'formula-symbol';
    span.style.fontWeight = '700';
    span.style.fontSize = '1.05rem';
    span.style.color = '#0f172a';
    span.textContent = txt;
    eqWrapper.appendChild(span);
  };

  const addSlot = (slotId) => {
    const val = currentSlots[slotId];
    const slotBtn = document.createElement('button');
    slotBtn.type = 'button';
    slotBtn.className = 'formula-slot' + (val ? ' filled' : '');
    slotBtn.setAttribute('data-slot-id', slotId);
    slotBtn.style.minWidth = '118px';
    slotBtn.style.minHeight = '48px';
    slotBtn.style.padding = '6px 12px';
    slotBtn.style.fontSize = '0.95rem';
    slotBtn.style.fontWeight = '700';
    slotBtn.style.cursor = 'pointer';
    if (val) {
      slotBtn.style.background = '#eff6ff';
      slotBtn.style.border = '2px solid #2563eb';
      slotBtn.style.color = '#1e40af';
      slotBtn.textContent = val;
    } else {
      slotBtn.style.background = '#f8fafc';
      slotBtn.style.border = '2px dashed #cbd5e1';
      slotBtn.style.color = '#64748b';
      slotBtn.textContent = '?';
    }
    slotBtn.addEventListener('click', () => {
      const latestSlots = Object.assign({ 'slot-1': null, 'slot-2': null, 'slot-3': null }, state.slots || {});
      if (state.selectedToken) {
        Object.keys(latestSlots).forEach(k => {
          if (latestSlots[k] === state.selectedToken) latestSlots[k] = null;
        });
        latestSlots[slotId] = state.selectedToken;
        state.slots = latestSlots;
        state.selectedToken = null;
        helpers.playSound('snap');
        onInteract(Object.assign({}, state));
        rebuildUI();
      } else if (latestSlots[slotId]) {
        latestSlots[slotId] = null;
        state.slots = latestSlots;
        helpers.playSound('release');
        onInteract(Object.assign({}, state));
        rebuildUI();
      }
    });
    eqWrapper.appendChild(slotBtn);
  };

  addSymbol('Total Original = (');
  addSlot('slot-1');
  addSymbol('×');
  addSlot('slot-2');
  addSymbol(') +');
  addSlot('slot-3');

  board.appendChild(eqWrapper);

  const pool = document.createElement('div');
  pool.className = 'formula-tokens-pool';
  pool.style.display = 'flex';
  pool.style.flexWrap = 'wrap';
  pool.style.gap = '10px';
  pool.style.justifyContent = 'center';
  pool.style.marginTop = '14px';

  allTokens.forEach(tokenText => {
    if (usedTokens.includes(tokenText)) return;
    const isSelected = state.selectedToken === tokenText;
    const tokenBtn = document.createElement('button');
    tokenBtn.type = 'button';
    tokenBtn.className = 'formula-token' + (isSelected ? ' selected' : '');
    tokenBtn.style.minHeight = '48px';
    tokenBtn.style.padding = '8px 14px';
    tokenBtn.style.borderRadius = '10px';
    tokenBtn.style.fontWeight = '700';
    tokenBtn.style.fontSize = '0.95rem';
    tokenBtn.style.cursor = 'pointer';
    if (isSelected) {
      tokenBtn.style.background = '#2563eb';
      tokenBtn.style.color = '#ffffff';
      tokenBtn.style.border = '2px solid #1d4ed8';
    } else {
      tokenBtn.style.background = '#ffffff';
      tokenBtn.style.color = '#0f172a';
      tokenBtn.style.border = '2px solid #cbd5e1';
    }
    tokenBtn.textContent = tokenText;
    tokenBtn.addEventListener('click', () => {
      if (state.selectedToken === tokenText) {
        state.selectedToken = null;
        helpers.playSound('release');
      } else {
        state.selectedToken = tokenText;
        helpers.playSound('grab');
      }
      onInteract(Object.assign({}, state));
      rebuildUI();
    });
    pool.appendChild(tokenBtn);
  });

  board.appendChild(pool);
}

rebuildUI();
},
      validate: function(state) {
const slots = (state && state.slots) ? state.slots : {};
const s1 = slots['slot-1'];
const s2 = slots['slot-2'];
const s3 = slots['slot-3'];

if (!s1 || !s2 || !s3) {
  return {
    isCorrect: false,
    title: 'Fórmula incompleta',
    message: 'Preencha todos os espaços da equação antes de verificar.'
  };
}

const multOk = (s1 === 'Número de Caixas' && s2 === 'Fichas por Caixa') || (s1 === 'Fichas por Caixa' && s2 === 'Número de Caixas');
if (multOk && s3 === 'Sobra') {
  return {
    isCorrect: true,
    title: 'Regra consolidada',
    message: 'Multiplicamos a quantidade de caixas pelo conteúdo de cada uma para recompor os pacotes e somamos o que sobrou. Essa é a regra universal para recuperar o todo.'
  };
}

if (s1 === 'Total de Fichas' || s2 === 'Total de Fichas' || s3 === 'Total de Fichas') {
  return {
    isCorrect: false,
    title: 'Atenção ao objetivo',
    message: 'O Total Original é o resultado que queremos reconstruir do lado esquerdo. Use as partes menores para remontar esse total.'
  };
}

if (s1 === 'Sobra' || s2 === 'Sobra') {
  return {
    isCorrect: false,
    title: 'Pense no que se multiplica',
    message: 'Apenas as caixas contêm quantidades repetidas e iguais. A sobra é o que ficou de fora e não forma uma caixa completa. Onde ela deve entrar na operação?'
  };
}

return {
  isCorrect: false,
  title: 'Revise a posição dos termos',
  message: 'Lembre-se de que agrupamentos iguais são calculados por multiplicação, enquanto os itens que restam soltos são apenas adicionados ao final.'
};
}
    },
    {
      stepId: "step-5-desafio-das-figurinhas",
      stepType: "fill_in_the_blank",
      title: "O Pacote Misterioso",
      pedagogicalIntent: "Aplicar a regra da recomposição de forma autônoma para resolver um problema contextualizado sem pistas visuais diretas.",
      hook: "Cinco amigos ganharam envelopes com figurinhas para colar em um álbum. Cada amigo recebeu exatamente 7 figurinhas, e ainda sobraram 4 figurinhas no chão.",
      instruction: "Aplique a regra da recomposição e calcule quantas figurinhas existiam no pacote antes da distribuição.",
      fillBlankTarget: "39",
      initialState: {"input_value": "", "error_count": 0},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 175');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';
svg.style.marginBottom = '14px';

// 5 Envelopes no topo (Editorial Flat)
const envX = [12, 66, 120, 174, 228];
envX.forEach((ex) => {
  const sh = document.createElementNS(svgNS, 'rect');
  sh.setAttribute('x', String(ex));
  sh.setAttribute('y', '38');
  sh.setAttribute('width', '48');
  sh.setAttribute('height', '68');
  sh.setAttribute('rx', '8');
  sh.setAttribute('fill', '#cbd5e1');
  svg.appendChild(sh);

  const body = document.createElementNS(svgNS, 'rect');
  body.setAttribute('x', String(ex));
  body.setAttribute('y', '34');
  body.setAttribute('width', '48');
  body.setAttribute('height', '68');
  body.setAttribute('rx', '8');
  body.setAttribute('fill', '#ffffff');
  body.setAttribute('stroke', '#334155');
  body.setAttribute('stroke-width', '2');
  svg.appendChild(body);

  const flap = document.createElementNS(svgNS, 'path');
  flap.setAttribute('d', 'M ' + ex + ' 36 L ' + (ex + 24) + ' 56 L ' + (ex + 48) + ' 36');
  flap.setAttribute('fill', 'none');
  flap.setAttribute('stroke', '#64748b');
  flap.setAttribute('stroke-width', '2');
  svg.appendChild(flap);

  const num = document.createElementNS(svgNS, 'text');
  num.setAttribute('x', String(ex + 24));
  num.setAttribute('y', '78');
  num.setAttribute('fill', '#2563eb');
  num.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  num.setAttribute('font-size', '22');
  num.setAttribute('font-weight', '700');
  num.setAttribute('text-anchor', 'middle');
  num.setAttribute('dominant-baseline', 'central');
  num.textContent = '7';
  svg.appendChild(num);
});

// 4 Figurinhas soltas ao lado direito
const stickerCoords = [[294, 42], [334, 42], [294, 82], [334, 82]];
stickerCoords.forEach(([sx, sy]) => {
  const card = document.createElementNS(svgNS, 'rect');
  card.setAttribute('x', String(sx));
  card.setAttribute('y', String(sy));
  card.setAttribute('width', '28');
  card.setAttribute('height', '32');
  card.setAttribute('rx', '5');
  card.setAttribute('fill', '#eff6ff');
  card.setAttribute('stroke', '#2563eb');
  card.setAttribute('stroke-width', '2');
  svg.appendChild(card);

  const star = document.createElementNS(svgNS, 'circle');
  star.setAttribute('cx', String(sx + 14));
  star.setAttribute('cy', String(sy + 16));
  star.setAttribute('r', '6');
  star.setAttribute('fill', '#f59e0b');
  svg.appendChild(star);
});

const leftTag = document.createElementNS(svgNS, 'text');
leftTag.setAttribute('x', '144');
leftTag.setAttribute('y', '134');
leftTag.setAttribute('fill', '#1e293b');
leftTag.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
leftTag.setAttribute('font-size', '18');
leftTag.setAttribute('font-weight', '700');
leftTag.setAttribute('text-anchor', 'middle');
leftTag.setAttribute('dominant-baseline', 'central');
leftTag.textContent = '5 envelopes de 7';
svg.appendChild(leftTag);

const rightTag = document.createElementNS(svgNS, 'text');
rightTag.setAttribute('x', '328');
rightTag.setAttribute('y', '134');
rightTag.setAttribute('fill', '#2563eb');
rightTag.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
rightTag.setAttribute('font-size', '18');
rightTag.setAttribute('font-weight', '700');
rightTag.setAttribute('text-anchor', 'middle');
rightTag.setAttribute('dominant-baseline', 'central');
rightTag.textContent = '+ 4 soltas';
svg.appendChild(rightTag);

containerEl.appendChild(svg);

const inputWrap = document.createElement('div');
inputWrap.style.display = 'flex';
inputWrap.style.justifyContent = 'center';
inputWrap.style.marginTop = '8px';

const input = document.createElement('input');
input.type = 'number';
input.inputMode = 'numeric';
input.placeholder = 'Total de figurinhas';
input.value = state.input_value || '';
input.style.width = '220px';
input.style.minHeight = '50px';
input.style.padding = '8px 16px';
input.style.fontSize = '20px';
input.style.fontWeight = '700';
input.style.textAlign = 'center';
input.style.border = '2px solid #cbd5e1';
input.style.borderRadius = '12px';
input.style.color = '#0f172a';
input.style.background = '#ffffff';

input.addEventListener('input', (e) => {
  state.input_value = e.target.value;
  onInteract(Object.assign({}, state, { input_value: e.target.value }));
});

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    document.getElementById('btnCheckAnswer')?.click();
  }
});

inputWrap.appendChild(input);
containerEl.appendChild(inputWrap);
},
      validate: function(state) {
const rawVal = (state.input_value || state.input || '').trim().toLowerCase();
const normalizedVal = rawVal.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

if (!normalizedVal) {
  return {
    isCorrect: false,
    title: 'Digite um valor',
    message: 'Insira a quantidade total de figurinhas no campo acima para verificar.'
  };
}

if (normalizedVal === '39') {
  return {
    isCorrect: true,
    title: 'Conta exata',
    message: 'Os 5 amigos com 7 figurinhas cada reuniram 5 × 7 = 35 figurinhas nos envelopes. Com as 4 figurinhas que haviam sobrado no chão, o pacote original tinha exatamente 39 figurinhas.'
  };
}

state.error_count = (state.error_count || 0) + 1;
if (state.error_count >= 3) {
  return {
    isCorrect: false,
    advance: true,
    title: 'Resposta Correta',
    message: 'A resposta correta é: 39. Multiplicamos os 5 envelopes por 7 figurinhas (5 × 7 = 35) e somamos as 4 figurinhas que sobraram (35 + 4 = 39).'
  };
}

if (normalizedVal === '35') {
  return {
    isCorrect: false,
    title: 'Não se esqueça do que sobrou',
    message: 'Você calculou com precisão as figurinhas que estão dentro dos envelopes. Mas o que aconteceu com as 4 figurinhas que caíram no chão? Elas também saíram do pacote original.'
  };
}

if (normalizedVal === '16') {
  return {
    isCorrect: false,
    title: 'Lembre-se dos grupos',
    message: 'Cada um dos 5 amigos recebeu 7 figurinhas. Isso significa que o 7 se repete 5 vezes antes de considerarmos a sobra.'
  };
}

if (normalizedVal === '55') {
  return {
    isCorrect: false,
    title: 'Ordem das partes',
    message: 'As 4 figurinhas do chão são uma sobra única, e não 4 figurinhas extras para cada amigo. Calcule primeiro o conteúdo de todos os envelopes e junte a sobra depois.'
  };
}

return {
  isCorrect: false,
  title: 'Verifique o cálculo',
  message: 'Multiplique a quantidade de amigos pelo número de figurinhas de cada um e, em seguida, adicione as figurinhas que sobraram soltas.'
};
}
    },
    {
      stepId: "step-6-a-viagem-de-ida-e-volta",
      stepType: "conceptual_screen",
      title: "Ida e Volta na Matemática",
      pedagogicalIntent: "Consolidar a visão de que repartir e recompor são faces da mesma moeda, preparando a mente para compreender a relação íntima entre divisão e multiplicação com resto.",
      hook: "Repartir um total em partes iguais é fazer uma viagem de ida. Recompor juntando as partes e somando a sobra é a viagem de volta.",
      instruction: "Observe como a multiplicação dos grupos e a soma das sobras desfazem qualquer divisão com total precisão.",
      fillBlankTarget: "",
      initialState: {"viewed": true},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';
svg.style.marginBottom = '14px';

// Definição de marcador de seta
const defs = document.createElementNS(svgNS, 'defs');
const marker = document.createElementNS(svgNS, 'marker');
marker.setAttribute('id', 'arrowBlue');
marker.setAttribute('viewBox', '0 0 10 10');
marker.setAttribute('refX', '6');
marker.setAttribute('refY', '5');
marker.setAttribute('markerWidth', '6');
marker.setAttribute('markerHeight', '6');
marker.setAttribute('orient', 'auto-start-reverse');
const mPath = document.createElementNS(svgNS, 'path');
mPath.setAttribute('d', 'M 0 1 L 10 5 L 0 9 z');
mPath.setAttribute('fill', '#2563eb');
marker.appendChild(mPath);
defs.appendChild(marker);
svg.appendChild(defs);

// Arco de fundo suave
const bgArc = document.createElementNS(svgNS, 'circle');
bgArc.setAttribute('cx', '190');
bgArc.setAttribute('cy', '145');
bgArc.setAttribute('r', '105');
bgArc.setAttribute('fill', '#eff6ff');
svg.appendChild(bgArc);

// Base da Balança Editorial Flat
const baseShadow = document.createElementNS(svgNS, 'rect');
baseShadow.setAttribute('x', '130');
baseShadow.setAttribute('y', '224');
baseShadow.setAttribute('width', '120');
baseShadow.setAttribute('height', '18');
baseShadow.setAttribute('rx', '9');
baseShadow.setAttribute('fill', '#0f172a');
svg.appendChild(baseShadow);

const baseBody = document.createElementNS(svgNS, 'rect');
baseBody.setAttribute('x', '130');
baseBody.setAttribute('y', '218');
baseBody.setAttribute('width', '120');
baseBody.setAttribute('height', '18');
baseBody.setAttribute('rx', '9');
baseBody.setAttribute('fill', '#1e293b');
svg.appendChild(baseBody);

const pillar = document.createElementNS(svgNS, 'rect');
pillar.setAttribute('x', '182');
pillar.setAttribute('y', '130');
pillar.setAttribute('width', '16');
pillar.setAttribute('height', '92');
pillar.setAttribute('rx', '6');
pillar.setAttribute('fill', '#334155');
svg.appendChild(pillar);

// Travessão horizontal equilibrado
const beam = document.createElementNS(svgNS, 'line');
beam.setAttribute('x1', '75');
beam.setAttribute('y1', '145');
beam.setAttribute('x2', '305');
beam.setAttribute('y2', '145');
beam.setAttribute('stroke', '#1e293b');
beam.setAttribute('stroke-width', '6');
beam.setAttribute('stroke-linecap', 'round');
svg.appendChild(beam);

const pivot = document.createElementNS(svgNS, 'circle');
pivot.setAttribute('cx', '190');
pivot.setAttribute('cy', '145');
pivot.setAttribute('r', '10');
pivot.setAttribute('fill', '#f59e0b');
pivot.setAttribute('stroke', '#ffffff');
pivot.setAttribute('stroke-width', '2.5');
svg.appendChild(pivot);

// Prato esquerdo: Bloco Total 39
const leftPan = document.createElementNS(svgNS, 'rect');
leftPan.setAttribute('x', '28');
leftPan.setAttribute('y', '140');
leftPan.setAttribute('width', '94');
leftPan.setAttribute('height', '10');
leftPan.setAttribute('rx', '5');
leftPan.setAttribute('fill', '#f59e0b');
svg.appendChild(leftPan);

const blockShadow = document.createElementNS(svgNS, 'rect');
blockShadow.setAttribute('x', '38');
blockShadow.setAttribute('y', '84');
blockShadow.setAttribute('width', '74');
blockShadow.setAttribute('height', '56');
blockShadow.setAttribute('rx', '10');
blockShadow.setAttribute('fill', '#0f172a');
svg.appendChild(blockShadow);

const blockTotal = document.createElementNS(svgNS, 'rect');
blockTotal.setAttribute('x', '38');
blockTotal.setAttribute('y', '80');
blockTotal.setAttribute('width', '74');
blockTotal.setAttribute('height', '56');
blockTotal.setAttribute('rx', '10');
blockTotal.setAttribute('fill', '#1e293b');
blockTotal.setAttribute('stroke', '#334155');
blockTotal.setAttribute('stroke-width', '2');
svg.appendChild(blockTotal);

const textTotal = document.createElementNS(svgNS, 'text');
textTotal.setAttribute('x', '75');
textTotal.setAttribute('y', '108');
textTotal.setAttribute('fill', '#ffffff');
textTotal.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
textTotal.setAttribute('font-size', '26');
textTotal.setAttribute('font-weight', '700');
textTotal.setAttribute('text-anchor', 'middle');
textTotal.setAttribute('dominant-baseline', 'central');
textTotal.textContent = '39';
svg.appendChild(textTotal);

// Prato direito: (5 x 7) + 4
const rightPan = document.createElementNS(svgNS, 'rect');
rightPan.setAttribute('x', '258');
rightPan.setAttribute('y', '140');
rightPan.setAttribute('width', '98');
rightPan.setAttribute('height', '10');
rightPan.setAttribute('rx', '5');
rightPan.setAttribute('fill', '#f59e0b');
svg.appendChild(rightPan);

const groupBox = document.createElementNS(svgNS, 'rect');
groupBox.setAttribute('x', '260');
groupBox.setAttribute('y', '82');
groupBox.setAttribute('width', '58');
groupBox.setAttribute('height', '54');
groupBox.setAttribute('rx', '9');
groupBox.setAttribute('fill', '#2563eb');
groupBox.setAttribute('stroke', '#1d4ed8');
groupBox.setAttribute('stroke-width', '2');
svg.appendChild(groupBox);

const groupText = document.createElementNS(svgNS, 'text');
groupText.setAttribute('x', '289');
groupText.setAttribute('y', '109');
groupText.setAttribute('fill', '#ffffff');
groupText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
groupText.setAttribute('font-size', '18');
groupText.setAttribute('font-weight', '700');
groupText.setAttribute('text-anchor', 'middle');
groupText.setAttribute('dominant-baseline', 'central');
groupText.textContent = '5 × 7';
svg.appendChild(groupText);

const remBox = document.createElementNS(svgNS, 'rect');
remBox.setAttribute('x', '322');
remBox.setAttribute('y', '96');
remBox.setAttribute('width', '34');
remBox.setAttribute('height', '40');
remBox.setAttribute('rx', '8');
remBox.setAttribute('fill', '#f59e0b');
remBox.setAttribute('stroke', '#d97706');
remBox.setAttribute('stroke-width', '2');
svg.appendChild(remBox);

const remText = document.createElementNS(svgNS, 'text');
remText.setAttribute('x', '339');
remText.setAttribute('y', '116');
remText.setAttribute('fill', '#ffffff');
remText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
remText.setAttribute('font-size', '18');
remText.setAttribute('font-weight', '700');
remText.setAttribute('text-anchor', 'middle');
remText.setAttribute('dominant-baseline', 'central');
remText.textContent = '+4';
svg.appendChild(remText);

// Setas de ciclo (Ida e Volta)
const topArrow = document.createElementNS(svgNS, 'path');
topArrow.setAttribute('d', 'M 95 62 Q 190 12 285 62');
topArrow.setAttribute('fill', 'none');
topArrow.setAttribute('stroke', '#2563eb');
topArrow.setAttribute('stroke-width', '3');
topArrow.setAttribute('marker-end', 'url(#arrowBlue)');
svg.appendChild(topArrow);

const bottomArrow = document.createElementNS(svgNS, 'path');
bottomArrow.setAttribute('d', 'M 285 168 Q 190 212 95 168');
bottomArrow.setAttribute('fill', 'none');
bottomArrow.setAttribute('stroke', '#2563eb');
bottomArrow.setAttribute('stroke-width', '3');
bottomArrow.setAttribute('marker-end', 'url(#arrowBlue)');
svg.appendChild(bottomArrow);

containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.innerHTML = '<strong>Síntese da Recomposição:</strong> Multiplicar os grupos iguais e somar a sobra reconstrói com exatidão o total original: <strong>(5 × 7) + 4 = 39</strong>.';
containerEl.appendChild(quote);
},
      validate: function(state) {
return {
  isCorrect: true,
  title: 'Grande descoberta',
  message: 'Agora você domina a regra da recomposição: nada se perde em uma partilha justa quando guardamos as partes e respeitamos a sobra.'
};
}
    }
  ]
};
