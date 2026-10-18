/**
 * Módulo de Lição Interativa: Quando o Grupo Recebe Zero
 * Curso: o-metodo-da-chave
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "o-metodo-da-chave",
  lessonId: "quando-o-grupo-recebe-zero",
  title: "Quando o Grupo Recebe Zero",
  description: "Descubra o que fazer com calma quando as peças da rodada não são suficientes para dar uma inteira para cada um na partilha.",
  steps: [
    {
      stepId: "step-1-a-rodada-que-trava",
      stepType: "svg_interactive",
      title: "A rodada que parece travar",
      pedagogicalIntent: "Vivenciar concretamente o dilema de tentar partilhar peças quando a quantidade disponível é menor que o número de participantes, percebendo que ninguém pode receber uma peça inteira.",
      hook: "Imagine que você está organizando 3 estojos e sobram exatamente 2 barras de dezena para distribuir entre eles.",
      instruction: "Tente arrastar as barras de dezena da bancada central para colocar uma em cada estojo.",
      fillBlankTarget: "",
      initialState: {"barPositions": [{"x": 145, "y": 55, "box": null}, {"x": 235, "y": 55, "box": null}], "userAttemptedDistribution": false, "unallocatedBarsCount": 2},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.setAttribute('width', '100%');
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

// Bancada superior
const benchShadow = document.createElementNS(svgNS, 'rect');
benchShadow.setAttribute('x', '50');
benchShadow.setAttribute('y', '14');
benchShadow.setAttribute('width', '280');
benchShadow.setAttribute('height', '90');
benchShadow.setAttribute('rx', '12');
benchShadow.setAttribute('fill', '#cbd5e1');
svg.appendChild(benchShadow);

const bench = document.createElementNS(svgNS, 'rect');
bench.setAttribute('x', '50');
bench.setAttribute('y', '10');
bench.setAttribute('width', '280');
bench.setAttribute('height', '90');
bench.setAttribute('rx', '12');
bench.setAttribute('fill', '#f1f5f9');
bench.setAttribute('stroke', '#94a3b8');
bench.setAttribute('stroke-width', '2');
svg.appendChild(bench);

const benchLabel = document.createElementNS(svgNS, 'text');
benchLabel.setAttribute('x', '190');
benchLabel.setAttribute('y', '28');
benchLabel.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
benchLabel.setAttribute('font-size', '14');
benchLabel.setAttribute('font-weight', '700');
benchLabel.setAttribute('fill', '#475569');
benchLabel.setAttribute('text-anchor', 'middle');
benchLabel.textContent = 'Bancada (2 Dezenas)';
svg.appendChild(benchLabel);

// 3 Estojos na base
const boxes = [
  { id: 0, x: 20, y: 145, w: 100, h: 95, label: 'Estojo 1' },
  { id: 1, x: 140, y: 145, w: 100, h: 95, label: 'Estojo 2' },
  { id: 2, x: 260, y: 145, w: 100, h: 95, label: 'Estojo 3' }
];

const boxEls = [];
boxes.forEach(b => {
  const g = document.createElementNS(svgNS, 'g');
  const rect = document.createElementNS(svgNS, 'rect');
  rect.setAttribute('x', b.x);
  rect.setAttribute('y', b.y);
  rect.setAttribute('width', b.w);
  rect.setAttribute('height', b.h);
  rect.setAttribute('rx', '12');
  rect.setAttribute('fill', '#f8fafc');
  rect.setAttribute('stroke', '#94a3b8');
  rect.setAttribute('stroke-width', '2');
  rect.setAttribute('stroke-dasharray', '5,5');
  g.appendChild(rect);

  const lbl = document.createElementNS(svgNS, 'text');
  lbl.setAttribute('x', b.x + b.w / 2);
  lbl.setAttribute('y', b.y + b.h - 14);
  lbl.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  lbl.setAttribute('font-size', '15');
  lbl.setAttribute('font-weight', '700');
  lbl.setAttribute('fill', '#334155');
  lbl.setAttribute('text-anchor', 'middle');
  lbl.textContent = b.label;
  g.appendChild(lbl);
  svg.appendChild(g);
  boxEls.push(rect);
});

// Botao de devolver para a bancada
const resetGroup = document.createElementNS(svgNS, 'g');
resetGroup.style.cursor = 'pointer';
const resetRect = document.createElementNS(svgNS, 'rect');
resetRect.setAttribute('x', '115');
resetRect.setAttribute('y', '108');
resetRect.setAttribute('width', '150');
resetRect.setAttribute('height', '28');
resetRect.setAttribute('rx', '8');
resetRect.setAttribute('fill', '#e2e8f0');
resetRect.setAttribute('stroke', '#94a3b8');
resetRect.setAttribute('stroke-width', '1.5');
resetGroup.appendChild(resetRect);

const resetTxt = document.createElementNS(svgNS, 'text');
resetTxt.setAttribute('x', '190');
resetTxt.setAttribute('y', '122');
resetTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
resetTxt.setAttribute('font-size', '13');
resetTxt.setAttribute('font-weight', '700');
resetTxt.setAttribute('fill', '#1e293b');
resetTxt.setAttribute('text-anchor', 'middle');
resetTxt.setAttribute('dominant-baseline', 'central');
resetTxt.textContent = 'Devolver à bancada';
resetGroup.appendChild(resetTxt);
svg.appendChild(resetGroup);

const homeCoords = [{ x: 145, y: 62 }, { x: 235, y: 62 }];
if (!state.barPositions || state.barPositions.length !== 2) {
  state.barPositions = [
    { x: homeCoords[0].x, y: homeCoords[0].y, box: null },
    { x: homeCoords[1].x, y: homeCoords[1].y, box: null }
  ];
}

const barGroups = [];

function updateBarsVisual() {
  let unalloc = 0;
  state.barPositions.forEach((pos, idx) => {
    if (pos.box === null) unalloc++;
    const g = barGroups[idx];
    g.setAttribute('transform', 'translate(' + pos.x + ',' + pos.y + ')');
  });
  state.unallocatedBarsCount = unalloc;
}

[0, 1].forEach(idx => {
  const g = document.createElementNS(svgNS, 'g');
  g.style.cursor = 'grab';
  g.style.touchAction = 'none';

  // Touch target generoso
  const touchCircle = document.createElementNS(svgNS, 'circle');
  touchCircle.setAttribute('cx', '0');
  touchCircle.setAttribute('cy', '0');
  touchCircle.setAttribute('r', '32');
  touchCircle.setAttribute('fill', 'transparent');
  g.appendChild(touchCircle);

  // Sombra da barra
  const barShadow = document.createElementNS(svgNS, 'rect');
  barShadow.setAttribute('x', '-12');
  barShadow.setAttribute('y', '-24');
  barShadow.setAttribute('width', '24');
  barShadow.setAttribute('height', '54');
  barShadow.setAttribute('rx', '4');
  barShadow.setAttribute('fill', '#1e40af');
  g.appendChild(barShadow);

  // Corpo da barra de dezena
  const barRect = document.createElementNS(svgNS, 'rect');
  barRect.setAttribute('x', '-12');
  barRect.setAttribute('y', '-27');
  barRect.setAttribute('width', '24');
  barRect.setAttribute('height', '54');
  barRect.setAttribute('rx', '4');
  barRect.setAttribute('fill', '#2563eb');
  barRect.setAttribute('stroke', '#ffffff');
  barRect.setAttribute('stroke-width', '2');
  g.appendChild(barRect);

  // Divisoes discretas de 10 unidades
  for (let i = 1; i < 5; i++) {
    const line = document.createElementNS(svgNS, 'line');
    const ly = -27 + i * 10.8;
    line.setAttribute('x1', '-10');
    line.setAttribute('y1', ly);
    line.setAttribute('x2', '10');
    line.setAttribute('y2', ly);
    line.setAttribute('stroke', '#93c5fd');
    line.setAttribute('stroke-width', '1');
    g.appendChild(line);
  }

  const txt = document.createElementNS(svgNS, 'text');
  txt.setAttribute('x', '0');
  txt.setAttribute('y', '0');
  txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  txt.setAttribute('font-size', '12');
  txt.setAttribute('font-weight', '700');
  txt.setAttribute('fill', '#ffffff');
  txt.setAttribute('text-anchor', 'middle');
  txt.setAttribute('dominant-baseline', 'central');
  txt.textContent = '10';
  g.appendChild(txt);

  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;

  g.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    isDragging = true;
    g.setPointerCapture(e.pointerId);
    g.style.cursor = 'grabbing';
    svg.appendChild(g);
    helpers.playSound('grab');

    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    offsetX = svgP.x - state.barPositions[idx].x;
    offsetY = svgP.y - state.barPositions[idx].y;
  });

  g.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    const nx = Math.max(25, Math.min(355, svgP.x - offsetX));
    const ny = Math.max(30, Math.min(230, svgP.y - offsetY));
    state.barPositions[idx].x = nx;
    state.barPositions[idx].y = ny;
    g.setAttribute('transform', 'translate(' + nx + ',' + ny + ')');
  });

  function finishBarDrag(e) {
    if (!isDragging) return;
    isDragging = false;
    try { g.releasePointerCapture(e.pointerId); } catch (err) {}
    g.style.cursor = 'grab';

    const bx = state.barPositions[idx].x;
    const by = state.barPositions[idx].y;
    let targetBox = null;

    boxes.forEach(b => {
      if (bx >= b.x && bx <= b.x + b.w && by >= b.y - 10 && by <= b.y + b.h) {
        targetBox = b;
      }
    });

    state.userAttemptedDistribution = true;

    if (targetBox) {
      const otherIdx = idx === 0 ? 1 : 0;
      if (state.barPositions[otherIdx].box === targetBox.id) {
        state.barPositions[idx].x = targetBox.x + targetBox.w / 2 + 16;
      } else {
        state.barPositions[idx].x = targetBox.x + targetBox.w / 2;
      }
      state.barPositions[idx].y = targetBox.y + 42;
      state.barPositions[idx].box = targetBox.id;
      helpers.playSound('snap');
    } else {
      state.barPositions[idx].x = homeCoords[idx].x;
      state.barPositions[idx].y = homeCoords[idx].y;
      state.barPositions[idx].box = null;
      helpers.playSound('release');
    }

    updateBarsVisual();
    onInteract(Object.assign({}, state));
  }

  g.addEventListener('pointerup', finishBarDrag);
  g.addEventListener('pointercancel', finishBarDrag);

  barGroups.push(g);
  svg.appendChild(g);
});

resetGroup.addEventListener('click', () => {
  helpers.playSound('click');
  state.userAttemptedDistribution = true;
  state.barPositions = [
    { x: homeCoords[0].x, y: homeCoords[0].y, box: null },
    { x: homeCoords[1].x, y: homeCoords[1].y, box: null }
  ];
  updateBarsVisual();
  onInteract(Object.assign({}, state));
});

updateBarsVisual();
containerEl.appendChild(svg);
},
      validate: function(state) {
if (!state || !state.userAttemptedDistribution) {
  return {
    isCorrect: false,
    title: 'Observe a quantidade',
    message: 'Arraste as barras até os estojos para testar se é possível entregar uma barra inteira para cada estojo.'
  };
}
if (state.unallocatedBarsCount !== 2) {
  return {
    isCorrect: false,
    title: 'Todos recebem igual',
    message: 'Na nossa partilha, a regra de ouro é a justiça total: todos os estojos precisam ganhar a mesma quantia nesta rodada. Se não há peças suficientes para todos levarem pelo menos uma, devolva as barras para a bancada para que nenhum estojo fique em desvantagem.'
  };
}
return {
  isCorrect: true,
  title: 'Impasse constatado',
  message: 'Temos 2 barras para 3 estojos. Se déssemos uma para o primeiro e uma para o segundo, o terceiro ficaria sem nada, quebrando a regra de dar exatamente o mesmo para todos. Portanto, nesta rodada de dezenas, cada estojo recebe rigorosamente zero barras inteiras.'
};
}
    },
    {
      stepId: "step-2-o-registro-do-zero",
      stepType: "multiple_choice",
      title: "Registrando a rodada",
      pedagogicalIntent: "Formalizar que receber 'nada' em uma ordem decimal específica não é um erro ou motivo de pânico, mas sim um valor numérico real que deve ser registrado como 0.",
      hook: "Quando cada estojo não recebe nenhuma barra inteira de dezena, precisamos anotar exatamente o que aconteceu.",
      instruction: "Qual número representa com precisão quantas barras de dezena cada um dos 3 estojos acabou de ganhar?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.setAttribute('width', '100%');

// Prancheta editorial flat a esquerda
const clipShadow = document.createElementNS(svgNS, 'rect');
clipShadow.setAttribute('x', '24');
clipShadow.setAttribute('y', '24');
clipShadow.setAttribute('width', '130');
clipShadow.setAttribute('height', '175');
clipShadow.setAttribute('rx', '16');
clipShadow.setAttribute('fill', '#0f172a');
svg.appendChild(clipShadow);

const clipBody = document.createElementNS(svgNS, 'rect');
clipBody.setAttribute('x', '24');
clipBody.setAttribute('y', '16');
clipBody.setAttribute('width', '130');
clipBody.setAttribute('height', '175');
clipBody.setAttribute('rx', '16');
clipBody.setAttribute('fill', '#1e293b');
svg.appendChild(clipBody);

const paper = document.createElementNS(svgNS, 'rect');
paper.setAttribute('x', '34');
paper.setAttribute('y', '32');
paper.setAttribute('width', '110');
paper.setAttribute('height', '148');
paper.setAttribute('rx', '10');
paper.setAttribute('fill', '#f8fafc');
svg.appendChild(paper);

const clipTop = document.createElementNS(svgNS, 'rect');
clipTop.setAttribute('x', '64');
clipTop.setAttribute('y', '10');
clipTop.setAttribute('width', '50');
clipTop.setAttribute('height', '16');
clipTop.setAttribute('rx', '6');
clipTop.setAttribute('fill', '#94a3b8');
svg.appendChild(clipTop);

// Chave de divisao na prancheta
const divText = document.createElementNS(svgNS, 'text');
divText.setAttribute('x', '62');
divText.setAttribute('y', '75');
divText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
divText.setAttribute('font-size', '22');
divText.setAttribute('font-weight', '700');
divText.setAttribute('fill', '#0f172a');
divText.setAttribute('text-anchor', 'middle');
divText.textContent = '624';
svg.appendChild(divText);

const keyPath = document.createElementNS(svgNS, 'path');
keyPath.setAttribute('d', 'M 88 54 L 88 85 L 130 85');
keyPath.setAttribute('fill', 'none');
keyPath.setAttribute('stroke', '#1e293b');
keyPath.setAttribute('stroke-width', '3');
svg.appendChild(keyPath);

const divisorTxt = document.createElementNS(svgNS, 'text');
divisorTxt.setAttribute('x', '108');
divisorTxt.setAttribute('y', '75');
divisorTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
divisorTxt.setAttribute('font-size', '22');
divisorTxt.setAttribute('font-weight', '700');
divisorTxt.setAttribute('fill', '#0f172a');
divisorTxt.setAttribute('text-anchor', 'middle');
divisorTxt.textContent = '3';
svg.appendChild(divisorTxt);

const qTxt = document.createElementNS(svgNS, 'text');
qTxt.setAttribute('x', '108');
qTxt.setAttribute('y', '115');
qTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
qTxt.setAttribute('font-size', '24');
qTxt.setAttribute('font-weight', '700');
qTxt.setAttribute('fill', '#2563eb');
qTxt.setAttribute('text-anchor', 'middle');
qTxt.textContent = '2?';
svg.appendChild(qTxt);

// 3 Estojos a direita com 0 barras recebidas
for (let i = 0; i < 3; i++) {
  const bx = 180;
  const by = 24 + i * 60;
  const box = document.createElementNS(svgNS, 'rect');
  box.setAttribute('x', bx);
  box.setAttribute('y', by);
  box.setAttribute('width', '175');
  box.setAttribute('height', '48');
  box.setAttribute('rx', '10');
  box.setAttribute('fill', '#f8fafc');
  box.setAttribute('stroke', '#94a3b8');
  box.setAttribute('stroke-width', '2');
  svg.appendChild(box);

  const label = document.createElementNS(svgNS, 'text');
  label.setAttribute('x', bx + 55);
  label.setAttribute('y', by + 24);
  label.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  label.setAttribute('font-size', '16');
  label.setAttribute('font-weight', '700');
  label.setAttribute('fill', '#334155');
  label.setAttribute('text-anchor', 'middle');
  label.setAttribute('dominant-baseline', 'central');
  label.textContent = 'Estojo ' + (i + 1);
  svg.appendChild(label);

  const badge = document.createElementNS(svgNS, 'circle');
  badge.setAttribute('cx', bx + 138);
  badge.setAttribute('cy', by + 24);
  badge.setAttribute('r', '16');
  badge.setAttribute('fill', '#eff6ff');
  badge.setAttribute('stroke', '#2563eb');
  badge.setAttribute('stroke-width', '2');
  badge.setAttribute('stroke-dasharray', '3,3');
  svg.appendChild(badge);

  const zeroTxt = document.createElementNS(svgNS, 'text');
  zeroTxt.setAttribute('x', bx + 138);
  zeroTxt.setAttribute('y', by + 24);
  zeroTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  zeroTxt.setAttribute('font-size', '18');
  zeroTxt.setAttribute('font-weight', '700');
  zeroTxt.setAttribute('fill', '#2563eb');
  zeroTxt.setAttribute('text-anchor', 'middle');
  zeroTxt.setAttribute('dominant-baseline', 'central');
  zeroTxt.textContent = '0';
  svg.appendChild(zeroTxt);
}

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Não anotamos nada e pulamos direto para as moedas' },
  { id: 'opt-2', text: 'Anotamos 1 porque quase deu para completar' },
  { id: 'opt-3', text: 'Anotamos 0 na posição das dezenas' },
  { id: 'opt-4', text: 'Anotamos 2 porque sobraram 2 barras na mesa' }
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
    title: 'Registro preciso',
    message: 'Se cada estojo recebeu zero barras de dezena nesta etapa, o resultado da rodada é 0. Registrar o zero garante que a casa das dezenas não fique vazia nem desapareça da conta.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'O perigo do espaço vazio',
    message: 'Se você simplesmente pular essa casa sem anotar nada, o que acontece com a posição dos próximos números que você for calcular? Pense no valor de 205 comparado a 25.'
  };
}
if (state.selectedOption === 'opt-4') {
  return {
    isCorrect: false,
    title: 'O que cada um ganhou?',
    message: 'O número embaixo da chave sempre responde à pergunta: quanto cada participante recebeu nesta rodada? Os 2 que sobraram ainda estão na mesa, não foram entregues a cada estojo.'
  };
}
return {
  isCorrect: false,
  title: 'Pense no ganho de cada um',
  message: 'Lembre-se da pergunta fundamental da chave: quantas barras completas entraram em CADA estojo nesta rodada?'
};
}
    },
    {
      stepId: "step-3-o-guardiao-da-posicao",
      stepType: "conceptual_screen",
      title: "O guardião da ordem",
      pedagogicalIntent: "Compreender o papel do zero como guardião posicional que impede que ordens de grandeza colapsem (a diferença vital entre centenas e dezenas).",
      hook: "Esquecer de anotar o zero transforma duzentos e poucos em apenas vinte e poucos.",
      instruction: "Observe como o zero atua como uma âncora que mantém as centenas no lugar certo.",
      fillBlankTarget: "",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 250');
svg.setAttribute('width', '100%');

// Painel Esquerdo: Com o Guardiao Zero (604)
const leftShadow = document.createElementNS(svgNS, 'rect');
leftShadow.setAttribute('x', '12');
leftShadow.setAttribute('y', '28');
leftShadow.setAttribute('width', '172');
leftShadow.setAttribute('height', '190');
leftShadow.setAttribute('rx', '16');
leftShadow.setAttribute('fill', '#0f172a');
svg.appendChild(leftShadow);

const leftCard = document.createElementNS(svgNS, 'rect');
leftCard.setAttribute('x', '12');
leftCard.setAttribute('y', '20');
leftCard.setAttribute('width', '172');
leftCard.setAttribute('height', '190');
leftCard.setAttribute('rx', '16');
leftCard.setAttribute('fill', '#1e293b');
svg.appendChild(leftCard);

const cols = [
  { label: 'C', digit: '6', x: 44, bg: '#334155', fg: '#f8fafc' },
  { label: 'D', digit: '0', x: 98, bg: '#f59e0b', fg: '#0f172a' },
  { label: 'U', digit: '4', x: 152, bg: '#334155', fg: '#f8fafc' }
];

cols.forEach(c => {
  const head = document.createElementNS(svgNS, 'text');
  head.setAttribute('x', c.x);
  head.setAttribute('y', '48');
  head.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  head.setAttribute('font-size', '16');
  head.setAttribute('font-weight', '700');
  head.setAttribute('fill', '#94a3b8');
  head.setAttribute('text-anchor', 'middle');
  head.textContent = c.label;
  svg.appendChild(head);

  const slot = document.createElementNS(svgNS, 'rect');
  slot.setAttribute('x', c.x - 22);
  slot.setAttribute('y', '62');
  slot.setAttribute('width', '44');
  slot.setAttribute('height', '68');
  slot.setAttribute('rx', '8');
  slot.setAttribute('fill', c.bg);
  svg.appendChild(slot);

  const num = document.createElementNS(svgNS, 'text');
  num.setAttribute('x', c.x);
  num.setAttribute('y', '96');
  num.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  num.setAttribute('font-size', '32');
  num.setAttribute('font-weight', '700');
  num.setAttribute('fill', c.fg);
  num.setAttribute('text-anchor', 'middle');
  num.setAttribute('dominant-baseline', 'central');
  num.textContent = c.digit;
  svg.appendChild(num);
});

const anchorTitle = document.createElementNS(svgNS, 'text');
anchorTitle.setAttribute('x', '98');
anchorTitle.setAttribute('y', '162');
anchorTitle.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
anchorTitle.setAttribute('font-size', '18');
anchorTitle.setAttribute('font-weight', '700');
anchorTitle.setAttribute('fill', '#f59e0b');
anchorTitle.setAttribute('text-anchor', 'middle');
anchorTitle.textContent = '600 + 0 + 4';
svg.appendChild(anchorTitle);

const anchorSub = document.createElementNS(svgNS, 'text');
anchorSub.setAttribute('x', '98');
anchorSub.setAttribute('y', '188');
anchorSub.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
anchorSub.setAttribute('font-size', '14');
anchorSub.setAttribute('font-weight', '700');
anchorSub.setAttribute('fill', '#cbd5e1');
anchorSub.setAttribute('text-anchor', 'middle');
anchorSub.textContent = 'Zero protege a casa';
svg.appendChild(anchorSub);

// Painel Direito: Colapso sem o Zero (64)
const rightShadow = document.createElementNS(svgNS, 'rect');
rightShadow.setAttribute('x', '196');
rightShadow.setAttribute('y', '28');
rightShadow.setAttribute('width', '172');
rightShadow.setAttribute('height', '190');
rightShadow.setAttribute('rx', '16');
rightShadow.setAttribute('fill', '#cbd5e1');
svg.appendChild(rightShadow);

const rightCard = document.createElementNS(svgNS, 'rect');
rightCard.setAttribute('x', '196');
rightCard.setAttribute('y', '20');
rightCard.setAttribute('width', '172');
rightCard.setAttribute('height', '190');
rightCard.setAttribute('rx', '16');
rightCard.setAttribute('fill', '#fff1f2');
rightCard.setAttribute('stroke', '#ef4444');
rightCard.setAttribute('stroke-width', '2.5');
svg.appendChild(rightCard);

const colsRight = [
  { label: 'C', digit: '', x: 228, dashed: true },
  { label: 'D', digit: '6', x: 282, dashed: false },
  { label: 'U', digit: '4', x: 336, dashed: false }
];

colsRight.forEach(c => {
  const head = document.createElementNS(svgNS, 'text');
  head.setAttribute('x', c.x);
  head.setAttribute('y', '48');
  head.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  head.setAttribute('font-size', '16');
  head.setAttribute('font-weight', '700');
  head.setAttribute('fill', '#991b1b');
  head.setAttribute('text-anchor', 'middle');
  head.textContent = c.label;
  svg.appendChild(head);

  const slot = document.createElementNS(svgNS, 'rect');
  slot.setAttribute('x', c.x - 22);
  slot.setAttribute('y', '62');
  slot.setAttribute('width', '44');
  slot.setAttribute('height', '68');
  slot.setAttribute('rx', '8');
  slot.setAttribute('fill', c.dashed ? 'transparent' : '#fecdd3');
  slot.setAttribute('stroke', '#ef4444');
  slot.setAttribute('stroke-width', '2');
  if (c.dashed) slot.setAttribute('stroke-dasharray', '4,4');
  svg.appendChild(slot);

  if (c.digit) {
    const num = document.createElementNS(svgNS, 'text');
    num.setAttribute('x', c.x);
    num.setAttribute('y', '96');
    num.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    num.setAttribute('font-size', '32');
    num.setAttribute('font-weight', '700');
    num.setAttribute('fill', '#991b1b');
    num.setAttribute('text-anchor', 'middle');
    num.setAttribute('dominant-baseline', 'central');
    num.textContent = c.digit;
    svg.appendChild(num);
  }
});

// Seta de queda da centena para dezena
const fallArrow = document.createElementNS(svgNS, 'path');
fallArrow.setAttribute('d', 'M 228 96 L 256 96');
fallArrow.setAttribute('stroke', '#ef4444');
fallArrow.setAttribute('stroke-width', '3');
svg.appendChild(fallArrow);

const collapseTitle = document.createElementNS(svgNS, 'text');
collapseTitle.setAttribute('x', '282');
collapseTitle.setAttribute('y', '162');
collapseTitle.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
collapseTitle.setAttribute('font-size', '18');
collapseTitle.setAttribute('font-weight', '700');
collapseTitle.setAttribute('fill', '#dc2626');
collapseTitle.setAttribute('text-anchor', 'middle');
collapseTitle.textContent = '60 + 4 = 64';
svg.appendChild(collapseTitle);

const collapseSub = document.createElementNS(svgNS, 'text');
collapseSub.setAttribute('x', '282');
collapseSub.setAttribute('y', '188');
collapseSub.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
collapseSub.setAttribute('font-size', '14');
collapseSub.setAttribute('font-weight', '700');
collapseSub.setAttribute('fill', '#991b1b');
collapseSub.setAttribute('text-anchor', 'middle');
collapseSub.textContent = 'Sem zero: 600 vira 60!';
svg.appendChild(collapseSub);

containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.textContent = 'O zero não é apenas ausência: na escrita dos números, ele é um escudo que impede que a centena caia para o lugar da dezena.';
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
      stepId: "step-4-a-troca-salvadora",
      stepType: "svg_interactive",
      title: "Desmanchando para continuar",
      pedagogicalIntent: "Conectar a etapa de receber zero dezenas com a técnica já aprendida de desmanchar as barras restantes na casa vizinha (unidades).",
      hook: "O zero das dezenas já está anotado na chave. Mas o que faremos com as 2 barras de dezena que continuam na mesa?",
      instruction: "Acione o conversor para desmanchar as 2 barras em cubinhos soltos e juntar com as 4 moedas que já estavam esperando.",
      fillBlankTarget: "",
      initialState: {"barsDisassembled": false, "totalUnitsReady": 4},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.setAttribute('width', '100%');

const contentGroup = document.createElementNS(svgNS, 'g');
svg.appendChild(contentGroup);

function rebuildSVG() {
  contentGroup.innerHTML = '';

  // Mesa central
  const tableShadow = document.createElementNS(svgNS, 'rect');
  tableShadow.setAttribute('x', '16');
  tableShadow.setAttribute('y', '18');
  tableShadow.setAttribute('width', '348');
  tableShadow.setAttribute('height', '168');
  tableShadow.setAttribute('rx', '16');
  tableShadow.setAttribute('fill', '#cbd5e1');
  contentGroup.appendChild(tableShadow);

  const table = document.createElementNS(svgNS, 'rect');
  table.setAttribute('x', '16');
  table.setAttribute('y', '12');
  table.setAttribute('width', '348');
  table.setAttribute('height', '168');
  table.setAttribute('rx', '16');
  table.setAttribute('fill', '#f8fafc');
  table.setAttribute('stroke', '#94a3b8');
  table.setAttribute('stroke-width', '2');
  contentGroup.appendChild(table);

  // Mostrador superior
  const counterBadge = document.createElementNS(svgNS, 'rect');
  counterBadge.setAttribute('x', '95');
  counterBadge.setAttribute('y', '22');
  counterBadge.setAttribute('width', '190');
  counterBadge.setAttribute('height', '30');
  counterBadge.setAttribute('rx', '8');
  counterBadge.setAttribute('fill', '#eff6ff');
  counterBadge.setAttribute('stroke', '#bfdbfe');
  counterBadge.setAttribute('stroke-width', '1.5');
  contentGroup.appendChild(counterBadge);

  const counterTxt = document.createElementNS(svgNS, 'text');
  counterTxt.setAttribute('x', '190');
  counterTxt.setAttribute('y', '37');
  counterTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  counterTxt.setAttribute('font-size', '16');
  counterTxt.setAttribute('font-weight', '700');
  counterTxt.setAttribute('fill', '#1e40af');
  counterTxt.setAttribute('text-anchor', 'middle');
  counterTxt.setAttribute('dominant-baseline', 'central');
  counterTxt.textContent = state.barsDisassembled ? '24 Unidades Soltas' : '2 Dezenas + 4 Unidades';
  contentGroup.appendChild(counterTxt);

  if (!state.barsDisassembled) {
    // 2 Barras de dezena a esquerda
    [80, 128].forEach(bx => {
      const bShadow = document.createElementNS(svgNS, 'rect');
      bShadow.setAttribute('x', bx);
      bShadow.setAttribute('y', '69');
      bShadow.setAttribute('width', '28');
      bShadow.setAttribute('height', '92');
      bShadow.setAttribute('rx', '5');
      bShadow.setAttribute('fill', '#1e40af');
      contentGroup.appendChild(bShadow);

      const bRect = document.createElementNS(svgNS, 'rect');
      bRect.setAttribute('x', bx);
      bRect.setAttribute('y', '65');
      bRect.setAttribute('width', '28');
      bRect.setAttribute('height', '92');
      bRect.setAttribute('rx', '5');
      bRect.setAttribute('fill', '#2563eb');
      bRect.setAttribute('stroke', '#ffffff');
      bRect.setAttribute('stroke-width', '2');
      contentGroup.appendChild(bRect);

      for (let i = 1; i < 10; i++) {
        const ln = document.createElementNS(svgNS, 'line');
        ln.setAttribute('x1', bx + 2);
        ln.setAttribute('y1', 65 + i * 9.2);
        ln.setAttribute('x2', bx + 26);
        ln.setAttribute('y2', 65 + i * 9.2);
        ln.setAttribute('stroke', '#93c5fd');
        ln.setAttribute('stroke-width', '1');
        contentGroup.appendChild(ln);
      }
    });

    const plusTxt = document.createElementNS(svgNS, 'text');
    plusTxt.setAttribute('x', '195');
    plusTxt.setAttribute('y', '112');
    plusTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    plusTxt.setAttribute('font-size', '28');
    plusTxt.setAttribute('font-weight', '700');
    plusTxt.setAttribute('fill', '#64748b');
    plusTxt.setAttribute('text-anchor', 'middle');
    plusTxt.setAttribute('dominant-baseline', 'central');
    plusTxt.textContent = '+';
    contentGroup.appendChild(plusTxt);

    // 4 Cubinhos ambar a direita
    for (let i = 0; i < 4; i++) {
      const cx = 240 + (i % 2) * 34;
      const cy = 82 + Math.floor(i / 2) * 34;
      const cubeShadow = document.createElementNS(svgNS, 'rect');
      cubeShadow.setAttribute('x', cx);
      cubeShadow.setAttribute('y', cy + 3);
      cubeShadow.setAttribute('width', '24');
      cubeShadow.setAttribute('height', '24');
      cubeShadow.setAttribute('rx', '5');
      cubeShadow.setAttribute('fill', '#b45309');
      contentGroup.appendChild(cubeShadow);

      const cube = document.createElementNS(svgNS, 'rect');
      cube.setAttribute('x', cx);
      cube.setAttribute('y', cy);
      cube.setAttribute('width', '24');
      cube.setAttribute('height', '24');
      cube.setAttribute('rx', '5');
      cube.setAttribute('fill', '#f59e0b');
      cube.setAttribute('stroke', '#ffffff');
      cube.setAttribute('stroke-width', '1.5');
      contentGroup.appendChild(cube);
    }
  } else {
    // 24 cubinhos organizados em 3 linhas de 8
    for (let i = 0; i < 24; i++) {
      const col = i % 8;
      const row = Math.floor(i / 8);
      const cx = 48 + col * 37;
      const cy = 66 + row * 34;
      const isFromBar = i < 20;

      const cubeShadow = document.createElementNS(svgNS, 'rect');
      cubeShadow.setAttribute('x', cx);
      cubeShadow.setAttribute('y', cy + 3);
      cubeShadow.setAttribute('width', '24');
      cubeShadow.setAttribute('height', '24');
      cubeShadow.setAttribute('rx', '5');
      cubeShadow.setAttribute('fill', isFromBar ? '#1e40af' : '#b45309');
      contentGroup.appendChild(cubeShadow);

      const cube = document.createElementNS(svgNS, 'rect');
      cube.setAttribute('x', cx);
      cube.setAttribute('y', cy);
      cube.setAttribute('width', '24');
      cube.setAttribute('height', '24');
      cube.setAttribute('rx', '5');
      cube.setAttribute('fill', isFromBar ? '#2563eb' : '#f59e0b');
      cube.setAttribute('stroke', '#ffffff');
      cube.setAttribute('stroke-width', '1.5');
      contentGroup.appendChild(cube);
    }
  }

  // Botao 2.5D tatil na base
  const btnGroup = document.createElementNS(svgNS, 'g');
  btnGroup.style.cursor = 'pointer';

  const btnShadow = document.createElementNS(svgNS, 'rect');
  btnShadow.setAttribute('x', '65');
  btnShadow.setAttribute('y', '199');
  btnShadow.setAttribute('width', '250');
  btnShadow.setAttribute('height', '50');
  btnShadow.setAttribute('rx', '12');
  btnShadow.setAttribute('fill', '#0f172a');
  btnGroup.appendChild(btnShadow);

  const btnFace = document.createElementNS(svgNS, 'rect');
  btnFace.setAttribute('x', '65');
  btnFace.setAttribute('y', '194');
  btnFace.setAttribute('width', '250');
  btnFace.setAttribute('height', '50');
  btnFace.setAttribute('rx', '12');
  btnFace.setAttribute('fill', state.barsDisassembled ? '#334155' : '#2563eb');
  btnGroup.appendChild(btnFace);

  const btnTxt = document.createElementNS(svgNS, 'text');
  btnTxt.setAttribute('x', '190');
  btnTxt.setAttribute('y', '219');
  btnTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  btnTxt.setAttribute('font-size', '18');
  btnTxt.setAttribute('font-weight', '700');
  btnTxt.setAttribute('fill', '#ffffff');
  btnTxt.setAttribute('text-anchor', 'middle');
  btnTxt.setAttribute('dominant-baseline', 'central');
  btnTxt.textContent = state.barsDisassembled ? '24 Unidades Prontas' : 'Desmanchar Dezenas';
  btnGroup.appendChild(btnTxt);

  btnGroup.addEventListener('click', () => {
    if (!state.barsDisassembled) {
      helpers.playSound('snap');
      state.barsDisassembled = true;
      state.totalUnitsReady = 24;
    } else {
      helpers.playSound('click');
      state.barsDisassembled = false;
      state.totalUnitsReady = 4;
    }
    rebuildSVG();
    onInteract(Object.assign({}, state));
  });

  contentGroup.appendChild(btnGroup);
}

rebuildSVG();
containerEl.appendChild(svg);
},
      validate: function(state) {
if (!state || !state.barsDisassembled || state.totalUnitsReady !== 24) {
  return {
    isCorrect: false,
    title: 'Primeiro transforme tudo na mesma peça',
    message: 'Para conseguir repartir tudo com justiça, precisamos transformar as 2 dezenas restantes em 20 cubinhos soltos. Toque no botão Desmanchar Dezenas.'
  };
}
return {
  isCorrect: true,
  title: 'Caminho livre',
  message: 'Exatamente! Como não conseguimos dar nenhuma barra inteira, anotamos 0 nas dezenas e trocamos as 2 barras por 20 unidades. Agora temos 24 unidades prontas para serem divididas igualmente entre os 3 estojos.'
};
}
    },
    {
      stepId: "step-5-localizando-o-zero-na-chave",
      stepType: "hotspot_click",
      title: "Onde o zero se apoia",
      pedagogicalIntent: "Reconhecer o momento exato em que o zero é grafado no algoritmo tradicional da chave, desmistificando o procedimento escrito.",
      hook: "Veja a montagem da conta no papel: dividimos 6 centenas por 3 e deu 2 centenas. Em seguida, descemos o algarismo 2 das dezenas.",
      instruction: "Toque na posição sob a chave onde o resultado desta rodada das dezenas precisa ser registrado.",
      fillBlankTarget: "",
      initialState: {"selectedHotspot": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.setAttribute('width', '100%');

// Folha de caderno central
const cardShadow = document.createElementNS(svgNS, 'rect');
cardShadow.setAttribute('x', '30');
cardShadow.setAttribute('y', '16');
cardShadow.setAttribute('width', '320');
cardShadow.setAttribute('height', '232');
cardShadow.setAttribute('rx', '16');
cardShadow.setAttribute('fill', '#cbd5e1');
svg.appendChild(cardShadow);

const card = document.createElementNS(svgNS, 'rect');
card.setAttribute('x', '30');
card.setAttribute('y', '10');
card.setAttribute('width', '320');
card.setAttribute('height', '232');
card.setAttribute('rx', '16');
card.setAttribute('fill', '#f8fafc');
card.setAttribute('stroke', '#94a3b8');
card.setAttribute('stroke-width', '2');
svg.appendChild(card);

// Dividendo 6 2 4
const digits = [
  { d: '6', x: 85 },
  { d: '2', x: 120 },
  { d: '4', x: 155 }
];
digits.forEach(item => {
  const t = document.createElementNS(svgNS, 'text');
  t.setAttribute('x', item.x);
  t.setAttribute('y', '95');
  t.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  t.setAttribute('font-size', '30');
  t.setAttribute('font-weight', '700');
  t.setAttribute('fill', '#0f172a');
  t.setAttribute('text-anchor', 'middle');
  t.setAttribute('dominant-baseline', 'central');
  t.textContent = item.d;
  svg.appendChild(t);
});

// Subtracao da centena e descida da dezena
const subSix = document.createElementNS(svgNS, 'text');
subSix.setAttribute('x', '78');
subSix.setAttribute('y', '135');
subSix.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
subSix.setAttribute('font-size', '24');
subSix.setAttribute('font-weight', '700');
subSix.setAttribute('fill', '#64748b');
subSix.setAttribute('text-anchor', 'middle');
subSix.setAttribute('dominant-baseline', 'central');
subSix.textContent = '-6';
svg.appendChild(subSix);

const subLine = document.createElementNS(svgNS, 'line');
subLine.setAttribute('x1', '65');
subLine.setAttribute('y1', '154');
subLine.setAttribute('x2', '135');
subLine.setAttribute('y2', '154');
subLine.setAttribute('stroke', '#94a3b8');
subLine.setAttribute('stroke-width', '2.5');
svg.appendChild(subLine);

const remZero = document.createElementNS(svgNS, 'text');
remZero.setAttribute('x', '85');
remZero.setAttribute('y', '180');
remZero.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
remZero.setAttribute('font-size', '26');
remZero.setAttribute('font-weight', '700');
remZero.setAttribute('fill', '#64748b');
remZero.setAttribute('text-anchor', 'middle');
remZero.setAttribute('dominant-baseline', 'central');
remZero.textContent = '0';
svg.appendChild(remZero);

const downTwo = document.createElementNS(svgNS, 'text');
downTwo.setAttribute('x', '120');
downTwo.setAttribute('y', '180');
downTwo.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
downTwo.setAttribute('font-size', '26');
downTwo.setAttribute('font-weight', '700');
downTwo.setAttribute('fill', '#2563eb');
downTwo.setAttribute('text-anchor', 'middle');
downTwo.setAttribute('dominant-baseline', 'central');
downTwo.textContent = '2';
svg.appendChild(downTwo);

// Chave da divisao
const keyStroke = document.createElementNS(svgNS, 'path');
keyStroke.setAttribute('d', 'M 190 68 L 190 120 L 315 120');
keyStroke.setAttribute('fill', 'none');
keyStroke.setAttribute('stroke', '#1e293b');
keyStroke.setAttribute('stroke-width', '3.5');
svg.appendChild(keyStroke);

// Divisor 3
const divThree = document.createElementNS(svgNS, 'text');
divThree.setAttribute('x', '235');
divThree.setAttribute('y', '95');
divThree.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
divThree.setAttribute('font-size', '30');
divThree.setAttribute('font-weight', '700');
divThree.setAttribute('fill', '#0f172a');
divThree.setAttribute('text-anchor', 'middle');
divThree.setAttribute('dominant-baseline', 'central');
divThree.textContent = '3';
svg.appendChild(divThree);

// Quociente centena 2
const qTwo = document.createElementNS(svgNS, 'text');
qTwo.setAttribute('x', '215');
qTwo.setAttribute('y', '155');
qTwo.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
qTwo.setAttribute('font-size', '30');
qTwo.setAttribute('font-weight', '700');
qTwo.setAttribute('fill', '#2563eb');
qTwo.setAttribute('text-anchor', 'middle');
qTwo.setAttribute('dominant-baseline', 'central');
qTwo.textContent = '2';
svg.appendChild(qTwo);

// 3 Hotspots
const hotspots = [
  { id: 'spot-topo', cx: 120, cy: 44, label: 'A' },
  { id: 'spot-resto', cx: 120, cy: 218, label: 'B' },
  { id: 'spot-dezenas-quociente', cx: 262, cy: 155, label: 'C' }
];

const hotspotGroups = [];

hotspots.forEach(spot => {
  const g = document.createElementNS(svgNS, 'g');
  g.setAttribute('class', 'hotspot-zone' + (state.selectedHotspot === spot.id ? ' selected' : ''));
  g.setAttribute('data-hotspot-id', spot.id);
  g.style.cursor = 'pointer';

  const touchArea = document.createElementNS(svgNS, 'circle');
  touchArea.setAttribute('class', 'hotspot-touch-area');
  touchArea.setAttribute('cx', spot.cx);
  touchArea.setAttribute('cy', spot.cy);
  touchArea.setAttribute('r', '28');
  touchArea.setAttribute('fill', 'transparent');
  touchArea.setAttribute('stroke', 'transparent');
  g.appendChild(touchArea);

  const halo = document.createElementNS(svgNS, 'circle');
  halo.setAttribute('class', 'hotspot-halo');
  halo.setAttribute('cx', spot.cx);
  halo.setAttribute('cy', spot.cy);
  halo.setAttribute('r', '20');
  halo.setAttribute('fill', '#2563eb');
  halo.setAttribute('opacity', '0.12');
  g.appendChild(halo);

  const visual = document.createElementNS(svgNS, 'circle');
  visual.setAttribute('class', 'hotspot-visual');
  visual.setAttribute('cx', spot.cx);
  visual.setAttribute('cy', spot.cy);
  visual.setAttribute('r', '14');
  visual.setAttribute('fill', state.selectedHotspot === spot.id ? '#2563eb' : '#f8fafc');
  visual.setAttribute('stroke', state.selectedHotspot === spot.id ? '#ffffff' : '#475569');
  visual.setAttribute('stroke-width', '2.5');
  g.appendChild(visual);

  const txt = document.createElementNS(svgNS, 'text');
  txt.setAttribute('x', spot.cx);
  txt.setAttribute('y', spot.cy);
  txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  txt.setAttribute('font-size', '14');
  txt.setAttribute('font-weight', '700');
  txt.setAttribute('fill', state.selectedHotspot === spot.id ? '#ffffff' : '#334155');
  txt.setAttribute('text-anchor', 'middle');
  txt.setAttribute('dominant-baseline', 'central');
  txt.textContent = spot.label;
  g.appendChild(txt);

  g.addEventListener('click', () => {
    helpers.playSound('click');
    state.selectedHotspot = spot.id;
    onInteract(Object.assign({}, state));
    hotspotGroups.forEach(item => {
      const isSel = item.id === spot.id;
      item.g.classList.toggle('selected', isSel);
      item.visual.setAttribute('fill', isSel ? '#2563eb' : '#f8fafc');
      item.visual.setAttribute('stroke', isSel ? '#ffffff' : '#475569');
      item.txt.setAttribute('fill', isSel ? '#ffffff' : '#334155');
    });
  });

  hotspotGroups.push({ id: spot.id, g, visual, txt });
  svg.appendChild(g);
});

containerEl.appendChild(svg);
},
      validate: function(state) {
if (!state || !state.selectedHotspot) {
  return {
    isCorrect: false,
    title: 'Busque o quociente',
    message: 'Toque em um dos pontos marcados na conta para indicar onde o zero deve ser registrado.'
  };
}
if (state.selectedHotspot === 'spot-dezenas-quociente') {
  return {
    isCorrect: true,
    title: 'Posição certeira',
    message: 'Muito bem! O zero entra no quociente exatamente ao lado do 2, registrando que cada um ganhou 0 dezenas inteiras. Assim, o resultado já tem 20_ e aguarda as unidades finais.'
  };
}
return {
  isCorrect: false,
  title: 'Onde fica o resultado?',
  message: 'Lembre-se de onde anotamos a quantidade que cada pessoa recebe: sempre embaixo da chave, logo após o algarismo da rodada anterior.'
};
}
    },
    {
      stepId: "step-6-concluindo-a-partilha",
      stepType: "fill_in_the_blank",
      title: "A rodada final",
      pedagogicalIntent: "Completar com sucesso a partilha das 24 unidades restantes após o registro do zero, obtendo o resultado final sem hesitação.",
      hook: "Temos 24 moedas de uma unidade na mesa para dividir igualmente entre os 3 estojos.",
      instruction: "Digite quantas moedas de unidade cada estojo vai receber para encerrar a conta.",
      fillBlankTarget: "8",
      initialState: {"input_value": "", "error_count": 0},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.setAttribute('width', '100%');

// Bandeja superior com 24 moedas douradas em 3 fileiras
const tray = document.createElementNS(svgNS, 'rect');
tray.setAttribute('x', '25');
tray.setAttribute('y', '10');
tray.setAttribute('width', '330');
tray.setAttribute('height', '110');
tray.setAttribute('rx', '12');
tray.setAttribute('fill', '#f8fafc');
tray.setAttribute('stroke', '#cbd5e1');
tray.setAttribute('stroke-width', '2');
svg.appendChild(tray);

for (let i = 0; i < 24; i++) {
  const col = i % 8;
  const row = Math.floor(i / 8);
  const cx = 54 + col * 38;
  const cy = 34 + row * 31;

  const coinShadow = document.createElementNS(svgNS, 'circle');
  coinShadow.setAttribute('cx', cx);
  coinShadow.setAttribute('cy', cy + 2);
  coinShadow.setAttribute('r', '11');
  coinShadow.setAttribute('fill', '#b45309');
  svg.appendChild(coinShadow);

  const coin = document.createElementNS(svgNS, 'circle');
  coin.setAttribute('cx', cx);
  coin.setAttribute('cy', cy);
  coin.setAttribute('r', '11');
  coin.setAttribute('fill', '#f59e0b');
  coin.setAttribute('stroke', '#ffffff');
  coin.setAttribute('stroke-width', '1.5');
  svg.appendChild(coin);

  const cTxt = document.createElementNS(svgNS, 'text');
  cTxt.setAttribute('x', cx);
  cTxt.setAttribute('y', cy);
  cTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  cTxt.setAttribute('font-size', '11');
  cTxt.setAttribute('font-weight', '700');
  cTxt.setAttribute('fill', '#ffffff');
  cTxt.setAttribute('text-anchor', 'middle');
  cTxt.setAttribute('dominant-baseline', 'central');
  cTxt.textContent = '1';
  svg.appendChild(cTxt);
}

// 3 Estojos na parte inferior mostrando 2C + 0D + ?U
for (let i = 0; i < 3; i++) {
  const bx = 25 + i * 115;
  const by = 136;

  const box = document.createElementNS(svgNS, 'rect');
  box.setAttribute('x', bx);
  box.setAttribute('y', by);
  box.setAttribute('width', '100');
  box.setAttribute('height', '72');
  box.setAttribute('rx', '10');
  box.setAttribute('fill', '#1e293b');
  svg.appendChild(box);

  const title = document.createElementNS(svgNS, 'text');
  title.setAttribute('x', bx + 50);
  title.setAttribute('y', by + 22);
  title.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  title.setAttribute('font-size', '14');
  title.setAttribute('font-weight', '700');
  title.setAttribute('fill', '#94a3b8');
  title.setAttribute('text-anchor', 'middle');
  title.textContent = 'Estojo ' + (i + 1);
  svg.appendChild(title);

  const content = document.createElementNS(svgNS, 'text');
  content.setAttribute('x', bx + 50);
  content.setAttribute('y', by + 50);
  content.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  content.setAttribute('font-size', '20');
  content.setAttribute('font-weight', '700');
  content.setAttribute('fill', '#f8fafc');
  content.setAttribute('text-anchor', 'middle');
  content.textContent = '20_';
  svg.appendChild(content);
}

containerEl.appendChild(svg);

const inputWrapper = document.createElement('div');
inputWrapper.className = 'statement-quote';
inputWrapper.style.display = 'flex';
inputWrapper.style.flexDirection = 'column';
inputWrapper.style.alignItems = 'center';
inputWrapper.style.gap = '12px';

const label = document.createElement('label');
label.textContent = 'Moedas de 1 unidade para cada estojo:';
label.style.fontWeight = '700';
label.style.color = '#0f172a';

const input = document.createElement('input');
input.type = 'number';
input.inputMode = 'numeric';
input.value = state.input_value || '';
input.placeholder = '?';
input.style.width = '140px';
input.style.height = '52px';
input.style.fontSize = '24px';
input.style.fontWeight = '700';
input.style.textAlign = 'center';
input.style.border = '2px solid #cbd5e1';
input.style.borderRadius = '12px';
input.style.outline = 'none';
input.style.color = '#0f172a';
input.style.backgroundColor = '#ffffff';

input.addEventListener('input', (e) => {
  state.input_value = e.target.value;
  onInteract(Object.assign({}, state, { input_value: e.target.value }));
});

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    document.getElementById('btnCheckAnswer')?.click();
  }
});

inputWrapper.appendChild(label);
inputWrapper.appendChild(input);
containerEl.appendChild(inputWrapper);
},
      validate: function(state) {
const rawVal = (state.input_value || state.input || '').trim().toLowerCase();
const normalizedVal = rawVal.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

if (!normalizedVal) {
  return {
    isCorrect: false,
    title: 'Digite um valor',
    message: 'Informe quantas moedas de 1 unidade cada estojo vai receber.'
  };
}

if (normalizedVal === '8' || normalizedVal === 'oito') {
  return {
    isCorrect: true,
    title: 'Conta redonda',
    message: 'Perfeito! 24 dividido por 3 resulta em 8 unidades para cada um. Juntando as 2 centenas, 0 dezenas e 8 unidades, cada estojo recebeu exatamente 208.'
  };
}

state.error_count = (state.error_count || 0) + 1;

if (state.error_count >= 3) {
  return {
    isCorrect: false,
    advance: true,
    title: 'Resposta Correta',
    message: 'A resposta correta é: 8. Dividindo 24 unidades igualmente entre os 3 estojos, cada estojo recebe 8 unidades (pois 3 vezes 8 é igual a 24), completando o resultado 208.'
  };
}

if (normalizedVal === '24' || normalizedVal === '12') {
  return {
    isCorrect: false,
    title: 'Repartindo igualmente',
    message: 'Pense na tabuada do 3: qual número multiplicado por 3 dá exatamente 24 moedas?'
  };
}

return {
  isCorrect: false,
  title: 'Pense na tabuada',
  message: 'Distribua as 24 moedas igualmente entre as 3 fileiras para os 3 estojos. Quantas moedas cabem em cada um?'
};
}
    },
    {
      stepId: "step-7-conectando-os-momentos",
      stepType: "drag_match",
      title: "O passo a passo sem sustos",
      pedagogicalIntent: "Sintetizar as três etapas cruciais que ocorrem quando uma rodada não atinge a quantidade mínima para partilha: constatação da falta, anotação do zero e troca na ordem vizinha.",
      hook: "Agora você domina o mistério da rodada vazia. Conecte cada situação à atitude correta.",
      instruction: "Arraste cada momento da partilha até a atitude correspondente para fechar o processo.",
      fillBlankTarget: "",
      initialState: {"matches": {}, "poolItems": ["pair-2-destino", "pair-3-destino", "pair-1-destino"], "selectedItem": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 110');
svg.setAttribute('width', '100%');

// Ilustracao sintetica dos 3 momentos da divisao com zero intercalado
const phases = [
  { x: 20, title: '1. Falta peça', badge: '0', color: '#2563eb' },
  { x: 145, title: '2. Desmancha', badge: '10x', color: '#0f172a' },
  { x: 270, title: '3. Reparte', badge: '208', color: '#f59e0b' }
];

phases.forEach((p, idx) => {
  const cardShadow = document.createElementNS(svgNS, 'rect');
  cardShadow.setAttribute('x', p.x);
  cardShadow.setAttribute('y', '16');
  cardShadow.setAttribute('width', '90');
  cardShadow.setAttribute('height', '80');
  cardShadow.setAttribute('rx', '12');
  cardShadow.setAttribute('fill', '#cbd5e1');
  svg.appendChild(cardShadow);

  const card = document.createElementNS(svgNS, 'rect');
  card.setAttribute('x', p.x);
  card.setAttribute('y', '12');
  card.setAttribute('width', '90');
  card.setAttribute('height', '80');
  card.setAttribute('rx', '12');
  card.setAttribute('fill', '#ffffff');
  card.setAttribute('stroke', '#94a3b8');
  card.setAttribute('stroke-width', '2');
  svg.appendChild(card);

  const pill = document.createElementNS(svgNS, 'rect');
  pill.setAttribute('x', p.x + 20);
  pill.setAttribute('y', '24');
  pill.setAttribute('width', '50');
  pill.setAttribute('height', '30');
  pill.setAttribute('rx', '8');
  pill.setAttribute('fill', p.color);
  svg.appendChild(pill);

  const bTxt = document.createElementNS(svgNS, 'text');
  bTxt.setAttribute('x', p.x + 45);
  bTxt.setAttribute('y', '39');
  bTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  bTxt.setAttribute('font-size', '16');
  bTxt.setAttribute('font-weight', '700');
  bTxt.setAttribute('fill', '#ffffff');
  bTxt.setAttribute('text-anchor', 'middle');
  bTxt.setAttribute('dominant-baseline', 'central');
  bTxt.textContent = p.badge;
  svg.appendChild(bTxt);

  const tTxt = document.createElementNS(svgNS, 'text');
  tTxt.setAttribute('x', p.x + 45);
  tTxt.setAttribute('y', '74');
  tTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  tTxt.setAttribute('font-size', '12');
  tTxt.setAttribute('font-weight', '700');
  tTxt.setAttribute('fill', '#334155');
  tTxt.setAttribute('text-anchor', 'middle');
  tTxt.textContent = p.title;
  svg.appendChild(tTxt);

  if (idx < 2) {
    const arrow = document.createElementNS(svgNS, 'path');
    arrow.setAttribute('d', 'M ' + (p.x + 98) + ' 52 L ' + (p.x + 118) + ' 52');
    arrow.setAttribute('stroke', '#2563eb');
    arrow.setAttribute('stroke-width', '3');
    svg.appendChild(arrow);
  }
});

containerEl.appendChild(svg);

const origins = [
  { id: 'pair-1-origem', label: 'As peças da rodada não dão nem uma para cada' },
  { id: 'pair-2-origem', label: 'Sobraram peças da ordem que não puderam ser entregues' },
  { id: 'pair-3-origem', label: 'As novas peças menores se somam às que já existiam' }
];

const destinations = {
  'pair-1-destino': 'Registra 0 no quociente dessa ordem',
  'pair-2-destino': 'Troca na casa vizinha desmanchando em 10 menores',
  'pair-3-destino': 'Continua a divisão normalmente na próxima ordem'
};

if (!state.matches) state.matches = {};
if (!Array.isArray(state.poolItems)) {
  state.poolItems = ['pair-2-destino', 'pair-3-destino', 'pair-1-destino'];
}

const board = document.createElement('div');
board.className = 'match-board';
containerEl.appendChild(board);

function rebuildMatchUI() {
  board.innerHTML = '';

  const pool = document.createElement('div');
  pool.className = 'match-pool';

  const allocated = Object.values(state.matches);
  const available = ['pair-2-destino', 'pair-3-destino', 'pair-1-destino'].filter(id => !allocated.includes(id));

  available.forEach(cardId => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'match-card' + (state.selectedItem === cardId ? ' selected' : '');
    card.textContent = destinations[cardId];
    card.addEventListener('click', () => {
      helpers.playSound('grab');
      state.selectedItem = state.selectedItem === cardId ? null : cardId;
      rebuildMatchUI();
      onInteract(Object.assign({}, state));
    });
    pool.appendChild(card);
  });

  board.appendChild(pool);

  const slotsGrid = document.createElement('div');
  slotsGrid.className = 'match-slots-grid';

  origins.forEach(orig => {
    const row = document.createElement('div');
    row.className = 'match-pair-row';

    const targetLabel = document.createElement('div');
    targetLabel.className = 'match-target-label';
    targetLabel.textContent = orig.label;
    row.appendChild(targetLabel);

    const slot = document.createElement('button');
    slot.type = 'button';
    const matchedCardId = state.matches[orig.id];
    slot.className = 'match-slot' + (matchedCardId ? ' filled' : '');
    slot.textContent = matchedCardId ? destinations[matchedCardId] : 'Toque para encaixar';

    slot.addEventListener('click', () => {
      if (state.selectedItem) {
        // Remove se ja estiver em outro slot
        Object.keys(state.matches).forEach(k => {
          if (state.matches[k] === state.selectedItem) delete state.matches[k];
        });
        state.matches[orig.id] = state.selectedItem;
        state.selectedItem = null;
        helpers.playSound('snap');
        rebuildMatchUI();
        onInteract(Object.assign({}, state));
      } else if (matchedCardId) {
        delete state.matches[orig.id];
        helpers.playSound('release');
        rebuildMatchUI();
        onInteract(Object.assign({}, state));
      }
    });

    row.appendChild(slot);
    slotsGrid.appendChild(row);
  });

  board.appendChild(slotsGrid);
}

rebuildMatchUI();
},
      validate: function(state) {
const m = (state && state.matches) || {};
if (!m['pair-1-origem'] || !m['pair-2-origem'] || !m['pair-3-origem']) {
  return {
    isCorrect: false,
    title: 'Complete todas as conexões',
    message: 'Conecte cada uma das três situações da mesa à sua atitude correspondente.'
  };
}

const isCorrect =
  m['pair-1-origem'] === 'pair-1-destino' &&
  m['pair-2-origem'] === 'pair-2-destino' &&
  m['pair-3-origem'] === 'pair-3-destino';

if (isCorrect) {
  return {
    isCorrect: true,
    title: 'Domínio absoluto',
    message: 'Você desvendou o maior segredo da divisão na chave: o zero nunca é um erro de percurso, é apenas a forma honesta de anotar que naquela rodada ninguém levou uma peça inteira antes da próxima troca.'
  };
}

if (m['pair-1-origem'] === 'pair-2-destino' || m['pair-2-origem'] === 'pair-1-destino') {
  return {
    isCorrect: false,
    title: 'A ordem dos fatos',
    message: 'Primeiro nós registramos o que cada um ganhou nesta rodada (zero). Só depois pegamos o que sobrou na mesa para desmanchar na casa seguinte.'
  };
}

return {
  isCorrect: false,
  title: 'Analise a causa e efeito',
  message: 'Conecte o que acontece na mesa com a ação correspondente no papel.'
};
}
    }
  ]
};
