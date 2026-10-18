/**
 * Módulo de Lição Interativa: Generalização: Transformando Padrões em Regras
 * Curso: reconhecimento-de-padroes
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "reconhecimento-de-padroes",
  lessonId: "generalizacao-indutiva",
  title: "Generalização: Transformando Padrões em Regras",
  description: "Aprenda a formular uma lei geral a partir da observação de instâncias repetidas para resolver casos ainda não vistos sem precisar desenhar um a um.",
  steps: [
    {
      stepId: "step-1-observando-casos",
      stepType: "svg_interactive",
      title: "Juntando as mesas",
      hook: "Quando agrupamos objetos em fila, o espaço disponível nem sempre dobra de forma simples.",
      instruction: "Arraste uma segunda mesa quadrada para encostá-la na primeira e observe quantas cadeiras cabem ao redor da nova mesa dupla.",
      initialState: {"table2X": 265, "snapped": false},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

const fixedX = 75;
const fixedY = 105;
const size = 66;
const targetX = fixedX + size;

const curX = typeof state.table2X === 'number' ? state.table2X : 265;
const isSnapped = Math.abs(curX - targetX) <= 16;
const displayX = isSnapped ? targetX : curX;
const chairsTotal = isSnapped ? 6 : 8;

const badgeG = document.createElementNS(svgNS, 'g');
const badgeBg = document.createElementNS(svgNS, 'rect');
badgeBg.setAttribute('x', '105');
badgeBg.setAttribute('y', '12');
badgeBg.setAttribute('width', '170');
badgeBg.setAttribute('height', '38');
badgeBg.setAttribute('rx', '19');
badgeBg.setAttribute('fill', '#f8fafc');
badgeBg.setAttribute('stroke', '#cbd5e1');
badgeBg.setAttribute('stroke-width', '1.5');
badgeG.appendChild(badgeBg);

const badgeText = document.createElementNS(svgNS, 'text');
badgeText.setAttribute('x', '190');
badgeText.setAttribute('y', '31');
badgeText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
badgeText.setAttribute('font-size', '20');
badgeText.setAttribute('font-weight', '700');
badgeText.setAttribute('fill', '#1e293b');
badgeText.setAttribute('text-anchor', 'middle');
badgeText.setAttribute('dominant-baseline', 'central');
badgeText.textContent = chairsTotal + ' cadeiras';
badgeG.appendChild(badgeText);
svg.appendChild(badgeG);

const slotRect = document.createElementNS(svgNS, 'rect');
slotRect.setAttribute('x', targetX);
slotRect.setAttribute('y', fixedY);
slotRect.setAttribute('width', size);
slotRect.setAttribute('height', size);
slotRect.setAttribute('rx', '6');
slotRect.setAttribute('fill', 'none');
slotRect.setAttribute('stroke', '#cbd5e1');
slotRect.setAttribute('stroke-width', '2');
slotRect.setAttribute('stroke-dasharray', '5,5');
svg.appendChild(slotRect);

const rail = document.createElementNS(svgNS, 'line');
rail.setAttribute('x1', targetX + size / 2);
rail.setAttribute('y1', fixedY + size / 2);
rail.setAttribute('x2', 265 + size / 2);
rail.setAttribute('y2', fixedY + size / 2);
rail.setAttribute('stroke', '#cbd5e1');
rail.setAttribute('stroke-width', '2');
rail.setAttribute('stroke-dasharray', '4,4');
svg.appendChild(rail);

function createChair(cx, cy, color) {
  const c = document.createElementNS(svgNS, 'circle');
  c.setAttribute('cx', cx);
  c.setAttribute('cy', cy);
  c.setAttribute('r', '11');
  c.setAttribute('fill', color || '#2563eb');
  c.setAttribute('stroke', '#ffffff');
  c.setAttribute('stroke-width', '2');
  c.style.transition = 'opacity 0.2s ease';
  return c;
}

const fixedGroup = document.createElementNS(svgNS, 'g');
const c1Top = createChair(fixedX + size / 2, fixedY - 18);
const c1Bottom = createChair(fixedX + size / 2, fixedY + size + 18);
const c1Left = createChair(fixedX - 18, fixedY + size / 2);
const c1Right = createChair(fixedX + size + 18, fixedY + size / 2);
c1Right.style.opacity = isSnapped ? '0' : '1';

fixedGroup.appendChild(c1Top);
fixedGroup.appendChild(c1Bottom);
fixedGroup.appendChild(c1Left);
fixedGroup.appendChild(c1Right);

const table1 = document.createElementNS(svgNS, 'rect');
table1.setAttribute('x', fixedX);
table1.setAttribute('y', fixedY);
table1.setAttribute('width', size);
table1.setAttribute('height', size);
table1.setAttribute('rx', '6');
table1.setAttribute('fill', '#f8fafc');
table1.setAttribute('stroke', '#94a3b8');
table1.setAttribute('stroke-width', '2.5');
fixedGroup.appendChild(table1);

const t1Label = document.createElementNS(svgNS, 'text');
t1Label.setAttribute('x', fixedX + size / 2);
t1Label.setAttribute('y', fixedY + size / 2);
t1Label.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
t1Label.setAttribute('font-size', '20');
t1Label.setAttribute('font-weight', '700');
t1Label.setAttribute('fill', '#64748b');
t1Label.setAttribute('text-anchor', 'middle');
t1Label.setAttribute('dominant-baseline', 'central');
t1Label.textContent = '1';
fixedGroup.appendChild(t1Label);
svg.appendChild(fixedGroup);

const dragGroup = document.createElementNS(svgNS, 'g');
dragGroup.style.cursor = 'grab';
dragGroup.setAttribute('transform', 'translate(' + displayX + ', ' + fixedY + ')');

const c2Top = createChair(size / 2, -18);
const c2Bottom = createChair(size / 2, size + 18);
const c2Right = createChair(size + 18, size / 2);
const c2Left = createChair(-18, size / 2);
c2Left.style.opacity = isSnapped ? '0' : '1';

dragGroup.appendChild(c2Top);
dragGroup.appendChild(c2Bottom);
dragGroup.appendChild(c2Right);
dragGroup.appendChild(c2Left);

const table2 = document.createElementNS(svgNS, 'rect');
table2.setAttribute('x', '0');
table2.setAttribute('y', '0');
table2.setAttribute('width', size);
table2.setAttribute('height', size);
table2.setAttribute('rx', '6');
table2.setAttribute('fill', '#f8fafc');
table2.setAttribute('stroke', '#2563eb');
table2.setAttribute('stroke-width', '2.5');
dragGroup.appendChild(table2);

const halo = document.createElementNS(svgNS, 'circle');
halo.setAttribute('cx', size / 2);
halo.setAttribute('cy', size / 2);
halo.setAttribute('r', '24');
halo.setAttribute('fill', '#2563eb');
halo.setAttribute('opacity', '0.18');
dragGroup.appendChild(halo);

const handle = document.createElementNS(svgNS, 'circle');
handle.setAttribute('cx', size / 2);
handle.setAttribute('cy', size / 2);
handle.setAttribute('r', '18');
handle.setAttribute('fill', '#2563eb');
handle.setAttribute('stroke', '#ffffff');
handle.setAttribute('stroke-width', '2.5');
dragGroup.appendChild(handle);

const t2Label = document.createElementNS(svgNS, 'text');
t2Label.setAttribute('x', size / 2);
t2Label.setAttribute('y', size / 2);
t2Label.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
t2Label.setAttribute('font-size', '18');
t2Label.setAttribute('font-weight', '700');
t2Label.setAttribute('fill', '#ffffff');
t2Label.setAttribute('text-anchor', 'middle');
t2Label.setAttribute('dominant-baseline', 'central');
t2Label.textContent = '2';
dragGroup.appendChild(t2Label);

const touchTarget = document.createElementNS(svgNS, 'circle');
touchTarget.setAttribute('cx', size / 2);
touchTarget.setAttribute('cy', size / 2);
touchTarget.setAttribute('r', '38');
touchTarget.setAttribute('fill', 'transparent');
dragGroup.appendChild(touchTarget);

svg.appendChild(dragGroup);
containerEl.appendChild(svg);

let isDragging = false;
let startClientX = 0;
let initialTableX = displayX;
let lastTickX = displayX;
let wasSnapped = isSnapped;

function getSvgX(clientX) {
  const rect = svg.getBoundingClientRect();
  return (clientX - rect.left) * (380 / rect.width);
}

dragGroup.addEventListener('pointerdown', function(e) {
  isDragging = true;
  dragGroup.style.cursor = 'grabbing';
  startClientX = getSvgX(e.clientX);
  initialTableX = state.snapped ? targetX : (typeof state.table2X === 'number' ? state.table2X : 265);
  lastTickX = initialTableX;
  if (dragGroup.setPointerCapture) dragGroup.setPointerCapture(e.pointerId);
  helpers.playSound('grab');
});

dragGroup.addEventListener('pointermove', function(e) {
  if (!isDragging) return;
  const currentSvgX = getSvgX(e.clientX);
  const dx = currentSvgX - startClientX;
  let newX = Math.max(targetX, Math.min(280, initialTableX + dx));
  const nowSnapped = Math.abs(newX - targetX) <= 16;
  const renderX = nowSnapped ? targetX : newX;

  if (nowSnapped && !wasSnapped) {
    helpers.playSound('snap');
  } else if (!nowSnapped && Math.abs(newX - lastTickX) >= 18) {
    helpers.playSound('tick');
    lastTickX = newX;
  }
  wasSnapped = nowSnapped;

  dragGroup.setAttribute('transform', 'translate(' + renderX + ', ' + fixedY + ')');
  c1Right.style.opacity = nowSnapped ? '0' : '1';
  c2Left.style.opacity = nowSnapped ? '0' : '1';
  badgeText.textContent = (nowSnapped ? 6 : 8) + ' cadeiras';

  state.table2X = renderX;
  state.snapped = nowSnapped;
  onInteract({ table2X: renderX, snapped: nowSnapped });
});

function endDrag(e) {
  if (!isDragging) return;
  isDragging = false;
  dragGroup.style.cursor = 'grab';
  if (!state.snapped) {
    helpers.playSound('release');
  }
}

dragGroup.addEventListener('pointerup', endDrag);
dragGroup.addEventListener('pointercancel', endDrag);
},
      validate: function(state) {
const isSnapped = state.snapped === true || (typeof state.table2X === 'number' && Math.abs(state.table2X - 141) <= 16);
if (isSnapped) {
  return {
    isCorrect: true,
    title: 'Observe o lado compartilhado',
    message: 'Ao unir as duas mesas, o lado de contato deixa de ter espaço para cadeiras. Duas mesas separadas acomodariam 8 pessoas, mas juntas acomodam exatamente 6.'
  };
}
return {
  isCorrect: false,
  title: 'Aproxime os módulos',
  message: 'O objetivo é formar uma única fileira contínua. O que acontece com os assentos quando os dois lados se tocam?'
};
}
    },
    {
      stepId: "step-2-o-padrao-de-crescimento",
      stepType: "svg_interactive",
      title: "Identificando o incremento",
      hook: "Cada novo elemento traz consigo uma quantidade fixa e previsível de novos espaços.",
      instruction: "Use o controle deslizante para aumentar a fileira de 1 até 4 mesas e veja como a contagem de cadeiras se comporta a cada acréscimo.",
      initialState: {"tables": 2},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

const badgeBg = document.createElementNS(svgNS, 'rect');
badgeBg.setAttribute('x', '55');
badgeBg.setAttribute('y', '10');
badgeBg.setAttribute('width', '270');
badgeBg.setAttribute('height', '36');
badgeBg.setAttribute('rx', '18');
badgeBg.setAttribute('fill', '#f8fafc');
badgeBg.setAttribute('stroke', '#cbd5e1');
badgeBg.setAttribute('stroke-width', '1.5');
svg.appendChild(badgeBg);

const badgeText = document.createElementNS(svgNS, 'text');
badgeText.setAttribute('x', '190');
badgeText.setAttribute('y', '28');
badgeText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
badgeText.setAttribute('font-size', '18');
badgeText.setAttribute('font-weight', '700');
badgeText.setAttribute('fill', '#1e293b');
badgeText.setAttribute('text-anchor', 'middle');
badgeText.setAttribute('dominant-baseline', 'central');
svg.appendChild(badgeText);

const tablesLayer = document.createElementNS(svgNS, 'g');
svg.appendChild(tablesLayer);

const trackX1 = 65;
const trackX2 = 315;
const trackY = 205;
const stepDist = (trackX2 - trackX1) / 3;

const trackLine = document.createElementNS(svgNS, 'line');
trackLine.setAttribute('x1', trackX1);
trackLine.setAttribute('y1', trackY);
trackLine.setAttribute('x2', trackX2);
trackLine.setAttribute('y2', trackY);
trackLine.setAttribute('stroke', '#cbd5e1');
trackLine.setAttribute('stroke-width', '4');
trackLine.setAttribute('stroke-linecap', 'round');
svg.appendChild(trackLine);

for (let i = 1; i <= 4; i++) {
  const tx = trackX1 + (i - 1) * stepDist;
  const tick = document.createElementNS(svgNS, 'circle');
  tick.setAttribute('cx', tx);
  tick.setAttribute('cy', trackY);
  tick.setAttribute('r', '5');
  tick.setAttribute('fill', '#94a3b8');
  svg.appendChild(tick);

  const num = document.createElementNS(svgNS, 'text');
  num.setAttribute('x', tx);
  num.setAttribute('y', trackY + 32);
  num.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  num.setAttribute('font-size', '18');
  num.setAttribute('font-weight', '700');
  num.setAttribute('fill', '#64748b');
  num.setAttribute('text-anchor', 'middle');
  num.setAttribute('dominant-baseline', 'central');
  num.textContent = String(i);
  svg.appendChild(num);

  const stepHit = document.createElementNS(svgNS, 'circle');
  stepHit.setAttribute('cx', tx);
  stepHit.setAttribute('cy', trackY);
  stepHit.setAttribute('r', '24');
  stepHit.setAttribute('fill', 'transparent');
  stepHit.style.cursor = 'pointer';
  stepHit.addEventListener('click', function() {
    if (state.tables !== i) {
      helpers.playSound('snap');
      state.tables = i;
      updateVisuals(i);
      onInteract({ tables: i });
    }
  });
  svg.appendChild(stepHit);
}

const knobGroup = document.createElementNS(svgNS, 'g');
knobGroup.style.cursor = 'grab';

const knobHalo = document.createElementNS(svgNS, 'circle');
knobHalo.setAttribute('cx', '0');
knobHalo.setAttribute('cy', '0');
knobHalo.setAttribute('r', '24');
knobHalo.setAttribute('fill', '#2563eb');
knobHalo.setAttribute('opacity', '0.18');
knobGroup.appendChild(knobHalo);

const knobCircle = document.createElementNS(svgNS, 'circle');
knobCircle.setAttribute('cx', '0');
knobCircle.setAttribute('cy', '0');
knobCircle.setAttribute('r', '18');
knobCircle.setAttribute('fill', '#2563eb');
knobCircle.setAttribute('stroke', '#ffffff');
knobCircle.setAttribute('stroke-width', '2.5');
knobGroup.appendChild(knobCircle);

const knobTouch = document.createElementNS(svgNS, 'circle');
knobTouch.setAttribute('cx', '0');
knobTouch.setAttribute('cy', '0');
knobTouch.setAttribute('r', '28');
knobTouch.setAttribute('fill', 'transparent');
knobGroup.appendChild(knobTouch);
svg.appendChild(knobGroup);

function drawChair(cx, cy, fill) {
  const c = document.createElementNS(svgNS, 'circle');
  c.setAttribute('cx', cx);
  c.setAttribute('cy', cy);
  c.setAttribute('r', '10');
  c.setAttribute('fill', fill);
  c.setAttribute('stroke', '#ffffff');
  c.setAttribute('stroke-width', '2');
  return c;
}

function updateVisuals(n) {
  tablesLayer.innerHTML = '';
  const size = 56;
  const startX = 190 - (n * size) / 2;
  const startY = 85;

  tablesLayer.appendChild(drawChair(startX - 16, startY + size / 2, '#334155'));
  tablesLayer.appendChild(drawChair(startX + n * size + 16, startY + size / 2, '#334155'));

  for (let i = 0; i < n; i++) {
    const tx = startX + i * size;
    tablesLayer.appendChild(drawChair(tx + size / 2, startY - 16, '#2563eb'));
    tablesLayer.appendChild(drawChair(tx + size / 2, startY + size + 16, '#2563eb'));

    const rect = document.createElementNS(svgNS, 'rect');
    rect.setAttribute('x', tx);
    rect.setAttribute('y', startY);
    rect.setAttribute('width', size);
    rect.setAttribute('height', size);
    rect.setAttribute('rx', '4');
    rect.setAttribute('fill', '#f8fafc');
    rect.setAttribute('stroke', '#94a3b8');
    rect.setAttribute('stroke-width', '2');
    tablesLayer.appendChild(rect);
  }

  const chairs = 2 * n + 2;
  const mesaWord = n === 1 ? 'mesa' : 'mesas';
  badgeText.textContent = n + ' ' + mesaWord + ' = ' + chairs + ' cadeiras';

  const kx = trackX1 + (n - 1) * stepDist;
  knobGroup.setAttribute('transform', 'translate(' + kx + ', ' + trackY + ')');
}

const initialTables = typeof state.tables === 'number' ? state.tables : 2;
updateVisuals(initialTables);
containerEl.appendChild(svg);

let dragging = false;
function getSvgX(clientX) {
  const rect = svg.getBoundingClientRect();
  return (clientX - rect.left) * (380 / rect.width);
}

knobGroup.addEventListener('pointerdown', function(e) {
  dragging = true;
  knobGroup.style.cursor = 'grabbing';
  if (knobGroup.setPointerCapture) knobGroup.setPointerCapture(e.pointerId);
  helpers.playSound('grab');
});

knobGroup.addEventListener('pointermove', function(e) {
  if (!dragging) return;
  const x = getSvgX(e.clientX);
  const rawStep = Math.round((x - trackX1) / stepDist) + 1;
  const clamped = Math.max(1, Math.min(4, rawStep));
  if (clamped !== state.tables) {
    helpers.playSound('tick');
    state.tables = clamped;
    updateVisuals(clamped);
    onInteract({ tables: clamped });
  }
});

function stopDrag() {
  if (!dragging) return;
  dragging = false;
  knobGroup.style.cursor = 'grab';
  helpers.playSound('release');
}
knobGroup.addEventListener('pointerup', stopDrag);
knobGroup.addEventListener('pointercancel', stopDrag);
},
      validate: function(state) {
if (state.tables === 4) {
  return {
    isCorrect: true,
    title: 'O acréscimo constante',
    message: 'Com 1 mesa temos 4 cadeiras. Com 2 mesas temos 6. Com 3 temos 8, e com 4 temos 10. A cada mesa adicional, somamos rigorosamente 2 novas cadeiras.'
  };
}
if (state.tables === 1 || state.tables === 2) {
  return {
    isCorrect: false,
    title: 'Explore o limite da fileira',
    message: 'Deslize o controle até 4 mesas para comparar com clareza o total de assentos acumulados.'
  };
}
return {
  isCorrect: false,
  title: 'Continue deslizando',
  message: 'Avance até a quarta mesa para notar o ritmo com que os novos lugares aparecem.'
};
}
    },
    {
      stepId: "step-3-o-salto-sem-contar-um-a-um",
      stepType: "multiple_choice",
      title: "Prevendo sem desenhar",
      hook: "Uma regra confiável permite descobrir o resultado de um arranjo muito maior sem precisar desenhar cada peça.",
      instruction: "Se continuarmos organizando essa mesma fileira até atingir 10 mesas enfileiradas, qual será o total de cadeiras acomodadas?",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto';

const size = 50;
const startX = 36;
const startY = 85;

function addChair(cx, cy, fill) {
  const c = document.createElementNS(svgNS, 'circle');
  c.setAttribute('cx', cx);
  c.setAttribute('cy', cy);
  c.setAttribute('r', '9');
  c.setAttribute('fill', fill);
  c.setAttribute('stroke', '#ffffff');
  c.setAttribute('stroke-width', '2');
  svg.appendChild(c);
}

function addTable(tx, ty, labelText) {
  const rect = document.createElementNS(svgNS, 'rect');
  rect.setAttribute('x', tx);
  rect.setAttribute('y', ty);
  rect.setAttribute('width', size);
  rect.setAttribute('height', size);
  rect.setAttribute('rx', '5');
  rect.setAttribute('fill', '#f8fafc');
  rect.setAttribute('stroke', '#94a3b8');
  rect.setAttribute('stroke-width', '2');
  svg.appendChild(rect);

  const txt = document.createElementNS(svgNS, 'text');
  txt.setAttribute('x', tx + size / 2);
  txt.setAttribute('y', ty + size / 2);
  txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  txt.setAttribute('font-size', '18');
  txt.setAttribute('font-weight', '700');
  txt.setAttribute('fill', '#475569');
  txt.setAttribute('text-anchor', 'middle');
  txt.setAttribute('dominant-baseline', 'central');
  txt.textContent = labelText;
  svg.appendChild(txt);
}

addChair(startX - 15, startY + size / 2, '#334155');

for (let i = 0; i < 3; i++) {
  const tx = startX + i * size;
  addChair(tx + size / 2, startY - 15, '#2563eb');
  addChair(tx + size / 2, startY + size + 15, '#2563eb');
  addTable(tx, startY, String(i + 1));
}

const dots = document.createElementNS(svgNS, 'text');
dots.setAttribute('x', '238');
dots.setAttribute('y', startY + size / 2);
dots.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
dots.setAttribute('font-size', '28');
dots.setAttribute('font-weight', '700');
dots.setAttribute('fill', '#94a3b8');
dots.setAttribute('text-anchor', 'middle');
dots.setAttribute('dominant-baseline', 'central');
dots.textContent = '...';
svg.appendChild(dots);

const lastX = 290;
addChair(lastX + size / 2, startY - 15, '#2563eb');
addChair(lastX + size / 2, startY + size + 15, '#2563eb');
addChair(lastX + size + 15, startY + size / 2, '#334155');
addTable(lastX, startY, '10');

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: '20 cadeiras' },
  { id: 'opt-2', text: '22 cadeiras' },
  { id: 'opt-3', text: '40 cadeiras' },
  { id: 'opt-4', text: '24 cadeiras' }
];

const grid = document.createElement('div');
grid.className = 'options-grid';
options.forEach(function(opt) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'option-card' + (state.selectedOption === opt.id ? ' selected' : '');
  btn.innerHTML = '<span class="option-indicator"></span><span class="option-text">' + opt.text + '</span>';
  btn.addEventListener('click', function() {
    helpers.playSound('click');
    state.selectedOption = opt.id;
    onInteract(Object.assign({}, state, { selectedOption: opt.id }));
    grid.querySelectorAll('.option-card').forEach(function(b) { b.classList.remove('selected'); });
    btn.classList.add('selected');
  });
  grid.appendChild(btn);
});
containerEl.appendChild(grid);
},
      validate: function(state) {
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: true,
    title: 'Raciocínio estrutural preciso',
    message: 'Cada uma das 10 mesas oferece 2 cadeiras (uma acima e uma abaixo), totalizando 20. Adicionando as 2 cadeiras permanentes nas pontas das extremidades, obtemos 22 lugares.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Faltaram as pontas',
    message: 'Você multiplicou cada mesa por 2 lugares longitudinais. Mas onde ficam as pessoas que sentam nas duas extremidades livres da fileira?'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Lembre-se do encaixe',
    message: 'Multiplicar 10 mesas por 4 assentos assume que todas estão isoladas. O que acontece com os lados que ficam encostados uns nos outros?'
  };
}
return {
  isCorrect: false,
  title: 'Analise as partes fixas e variáveis',
  message: 'Pense em quantas cadeiras surgem por mesa e quantas cadeiras existem apenas nas pontas da grande mesa unificada.'
};
}
    },
    {
      stepId: "step-4-a-anatomia-de-uma-regra",
      stepType: "conceptual_screen",
      title: "A anatomia da generalização",
      hook: "Generalizar é decompor um problema em uma parte que varia proporcionalmente e outra que permanece invariável.",
      instruction: "Analise o diagrama conceitual que separa a parcela fixa da parcela que cresce e clique em Continuar para o próximo passo.",
      initialState: {"viewed": true},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 250');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto';

const topLabel = document.createElementNS(svgNS, 'text');
topLabel.setAttribute('x', '190');
topLabel.setAttribute('y', '22');
topLabel.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
topLabel.setAttribute('font-size', '18');
topLabel.setAttribute('font-weight', '700');
topLabel.setAttribute('fill', '#2563eb');
topLabel.setAttribute('text-anchor', 'middle');
topLabel.setAttribute('dominant-baseline', 'central');
topLabel.textContent = '2 × N (parte variável)';
svg.appendChild(topLabel);

const bracketTop = document.createElementNS(svgNS, 'path');
bracketTop.setAttribute('d', 'M 65 48 L 65 38 L 315 38 L 315 48');
bracketTop.setAttribute('fill', 'none');
bracketTop.setAttribute('stroke', '#2563eb');
bracketTop.setAttribute('stroke-width', '2');
svg.appendChild(bracketTop);

const startX = 65;
const startY = 82;
const totalW = 250;
const h = 58;

const mainRect = document.createElementNS(svgNS, 'rect');
mainRect.setAttribute('x', startX);
mainRect.setAttribute('y', startY);
mainRect.setAttribute('width', totalW);
mainRect.setAttribute('height', h);
mainRect.setAttribute('rx', '8');
mainRect.setAttribute('fill', '#f8fafc');
mainRect.setAttribute('stroke', '#94a3b8');
mainRect.setAttribute('stroke-width', '2.5');
svg.appendChild(mainRect);

[125, 185, 255].forEach(function(lx) {
  const divLine = document.createElementNS(svgNS, 'line');
  divLine.setAttribute('x1', lx);
  divLine.setAttribute('y1', startY);
  divLine.setAttribute('x2', lx);
  divLine.setAttribute('y2', startY + h);
  divLine.setAttribute('stroke', '#cbd5e1');
  divLine.setAttribute('stroke-width', '2');
  divLine.setAttribute('stroke-dasharray', '4,4');
  svg.appendChild(divLine);
});

const nText = document.createElementNS(svgNS, 'text');
nText.setAttribute('x', '190');
nText.setAttribute('y', startY + h / 2);
nText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
nText.setAttribute('font-size', '20');
nText.setAttribute('font-weight', '700');
nText.setAttribute('fill', '#334155');
nText.setAttribute('text-anchor', 'middle');
nText.setAttribute('dominant-baseline', 'central');
nText.textContent = 'N mesas';
svg.appendChild(nText);

function drawChair(cx, cy, color) {
  const c = document.createElementNS(svgNS, 'circle');
  c.setAttribute('cx', cx);
  c.setAttribute('cy', cy);
  c.setAttribute('r', '10');
  c.setAttribute('fill', color);
  c.setAttribute('stroke', '#ffffff');
  c.setAttribute('stroke-width', '2');
  svg.appendChild(c);
}

[95, 155, 220, 285].forEach(function(cx) {
  drawChair(cx, startY - 16, '#2563eb');
  drawChair(cx, startY + h + 16, '#2563eb');
});

drawChair(startX - 18, startY + h / 2, '#334155');
drawChair(startX + totalW + 18, startY + h / 2, '#334155');

const leftTag = document.createElementNS(svgNS, 'text');
leftTag.setAttribute('x', '24');
leftTag.setAttribute('y', startY + h / 2);
leftTag.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
leftTag.setAttribute('font-size', '18');
leftTag.setAttribute('font-weight', '700');
leftTag.setAttribute('fill', '#334155');
leftTag.setAttribute('text-anchor', 'middle');
leftTag.setAttribute('dominant-baseline', 'central');
leftTag.textContent = '+1';
svg.appendChild(leftTag);

const rightTag = document.createElementNS(svgNS, 'text');
rightTag.setAttribute('x', '356');
rightTag.setAttribute('y', startY + h / 2);
rightTag.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
rightTag.setAttribute('font-size', '18');
rightTag.setAttribute('font-weight', '700');
rightTag.setAttribute('fill', '#334155');
rightTag.setAttribute('text-anchor', 'middle');
rightTag.setAttribute('dominant-baseline', 'central');
rightTag.textContent = '+1';
svg.appendChild(rightTag);

const formulaBox = document.createElementNS(svgNS, 'rect');
formulaBox.setAttribute('x', '50');
formulaBox.setAttribute('y', '188');
formulaBox.setAttribute('width', '280');
formulaBox.setAttribute('height', '46');
formulaBox.setAttribute('rx', '10');
formulaBox.setAttribute('fill', '#f8fafc');
formulaBox.setAttribute('stroke', '#94a3b8');
formulaBox.setAttribute('stroke-width', '2');
svg.appendChild(formulaBox);

const formulaText = document.createElementNS(svgNS, 'text');
formulaText.setAttribute('x', '190');
formulaText.setAttribute('y', '211');
formulaText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
formulaText.setAttribute('font-size', '22');
formulaText.setAttribute('font-weight', '700');
formulaText.setAttribute('fill', '#0f172a');
formulaText.setAttribute('text-anchor', 'middle');
formulaText.setAttribute('dominant-baseline', 'central');
formulaText.textContent = 'Total = (2 × N) + 2';
svg.appendChild(formulaText);

containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.textContent = 'Para qualquer número N de mesas enfileiradas, multiplicamos N por 2 cadeiras centrais e somamos as 2 cadeiras fixas das pontas.';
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
      stepId: "step-5-aplicando-a-regra-estrutural",
      stepType: "fill_in_the_blank",
      title: "Triângulos com palitos",
      hook: "A mesma lógica de separar a parte fixa do incremento repetido funciona em outros desafios geométricos.",
      instruction: "Observe a construção dos triângulos enfileirados com palitos. Para formar 1 triângulo usamos 3 palitos. Para 2 triângulos usamos 5 palitos. Para 3 triângulos usamos 7 palitos. Quantos palitos serão necessários para construir exatamente 6 triângulos?",
      initialState: {"answer": ""},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto';

function drawStick(x1, y1, x2, y2, color) {
  const line = document.createElementNS(svgNS, 'line');
  line.setAttribute('x1', x1);
  line.setAttribute('y1', y1);
  line.setAttribute('x2', x2);
  line.setAttribute('y2', y2);
  line.setAttribute('stroke', color);
  line.setAttribute('stroke-width', '5');
  line.setAttribute('stroke-linecap', 'round');
  svg.appendChild(line);

  [ [x1, y1], [x2, y2] ].forEach(function(pt) {
    const dot = document.createElementNS(svgNS, 'circle');
    dot.setAttribute('cx', pt[0]);
    dot.setAttribute('cy', pt[1]);
    dot.setAttribute('r', '4');
    dot.setAttribute('fill', '#1e293b');
    svg.appendChild(dot);
  });
}

const x0 = 55;
const yBase = 130;
const yTop = 50;
const w = 90;

drawStick(x0, yBase, x0 + w / 2, yTop, '#334155');

for (let i = 0; i < 3; i++) {
  const bx = x0 + i * w;
  const tx = bx + w / 2;
  const strokeColor = i % 2 === 0 ? '#2563eb' : '#8b5cf6';
  drawStick(bx, yBase, bx + w, yBase, strokeColor);
  drawStick(tx, yTop, bx + w, yBase, strokeColor);

  const num = document.createElementNS(svgNS, 'text');
  num.setAttribute('x', bx + w / 2);
  num.setAttribute('y', yBase - 25);
  num.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  num.setAttribute('font-size', '18');
  num.setAttribute('font-weight', '700');
  num.setAttribute('fill', '#64748b');
  num.setAttribute('text-anchor', 'middle');
  num.setAttribute('dominant-baseline', 'central');
  num.textContent = String(i + 1);
  svg.appendChild(num);
}

const labels = [
  { x: 100, txt: '1 → 3' },
  { x: 190, txt: '2 → 5' },
  { x: 280, txt: '3 → 7' }
];

labels.forEach(function(item) {
  const pill = document.createElementNS(svgNS, 'rect');
  pill.setAttribute('x', item.x - 38);
  pill.setAttribute('y', '158');
  pill.setAttribute('width', '76');
  pill.setAttribute('height', '34');
  pill.setAttribute('rx', '8');
  pill.setAttribute('fill', '#f8fafc');
  pill.setAttribute('stroke', '#cbd5e1');
  pill.setAttribute('stroke-width', '1.5');
  svg.appendChild(pill);

  const t = document.createElementNS(svgNS, 'text');
  t.setAttribute('x', item.x);
  t.setAttribute('y', '175');
  t.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  t.setAttribute('font-size', '18');
  t.setAttribute('font-weight', '700');
  t.setAttribute('fill', '#1e293b');
  t.setAttribute('text-anchor', 'middle');
  t.setAttribute('dominant-baseline', 'central');
  t.textContent = item.txt;
  svg.appendChild(t);
});

containerEl.appendChild(svg);

const inputWrap = document.createElement('div');
inputWrap.style.display = 'flex';
inputWrap.style.justifyContent = 'center';
inputWrap.style.alignItems = 'center';
inputWrap.style.gap = '12px';
inputWrap.style.marginTop = '12px';

const input = document.createElement('input');
input.type = 'number';
input.inputMode = 'numeric';
input.placeholder = '?';
input.value = state.answer || '';
input.style.width = '120px';
input.style.height = '52px';
input.style.fontSize = '24px';
input.style.fontWeight = '700';
input.style.textAlign = 'center';
input.style.borderRadius = '10px';
input.style.border = '2px solid #94a3b8';
input.style.backgroundColor = '#f8fafc';
input.style.color = '#0f172a';
input.style.outline = 'none';

const unitLabel = document.createElement('span');
unitLabel.style.fontSize = '18px';
unitLabel.style.fontWeight = '700';
unitLabel.style.color = '#334155';
unitLabel.textContent = 'palitos (para 6 triângulos)';

input.addEventListener('focus', function() {
  input.style.borderColor = '#2563eb';
  helpers.playSound('click');
});
input.addEventListener('blur', function() {
  input.style.borderColor = '#94a3b8';
});
input.addEventListener('input', function(e) {
  const val = e.target.value.trim();
  state.answer = val;
  onInteract({ answer: val });
});

inputWrap.appendChild(input);
inputWrap.appendChild(unitLabel);
containerEl.appendChild(inputWrap);
},
      validate: function(state) {
const val = String(state.answer || '').trim();
if (val === '13') {
  return {
    isCorrect: true,
    title: 'Excelente dedução indutiva',
    message: 'O primeiro triângulo precisa de 1 palito base inicial mais 2 palitos para fechar. Cada triângulo adicional requer apenas 2 novos palitos. Assim, para 6 triângulos temos: (6 * 2) + 1 = 13 palitos.'
  };
}
if (val === '18') {
  return {
    isCorrect: false,
    title: 'Observe os lados em comum',
    message: 'Se multiplicarmos 6 por 3, estamos considerando triângulos soltos. Quantos palitos novos realmente entram a cada triângulo colado ao anterior?'
  };
}
if (val === '12') {
  return {
    isCorrect: false,
    title: 'Não se esqueça da base inicial',
    message: 'Se cada novo triângulo acrescenta 2 palitos, ainda precisamos daquele primeiro palito que deu início à estrutura inteira.'
  };
}
return {
  isCorrect: false,
  title: 'Verifique o padrão de acréscimo',
  message: 'Compare o salto de 3 para 5, e de 5 para 7. Qual é a quantidade fixa que se soma a cada novo triângulo adicionado?'
};
}
    },
    {
      stepId: "step-6-o-teste-da-generalizacao",
      stepType: "multiple_choice",
      title: "O caminho inverso da regra",
      hook: "Uma regra geral consolidada permite não apenas prever o futuro, mas também deduzir a origem a partir do resultado.",
      instruction: "Você possui uma caixa com 25 palitos e quer montar a maior fileira contínua possível de triângulos conectados. Quantos triângulos completos você conseguirá formar sem sobrar palitos?",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 230');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto';

const defs = document.createElementNS(svgNS, 'defs');
const marker = document.createElementNS(svgNS, 'marker');
marker.setAttribute('id', 'arrow-blue');
marker.setAttribute('viewBox', '0 0 10 10');
marker.setAttribute('refX', '6');
marker.setAttribute('refY', '5');
marker.setAttribute('markerWidth', '6');
marker.setAttribute('markerHeight', '6');
marker.setAttribute('orient', 'auto-start-reverse');
const path = document.createElementNS(svgNS, 'path');
path.setAttribute('d', 'M 0 1 L 10 5 L 0 9 z');
path.setAttribute('fill', '#2563eb');
marker.appendChild(path);
defs.appendChild(marker);
svg.appendChild(defs);

const ruleBox = document.createElementNS(svgNS, 'rect');
ruleBox.setAttribute('x', '35');
ruleBox.setAttribute('y', '12');
ruleBox.setAttribute('width', '310');
ruleBox.setAttribute('height', '40');
ruleBox.setAttribute('rx', '10');
ruleBox.setAttribute('fill', '#f8fafc');
ruleBox.setAttribute('stroke', '#cbd5e1');
ruleBox.setAttribute('stroke-width', '1.5');
svg.appendChild(ruleBox);

const ruleTxt = document.createElementNS(svgNS, 'text');
ruleTxt.setAttribute('x', '190');
ruleTxt.setAttribute('y', '32');
ruleTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
ruleTxt.setAttribute('font-size', '18');
ruleTxt.setAttribute('font-weight', '700');
ruleTxt.setAttribute('fill', '#1e293b');
ruleTxt.setAttribute('text-anchor', 'middle');
ruleTxt.setAttribute('dominant-baseline', 'central');
ruleTxt.textContent = 'Palitos = (2 × Triângulos) + 1';
svg.appendChild(ruleTxt);

const leftCard = document.createElementNS(svgNS, 'rect');
leftCard.setAttribute('x', '22');
leftCard.setAttribute('y', '78');
leftCard.setAttribute('width', '125');
leftCard.setAttribute('height', '115');
leftCard.setAttribute('rx', '10');
leftCard.setAttribute('fill', '#f8fafc');
leftCard.setAttribute('stroke', '#94a3b8');
leftCard.setAttribute('stroke-width', '2');
svg.appendChild(leftCard);

for (let i = 0; i < 5; i++) {
  const st = document.createElementNS(svgNS, 'line');
  st.setAttribute('x1', 48 + i * 16);
  st.setAttribute('y1', '124');
  st.setAttribute('x2', 56 + i * 16);
  st.setAttribute('y2', '94');
  st.setAttribute('stroke', i === 0 ? '#334155' : '#2563eb');
  st.setAttribute('stroke-width', '4');
  st.setAttribute('stroke-linecap', 'round');
  svg.appendChild(st);
}

const num25 = document.createElementNS(svgNS, 'text');
num25.setAttribute('x', '84');
num25.setAttribute('y', '160');
num25.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
num25.setAttribute('font-size', '26');
num25.setAttribute('font-weight', '700');
num25.setAttribute('fill', '#0f172a');
num25.setAttribute('text-anchor', 'middle');
num25.setAttribute('dominant-baseline', 'central');
num25.textContent = '25';
svg.appendChild(num25);

const arrow = document.createElementNS(svgNS, 'line');
arrow.setAttribute('x1', '158');
arrow.setAttribute('y1', '135');
arrow.setAttribute('x2', '212');
arrow.setAttribute('y2', '135');
arrow.setAttribute('stroke', '#2563eb');
arrow.setAttribute('stroke-width', '3');
arrow.setAttribute('marker-end', 'url(#arrow-blue)');
svg.appendChild(arrow);

const rightCard = document.createElementNS(svgNS, 'rect');
rightCard.setAttribute('x', '225');
rightCard.setAttribute('y', '78');
rightCard.setAttribute('width', '133');
rightCard.setAttribute('height', '115');
rightCard.setAttribute('rx', '10');
rightCard.setAttribute('fill', '#f8fafc');
rightCard.setAttribute('stroke', '#2563eb');
rightCard.setAttribute('stroke-width', '2');
svg.appendChild(rightCard);

const triPath = document.createElementNS(svgNS, 'path');
triPath.setAttribute('d', 'M 250 130 L 270 95 L 290 130 Z M 290 130 L 310 95 L 330 130 Z');
triPath.setAttribute('fill', 'none');
triPath.setAttribute('stroke', '#2563eb');
triPath.setAttribute('stroke-width', '3.5');
triPath.setAttribute('stroke-linejoin', 'round');
svg.appendChild(triPath);

const qMark = document.createElementNS(svgNS, 'text');
qMark.setAttribute('x', '291');
qMark.setAttribute('y', '162');
qMark.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
qMark.setAttribute('font-size', '28');
qMark.setAttribute('font-weight', '700');
qMark.setAttribute('fill', '#2563eb');
qMark.setAttribute('text-anchor', 'middle');
qMark.setAttribute('dominant-baseline', 'central');
qMark.textContent = '?';
svg.appendChild(qMark);

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: '10 triângulos' },
  { id: 'opt-2', text: '12 triângulos' },
  { id: 'opt-3', text: '8 triângulos' },
  { id: 'opt-4', text: '14 triângulos' }
];

const grid = document.createElement('div');
grid.className = 'options-grid';
options.forEach(function(opt) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'option-card' + (state.selectedOption === opt.id ? ' selected' : '');
  btn.innerHTML = '<span class="option-indicator"></span><span class="option-text">' + opt.text + '</span>';
  btn.addEventListener('click', function() {
    helpers.playSound('click');
    state.selectedOption = opt.id;
    onInteract(Object.assign({}, state, { selectedOption: opt.id }));
    grid.querySelectorAll('.option-card').forEach(function(b) { b.classList.remove('selected'); });
    btn.classList.add('selected');
  });
  grid.appendChild(btn);
});
containerEl.appendChild(grid);
},
      validate: function(state) {
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: true,
    title: 'Domínio pleno da generalização',
    message: 'Retirando o 1 palito inicial estrutural de apoio dos 25 disponíveis, restam 24 palitos. Como cada triângulo precisa de 2 palitos, 24 dividido por 2 resulta em exatamente 12 triângulos completos.'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Atenção ao compartilhamento',
    message: 'Dividir diretamente por 3 ignora que os triângulos compartilham paredes vizinhas na fileira contínua.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Avalie o rendimento dos palitos',
    message: 'Se 10 triângulos gastam (10 * 2) + 1 = 21 palitos, ainda sobram palitos suficientes dos 25 para criar novos triângulos.'
  };
}
return {
  isCorrect: false,
  title: 'Inverta a operação',
  message: 'Subtraia a parte fixa invariável do total de palitos e veja quantos pares completos de palitos restam para formar os triângulos.'
};
}
    }
  ]
};
