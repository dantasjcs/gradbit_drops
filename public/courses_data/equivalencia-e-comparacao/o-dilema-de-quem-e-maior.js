/**
 * Módulo de Lição Interativa: O Dilema de Quem É Maior
 * Curso: equivalencia-e-comparacao
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "equivalencia-e-comparacao",
  lessonId: "o-dilema-de-quem-e-maior",
  title: "O Dilema de Quem É Maior",
  description: "Descubra por que uma fatia de 1/3 é muito maior que uma fatia de 1/8 e desfaça de vez a pegadinha dos números no prato.",
  steps: [
    {
      stepId: "step-1-a-festa-da-pizza",
      stepType: "multiple_choice",
      title: "A partilha na mesa",
      pedagogicalIntent: "Conectar a intuição imediata do aluno à partilha no mundo real, confrontando a intuição ingênua de que números maiores no papel sempre significam porções maiores.",
      hook: "Imagine chegar a uma lanchonete com muita fome e encontrar duas pizzas idênticas prontas para servir.",
      instruction: "Uma das pizzas foi dividida igualmente entre apenas 3 pessoas. A outra foi dividida igualmente entre 8 pessoas. Em qual das duas você ganha o pedaço maior ao pegar uma fatia?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.style.width = '100%';
svg.style.maxWidth = '460px';
svg.style.display = 'block';
svg.style.margin = '0 auto 16px auto';

function polarToCartesian(cx, cy, r, angleInDegrees) {
  const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
  return {
    x: cx + (r * Math.cos(angleInRadians)),
    y: cy + (r * Math.sin(angleInRadians))
  };
}

function describeSector(cx, cy, r, startAngle, endAngle) {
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

// Pizza 1: 3 fatias (cx=100, cy=95, r=68)
const cx1 = 100, cy1 = 95, r1 = 68;
const shadow1 = document.createElementNS(svgNS, 'circle');
shadow1.setAttribute('cx', cx1);
shadow1.setAttribute('cy', cy1 + 6);
shadow1.setAttribute('r', r1 + 4);
shadow1.setAttribute('fill', '#cbd5e1');
svg.appendChild(shadow1);

const plate1 = document.createElementNS(svgNS, 'circle');
plate1.setAttribute('cx', cx1);
plate1.setAttribute('cy', cy1);
plate1.setAttribute('r', r1 + 4);
plate1.setAttribute('fill', '#1e293b');
svg.appendChild(plate1);

for (let i = 0; i < 3; i++) {
  const sAngle = i * 120;
  const eAngle = (i + 1) * 120;
  const path = document.createElementNS(svgNS, 'path');
  path.setAttribute('d', describeSector(cx1, cy1, r1, sAngle, eAngle));
  path.setAttribute('fill', i === 0 ? '#f59e0b' : '#f8fafc');
  path.setAttribute('stroke', '#1e293b');
  path.setAttribute('stroke-width', '2.5');
  svg.appendChild(path);
}

const label1 = document.createElementNS(svgNS, 'text');
label1.setAttribute('x', cx1);
label1.setAttribute('y', 194);
label1.setAttribute('text-anchor', 'middle');
label1.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
label1.setAttribute('font-size', '18');
label1.setAttribute('font-weight', '700');
label1.setAttribute('fill', '#0f172a');
label1.textContent = '3 partes';
svg.appendChild(label1);

// Pizza 2: 8 fatias (cx=280, cy=95, r=68)
const cx2 = 280, cy2 = 95, r2 = 68;
const shadow2 = document.createElementNS(svgNS, 'circle');
shadow2.setAttribute('cx', cx2);
shadow2.setAttribute('cy', cy2 + 6);
shadow2.setAttribute('r', r2 + 4);
shadow2.setAttribute('fill', '#cbd5e1');
svg.appendChild(shadow2);

const plate2 = document.createElementNS(svgNS, 'circle');
plate2.setAttribute('cx', cx2);
plate2.setAttribute('cy', cy2);
plate2.setAttribute('r', r2 + 4);
plate2.setAttribute('fill', '#1e293b');
svg.appendChild(plate2);

for (let i = 0; i < 8; i++) {
  const sAngle = i * 45;
  const eAngle = (i + 1) * 45;
  const path = document.createElementNS(svgNS, 'path');
  path.setAttribute('d', describeSector(cx2, cy2, r2, sAngle, eAngle));
  path.setAttribute('fill', i === 0 ? '#f59e0b' : '#f8fafc');
  path.setAttribute('stroke', '#1e293b');
  path.setAttribute('stroke-width', '2.5');
  svg.appendChild(path);
}

const label2 = document.createElementNS(svgNS, 'text');
label2.setAttribute('x', cx2);
label2.setAttribute('y', 194);
label2.setAttribute('text-anchor', 'middle');
label2.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
label2.setAttribute('font-size', '18');
label2.setAttribute('font-weight', '700');
label2.setAttribute('fill', '#0f172a');
label2.textContent = '8 partes';
svg.appendChild(label2);

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Na pizza dividida entre 3 pessoas' },
  { id: 'opt-2', text: 'Na pizza dividida entre 8 pessoas' },
  { id: 'opt-3', text: 'As fatias têm exatamente o mesmo tamanho nas duas' }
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
    message: 'Quando dividimos o mesmo alimento entre poucas pessoas, cada uma fica com uma porção farta. Dividir entre muita gente faz com que a fatia tenha que encolher para dar para todo mundo.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Pense na quantidade de convidados',
    message: 'Se uma única pizza precisa alimentar 8 convidados famintos em vez de apenas 3, o que o cozinheiro precisa fazer com cada fatia para ninguém ficar sem comer?'
  };
}
return {
  isCorrect: false,
  title: 'Observe o prato',
  message: 'As duas pizzas são do mesmo tamanho inteiro. Como o prato com 8 fatias poderia ter pedaços idênticos aos da pizza cortada em apenas 3 partes?'
};
}
    },
    {
      stepId: "step-2-fatiando-a-barra",
      stepType: "svg_interactive",
      title: "O efeito dos cortes",
      pedagogicalIntent: "Permitir que o aluno sinta fisicamente a relação inversa de causa e efeito: quanto mais cortes são feitos no mesmo inteiro, menor fica a fatia individual.",
      hook: "Veja o que acontece com a sua porção quando aumentamos o número de fatias de uma barra inteira de chocolate.",
      instruction: "Arraste o seletor diretamente sobre a barra para ajustar o número de pedaços em exatamente 8 e repare no tamanho da primeira fatia.",
      fillBlankTarget: "",
      initialState: {"currentCuts": 2},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
if (typeof state.currentCuts !== 'number') state.currentCuts = 2;

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 250');
svg.style.width = '100%';
svg.style.maxWidth = '480px';
svg.style.display = 'block';
svg.style.margin = '0 auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

const barX = 30, barY = 55, barW = 320, barH = 68;
const trackX1 = 46, trackX2 = 334, trackY = 185;

// Contador superior
const topLabel = document.createElementNS(svgNS, 'text');
topLabel.setAttribute('x', 190);
topLabel.setAttribute('y', 32);
topLabel.setAttribute('text-anchor', 'middle');
topLabel.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
topLabel.setAttribute('font-size', '20');
topLabel.setAttribute('font-weight', '700');
topLabel.setAttribute('fill', '#0f172a');
svg.appendChild(topLabel);

// Sombra da barra
const barShadow = document.createElementNS(svgNS, 'rect');
barShadow.setAttribute('x', barX);
barShadow.setAttribute('y', barY + 6);
barShadow.setAttribute('width', barW);
barShadow.setAttribute('height', barH);
barShadow.setAttribute('rx', '10');
barShadow.setAttribute('fill', '#cbd5e1');
svg.appendChild(barShadow);

// Grupo da barra
const barGroup = document.createElementNS(svgNS, 'g');
svg.appendChild(barGroup);

// Trilho
const trackLine = document.createElementNS(svgNS, 'line');
trackLine.setAttribute('x1', trackX1);
trackLine.setAttribute('y1', trackY);
trackLine.setAttribute('x2', trackX2);
trackLine.setAttribute('y2', trackY);
trackLine.setAttribute('stroke', '#cbd5e1');
trackLine.setAttribute('stroke-width', '4');
trackLine.setAttribute('stroke-linecap', 'round');
svg.appendChild(trackLine);

// Ticks de 2 a 8
for (let c = 2; c <= 8; c++) {
  const tx = trackX1 + ((c - 2) / 6) * (trackX2 - trackX1);
  const tick = document.createElementNS(svgNS, 'circle');
  tick.setAttribute('cx', tx);
  tick.setAttribute('cy', trackY);
  tick.setAttribute('r', '4');
  tick.setAttribute('fill', '#94a3b8');
  svg.appendChild(tick);

  const tText = document.createElementNS(svgNS, 'text');
  tText.setAttribute('x', tx);
  tText.setAttribute('y', trackY + 34);
  tText.setAttribute('text-anchor', 'middle');
  tText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  tText.setAttribute('font-size', '18');
  tText.setAttribute('font-weight', '700');
  tText.setAttribute('fill', '#334155');
  tText.textContent = String(c);
  svg.appendChild(tText);
}

// Alça arrastável
const handleGroup = document.createElementNS(svgNS, 'g');
handleGroup.style.cursor = 'grab';

const handleTouch = document.createElementNS(svgNS, 'circle');
handleTouch.setAttribute('r', '28');
handleTouch.setAttribute('fill', 'transparent');
handleGroup.appendChild(handleTouch);

const handleHalo = document.createElementNS(svgNS, 'circle');
handleHalo.setAttribute('r', '24');
handleHalo.setAttribute('fill', '#2563eb');
handleHalo.setAttribute('opacity', '0.18');
handleGroup.appendChild(handleHalo);

const handleVis = document.createElementNS(svgNS, 'circle');
handleVis.setAttribute('r', '18');
handleVis.setAttribute('fill', '#2563eb');
handleVis.setAttribute('stroke', '#ffffff');
handleVis.setAttribute('stroke-width', '2.5');
handleGroup.appendChild(handleVis);

svg.appendChild(handleGroup);

function updateVisuals(cuts) {
  topLabel.textContent = cuts + ' fatias (1/' + cuts + ')';
  const hx = trackX1 + ((cuts - 2) / 6) * (trackX2 - trackX1);
  handleGroup.setAttribute('transform', 'translate(' + hx + ',' + trackY + ')');

  barGroup.innerHTML = '';
  const baseBg = document.createElementNS(svgNS, 'rect');
  baseBg.setAttribute('x', barX);
  baseBg.setAttribute('y', barY);
  baseBg.setAttribute('width', barW);
  baseBg.setAttribute('height', barH);
  baseBg.setAttribute('rx', '10');
  baseBg.setAttribute('fill', '#1e293b');
  barGroup.appendChild(baseBg);

  const sliceW = barW / cuts;
  // Primeira fatia destacada
  const firstSlice = document.createElementNS(svgNS, 'rect');
  firstSlice.setAttribute('x', barX + 2);
  firstSlice.setAttribute('y', barY + 2);
  firstSlice.setAttribute('width', Math.max(10, sliceW - 3));
  firstSlice.setAttribute('height', barH - 4);
  firstSlice.setAttribute('rx', '8');
  firstSlice.setAttribute('fill', '#f59e0b');
  barGroup.appendChild(firstSlice);

  // Demais fatias
  for (let i = 1; i < cuts; i++) {
    const sRect = document.createElementNS(svgNS, 'rect');
    sRect.setAttribute('x', barX + i * sliceW + 1.5);
    sRect.setAttribute('y', barY + 2);
    sRect.setAttribute('width', Math.max(8, sliceW - 3.5));
    sRect.setAttribute('height', barH - 4);
    sRect.setAttribute('rx', i === cuts - 1 ? '8' : '4');
    sRect.setAttribute('fill', '#f8fafc');
    barGroup.appendChild(sRect);
  }
}

updateVisuals(state.currentCuts);

let isDragging = false;
function getCutsFromEvent(e) {
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
  const ratio = Math.max(0, Math.min(1, (svgP.x - trackX1) / (trackX2 - trackX1)));
  return Math.round(2 + ratio * 6);
}

svg.addEventListener('pointerdown', (e) => {
  isDragging = true;
  handleGroup.style.cursor = 'grabbing';
  svg.setPointerCapture(e.pointerId);
  helpers.playSound('grab');
  const newCuts = getCutsFromEvent(e);
  if (newCuts !== state.currentCuts) {
    state.currentCuts = newCuts;
    helpers.playSound('tick');
    updateVisuals(state.currentCuts);
    onInteract(Object.assign({}, state));
  }
});

svg.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  const newCuts = getCutsFromEvent(e);
  if (newCuts !== state.currentCuts) {
    state.currentCuts = newCuts;
    helpers.playSound('tick');
    updateVisuals(state.currentCuts);
    onInteract(Object.assign({}, state));
  }
});

svg.addEventListener('pointerup', (e) => {
  if (!isDragging) return;
  isDragging = false;
  handleGroup.style.cursor = 'grab';
  helpers.playSound('snap');
  onInteract(Object.assign({}, state));
});

containerEl.appendChild(svg);
},
      validate: function(state) {
if (state && state.currentCuts === 8) {
  return {
    isCorrect: true,
    title: 'Olhar afiado',
    message: 'Você viu a fatia âmbar encolher a cada novo corte. Quanto mais fatias o chocolate tem, menor fica a parte que cabe a cada um.'
  };
}
return {
  isCorrect: false,
  title: 'Continue fatiando',
  message: 'Arraste o seletor até o final da escala para dividir a barra em 8 pedaços e observe como essa fatia se compara com o início.'
};
}
    },
    {
      stepId: "step-3-a-armadilha-do-numero-grande",
      stepType: "multiple_choice",
      title: "A armadilha dos números",
      pedagogicalIntent: "Desconstruir frontalmente o equívoco mais comum da matemática básica: confundir o valor absoluto de um número natural com o papel de divisor que ele assume no denominador.",
      hook: "No mundo dos números comuns, 8 é bem maior do que 3. Mas nas frações, a história vira de cabeça para baixo.",
      instruction: "Por que uma fatia de 1/8 é menor do que uma fatia de 1/3, se o número 8 é maior que 3?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 180');
svg.style.width = '100%';
svg.style.maxWidth = '460px';
svg.style.display = 'block';
svg.style.margin = '0 auto 16px auto';

function drawFractionCard(x, y, num, den, highlightDen) {
  const g = document.createElementNS(svgNS, 'g');
  const shadow = document.createElementNS(svgNS, 'rect');
  shadow.setAttribute('x', x);
  shadow.setAttribute('y', y + 6);
  shadow.setAttribute('width', '104');
  shadow.setAttribute('height', '124');
  shadow.setAttribute('rx', '16');
  shadow.setAttribute('fill', '#cbd5e1');
  g.appendChild(shadow);

  const card = document.createElementNS(svgNS, 'rect');
  card.setAttribute('x', x);
  card.setAttribute('y', y);
  card.setAttribute('width', '104');
  card.setAttribute('height', '124');
  card.setAttribute('rx', '16');
  card.setAttribute('fill', '#1e293b');
  g.appendChild(card);

  const inner = document.createElementNS(svgNS, 'rect');
  inner.setAttribute('x', x + 8);
  inner.setAttribute('y', y + 8);
  inner.setAttribute('width', '88');
  inner.setAttribute('height', '108');
  inner.setAttribute('rx', '10');
  inner.setAttribute('fill', '#f8fafc');
  g.appendChild(inner);

  const tNum = document.createElementNS(svgNS, 'text');
  tNum.setAttribute('x', x + 52);
  tNum.setAttribute('y', y + 44);
  tNum.setAttribute('text-anchor', 'middle');
  tNum.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  tNum.setAttribute('font-size', '30');
  tNum.setAttribute('font-weight', '700');
  tNum.setAttribute('fill', '#0f172a');
  tNum.textContent = num;
  g.appendChild(tNum);

  const bar = document.createElementNS(svgNS, 'line');
  bar.setAttribute('x1', x + 28);
  bar.setAttribute('y1', y + 62);
  bar.setAttribute('x2', x + 76);
  bar.setAttribute('y2', y + 62);
  bar.setAttribute('stroke', '#0f172a');
  bar.setAttribute('stroke-width', '3.5');
  bar.setAttribute('stroke-linecap', 'round');
  g.appendChild(bar);

  const tDen = document.createElementNS(svgNS, 'text');
  tDen.setAttribute('x', x + 52);
  tDen.setAttribute('y', y + 98);
  tDen.setAttribute('text-anchor', 'middle');
  tDen.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  tDen.setAttribute('font-size', '30');
  tDen.setAttribute('font-weight', '700');
  tDen.setAttribute('fill', highlightDen ? '#2563eb' : '#0f172a');
  tDen.textContent = den;
  g.appendChild(tDen);

  return g;
}

svg.appendChild(drawFractionCard(36, 24, '1', '3', true));
svg.appendChild(drawFractionCard(240, 24, '1', '8', true));

// Ícone central de interrogação
const midCircle = document.createElementNS(svgNS, 'circle');
midCircle.setAttribute('cx', '190');
midCircle.setAttribute('cy', '86');
midCircle.setAttribute('r', '22');
midCircle.setAttribute('fill', '#eff6ff');
midCircle.setAttribute('stroke', '#2563eb');
midCircle.setAttribute('stroke-width', '2.5');
svg.appendChild(midCircle);

const qMark = document.createElementNS(svgNS, 'text');
qMark.setAttribute('x', '190');
qMark.setAttribute('y', '94');
qMark.setAttribute('text-anchor', 'middle');
qMark.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
qMark.setAttribute('font-size', '24');
qMark.setAttribute('font-weight', '700');
qMark.setAttribute('fill', '#2563eb');
qMark.textContent = '?';
svg.appendChild(qMark);

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Porque o número de baixo indica em quantas partes o todo foi repartido' },
  { id: 'opt-2', text: 'Porque o número 1 de cima diminui o valor do número 8 de baixo' },
  { id: 'opt-3', text: 'Porque frações com números pares são sempre menores que frações com números ímpares' }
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
    message: 'O número de baixo é o divisor do nosso bolo. Quanto mais gente divide o mesmo bolo, menor precisa ser o pedaço de cada um para que ninguém fique de fora.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Pense na função dos números',
    message: 'O número de cima apenas conta quantas fatias você pegou no prato. O que determina o tamanho original de cada fatia antes de você pegar?'
  };
}
return {
  isCorrect: false,
  title: 'Olhe para a partilha',
  message: 'Pense no que aconteceria se dividíssemos em 4 pedaços (par) comparado a 9 pedaços (ímpar). Será que o fato de ser par ou ímpar muda o tamanho do pedaço, ou é a quantidade total de divisões?'
};
}
    },
    {
      stepId: "step-4-o-papel-do-denominador",
      stepType: "conceptual_screen",
      title: "O tamanho da fatia",
      pedagogicalIntent: "Formalizar de maneira visual e elegante que o número de baixo (denominador) determina o tamanho da unidade de corte, sem usar jargões acadêmicos pesados.",
      hook: "Nas frações, o número que fica embaixo comanda o corte: ele manda fatiar o inteiro em partes rigorosamente iguais.",
      instruction: "Observe o confronto direto entre 1/3 e 1/8 e repare como mais cortes produzem pedaços nitidamente mais estreitos.",
      fillBlankTarget: "",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.style.width = '100%';
svg.style.maxWidth = '480px';
svg.style.display = 'block';
svg.style.margin = '0 auto 16px auto';

const barX = 28, barW = 324, barH = 52;
const yTop = 36, yBot = 140;

// Barra superior: 3 fatias
const sh1 = document.createElementNS(svgNS, 'rect');
sh1.setAttribute('x', barX);
sh1.setAttribute('y', yTop + 5);
sh1.setAttribute('width', barW);
sh1.setAttribute('height', barH);
sh1.setAttribute('rx', '8');
sh1.setAttribute('fill', '#cbd5e1');
svg.appendChild(sh1);

const bg1 = document.createElementNS(svgNS, 'rect');
bg1.setAttribute('x', barX);
bg1.setAttribute('y', yTop);
bg1.setAttribute('width', barW);
bg1.setAttribute('height', barH);
bg1.setAttribute('rx', '8');
bg1.setAttribute('fill', '#1e293b');
svg.appendChild(bg1);

const w3 = barW / 3;
for (let i = 0; i < 3; i++) {
  const r = document.createElementNS(svgNS, 'rect');
  r.setAttribute('x', barX + i * w3 + 2);
  r.setAttribute('y', yTop + 2);
  r.setAttribute('width', w3 - 4);
  r.setAttribute('height', barH - 4);
  r.setAttribute('rx', '6');
  r.setAttribute('fill', i === 0 ? '#2563eb' : '#f8fafc');
  svg.appendChild(r);
}

const lbl1 = document.createElementNS(svgNS, 'text');
lbl1.setAttribute('x', barX + w3 / 2);
lbl1.setAttribute('y', yTop + barH / 2 + 7);
lbl1.setAttribute('text-anchor', 'middle');
lbl1.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
lbl1.setAttribute('font-size', '20');
lbl1.setAttribute('font-weight', '700');
lbl1.setAttribute('fill', '#ffffff');
lbl1.textContent = '1/3';
svg.appendChild(lbl1);

// Linhas guias comparativas
const guideLeft = document.createElementNS(svgNS, 'line');
guideLeft.setAttribute('x1', barX);
guideLeft.setAttribute('y1', yTop + barH + 4);
guideLeft.setAttribute('x2', barX);
guideLeft.setAttribute('y2', yBot - 4);
guideLeft.setAttribute('stroke', '#94a3b8');
guideLeft.setAttribute('stroke-width', '2');
guideLeft.setAttribute('stroke-dasharray', '4,4');
svg.appendChild(guideLeft);

const guideRight = document.createElementNS(svgNS, 'line');
guideRight.setAttribute('x1', barX + w3);
guideRight.setAttribute('y1', yTop + barH + 4);
guideRight.setAttribute('x2', barX + w3);
guideRight.setAttribute('y2', yBot + barH + 14);
guideRight.setAttribute('stroke', '#2563eb');
guideRight.setAttribute('stroke-width', '2');
guideRight.setAttribute('stroke-dasharray', '5,5');
svg.appendChild(guideRight);

// Barra inferior: 8 fatias
const sh2 = document.createElementNS(svgNS, 'rect');
sh2.setAttribute('x', barX);
sh2.setAttribute('y', yBot + 5);
sh2.setAttribute('width', barW);
sh2.setAttribute('height', barH);
sh2.setAttribute('rx', '8');
sh2.setAttribute('fill', '#cbd5e1');
svg.appendChild(sh2);

const bg2 = document.createElementNS(svgNS, 'rect');
bg2.setAttribute('x', barX);
bg2.setAttribute('y', yBot);
bg2.setAttribute('width', barW);
bg2.setAttribute('height', barH);
bg2.setAttribute('rx', '8');
bg2.setAttribute('fill', '#1e293b');
svg.appendChild(bg2);

const w8 = barW / 8;
for (let i = 0; i < 8; i++) {
  const r = document.createElementNS(svgNS, 'rect');
  r.setAttribute('x', barX + i * w8 + 2);
  r.setAttribute('y', yBot + 2);
  r.setAttribute('width', w8 - 4);
  r.setAttribute('height', barH - 4);
  r.setAttribute('rx', '5');
  r.setAttribute('fill', i === 0 ? '#f59e0b' : '#f8fafc');
  svg.appendChild(r);
}

const lbl2 = document.createElementNS(svgNS, 'text');
lbl2.setAttribute('x', barX + w8 / 2);
lbl2.setAttribute('y', yBot + barH / 2 + 6);
lbl2.setAttribute('text-anchor', 'middle');
lbl2.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
lbl2.setAttribute('font-size', '18');
lbl2.setAttribute('font-weight', '700');
lbl2.setAttribute('fill', '#0f172a');
lbl2.textContent = '1/8';
svg.appendChild(lbl2);

containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.textContent = 'Uma única fatia de 1/3 equivale a mais do que duas fatias inteiras de 1/8 juntas: quanto maior o número de cortes embaixo, mais estreito fica cada pedaço.';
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
      stepId: "step-5-organizando-as-fatias",
      stepType: "drag_order",
      title: "Da menor para a maior fatia",
      pedagogicalIntent: "Generalizar a regra de proporção inversa aplicando-a a quatro frações unitárias distintas, ordenando-as da menor fatia para a maior fatia.",
      hook: "Se você entendeu o segredo das fatias, agora pode enfileirar qualquer porção sem cair em pegadinhas.",
      instruction: "Ordene as fatias da MENOR para a MAIOR porção de bolo, arrastando os cartões.",
      fillBlankTarget: "",
      initialState: {"order": ["card-1-4", "card-1-10", "card-1-2", "card-1-6"]},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
if (!Array.isArray(state.order) || state.order.length !== 4) {
  state.order = ['card-1-4', 'card-1-10', 'card-1-2', 'card-1-6'];
}

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 110');
svg.style.width = '100%';
svg.style.maxWidth = '460px';
svg.style.display = 'block';
svg.style.margin = '0 auto 14px auto';

const barDemos = [
  { label: '1/10', ratio: 0.1, x: 18 },
  { label: '1/6', ratio: 1/6, x: 108 },
  { label: '1/4', ratio: 0.25, x: 198 },
  { label: '1/2', ratio: 0.5, x: 288 }
];

barDemos.forEach(d => {
  const g = document.createElementNS(svgNS, 'g');
  const bg = document.createElementNS(svgNS, 'rect');
  bg.setAttribute('x', d.x);
  bg.setAttribute('y', 22);
  bg.setAttribute('width', '74');
  bg.setAttribute('height', '34');
  bg.setAttribute('rx', '6');
  bg.setAttribute('fill', '#f1f5f9');
  bg.setAttribute('stroke', '#94a3b8');
  bg.setAttribute('stroke-width', '2');
  g.appendChild(bg);

  const fill = document.createElementNS(svgNS, 'rect');
  fill.setAttribute('x', d.x + 2);
  fill.setAttribute('y', 24);
  fill.setAttribute('width', Math.max(6, (74 - 4) * d.ratio));
  fill.setAttribute('height', '30');
  fill.setAttribute('rx', '4');
  fill.setAttribute('fill', '#2563eb');
  g.appendChild(fill);

  const txt = document.createElementNS(svgNS, 'text');
  txt.setAttribute('x', d.x + 37);
  txt.setAttribute('y', 82);
  txt.setAttribute('text-anchor', 'middle');
  txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  txt.setAttribute('font-size', '18');
  txt.setAttribute('font-weight', '700');
  txt.setAttribute('fill', '#334155');
  txt.textContent = d.label;
  g.appendChild(txt);

  svg.appendChild(g);
});

containerEl.appendChild(svg);

const itemsMeta = {
  'card-1-10': 'Fatia de 1/10',
  'card-1-6': 'Fatia de 1/6',
  'card-1-4': 'Fatia de 1/4',
  'card-1-2': 'Fatia de 1/2'
};

const listEl = document.createElement('div');
listEl.className = 'order-list';
containerEl.appendChild(listEl);

function renderOrderList() {
  listEl.innerHTML = '';
  state.order.forEach((itemId, idx) => {
    const row = document.createElement('div');
    row.className = 'order-item';
    row.setAttribute('data-item-id', itemId);

    const left = document.createElement('div');
    left.className = 'order-item-left';

    const badge = document.createElement('span');
    badge.className = 'order-badge-idx';
    badge.textContent = String(idx + 1);

    const textSpan = document.createElement('span');
    textSpan.className = 'order-item-text';
    textSpan.textContent = itemsMeta[itemId] || itemId;

    left.appendChild(badge);
    left.appendChild(textSpan);

    const controls = document.createElement('div');
    controls.className = 'order-controls';

    const btnUp = document.createElement('button');
    btnUp.type = 'button';
    btnUp.className = 'btn-order-move';
    btnUp.textContent = '▲';
    btnUp.disabled = idx === 0;
    btnUp.addEventListener('click', () => {
      if (idx > 0) {
        const temp = state.order[idx - 1];
        state.order[idx - 1] = state.order[idx];
        state.order[idx] = temp;
        helpers.playSound('tick');
        renderOrderList();
        onInteract(Object.assign({}, state));
      }
    });

    const btnDown = document.createElement('button');
    btnDown.type = 'button';
    btnDown.className = 'btn-order-move';
    btnDown.textContent = '▼';
    btnDown.disabled = idx === state.order.length - 1;
    btnDown.addEventListener('click', () => {
      if (idx < state.order.length - 1) {
        const temp = state.order[idx + 1];
        state.order[idx + 1] = state.order[idx];
        state.order[idx] = temp;
        helpers.playSound('tick');
        renderOrderList();
        onInteract(Object.assign({}, state));
      }
    });

    controls.appendChild(btnUp);
    controls.appendChild(btnDown);
    row.appendChild(left);
    row.appendChild(controls);
    listEl.appendChild(row);
  });
}

renderOrderList();
},
      validate: function(state) {
const current = (state && Array.isArray(state.order)) ? state.order : [];
const target = ['card-1-10', 'card-1-6', 'card-1-4', 'card-1-2'];
const reversed = ['card-1-2', 'card-1-4', 'card-1-6', 'card-1-10'];

const isCorrect = current.length === target.length && current.every((val, idx) => val === target[idx]);
if (isCorrect) {
  return {
    isCorrect: true,
    title: 'Sequência perfeita',
    message: 'Você percebeu a lógica: 1/10 é a menor porque o bolo foi repartido em 10 pedaços minúsculos. Já 1/2 é a maior porque dividiu o bolo em apenas 2 metades generosas.'
  };
}

const isReversed = current.length === reversed.length && current.every((val, idx) => val === reversed[idx]);
if (isReversed) {
  return {
    isCorrect: false,
    title: 'Atenção ao sentido pedido',
    message: 'Você organizou da maior fatia para a menor fatia! O desafio pediu para começar da MENOR fatia de todas. Quem ganhou o pedaço mais fininho?'
  };
}

return {
  isCorrect: false,
  title: 'Verifique os pedaços',
  message: 'Pergunte a si mesmo: qual divisão deixa o pedaço mais fino e minúsculo? Esse deve ser o primeiro da lista.'
};
}
    },
    {
      stepId: "step-6-o-desafio-da-partilha",
      stepType: "fill_in_the_blank",
      title: "A escolha mais vantajosa",
      pedagogicalIntent: "Sintetizar o aprendizado em um problema aplicado de tomada de decisão com digitação direta, confirmando a autonomia e o domínio definitivo da comparação de frações unitárias.",
      hook: "Dois amigos compraram tortas do mesmo tamanho. Lucas comeu 1/5 da torta dele e Sofia comeu 1/7 da dela.",
      instruction: "Digite qual das duas frações representa a porção maior de torta (digite exatamente 1/5 ou 1/7).",
      fillBlankTarget: "1/5",
      initialState: {"input_value": "", "error_count": 0},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 210');
svg.style.width = '100%';
svg.style.maxWidth = '460px';
svg.style.display = 'block';
svg.style.margin = '0 auto 16px auto';

function polarToCartesian(cx, cy, r, angleInDegrees) {
  const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
  return {
    x: cx + (r * Math.cos(angleInRadians)),
    y: cy + (r * Math.sin(angleInRadians))
  };
}

function describeSector(cx, cy, r, startAngle, endAngle) {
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

function drawPie(cx, cy, r, slices, titleText) {
  const g = document.createElementNS(svgNS, 'g');
  const sh = document.createElementNS(svgNS, 'circle');
  sh.setAttribute('cx', cx);
  sh.setAttribute('cy', cy + 6);
  sh.setAttribute('r', r + 4);
  sh.setAttribute('fill', '#cbd5e1');
  g.appendChild(sh);

  const plate = document.createElementNS(svgNS, 'circle');
  plate.setAttribute('cx', cx);
  plate.setAttribute('cy', cy);
  plate.setAttribute('r', r + 4);
  plate.setAttribute('fill', '#1e293b');
  g.appendChild(plate);

  const stepAngle = 360 / slices;
  for (let i = 0; i < slices; i++) {
    const sA = i * stepAngle;
    const eA = (i + 1) * stepAngle;
    const p = document.createElementNS(svgNS, 'path');
    p.setAttribute('d', describeSector(cx, cy, r, sA, eA));
    p.setAttribute('fill', i === 0 ? '#2563eb' : '#f8fafc');
    p.setAttribute('stroke', '#1e293b');
    p.setAttribute('stroke-width', '2.5');
    g.appendChild(p);
  }

  const lbl = document.createElementNS(svgNS, 'text');
  lbl.setAttribute('x', cx);
  lbl.setAttribute('y', cy + r + 32);
  lbl.setAttribute('text-anchor', 'middle');
  lbl.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  lbl.setAttribute('font-size', '18');
  lbl.setAttribute('font-weight', '700');
  lbl.setAttribute('fill', '#0f172a');
  lbl.textContent = titleText;
  g.appendChild(lbl);

  return g;
}

svg.appendChild(drawPie(100, 90, 64, 5, 'Lucas: 1/5'));
svg.appendChild(drawPie(280, 90, 64, 7, 'Sofia: 1/7'));

containerEl.appendChild(svg);

const inputWrap = document.createElement('div');
inputWrap.style.display = 'flex';
inputWrap.style.justifyContent = 'center';
inputWrap.style.marginTop = '12px';

const inputEl = document.createElement('input');
inputEl.type = 'text';
inputEl.value = state.input_value || '';
inputEl.placeholder = 'Digite a fração...';
inputEl.style.width = '220px';
inputEl.style.height = '52px';
inputEl.style.padding = '0 16px';
inputEl.style.fontSize = '20px';
inputEl.style.fontWeight = '700';
inputEl.style.textAlign = 'center';
inputEl.style.border = '2px solid #cbd5e1';
inputEl.style.borderRadius = '12px';
inputEl.style.backgroundColor = '#ffffff';
inputEl.style.color = '#0f172a';

inputEl.addEventListener('input', (e) => {
  state.input_value = e.target.value;
  onInteract(Object.assign({}, state, { input_value: e.target.value }));
});

inputEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const btnCheck = document.getElementById('btnCheckAnswer');
    if (btnCheck) btnCheck.click();
  }
});

inputWrap.appendChild(inputEl);
containerEl.appendChild(inputWrap);
},
      validate: function(state) {
const rawVal = (state.input_value || state.input || '').trim().toLowerCase();
const normalizedVal = rawVal.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '');

if (!normalizedVal) {
  return {
    isCorrect: false,
    title: 'Campo vazio',
    message: 'Digite uma das duas frações no campo acima para verificar sua resposta.'
  };
}

if (normalizedVal === '1/5') {
  return {
    isCorrect: true,
    title: 'Domínio absoluto',
    message: 'Lucas dividiu a torta dele em apenas 5 partes, enquanto Sofia teve que dividir a dela em 7. Menos cortes significam fatias maiores para saborear.'
  };
}

state.error_count = (state.error_count || 0) + 1;
if (state.error_count >= 3) {
  return {
    isCorrect: false,
    advance: true,
    title: 'Resposta Correta',
    message: 'A resposta correta é: 1/5. Lucas dividiu a torta dele em apenas 5 partes, enquanto Sofia dividiu em 7. Menos cortes produzem fatias maiores.'
  };
}

if (normalizedVal === '1/7') {
  return {
    isCorrect: false,
    title: 'Pense no fatiamento da torta',
    message: 'A torta de Sofia foi cortada em 7 pedaços. Como uma torta dividida em mais pedaços poderia ter fatias maiores do que uma dividida em apenas 5?'
  };
}

return {
  isCorrect: false,
  title: 'Compare os pedaços',
  message: 'Lembre-se da regra de ouro: quanto menor o número de partes fatiadas embaixo, maior é o tamanho de cada fatia individual.'
};
}
    }
  ]
};
