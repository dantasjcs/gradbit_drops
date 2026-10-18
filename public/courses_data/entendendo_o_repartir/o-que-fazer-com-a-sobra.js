/**
 * Módulo de Lição Interativa: O que Fazer com a Sobra
 * Curso: entendendo-o-repartir
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "entendendo-o-repartir",
  lessonId: "o-que-fazer-com-a-sobra",
  title: "O que Fazer com a Sobra",
  description: "Investigue situações em que a distribuição empaca antes de esvaziar a mesa.",
  steps: [
    {
      stepId: "step-1-quando-a-mesa-nao-esvazia",
      stepType: "svg_interactive",
      title: "A última ficha na mesa",
      pedagogicalIntent: "Perceber visual e tatilmente que distribuir itens iguais pode deixar fichas na mesa que não podem ser entregues sem quebrar a igualdade.",
      hook: "Nem toda partilha consegue esvaziar a mesa mantendo todo mundo com a mesma quantidade.",
      instruction: "Distribua as fichas da mesa entre os 3 pratos, garantindo que nenhum prato fique com mais fichas do que os outros.",
      fillBlankTarget: "",
      initialState: {"tokenTargets": ["table", "table", "table", "table", "table", "table", "table"]},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

// Bancada superior (Mesa)
const tableShadow = document.createElementNS(svgNS, 'rect');
tableShadow.setAttribute('x', '16');
tableShadow.setAttribute('y', '16');
tableShadow.setAttribute('width', '348');
tableShadow.setAttribute('height', '80');
tableShadow.setAttribute('rx', '16');
tableShadow.setAttribute('fill', '#cbd5e1');
svg.appendChild(tableShadow);

const tableBg = document.createElementNS(svgNS, 'rect');
tableBg.setAttribute('x', '16');
tableBg.setAttribute('y', '12');
tableBg.setAttribute('width', '348');
tableBg.setAttribute('height', '80');
tableBg.setAttribute('rx', '16');
tableBg.setAttribute('fill', '#f8fafc');
tableBg.setAttribute('stroke', '#94a3b8');
tableBg.setAttribute('stroke-width', '2');
svg.appendChild(tableBg);

const tableLabel = document.createElementNS(svgNS, 'text');
tableLabel.setAttribute('x', '190');
tableLabel.setAttribute('y', '30');
tableLabel.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
tableLabel.setAttribute('font-size', '14');
tableLabel.setAttribute('font-weight', '700');
tableLabel.setAttribute('fill', '#64748b');
tableLabel.setAttribute('text-anchor', 'middle');
tableLabel.textContent = 'MESA';
svg.appendChild(tableLabel);

// 3 Pratos na parte inferior
const plates = [
  { id: 'plate1', cx: 75, cy: 185 },
  { id: 'plate2', cx: 190, cy: 185 },
  { id: 'plate3', cx: 305, cy: 185 }
];

const plateCounters = {};

plates.forEach((p, idx) => {
  const gPlate = document.createElementNS(svgNS, 'g');
  gPlate.style.cursor = 'pointer';

  const shadow = document.createElementNS(svgNS, 'circle');
  shadow.setAttribute('cx', p.cx);
  shadow.setAttribute('cy', p.cy + 4);
  shadow.setAttribute('r', '46');
  shadow.setAttribute('fill', '#cbd5e1');
  gPlate.appendChild(shadow);

  const outer = document.createElementNS(svgNS, 'circle');
  outer.setAttribute('cx', p.cx);
  outer.setAttribute('cy', p.cy);
  outer.setAttribute('r', '46');
  outer.setAttribute('fill', '#f1f5f9');
  outer.setAttribute('stroke', '#94a3b8');
  outer.setAttribute('stroke-width', '2.5');
  gPlate.appendChild(outer);

  const inner = document.createElementNS(svgNS, 'circle');
  inner.setAttribute('cx', p.cx);
  inner.setAttribute('cy', p.cy);
  inner.setAttribute('r', '34');
  inner.setAttribute('fill', '#e2e8f0');
  inner.setAttribute('stroke', '#cbd5e1');
  inner.setAttribute('stroke-width', '1.5');
  inner.setAttribute('stroke-dasharray', '4,4');
  gPlate.appendChild(inner);

  const countTxt = document.createElementNS(svgNS, 'text');
  countTxt.setAttribute('x', p.cx);
  countTxt.setAttribute('y', '246');
  countTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  countTxt.setAttribute('font-size', '18');
  countTxt.setAttribute('font-weight', '700');
  countTxt.setAttribute('fill', '#1e293b');
  countTxt.setAttribute('text-anchor', 'middle');
  countTxt.textContent = '0';
  gPlate.appendChild(countTxt);
  plateCounters[p.id] = countTxt;

  svg.appendChild(gPlate);
});

const tableSlots = [
  { x: 52, y: 62 },
  { x: 98, y: 62 },
  { x: 144, y: 62 },
  { x: 190, y: 62 },
  { x: 236, y: 62 },
  { x: 282, y: 62 },
  { x: 328, y: 62 }
];

const plateOffsets = [
  [{ dx: 0, dy: 0 }],
  [{ dx: -16, dy: 0 }, { dx: 16, dy: 0 }],
  [{ dx: 0, dy: -15 }, { dx: -16, dy: 12 }, { dx: 16, dy: 12 }],
  [{ dx: -14, dy: -14 }, { dx: 14, dy: -14 }, { dx: -14, dy: 14 }, { dx: 14, dy: 14 }]
];

const tokenNodes = [];

for (let i = 0; i < 7; i++) {
  const g = document.createElementNS(svgNS, 'g');
  g.style.cursor = 'grab';
  g.style.touchAction = 'none';

  const touchCircle = document.createElementNS(svgNS, 'circle');
  touchCircle.setAttribute('r', '26');
  touchCircle.setAttribute('fill', 'transparent');
  g.appendChild(touchCircle);

  const halo = document.createElementNS(svgNS, 'circle');
  halo.setAttribute('r', '18');
  halo.setAttribute('fill', '#2563eb');
  halo.setAttribute('opacity', '0.18');
  g.appendChild(halo);

  const shadow = document.createElementNS(svgNS, 'circle');
  shadow.setAttribute('cy', '2.5');
  shadow.setAttribute('r', '14');
  shadow.setAttribute('fill', '#1e40af');
  g.appendChild(shadow);

  const circle = document.createElementNS(svgNS, 'circle');
  circle.setAttribute('r', '14');
  circle.setAttribute('fill', '#2563eb');
  circle.setAttribute('stroke', '#ffffff');
  circle.setAttribute('stroke-width', '2.5');
  g.appendChild(circle);

  svg.appendChild(g);
  tokenNodes.push({ g, idx: i });
}

function updatePositions(skipIdx) {
  const targets = (state.tokenTargets || ['table', 'table', 'table', 'table', 'table', 'table', 'table']).slice();
  const groups = { table: [], plate1: [], plate2: [], plate3: [] };
  targets.forEach((t, idx) => {
    if (groups[t]) groups[t].push(idx);
    else groups.table.push(idx);
  });

  plates.forEach(p => {
    const list = groups[p.id];
    plateCounters[p.id].textContent = String(list.length);
    const layout = plateOffsets[Math.min(list.length, 4) - 1] || [{ dx: 0, dy: 0 }];
    list.forEach((tIdx, posIdx) => {
      if (tIdx === skipIdx) return;
      const off = layout[posIdx] || { dx: 0, dy: 0 };
      const x = p.cx + off.dx;
      const y = p.cy + off.dy;
      tokenNodes[tIdx].g.setAttribute('transform', 'translate(' + x + ',' + y + ')');
    });
  });

  groups.table.forEach((tIdx) => {
    if (tIdx === skipIdx) return;
    const slot = tableSlots[tIdx];
    tokenNodes[tIdx].g.setAttribute('transform', 'translate(' + slot.x + ',' + slot.y + ')');
  });
}

function getSVGCoords(e) {
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  return pt.matrixTransform(svg.getScreenCTM().inverse());
}

tokenNodes.forEach(item => {
  let isDragging = false;
  let startX = 0;
  let startY = 0;

  item.g.addEventListener('pointerdown', (e) => {
    isDragging = true;
    item.g.setPointerCapture(e.pointerId);
    item.g.style.cursor = 'grabbing';
    svg.appendChild(item.g);
    const p = getSVGCoords(e);
    startX = p.x;
    startY = p.y;
    item.g.setAttribute('transform', 'translate(' + p.x + ',' + p.y + ')');
    helpers.playSound('grab');
  });

  item.g.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const p = getSVGCoords(e);
    const clampedX = Math.max(24, Math.min(356, p.x));
    const clampedY = Math.max(24, Math.min(236, p.y));
    item.g.setAttribute('transform', 'translate(' + clampedX + ',' + clampedY + ')');
  });

  item.g.addEventListener('pointerup', (e) => {
    if (!isDragging) return;
    isDragging = false;
    item.g.style.cursor = 'grab';
    const p = getSVGCoords(e);
    const movedDist = Math.hypot(p.x - startX, p.y - startY);
    const currentTargets = (state.tokenTargets || ['table', 'table', 'table', 'table', 'table', 'table', 'table']).slice();

    let chosenTarget = 'table';

    if (movedDist < 10) {
      // Tap-to-cycle
      const curr = currentTargets[item.idx];
      if (curr === 'table') {
        const counts = { plate1: 0, plate2: 0, plate3: 0 };
        currentTargets.forEach(t => { if (counts[t] !== undefined) counts[t]++; });
        if (counts.plate1 <= counts.plate2 && counts.plate1 <= counts.plate3 && counts.plate1 < 3) chosenTarget = 'plate1';
        else if (counts.plate2 <= counts.plate3 && counts.plate2 < 3) chosenTarget = 'plate2';
        else if (counts.plate3 < 3) chosenTarget = 'plate3';
        else chosenTarget = 'table';
      } else {
        chosenTarget = 'table';
      }
    } else {
      for (let i = 0; i < plates.length; i++) {
        const pl = plates[i];
        const dist = Math.hypot(p.x - pl.cx, p.y - pl.cy);
        if (dist <= 58) {
          const countInPlate = currentTargets.filter((t, idx) => t === pl.id && idx !== item.idx).length;
          if (countInPlate < 3) {
            chosenTarget = pl.id;
          }
          break;
        }
      }
    }

    currentTargets[item.idx] = chosenTarget;
    state.tokenTargets = currentTargets;
    helpers.playSound(chosenTarget === 'table' ? 'release' : 'snap');
    updatePositions(null);
    onInteract(Object.assign({}, state));
  });
});

updatePositions(null);
containerEl.appendChild(svg);
},
      validate: function(state) {
const targets = (state && state.tokenTargets) || ['table', 'table', 'table', 'table', 'table', 'table', 'table'];
const counts = { table: 0, plate1: 0, plate2: 0, plate3: 0 };
targets.forEach(t => {
  if (counts[t] !== undefined) counts[t]++;
});

if (counts.plate1 === 2 && counts.plate2 === 2 && counts.plate3 === 2 && counts.table === 1) {
  return {
    isCorrect: true,
    title: 'Distribuição em equilíbrio',
    message: 'Cada prato recebeu exatamente 2 fichas. Restou 1 ficha na mesa porque não havia fichas suficientes para entregar mais uma a cada um dos 3 pratos.'
  };
}

if (counts.plate1 !== counts.plate2 || counts.plate2 !== counts.plate3) {
  return {
    isCorrect: false,
    title: 'Observe os pratos',
    message: 'Um dos pratos acabou ficando com mais fichas do que os demais. Para que a partilha seja justa, todos precisam receber rigorosamente a mesma quantidade.'
  };
}

if (counts.plate1 === 1 && counts.plate2 === 1 && counts.plate3 === 1) {
  return {
    isCorrect: false,
    title: 'Ainda há fichas suficientes',
    message: 'Você ainda tem fichas na mesa suficientes para dar mais uma volta completa pelos 3 pratos mantendo a igualdade.'
  };
}

return {
  isCorrect: false,
  title: 'Mantenha as quantidades iguais',
  message: 'Distribua o máximo de fichas que conseguir, mas assegure que os 3 pratos tenham rigorosamente o mesmo número de fichas.'
};
}
    },
    {
      stepId: "step-2-o-dilema-da-igualdade",
      stepType: "multiple_choice",
      title: "Por que a partilha parou?",
      pedagogicalIntent: "Compreender o conceito de sobra como um impasse lógico gerado pela regra de manter grupos de tamanhos iguais.",
      hook: "A última ficha ficou parada no centro da mesa.",
      instruction: "Qual é a razão de não podermos entregar essa ficha restante a nenhum dos pratos?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.style.width = '100%';
svg.style.height = 'auto';

// Bancada superior com a última ficha
const tableShadow = document.createElementNS(svgNS, 'rect');
tableShadow.setAttribute('x', '90');
tableShadow.setAttribute('y', '14');
tableShadow.setAttribute('width', '200');
tableShadow.setAttribute('height', '68');
tableShadow.setAttribute('rx', '16');
tableShadow.setAttribute('fill', '#cbd5e1');
svg.appendChild(tableShadow);

const tableRect = document.createElementNS(svgNS, 'rect');
tableRect.setAttribute('x', '90');
tableRect.setAttribute('y', '10');
tableRect.setAttribute('width', '200');
tableRect.setAttribute('height', '68');
tableRect.setAttribute('rx', '16');
tableRect.setAttribute('fill', '#f8fafc');
tableRect.setAttribute('stroke', '#94a3b8');
tableRect.setAttribute('stroke-width', '2');
svg.appendChild(tableRect);

const dashedRing = document.createElementNS(svgNS, 'circle');
dashedRing.setAttribute('cx', '175');
dashedRing.setAttribute('cy', '44');
dashedRing.setAttribute('r', '22');
dashedRing.setAttribute('fill', 'none');
dashedRing.setAttribute('stroke', '#94a3b8');
dashedRing.setAttribute('stroke-width', '1.5');
dashedRing.setAttribute('stroke-dasharray', '4,4');
svg.appendChild(dashedRing);

const loneShadow = document.createElementNS(svgNS, 'circle');
loneShadow.setAttribute('cx', '175');
loneShadow.setAttribute('cy', '46.5');
loneShadow.setAttribute('r', '14');
loneShadow.setAttribute('fill', '#1e40af');
svg.appendChild(loneShadow);

const loneToken = document.createElementNS(svgNS, 'circle');
loneToken.setAttribute('cx', '175');
loneToken.setAttribute('cy', '44');
loneToken.setAttribute('r', '14');
loneToken.setAttribute('fill', '#2563eb');
loneToken.setAttribute('stroke', '#ffffff');
loneToken.setAttribute('stroke-width', '2.5');
svg.appendChild(loneToken);

const qMark = document.createElementNS(svgNS, 'text');
qMark.setAttribute('x', '215');
qMark.setAttribute('y', '45');
qMark.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
qMark.setAttribute('font-size', '22');
qMark.setAttribute('font-weight', '700');
qMark.setAttribute('fill', '#475569');
qMark.setAttribute('text-anchor', 'middle');
qMark.setAttribute('dominant-baseline', 'central');
qMark.textContent = '?';
svg.appendChild(qMark);

// 3 pratos alinhados com 2 fichas cada
const plateCoords = [75, 190, 305];
plateCoords.forEach(cx => {
  const cy = 152;
  const pShadow = document.createElementNS(svgNS, 'circle');
  pShadow.setAttribute('cx', cx);
  pShadow.setAttribute('cy', cy + 4);
  pShadow.setAttribute('r', '42');
  pShadow.setAttribute('fill', '#cbd5e1');
  svg.appendChild(pShadow);

  const pOuter = document.createElementNS(svgNS, 'circle');
  pOuter.setAttribute('cx', cx);
  pOuter.setAttribute('cy', cy);
  pOuter.setAttribute('r', '42');
  pOuter.setAttribute('fill', '#f1f5f9');
  pOuter.setAttribute('stroke', '#94a3b8');
  pOuter.setAttribute('stroke-width', '2.5');
  svg.appendChild(pOuter);

  const pInner = document.createElementNS(svgNS, 'circle');
  pInner.setAttribute('cx', cx);
  pInner.setAttribute('cy', cy);
  pInner.setAttribute('r', '30');
  pInner.setAttribute('fill', '#e2e8f0');
  svg.appendChild(pInner);

  [-14, 14].forEach(dx => {
    const tSh = document.createElementNS(svgNS, 'circle');
    tSh.setAttribute('cx', cx + dx);
    tSh.setAttribute('cy', cy + 2.5);
    tSh.setAttribute('r', '12');
    tSh.setAttribute('fill', '#1e40af');
    svg.appendChild(tSh);

    const tCirc = document.createElementNS(svgNS, 'circle');
    tCirc.setAttribute('cx', cx + dx);
    tCirc.setAttribute('cy', cy);
    tCirc.setAttribute('r', '12');
    tCirc.setAttribute('fill', '#2563eb');
    tCirc.setAttribute('stroke', '#ffffff');
    tCirc.setAttribute('stroke-width', '2');
    svg.appendChild(tCirc);
  });
});

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Porque os pratos já estavam cheios e não cabem mais fichas fisicamente.' },
  { id: 'opt-2', text: 'Porque entregar essa ficha para qualquer prato faria com que ele ficasse com mais itens que os outros.' },
  { id: 'opt-3', text: 'Porque em qualquer divisão uma ficha sempre precisa sobrar por regra.' },
  { id: 'opt-4', text: 'Porque deveríamos retirar fichas dos pratos para colocá-las todas de volta na mesa.' }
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

if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: true,
    title: 'O princípio da igualdade',
    message: 'Se déssemos a ficha a um prato, ele ficaria com 3 enquanto os outros teriam apenas 2. Para manter todos rigorosamente iguais, essa ficha precisa esperar.'
  };
}

if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Pense na regra da divisão',
    message: 'Os pratos têm espaço de sobra. O impedimento não é físico, mas sim a regra de que ninguém pode receber mais do que os colegas.'
  };
}

if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Pense em outros números',
    message: 'Se tivéssemos 6 fichas para 3 pratos, sobraria alguma? Nem toda divisão precisa ter sobra.'
  };
}

return {
  isCorrect: false,
  title: 'Considere o equilíbrio dos grupos',
  message: 'O que aconteceria com a comparação entre os pratos se você colocasse a última ficha em um deles?'
};
}
    },
    {
      stepId: "step-3-testando-outro-cenario",
      stepType: "svg_interactive",
      title: "Partilha com quatro cofres",
      pedagogicalIntent: "Generalizar a nocao de sobra ao lidar com um número maior de itens e recipientes, identificando a sobra final de forma autonoma.",
      hook: "Nem sempre a sobra é de apenas um item. Às vezes empacam várias fichas de uma vez.",
      instruction: "Distribua as 11 moedas da mesa entre os 4 cofres de forma igual. Deixe na mesa apenas as moedas que não puderem ser repartidas igualmente.",
      fillBlankTarget: "",
      initialState: {"coinTargets": ["table", "table", "table", "table", "table", "table", "table", "table", "table", "table", "table"]},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

// Bancada superior
const tableShadow = document.createElementNS(svgNS, 'rect');
tableShadow.setAttribute('x', '12');
tableShadow.setAttribute('y', '14');
tableShadow.setAttribute('width', '356');
tableShadow.setAttribute('height', '96');
tableShadow.setAttribute('rx', '16');
tableShadow.setAttribute('fill', '#cbd5e1');
svg.appendChild(tableShadow);

const tableBg = document.createElementNS(svgNS, 'rect');
tableBg.setAttribute('x', '12');
tableBg.setAttribute('y', '10');
tableBg.setAttribute('width', '356');
tableBg.setAttribute('height', '96');
tableBg.setAttribute('rx', '16');
tableBg.setAttribute('fill', '#f8fafc');
tableBg.setAttribute('stroke', '#94a3b8');
tableBg.setAttribute('stroke-width', '2');
svg.appendChild(tableBg);

// 4 Cofres na parte inferior
const boxes = [
  { id: 'box1', x: 16, cx: 52, y: 136 },
  { id: 'box2', x: 106, cx: 142, y: 136 },
  { id: 'box3', x: 196, cx: 232, y: 136 },
  { id: 'box4', x: 286, cx: 322, y: 136 }
];

const boxCounters = {};

boxes.forEach(b => {
  const gBox = document.createElementNS(svgNS, 'g');

  const shadow = document.createElementNS(svgNS, 'rect');
  shadow.setAttribute('x', b.x);
  shadow.setAttribute('y', b.y + 5);
  shadow.setAttribute('width', '72');
  shadow.setAttribute('height', '90');
  shadow.setAttribute('rx', '12');
  shadow.setAttribute('fill', '#0f172a');
  gBox.appendChild(shadow);

  const body = document.createElementNS(svgNS, 'rect');
  body.setAttribute('x', b.x);
  body.setAttribute('y', b.y);
  body.setAttribute('width', '72');
  body.setAttribute('height', '90');
  body.setAttribute('rx', '12');
  body.setAttribute('fill', '#1e293b');
  body.setAttribute('stroke', '#475569');
  body.setAttribute('stroke-width', '2');
  gBox.appendChild(body);

  const slot = document.createElementNS(svgNS, 'rect');
  slot.setAttribute('x', b.cx - 16);
  slot.setAttribute('y', b.y + 8);
  slot.setAttribute('width', '32');
  slot.setAttribute('height', '5');
  slot.setAttribute('rx', '2.5');
  slot.setAttribute('fill', '#0f172a');
  gBox.appendChild(slot);

  const panel = document.createElementNS(svgNS, 'rect');
  panel.setAttribute('x', b.x + 8);
  panel.setAttribute('y', b.y + 18);
  panel.setAttribute('width', '56');
  panel.setAttribute('height', '64');
  panel.setAttribute('rx', '8');
  panel.setAttribute('fill', '#334155');
  gBox.appendChild(panel);

  const countTxt = document.createElementNS(svgNS, 'text');
  countTxt.setAttribute('x', b.cx);
  countTxt.setAttribute('y', '248');
  countTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  countTxt.setAttribute('font-size', '18');
  countTxt.setAttribute('font-weight', '700');
  countTxt.setAttribute('fill', '#1e293b');
  countTxt.setAttribute('text-anchor', 'middle');
  countTxt.textContent = '0';
  gBox.appendChild(countTxt);
  boxCounters[b.id] = countTxt;

  svg.appendChild(gBox);
});

const tableSlots = [
  { x: 46, y: 38 },
  { x: 104, y: 38 },
  { x: 162, y: 38 },
  { x: 220, y: 38 },
  { x: 278, y: 38 },
  { x: 334, y: 38 },
  { x: 75, y: 78 },
  { x: 133, y: 78 },
  { x: 191, y: 78 },
  { x: 249, y: 78 },
  { x: 307, y: 78 }
];

const boxOffsets = [
  [{ dx: 0, dy: 50 }],
  [{ dx: -13, dy: 50 }, { dx: 13, dy: 50 }],
  [{ dx: 0, dy: 35 }, { dx: -13, dy: 62 }, { dx: 13, dy: 62 }]
];

const coinNodes = [];
for (let i = 0; i < 11; i++) {
  const g = document.createElementNS(svgNS, 'g');
  g.style.cursor = 'grab';
  g.style.touchAction = 'none';

  const touchArea = document.createElementNS(svgNS, 'circle');
  touchArea.setAttribute('r', '24');
  touchArea.setAttribute('fill', 'transparent');
  g.appendChild(touchArea);

  const shadow = document.createElementNS(svgNS, 'circle');
  shadow.setAttribute('cy', '2.5');
  shadow.setAttribute('r', '12');
  shadow.setAttribute('fill', '#b45309');
  g.appendChild(shadow);

  const coin = document.createElementNS(svgNS, 'circle');
  coin.setAttribute('r', '12');
  coin.setAttribute('fill', '#f59e0b');
  coin.setAttribute('stroke', '#fef3c7');
  coin.setAttribute('stroke-width', '2');
  g.appendChild(coin);

  svg.appendChild(g);
  coinNodes.push({ g, idx: i });
}

function updatePositions(skipIdx) {
  const targets = (state.coinTargets || Array(11).fill('table')).slice();
  const groups = { table: [], box1: [], box2: [], box3: [], box4: [] };
  targets.forEach((t, idx) => {
    if (groups[t]) groups[t].push(idx);
    else groups.table.push(idx);
  });

  boxes.forEach(b => {
    const list = groups[b.id];
    boxCounters[b.id].textContent = String(list.length);
    const layout = boxOffsets[Math.min(list.length, 3) - 1] || [{ dx: 0, dy: 50 }];
    list.forEach((cIdx, posIdx) => {
      if (cIdx === skipIdx) return;
      const off = layout[posIdx] || { dx: 0, dy: 50 };
      const x = b.cx + off.dx;
      const y = b.y + off.dy;
      coinNodes[cIdx].g.setAttribute('transform', 'translate(' + x + ',' + y + ')');
    });
  });

  groups.table.forEach(cIdx => {
    if (cIdx === skipIdx) return;
    const slot = tableSlots[cIdx];
    coinNodes[cIdx].g.setAttribute('transform', 'translate(' + slot.x + ',' + slot.y + ')');
  });
}

function getSVGCoords(e) {
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  return pt.matrixTransform(svg.getScreenCTM().inverse());
}

coinNodes.forEach(item => {
  let isDragging = false;
  let startX = 0;
  let startY = 0;

  item.g.addEventListener('pointerdown', (e) => {
    isDragging = true;
    item.g.setPointerCapture(e.pointerId);
    item.g.style.cursor = 'grabbing';
    svg.appendChild(item.g);
    const p = getSVGCoords(e);
    startX = p.x;
    startY = p.y;
    item.g.setAttribute('transform', 'translate(' + p.x + ',' + p.y + ')');
    helpers.playSound('grab');
  });

  item.g.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const p = getSVGCoords(e);
    const clampedX = Math.max(20, Math.min(360, p.x));
    const clampedY = Math.max(20, Math.min(240, p.y));
    item.g.setAttribute('transform', 'translate(' + clampedX + ',' + clampedY + ')');
  });

  item.g.addEventListener('pointerup', (e) => {
    if (!isDragging) return;
    isDragging = false;
    item.g.style.cursor = 'grab';
    const p = getSVGCoords(e);
    const movedDist = Math.hypot(p.x - startX, p.y - startY);
    const currentTargets = (state.coinTargets || Array(11).fill('table')).slice();

    let chosenTarget = 'table';

    if (movedDist < 10) {
      const curr = currentTargets[item.idx];
      if (curr === 'table') {
        const counts = { box1: 0, box2: 0, box3: 0, box4: 0 };
        currentTargets.forEach(t => { if (counts[t] !== undefined) counts[t]++; });
        const minCount = Math.min(counts.box1, counts.box2, counts.box3, counts.box4);
        if (minCount < 3) {
          for (let k = 0; k < boxes.length; k++) {
            const bId = boxes[k].id;
            if (counts[bId] === minCount) {
              chosenTarget = bId;
              break;
            }
          }
        }
      } else {
        chosenTarget = 'table';
      }
    } else {
      for (let i = 0; i < boxes.length; i++) {
        const b = boxes[i];
        if (p.x >= b.x - 10 && p.x <= b.x + 82 && p.y >= b.y - 10 && p.y <= b.y + 100) {
          const countInBox = currentTargets.filter((t, idx) => t === b.id && idx !== item.idx).length;
          if (countInBox < 3) {
            chosenTarget = b.id;
          }
          break;
        }
      }
    }

    currentTargets[item.idx] = chosenTarget;
    state.coinTargets = currentTargets;
    helpers.playSound(chosenTarget === 'table' ? 'release' : 'snap');
    updatePositions(null);
    onInteract(Object.assign({}, state));
  });
});

updatePositions(null);
containerEl.appendChild(svg);
},
      validate: function(state) {
const targets = (state && state.coinTargets) || Array(11).fill('table');
const counts = { table: 0, box1: 0, box2: 0, box3: 0, box4: 0 };
targets.forEach(t => {
  if (counts[t] !== undefined) counts[t]++;
});

if (counts.box1 === 2 && counts.box2 === 2 && counts.box3 === 2 && counts.box4 === 2 && counts.table === 3) {
  return {
    isCorrect: true,
    title: 'Três moedas sem destino',
    message: 'Cada cofre recebeu 2 moedas, somando 8 moedas distribuídas. Restaram 3 moedas na mesa, quantidade insuficiente para dar mais uma moeda a cada um dos 4 cofres.'
  };
}

const allEqual = (counts.box1 === counts.box2 && counts.box2 === counts.box3 && counts.box3 === counts.box4);
if (!allEqual) {
  return {
    isCorrect: false,
    title: 'Confira a igualdade',
    message: 'Observe o total em cada cofre. Alguns ficaram com mais moedas do que outros. A partilha deve garantir a mesma quantidade para todos.'
  };
}

if (counts.box1 === 1 && allEqual) {
  return {
    isCorrect: false,
    title: 'Ainda há moedas para mais uma rodada',
    message: 'Com 7 moedas restantes na mesa e apenas 4 cofres, é possível dar mais uma moeda para cada cofre mantendo o equilíbrio.'
  };
}

return {
  isCorrect: false,
  title: 'Busque o maior número igual',
  message: 'Entregue o maior número possível de moedas a cada cofre, desde que todos terminem com a mesma quantia.'
};
}
    },
    {
      stepId: "step-4-o-que-define-a-sobra",
      stepType: "conceptual_screen",
      title: "A regra do que sobra",
      pedagogicalIntent: "Formalizar conceitualmente que a sobra e sempre uma quantidade estritamente menor do que a quantidade de grupos participantes da partilha.",
      hook: "A sobra nunca consegue completar mais uma rodada inteira entre os participantes.",
      instruction: "Observe como os itens que ficam na mesa são sempre em menor número do que a quantidade de grupos que recebem.",
      fillBlankTarget: "",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';

// Lado esquerdo: Mesa com 3 fichas (Sobra)
const leftCardShadow = document.createElementNS(svgNS, 'rect');
leftCardShadow.setAttribute('x', '16');
leftCardShadow.setAttribute('y', '36');
leftCardShadow.setAttribute('width', '142');
leftCardShadow.setAttribute('height', '188');
leftCardShadow.setAttribute('rx', '20');
leftCardShadow.setAttribute('fill', '#cbd5e1');
svg.appendChild(leftCardShadow);

const leftCard = document.createElementNS(svgNS, 'rect');
leftCard.setAttribute('x', '16');
leftCard.setAttribute('y', '30');
leftCard.setAttribute('width', '142');
leftCard.setAttribute('height', '188');
leftCard.setAttribute('rx', '20');
leftCard.setAttribute('fill', '#f8fafc');
leftCard.setAttribute('stroke', '#94a3b8');
leftCard.setAttribute('stroke-width', '2');
svg.appendChild(leftCard);

const leftNum = document.createElementNS(svgNS, 'text');
leftNum.setAttribute('x', '87');
leftNum.setAttribute('y', '72');
leftNum.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
leftNum.setAttribute('font-size', '32');
leftNum.setAttribute('font-weight', '700');
leftNum.setAttribute('fill', '#f59e0b');
leftNum.setAttribute('text-anchor', 'middle');
leftNum.textContent = '3';
svg.appendChild(leftNum);

const leftSub = document.createElementNS(svgNS, 'text');
leftSub.setAttribute('x', '87');
leftSub.setAttribute('y', '98');
leftSub.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
leftSub.setAttribute('font-size', '16');
leftSub.setAttribute('font-weight', '700');
leftSub.setAttribute('fill', '#475569');
leftSub.setAttribute('text-anchor', 'middle');
leftSub.textContent = 'Sobra';
svg.appendChild(leftSub);

// 3 Moedas ilustradas
const coinPositions = [
  { cx: 62, cy: 145 },
  { cx: 112, cy: 145 },
  { cx: 87, cy: 182 }
];
coinPositions.forEach(pos => {
  const cSh = document.createElementNS(svgNS, 'circle');
  cSh.setAttribute('cx', pos.cx);
  cSh.setAttribute('cy', pos.cy + 3);
  cSh.setAttribute('r', '14');
  cSh.setAttribute('fill', '#b45309');
  svg.appendChild(cSh);

  const cTop = document.createElementNS(svgNS, 'circle');
  cTop.setAttribute('cx', pos.cx);
  cTop.setAttribute('cy', pos.cy);
  cTop.setAttribute('r', '14');
  cTop.setAttribute('fill', '#f59e0b');
  cTop.setAttribute('stroke', '#fef3c7');
  cTop.setAttribute('stroke-width', '2');
  svg.appendChild(cTop);
});

// Centro: Sinal comparativo <
const midCircle = document.createElementNS(svgNS, 'circle');
midCircle.setAttribute('cx', '190');
midCircle.setAttribute('cy', '124');
midCircle.setAttribute('r', '22');
midCircle.setAttribute('fill', '#eff6ff');
midCircle.setAttribute('stroke', '#2563eb');
midCircle.setAttribute('stroke-width', '2.5');
svg.appendChild(midCircle);

const midSign = document.createElementNS(svgNS, 'text');
midSign.setAttribute('x', '190');
midSign.setAttribute('y', '123');
midSign.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
midSign.setAttribute('font-size', '26');
midSign.setAttribute('font-weight', '700');
midSign.setAttribute('fill', '#2563eb');
midSign.setAttribute('text-anchor', 'middle');
midSign.setAttribute('dominant-baseline', 'central');
midSign.textContent = '<';
svg.appendChild(midSign);

// Lado direito: 4 Cofres (Grupos)
const rightCardShadow = document.createElementNS(svgNS, 'rect');
rightCardShadow.setAttribute('x', '222');
rightCardShadow.setAttribute('y', '36');
rightCardShadow.setAttribute('width', '142');
rightCardShadow.setAttribute('height', '188');
rightCardShadow.setAttribute('rx', '20');
rightCardShadow.setAttribute('fill', '#0f172a');
svg.appendChild(rightCardShadow);

const rightCard = document.createElementNS(svgNS, 'rect');
rightCard.setAttribute('x', '222');
rightCard.setAttribute('y', '30');
rightCard.setAttribute('width', '142');
rightCard.setAttribute('height', '188');
rightCard.setAttribute('rx', '20');
rightCard.setAttribute('fill', '#1e293b');
rightCard.setAttribute('stroke', '#334155');
rightCard.setAttribute('stroke-width', '2');
svg.appendChild(rightCard);

const rightNum = document.createElementNS(svgNS, 'text');
rightNum.setAttribute('x', '293');
rightNum.setAttribute('y', '72');
rightNum.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
rightNum.setAttribute('font-size', '32');
rightNum.setAttribute('font-weight', '700');
rightNum.setAttribute('fill', '#93c5fd');
rightNum.setAttribute('text-anchor', 'middle');
rightNum.textContent = '4';
svg.appendChild(rightNum);

const rightSub = document.createElementNS(svgNS, 'text');
rightSub.setAttribute('x', '293');
rightSub.setAttribute('y', '98');
rightSub.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
rightSub.setAttribute('font-size', '16');
rightSub.setAttribute('font-weight', '700');
rightSub.setAttribute('fill', '#cbd5e1');
rightSub.setAttribute('text-anchor', 'middle');
rightSub.textContent = 'Grupos';
svg.appendChild(rightSub);

const miniBoxes = [
  { x: 248, y: 120 },
  { x: 302, y: 120 },
  { x: 248, y: 164 },
  { x: 302, y: 164 }
];
miniBoxes.forEach(mb => {
  const r = document.createElementNS(svgNS, 'rect');
  r.setAttribute('x', mb.x);
  r.setAttribute('y', mb.y);
  r.setAttribute('width', '36');
  r.setAttribute('height', '32');
  r.setAttribute('rx', '6');
  r.setAttribute('fill', '#334155');
  r.setAttribute('stroke', '#94a3b8');
  r.setAttribute('stroke-width', '1.5');
  svg.appendChild(r);

  const dot1 = document.createElementNS(svgNS, 'circle');
  dot1.setAttribute('cx', mb.x + 12);
  dot1.setAttribute('cy', mb.y + 16);
  dot1.setAttribute('r', '4.5');
  dot1.setAttribute('fill', '#2563eb');
  svg.appendChild(dot1);

  const dot2 = document.createElementNS(svgNS, 'circle');
  dot2.setAttribute('cx', mb.x + 24);
  dot2.setAttribute('cy', mb.y + 16);
  dot2.setAttribute('r', '4.5');
  dot2.setAttribute('fill', '#2563eb');
  svg.appendChild(dot2);
});

containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.textContent = 'A quantidade que sobra na mesa é sempre menor do que o número de grupos que recebem a partilha. Se houvesse itens suficientes para todos, faríamos mais uma rodada completa.';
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
      stepId: "step-5-encontrando-o-tamanho-da-sobra",
      stepType: "svg_interactive",
      title: "Ajustando o total na mesa",
      pedagogicalIntent: "Experimentar dinamicamente como o aumento gradual da quantidade total altera ciclicamente o tamanho da sobra.",
      hook: "Quando colocamos mais itens na mesa, a sobra aumenta ou desaparece?",
      instruction: "Use o seletor para ajustar a quantidade de fichas na mesa até encontrar uma partilha entre 3 caixas que deixe exatamente 2 fichas de sobra.",
      fillBlankTarget: "",
      initialState: {"totalItems": 9},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

// Topo: Trilho do seletor no SVG (9 a 13)
const minVal = 9;
const maxVal = 13;
const trackX1 = 65;
const trackX2 = 315;
const trackY = 48;
const stepPx = (trackX2 - trackX1) / (maxVal - minVal);

const topTitle = document.createElementNS(svgNS, 'text');
topTitle.setAttribute('x', '190');
topTitle.setAttribute('y', '18');
topTitle.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
topTitle.setAttribute('font-size', '16');
topTitle.setAttribute('font-weight', '700');
topTitle.setAttribute('fill', '#1e293b');
topTitle.setAttribute('text-anchor', 'middle');
svg.appendChild(topTitle);

const trackLine = document.createElementNS(svgNS, 'line');
trackLine.setAttribute('x1', trackX1);
trackLine.setAttribute('y1', trackY);
trackLine.setAttribute('x2', trackX2);
trackLine.setAttribute('y2', trackY);
trackLine.setAttribute('stroke', '#cbd5e1');
trackLine.setAttribute('stroke-width', '6');
trackLine.setAttribute('stroke-linecap', 'round');
svg.appendChild(trackLine);

for (let v = minVal; v <= maxVal; v++) {
  const tx = trackX1 + (v - minVal) * stepPx;
  const tick = document.createElementNS(svgNS, 'circle');
  tick.setAttribute('cx', tx);
  tick.setAttribute('cy', trackY);
  tick.setAttribute('r', '5');
  tick.setAttribute('fill', '#94a3b8');
  svg.appendChild(tick);

  const lbl = document.createElementNS(svgNS, 'text');
  lbl.setAttribute('x', tx);
  lbl.setAttribute('y', trackY + 28);
  lbl.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  lbl.setAttribute('font-size', '16');
  lbl.setAttribute('font-weight', '700');
  lbl.setAttribute('fill', '#64748b');
  lbl.setAttribute('text-anchor', 'middle');
  lbl.textContent = String(v);
  svg.appendChild(lbl);
}

// Grupos: 3 caixas + 1 área de sobra
const boxSpecs = [
  { x: 14, cx: 52, label: 'Caixa 1' },
  { x: 100, cx: 138, label: 'Caixa 2' },
  { x: 186, cx: 224, label: 'Caixa 3' }
];

const boxTokensGroups = [];
const boxCountTexts = [];

boxSpecs.forEach(b => {
  const rectSh = document.createElementNS(svgNS, 'rect');
  rectSh.setAttribute('x', b.x);
  rectSh.setAttribute('y', '108');
  rectSh.setAttribute('width', '76');
  rectSh.setAttribute('height', '110');
  rectSh.setAttribute('rx', '12');
  rectSh.setAttribute('fill', '#cbd5e1');
  svg.appendChild(rectSh);

  const rect = document.createElementNS(svgNS, 'rect');
  rect.setAttribute('x', b.x);
  rect.setAttribute('y', '104');
  rect.setAttribute('width', '76');
  rect.setAttribute('height', '110');
  rect.setAttribute('rx', '12');
  rect.setAttribute('fill', '#f8fafc');
  rect.setAttribute('stroke', '#94a3b8');
  rect.setAttribute('stroke-width', '2');
  svg.appendChild(rect);

  const gTokens = document.createElementNS(svgNS, 'g');
  svg.appendChild(gTokens);
  boxTokensGroups.push(gTokens);

  const cText = document.createElementNS(svgNS, 'text');
  cText.setAttribute('x', b.cx);
  cText.setAttribute('y', '238');
  cText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  cText.setAttribute('font-size', '18');
  cText.setAttribute('font-weight', '700');
  cText.setAttribute('fill', '#1e293b');
  cText.setAttribute('text-anchor', 'middle');
  svg.appendChild(cText);
  boxCountTexts.push(cText);
});

// Área de Sobra à direita
const remRect = document.createElementNS(svgNS, 'rect');
remRect.setAttribute('x', '280');
remRect.setAttribute('y', '104');
remRect.setAttribute('width', '86');
remRect.setAttribute('height', '110');
remRect.setAttribute('rx', '12');
remRect.setAttribute('fill', '#eff6ff');
remRect.setAttribute('stroke', '#2563eb');
remRect.setAttribute('stroke-width', '2');
remRect.setAttribute('stroke-dasharray', '5,5');
svg.appendChild(remRect);

const remLabel = document.createElementNS(svgNS, 'text');
remLabel.setAttribute('x', '323');
remLabel.setAttribute('y', '124');
remLabel.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
remLabel.setAttribute('font-size', '14');
remLabel.setAttribute('font-weight', '700');
remLabel.setAttribute('fill', '#1e40af');
remLabel.setAttribute('text-anchor', 'middle');
remLabel.textContent = 'SOBRA';
svg.appendChild(remLabel);

const remTokensGroup = document.createElementNS(svgNS, 'g');
svg.appendChild(remTokensGroup);

const remCountText = document.createElementNS(svgNS, 'text');
remCountText.setAttribute('x', '323');
remCountText.setAttribute('y', '238');
remCountText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
remCountText.setAttribute('font-size', '20');
remCountText.setAttribute('font-weight', '700');
remCountText.setAttribute('fill', '#2563eb');
remCountText.setAttribute('text-anchor', 'middle');
svg.appendChild(remCountText);

// Alça arrastável do seletor
const handleGroup = document.createElementNS(svgNS, 'g');
handleGroup.style.cursor = 'grab';
handleGroup.style.touchAction = 'none';

const handleTouch = document.createElementNS(svgNS, 'circle');
handleTouch.setAttribute('r', '28');
handleTouch.setAttribute('fill', 'transparent');
handleGroup.appendChild(handleTouch);

const handleHalo = document.createElementNS(svgNS, 'circle');
handleHalo.setAttribute('r', '22');
handleHalo.setAttribute('fill', '#2563eb');
handleHalo.setAttribute('opacity', '0.18');
handleGroup.appendChild(handleHalo);

const handleCircle = document.createElementNS(svgNS, 'circle');
handleCircle.setAttribute('r', '16');
handleCircle.setAttribute('fill', '#2563eb');
handleCircle.setAttribute('stroke', '#ffffff');
handleCircle.setAttribute('stroke-width', '2.5');
handleGroup.appendChild(handleCircle);

svg.appendChild(handleGroup);

const inBoxCoords = [
  { dx: -16, dy: 140 },
  { dx: 16, dy: 140 },
  { dx: -16, dy: 178 },
  { dx: 16, dy: 178 }
];

const inRemCoords = [
  { x: 307, y: 164 },
  { x: 339, y: 164 }
];

function drawToken(parent, cx, cy) {
  const sh = document.createElementNS(svgNS, 'circle');
  sh.setAttribute('cx', cx);
  sh.setAttribute('cy', cy + 2);
  sh.setAttribute('r', '11');
  sh.setAttribute('fill', '#1e40af');
  parent.appendChild(sh);

  const c = document.createElementNS(svgNS, 'circle');
  c.setAttribute('cx', cx);
  c.setAttribute('cy', cy);
  c.setAttribute('r', '11');
  c.setAttribute('fill', '#2563eb');
  c.setAttribute('stroke', '#ffffff');
  c.setAttribute('stroke-width', '2');
  parent.appendChild(c);
}

function updateDisplay() {
  const total = state.totalItems || 9;
  const perBox = Math.floor(total / 3);
  const rem = total % 3;

  topTitle.textContent = 'Total na mesa: ' + total;
  const hx = trackX1 + (total - minVal) * stepPx;
  handleGroup.setAttribute('transform', 'translate(' + hx + ',' + trackY + ')');

  boxSpecs.forEach((b, idx) => {
    const g = boxTokensGroups[idx];
    g.innerHTML = '';
    for (let k = 0; k < perBox; k++) {
      const pos = inBoxCoords[k];
      drawToken(g, b.cx + pos.dx, pos.dy);
    }
    boxCountTexts[idx].textContent = String(perBox);
  });

  remTokensGroup.innerHTML = '';
  for (let r = 0; r < rem; r++) {
    const pos = inRemCoords[r] || { x: 323, y: 164 };
    drawToken(remTokensGroup, pos.x, pos.y);
  }
  remCountText.textContent = String(rem);
}

function getSVGCoords(e) {
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  return pt.matrixTransform(svg.getScreenCTM().inverse());
}

let dragging = false;

handleGroup.addEventListener('pointerdown', (e) => {
  dragging = true;
  handleGroup.setPointerCapture(e.pointerId);
  handleGroup.style.cursor = 'grabbing';
  helpers.playSound('grab');
});

handleGroup.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const p = getSVGCoords(e);
  const rawVal = minVal + (p.x - trackX1) / stepPx;
  const snapped = Math.max(minVal, Math.min(maxVal, Math.round(rawVal)));
  if (snapped !== state.totalItems) {
    state.totalItems = snapped;
    helpers.playSound('tick');
    updateDisplay();
    onInteract(Object.assign({}, state));
  }
});

handleGroup.addEventListener('pointerup', () => {
  if (!dragging) return;
  dragging = false;
  handleGroup.style.cursor = 'grab';
  helpers.playSound('snap');
});

// Permitir clicar diretamente no trilho para mover
svg.addEventListener('pointerdown', (e) => {
  if (dragging) return;
  const p = getSVGCoords(e);
  if (p.y >= 20 && p.y <= 85) {
    const rawVal = minVal + (p.x - trackX1) / stepPx;
    const snapped = Math.max(minVal, Math.min(maxVal, Math.round(rawVal)));
    if (snapped !== state.totalItems) {
      state.totalItems = snapped;
      helpers.playSound('snap');
      updateDisplay();
      onInteract(Object.assign({}, state));
    }
  }
});

updateDisplay();
containerEl.appendChild(svg);
},
      validate: function(state) {
const total = (state && state.totalItems) || 9;

if (total === 11) {
  return {
    isCorrect: true,
    title: 'Duas fichas de sobra encontradas',
    message: 'Com 11 fichas, cada uma das 3 caixas recebe 3 fichas (totalizando 9) e restam exatamente 2 fichas na mesa. Essa sobra de 2 não é suficiente para entregar mais uma a cada uma das 3 caixas.'
  };
}

if (total === 10 || total === 13) {
  return {
    isCorrect: false,
    title: 'Observe a quantidade que sobrou',
    message: 'Com essa quantidade total, sobra apenas 1 ficha na mesa. Queremos uma situação em que empacam exatamente 2 fichas.'
  };
}

if (total === 9 || total === 12) {
  return {
    isCorrect: false,
    title: 'Distribuição perfeita',
    message: 'Com esse total, todas as fichas cabem perfeitamente nas caixas e nenhuma sobra na mesa. Procure um valor onde restem 2 fichas.'
  };
}

return {
  isCorrect: false,
  title: 'Ajuste o seletor',
  message: 'Mova o seletor e conte quantas fichas aparecem na área de sobra ao lado das caixas.'
};
}
    },
    {
      stepId: "step-6-o-desafio-dos-bombons",
      stepType: "fill_in_the_blank",
      title: "Quantos empacam na mesa?",
      pedagogicalIntent: "Aplicar o modelo mental de voltas completas e sobra para deduzir numericamente o que empaca em uma situação real sem suporte visual direto.",
      hook: "Você tem 14 bombons inteiros para dividir igualmente entre 4 amigos.",
      instruction: "Se cada amigo receber exatamente a mesma quantidade máxima de bombons inteiros, quantos bombons vão sobrar na mesa sem poderem ser entregues?",
      fillBlankTarget: "2",
      initialState: {"input_value": "", "error_count": 0},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 190');
svg.style.width = '100%';
svg.style.height = 'auto';

// Pacote de 14 bombons à esquerda (Estilo Editorial Flat)
const boxShadow = document.createElementNS(svgNS, 'rect');
boxShadow.setAttribute('x', '22');
boxShadow.setAttribute('y', '34');
boxShadow.setAttribute('width', '116');
boxShadow.setAttribute('height', '128');
boxShadow.setAttribute('rx', '18');
boxShadow.setAttribute('fill', '#0f172a');
svg.appendChild(boxShadow);

const boxBody = document.createElementNS(svgNS, 'rect');
boxBody.setAttribute('x', '22');
boxBody.setAttribute('y', '28');
boxBody.setAttribute('width', '116');
boxBody.setAttribute('height', '128');
boxBody.setAttribute('rx', '18');
boxBody.setAttribute('fill', '#1e293b');
svg.appendChild(boxBody);

const ribbon = document.createElementNS(svgNS, 'rect');
ribbon.setAttribute('x', '22');
ribbon.setAttribute('y', '46');
ribbon.setAttribute('width', '116');
ribbon.setAttribute('height', '14');
ribbon.setAttribute('fill', '#f59e0b');
svg.appendChild(ribbon);

const innerPanel = document.createElementNS(svgNS, 'rect');
innerPanel.setAttribute('x', '36');
innerPanel.setAttribute('y', '72');
innerPanel.setAttribute('width', '88');
innerPanel.setAttribute('height', '68');
innerPanel.setAttribute('rx', '12');
innerPanel.setAttribute('fill', '#eff6ff');
innerPanel.setAttribute('stroke', '#cbd5e1');
innerPanel.setAttribute('stroke-width', '2');
svg.appendChild(innerPanel);

const numText = document.createElementNS(svgNS, 'text');
numText.setAttribute('x', '80');
numText.setAttribute('y', '108');
numText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
numText.setAttribute('font-size', '32');
numText.setAttribute('font-weight', '700');
numText.setAttribute('fill', '#2563eb');
numText.setAttribute('text-anchor', 'middle');
numText.setAttribute('dominant-baseline', 'central');
numText.textContent = '14';
svg.appendChild(numText);

// 4 Pratos vazios à direita (2x2)
const platesPos = [
  { cx: 215, cy: 58 },
  { cx: 315, cy: 58 },
  { cx: 215, cy: 132 },
  { cx: 315, cy: 132 }
];

platesPos.forEach(pos => {
  const pSh = document.createElementNS(svgNS, 'circle');
  pSh.setAttribute('cx', pos.cx);
  pSh.setAttribute('cy', pos.cy + 3);
  pSh.setAttribute('r', '30');
  pSh.setAttribute('fill', '#cbd5e1');
  svg.appendChild(pSh);

  const pOut = document.createElementNS(svgNS, 'circle');
  pOut.setAttribute('cx', pos.cx);
  pOut.setAttribute('cy', pos.cy);
  pOut.setAttribute('r', '30');
  pOut.setAttribute('fill', '#f8fafc');
  pOut.setAttribute('stroke', '#94a3b8');
  pOut.setAttribute('stroke-width', '2.5');
  svg.appendChild(pOut);

  const pIn = document.createElementNS(svgNS, 'circle');
  pIn.setAttribute('cx', pos.cx);
  pIn.setAttribute('cy', pos.cy);
  pIn.setAttribute('r', '20');
  pIn.setAttribute('fill', '#f1f5f9');
  pIn.setAttribute('stroke', '#cbd5e1');
  pIn.setAttribute('stroke-width', '1.5');
  pIn.setAttribute('stroke-dasharray', '4,4');
  svg.appendChild(pIn);
});

containerEl.appendChild(svg);

// Campo de digitação exclusivo
const inputWrap = document.createElement('div');
inputWrap.style.display = 'flex';
inputWrap.style.justifyContent = 'center';
inputWrap.style.marginTop = '16px';

const input = document.createElement('input');
input.type = 'number';
input.inputMode = 'numeric';
input.placeholder = 'Digite a sobra...';
input.value = state.input_value || '';
input.style.width = '220px';
input.style.height = '52px';
input.style.padding = '0 16px';
input.style.fontSize = '20px';
input.style.fontWeight = '700';
input.style.textAlign = 'center';
input.style.color = '#0f172a';
input.style.backgroundColor = '#ffffff';
input.style.border = '2px solid #cbd5e1';
input.style.borderRadius = '12px';
input.style.outline = 'none';

input.addEventListener('input', (e) => {
  state.input_value = e.target.value;
  onInteract(Object.assign({}, state, { input_value: e.target.value }));
});

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const btn = document.getElementById('btnCheckAnswer');
    if (btn) btn.click();
  }
});

inputWrap.appendChild(input);
containerEl.appendChild(inputWrap);
},
      validate: function(state) {
const rawVal = (state && (state.input_value || state.input) || '').trim().toLowerCase();
const normalizedVal = rawVal.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

if (!normalizedVal) {
  return {
    isCorrect: false,
    title: 'Digite um valor',
    message: 'Insira a quantidade de bombons que sobrarão na mesa para verificar sua resposta.'
  };
}

if (normalizedVal === '2' || normalizedVal === 'dois') {
  return {
    isCorrect: true,
    title: 'Cálculo exato da sobra',
    message: 'Com 14 bombons entre 4 amigos, cada um recebe 3 bombons inteiros (gastando 12 bombons). Os 2 bombons restantes não são suficientes para que todos os 4 ganhem mais um.'
  };
}

state.error_count = (state.error_count || 0) + 1;

if (state.error_count >= 3) {
  return {
    isCorrect: false,
    advance: true,
    title: 'Resposta Correta',
    message: 'A resposta correta é: 2. Com 14 bombons divididos igualmente entre 4 amigos, cada um recebe 3 bombons (totalizando 12 distribuídos) e sobram exatamente 2 bombons na mesa.'
  };
}

if (normalizedVal === '3' || normalizedVal === 'tres') {
  return {
    isCorrect: false,
    title: 'Atenção ao que foi perguntado',
    message: 'Três é a quantidade de bombons que cada amigo recebe. A pergunta quer saber quantos bombons empacaram na mesa.'
  };
}

if (normalizedVal === '12' || normalizedVal === 'doze') {
  return {
    isCorrect: false,
    title: 'Quase lá',
    message: 'Doze é o total de bombons distribuídos para os amigos. Quantos dos 14 bombons iniciais ficaram de fora dessa conta?'
  };
}

return {
  isCorrect: false,
  title: 'Pense nas rodadas completas',
  message: 'Se cada um dos 4 amigos receber 1, gastamos 4. Se cada um receber 2, gastamos 8. E se cada um receber 3? Quantos restam até 14?'
};
}
    }
  ]
};
