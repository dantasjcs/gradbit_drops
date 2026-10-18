/**
 * Módulo de Lição Interativa: Repartindo as Notas Maiores
 * Curso: o-metodo-da-chave
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "o-metodo-da-chave",
  lessonId: "repartindo-as-notas-maiores",
  title: "Repartindo as Notas Maiores",
  description: "Descubra por que começar uma partilha pelas cédulas de maior valor resolve a maior parte da conta de forma rápida e intuitiva.",
  steps: [
    {
      stepId: "step-1-distribuindo-as-centenas",
      stepType: "svg_interactive",
      title: "O prêmio dos dois amigos",
      pedagogicalIntent: "Perceber visual e praticamente que distribuir primeiro as notas de maior valor garante a maior fatia da partilha logo no primeiro instante.",
      hook: "Dois amigos ganharam um prêmio em dinheiro: 4 notas de 100 reais e 6 moedas de 1 real sobre a mesa.",
      instruction: "Arraste as notas de 100 reais da mesa diretamente para os dois envelopes até dividir todas as notas grandes igualmente.",
      fillBlankTarget: "",
      initialState: {"noteLocations": ["mesa", "mesa", "mesa", "mesa"], "envelope_1_notas": 0, "envelope_2_notas": 0},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

// Área da mesa no topo
const tableLine = document.createElementNS(svgNS, 'line');
tableLine.setAttribute('x1', '20');
tableLine.setAttribute('y1', '105');
tableLine.setAttribute('x2', '360');
tableLine.setAttribute('y2', '105');
tableLine.setAttribute('stroke', '#cbd5e1');
tableLine.setAttribute('stroke-width', '2');
tableLine.setAttribute('stroke-dasharray', '5,5');
svg.appendChild(tableLine);

// Moedas decorativas de 1 real no canto direito da mesa
const coinsGroup = document.createElementNS(svgNS, 'g');
const coinPositions = [[315, 35], [335, 35], [355, 35], [315, 62], [335, 62], [355, 62]];
coinPositions.forEach(pos => {
  const cShadow = document.createElementNS(svgNS, 'circle');
  cShadow.setAttribute('cx', pos[0]);
  cShadow.setAttribute('cy', pos[1] + 2);
  cShadow.setAttribute('r', '9');
  cShadow.setAttribute('fill', '#b45309');
  coinsGroup.appendChild(cShadow);

  const c = document.createElementNS(svgNS, 'circle');
  c.setAttribute('cx', pos[0]);
  c.setAttribute('cy', pos[1]);
  c.setAttribute('r', '9');
  c.setAttribute('fill', '#f59e0b');
  c.setAttribute('stroke', '#fef3c7');
  c.setAttribute('stroke-width', '1.5');
  coinsGroup.appendChild(c);

  const t = document.createElementNS(svgNS, 'text');
  t.setAttribute('x', pos[0]);
  t.setAttribute('y', pos[1]);
  t.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  t.setAttribute('font-size', '10');
  t.setAttribute('font-weight', '700');
  t.setAttribute('fill', '#78350f');
  t.setAttribute('text-anchor', 'middle');
  t.setAttribute('dominant-baseline', 'central');
  t.textContent = '1';
  coinsGroup.appendChild(t);
});
svg.appendChild(coinsGroup);

// Dois envelopes na base
function createEnvelope(x, y, labelText) {
  const g = document.createElementNS(svgNS, 'g');
  const shadow = document.createElementNS(svgNS, 'rect');
  shadow.setAttribute('x', x);
  shadow.setAttribute('y', y + 4);
  shadow.setAttribute('width', '155');
  shadow.setAttribute('height', '115');
  shadow.setAttribute('rx', '12');
  shadow.setAttribute('fill', '#cbd5e1');
  g.appendChild(shadow);

  const rect = document.createElementNS(svgNS, 'rect');
  rect.setAttribute('x', x);
  rect.setAttribute('y', y);
  rect.setAttribute('width', '155');
  rect.setAttribute('height', '115');
  rect.setAttribute('rx', '12');
  rect.setAttribute('fill', '#f8fafc');
  rect.setAttribute('stroke', '#94a3b8');
  rect.setAttribute('stroke-width', '2');
  g.appendChild(rect);

  const flap = document.createElementNS(svgNS, 'path');
  flap.setAttribute('d', `M ${x+10} ${y+10} L ${x+77.5} ${y+42} L ${x+145} ${y+10}`);
  flap.setAttribute('fill', 'none');
  flap.setAttribute('stroke', '#cbd5e1');
  flap.setAttribute('stroke-width', '2');
  g.appendChild(flap);

  const title = document.createElementNS(svgNS, 'text');
  title.setAttribute('x', x + 77.5);
  title.setAttribute('y', y + 24);
  title.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  title.setAttribute('font-size', '14');
  title.setAttribute('font-weight', '700');
  title.setAttribute('fill', '#334155');
  title.setAttribute('text-anchor', 'middle');
  title.setAttribute('dominant-baseline', 'central');
  title.textContent = labelText;
  g.appendChild(title);

  const counter = document.createElementNS(svgNS, 'text');
  counter.setAttribute('x', x + 77.5);
  counter.setAttribute('y', y + 96);
  counter.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  counter.setAttribute('font-size', '15');
  counter.setAttribute('font-weight', '700');
  counter.setAttribute('fill', '#1e293b');
  counter.setAttribute('text-anchor', 'middle');
  counter.setAttribute('dominant-baseline', 'central');
  g.appendChild(counter);

  svg.appendChild(g);
  return { rect, counter };
}

const env1 = createEnvelope(20, 125, 'Amigo A');
const env2 = createEnvelope(205, 125, 'Amigo B');

const notesLayer = document.createElementNS(svgNS, 'g');
svg.appendChild(notesLayer);

const basePositions = [
  { x: 18, y: 32 },
  { x: 88, y: 32 },
  { x: 158, y: 32 },
  { x: 228, y: 32 }
];

const noteElements = [];

function getSlotCoordinates(index, loc, allLocations) {
  if (loc === 'mesa') {
    return basePositions[index];
  }
  const indicesInSameEnv = [];
  allLocations.forEach((l, idx) => {
    if (l === loc) indicesInSameEnv.push(idx);
  });
  const posInEnv = indicesInSameEnv.indexOf(index);
  const baseX = loc === 'env1' ? 20 : 205;
  const baseY = 125;
  const offsets = [
    { dx: 16, dy: 42 },
    { dx: 77, dy: 42 },
    { dx: 16, dy: 65 },
    { dx: 77, dy: 65 }
  ];
  const off = offsets[posInEnv] || { dx: 45, dy: 50 };
  return { x: baseX + off.dx, y: baseY + off.dy };
}

function updatePositionsAndCounters() {
  const locs = (state.noteLocations || ['mesa', 'mesa', 'mesa', 'mesa']).slice();
  let c1 = 0;
  let c2 = 0;
  locs.forEach(l => {
    if (l === 'env1') c1++;
    if (l === 'env2') c2++;
  });
  state.envelope_1_notas = c1;
  state.envelope_2_notas = c2;

  env1.counter.textContent = c1 === 1 ? '1 nota (R$ 100)' : `${c1} notas (R$ ${c1 * 100})`;
  env2.counter.textContent = c2 === 1 ? '1 nota (R$ 100)' : `${c2} notas (R$ ${c2 * 100})`;

  noteElements.forEach((nObj, idx) => {
    const target = getSlotCoordinates(idx, locs[idx], locs);
    nObj.g.setAttribute('transform', `translate(${target.x}, ${target.y})`);
  });
}

for (let i = 0; i < 4; i++) {
  const g = document.createElementNS(svgNS, 'g');
  g.style.cursor = 'grab';
  g.style.touchAction = 'none';

  const touchHit = document.createElementNS(svgNS, 'rect');
  touchHit.setAttribute('x', '-4');
  touchHit.setAttribute('y', '-8');
  touchHit.setAttribute('width', '70');
  touchHit.setAttribute('height', '54');
  touchHit.setAttribute('fill', 'transparent');
  g.appendChild(touchHit);

  const shadow = document.createElementNS(svgNS, 'rect');
  shadow.setAttribute('x', '0');
  shadow.setAttribute('y', '3');
  shadow.setAttribute('width', '62');
  shadow.setAttribute('height', '36');
  shadow.setAttribute('rx', '6');
  shadow.setAttribute('fill', '#1e40af');
  g.appendChild(shadow);

  const body = document.createElementNS(svgNS, 'rect');
  body.setAttribute('x', '0');
  body.setAttribute('y', '0');
  body.setAttribute('width', '62');
  body.setAttribute('height', '36');
  body.setAttribute('rx', '6');
  body.setAttribute('fill', '#2563eb');
  body.setAttribute('stroke', '#ffffff');
  body.setAttribute('stroke-width', '2');
  g.appendChild(body);

  const detail = document.createElementNS(svgNS, 'circle');
  detail.setAttribute('cx', '31');
  detail.setAttribute('cy', '18');
  detail.setAttribute('r', '12');
  detail.setAttribute('fill', '#1d4ed8');
  g.appendChild(detail);

  const label = document.createElementNS(svgNS, 'text');
  label.setAttribute('x', '31');
  label.setAttribute('y', '18');
  label.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  label.setAttribute('font-size', '15');
  label.setAttribute('font-weight', '700');
  label.setAttribute('fill', '#ffffff');
  label.setAttribute('text-anchor', 'middle');
  label.setAttribute('dominant-baseline', 'central');
  label.textContent = '100';
  g.appendChild(label);

  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;

  g.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    isDragging = true;
    g.setPointerCapture(e.pointerId);
    g.style.cursor = 'grabbing';
    notesLayer.appendChild(g);
    helpers.playSound('grab');

    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    const currentLocs = (state.noteLocations || ['mesa', 'mesa', 'mesa', 'mesa']).slice();
    const curPos = getSlotCoordinates(i, currentLocs[i], currentLocs);
    offsetX = svgP.x - curPos.x;
    offsetY = svgP.y - curPos.y;
  });

  g.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    const nx = Math.max(5, Math.min(315, svgP.x - offsetX));
    const ny = Math.max(5, Math.min(220, svgP.y - offsetY));
    g.setAttribute('transform', `translate(${nx}, ${ny})`);
  });

  function finishDrag(e) {
    if (!isDragging) return;
    isDragging = false;
    try { g.releasePointerCapture(e.pointerId); } catch (err) {}
    g.style.cursor = 'grab';

    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    const cx = svgP.x - offsetX + 31;
    const cy = svgP.y - offsetY + 18;

    const currentLocs = (state.noteLocations || ['mesa', 'mesa', 'mesa', 'mesa']).slice();
    if (cy >= 115 && cx >= 15 && cx <= 185) {
      currentLocs[i] = 'env1';
      helpers.playSound('snap');
    } else if (cy >= 115 && cx >= 195 && cx <= 370) {
      currentLocs[i] = 'env2';
      helpers.playSound('snap');
    } else {
      currentLocs[i] = 'mesa';
      helpers.playSound('release');
    }
    state.noteLocations = currentLocs;
    updatePositionsAndCounters();
    onInteract(Object.assign({}, state));
  }

  g.addEventListener('pointerup', finishDrag);
  g.addEventListener('pointercancel', finishDrag);

  notesLayer.appendChild(g);
  noteElements.push({ g });
}

updatePositionsAndCounters();
containerEl.appendChild(svg);
},
      validate: function(state) {
const e1 = state.envelope_1_notas || 0;
const e2 = state.envelope_2_notas || 0;
if (e1 === 2 && e2 === 2) {
  return {
    isCorrect: true,
    title: 'Partilha certeira',
    message: 'Ao entregar 2 notas de 100 para cada amigo, cada um já garantiu 200 reais de imediato. A maior parte do prêmio foi resolvida em apenas dois movimentos!'
  };
}
if ((e1 === 3 && e2 === 1) || (e1 === 1 && e2 === 3)) {
  return {
    isCorrect: false,
    title: 'Divisão desequilibrada',
    message: 'Para a partilha ser justa entre os dois amigos, nenhum deles pode ficar com mais notas de cem do que o outro. Como deixar as quantidades iguais?'
  };
}
if (e1 + e2 < 4) {
  return {
    isCorrect: false,
    title: 'Ainda restam notas grandes',
    message: 'Ainda há notas de 100 inteiras sobre a mesa. Enquanto for possível dar uma nota igual para cada um, continue distribuindo as notas maiores.'
  };
}
return {
  isCorrect: false,
  title: 'Ajuste os envelopes',
  message: 'Distribua todas as 4 notas de 100 reais de forma que cada envelope receba exatamente a mesma quantidade.'
};
}
    },
    {
      stepId: "step-2-por-onde-comecar",
      stepType: "multiple_choice",
      title: "E se começássemos pelas moedas?",
      pedagogicalIntent: "Confrontar a estratégia de começar pelas moedas pequenas contra a de começar pelas notas grandes, consolidando a eficiência de atacar o maior valor primeiro.",
      hook: "No passo anterior, você começou pelas notas de 100 reais e já garantiu 200 reais para cada um num piscar de olhos.",
      instruction: "Se tivéssemos começado entregando primeiro as moedas de 1 real, o que aconteceria com a nossa divisão?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 180');
svg.style.width = '100%';
svg.style.height = 'auto';

// Moeda pequena à esquerda
const coinShadow = document.createElementNS(svgNS, 'circle');
coinShadow.setAttribute('cx', '95');
coinShadow.setAttribute('cy', '114');
coinShadow.setAttribute('r', '22');
coinShadow.setAttribute('fill', '#b45309');
svg.appendChild(coinShadow);

const coinBody = document.createElementNS(svgNS, 'circle');
coinBody.setAttribute('cx', '95');
coinBody.setAttribute('cy', '110');
coinBody.setAttribute('r', '22');
coinBody.setAttribute('fill', '#f59e0b');
coinBody.setAttribute('stroke', '#fef3c7');
coinBody.setAttribute('stroke-width', '2.5');
svg.appendChild(coinBody);

const coinTxt = document.createElementNS(svgNS, 'text');
coinTxt.setAttribute('x', '95');
coinTxt.setAttribute('y', '110');
coinTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
coinTxt.setAttribute('font-size', '18');
coinTxt.setAttribute('font-weight', '700');
coinTxt.setAttribute('fill', '#78350f');
coinTxt.setAttribute('text-anchor', 'middle');
coinTxt.setAttribute('dominant-baseline', 'central');
coinTxt.textContent = '1';
svg.appendChild(coinTxt);

// Pilha de notas de 100 à direita
for (let i = 3; i >= 0; i--) {
  const ny = 60 + i * 14;
  const nx = 215;
  const s = document.createElementNS(svgNS, 'rect');
  s.setAttribute('x', nx);
  s.setAttribute('y', ny + 4);
  s.setAttribute('width', '110');
  s.setAttribute('height', '52');
  s.setAttribute('rx', '8');
  s.setAttribute('fill', '#0f172a');
  svg.appendChild(s);

  const r = document.createElementNS(svgNS, 'rect');
  r.setAttribute('x', nx);
  r.setAttribute('y', ny);
  r.setAttribute('width', '110');
  r.setAttribute('height', '52');
  r.setAttribute('rx', '8');
  r.setAttribute('fill', '#2563eb');
  r.setAttribute('stroke', '#ffffff');
  r.setAttribute('stroke-width', '2');
  svg.appendChild(r);

  if (i === 0) {
    const c = document.createElementNS(svgNS, 'circle');
    c.setAttribute('cx', nx + 55);
    c.setAttribute('cy', ny + 26);
    c.setAttribute('r', '18');
    c.setAttribute('fill', '#1d4ed8');
    svg.appendChild(c);

    const t = document.createElementNS(svgNS, 'text');
    t.setAttribute('x', nx + 55);
    t.setAttribute('y', ny + 26);
    t.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    t.setAttribute('font-size', '20');
    t.setAttribute('font-weight', '700');
    t.setAttribute('fill', '#ffffff');
    t.setAttribute('text-anchor', 'middle');
    t.setAttribute('dominant-baseline', 'central');
    t.textContent = '100';
    svg.appendChild(t);
  }
}

// Interrogação central
const qCircle = document.createElementNS(svgNS, 'circle');
qCircle.setAttribute('cx', '165');
qCircle.setAttribute('cy', '40');
qCircle.setAttribute('r', '18');
qCircle.setAttribute('fill', '#eff6ff');
qCircle.setAttribute('stroke', '#93c5fd');
qCircle.setAttribute('stroke-width', '2');
svg.appendChild(qCircle);

const qText = document.createElementNS(svgNS, 'text');
qText.setAttribute('x', '165');
qText.setAttribute('y', '40');
qText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
qText.setAttribute('font-size', '20');
qText.setAttribute('font-weight', '700');
qText.setAttribute('fill', '#2563eb');
qText.setAttribute('text-anchor', 'middle');
qText.setAttribute('dominant-baseline', 'central');
qText.textContent = '?';
svg.appendChild(qText);

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'O resultado final mudaria completamente e daria um valor errado.' },
  { id: 'opt-2', text: 'Gastaríamos esforço dividindo moedas de pouco valor enquanto o grande bolo continuaria parado na mesa.' },
  { id: 'opt-3', text: 'Seria mais rápido, porque moedas de 1 real são muito mais leves e fáceis de contar.' },
  { id: 'opt-4', text: 'As notas de 100 reais sumiriam se não fossem divididas no final da conta.' }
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
    title: 'Prioridade inteligente',
    message: 'Perfeito! O valor final seria o mesmo, mas começar pelas moedinhas nos faz perder tempo com trocados enquanto quase todo o dinheiro ainda espera para ser repartido. Começar pelo maior resolve o principal de uma só vez.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Pense no total',
    message: 'Se ninguém perder dinheiro no caminho, o valor final seria o mesmo. A diferença não está no resultado final, mas em quão rápido e simples o caminho se torna.'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Olhe o tamanho do problema',
    message: 'Dar 3 moedas de 1 real para cada um adianta apenas 3 reais. Vale mesmo a pena focar em 3 reais antes de resolver centenas de reais?'
  };
}
return {
  isCorrect: false,
  title: 'Reflita sobre a prioridade',
  message: 'Compare o impacto de entregar 200 reais de uma vez com o impacto de entregar apenas algumas moedas de um real.'
};
}
    },
    {
      stepId: "step-3-lidando-com-a-sobra",
      stepType: "svg_interactive",
      title: "Três amigos e sete notas",
      pedagogicalIntent: "Entender que ao repartir as notas maiores pode haver uma sobra que não dá para dividir inteira de imediato, preparando o terreno para a próxima etapa da partilha.",
      hook: "Agora o desafio mudou: temos 3 caixas de amigos e 7 notas de 10 reais para repartir igualmente.",
      instruction: "Arraste o máximo possível de notas de 10 reais para as 3 caixas, mantendo todas com a mesma quantidade de notas.",
      fillBlankTarget: "",
      initialState: {"noteLocations": ["mesa", "mesa", "mesa", "mesa", "mesa", "mesa", "mesa"], "caixa_1_notas": 0, "caixa_2_notas": 0, "caixa_3_notas": 0, "mesa_notas": 7},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

const divider = document.createElementNS(svgNS, 'line');
divider.setAttribute('x1', '15');
divider.setAttribute('y1', '105');
divider.setAttribute('x2', '365');
divider.setAttribute('y2', '105');
divider.setAttribute('stroke', '#cbd5e1');
divider.setAttribute('stroke-width', '2');
divider.setAttribute('stroke-dasharray', '5,5');
svg.appendChild(divider);

function createBox(x, y, titleStr) {
  const g = document.createElementNS(svgNS, 'g');
  const shadow = document.createElementNS(svgNS, 'rect');
  shadow.setAttribute('x', x);
  shadow.setAttribute('y', y + 4);
  shadow.setAttribute('width', '110');
  shadow.setAttribute('height', '120');
  shadow.setAttribute('rx', '10');
  shadow.setAttribute('fill', '#0f172a');
  g.appendChild(shadow);

  const box = document.createElementNS(svgNS, 'rect');
  box.setAttribute('x', x);
  box.setAttribute('y', y);
  box.setAttribute('width', '110');
  box.setAttribute('height', '120');
  box.setAttribute('rx', '10');
  box.setAttribute('fill', '#1e293b');
  box.setAttribute('stroke', '#475569');
  box.setAttribute('stroke-width', '2');
  g.appendChild(box);

  const label = document.createElementNS(svgNS, 'text');
  label.setAttribute('x', x + 55);
  label.setAttribute('y', y + 20);
  label.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  label.setAttribute('font-size', '13');
  label.setAttribute('font-weight', '700');
  label.setAttribute('fill', '#f8fafc');
  label.setAttribute('text-anchor', 'middle');
  label.setAttribute('dominant-baseline', 'central');
  label.textContent = titleStr;
  g.appendChild(label);

  const counter = document.createElementNS(svgNS, 'text');
  counter.setAttribute('x', x + 55);
  counter.setAttribute('y', y + 104);
  counter.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  counter.setAttribute('font-size', '14');
  counter.setAttribute('font-weight', '700');
  counter.setAttribute('fill', '#93c5fd');
  counter.setAttribute('text-anchor', 'middle');
  counter.setAttribute('dominant-baseline', 'central');
  g.appendChild(counter);

  svg.appendChild(g);
  return { counter };
}

const b1 = createBox(12, 122, 'Caixa 1');
const b2 = createBox(135, 122, 'Caixa 2');
const b3 = createBox(258, 122, 'Caixa 3');

const notesLayer = document.createElementNS(svgNS, 'g');
svg.appendChild(notesLayer);

const basePositions = [
  { x: 14, y: 34 },
  { x: 64, y: 34 },
  { x: 114, y: 34 },
  { x: 164, y: 34 },
  { x: 214, y: 34 },
  { x: 264, y: 34 },
  { x: 314, y: 34 }
];

const noteNodes = [];

function getNoteCoords(idx, loc, allLocs) {
  if (loc === 'mesa') return basePositions[idx];
  const same = [];
  allLocs.forEach((l, i) => { if (l === loc) same.push(i); });
  const posIdx = same.indexOf(idx);
  const bx = loc === 'c1' ? 12 : (loc === 'c2' ? 135 : 258);
  const by = 122;
  const slots = [
    { dx: 9, dy: 34 },
    { dx: 57, dy: 34 },
    { dx: 9, dy: 64 },
    { dx: 57, dy: 64 },
    { dx: 33, dy: 49 }
  ];
  const s = slots[posIdx] || { dx: 33, dy: 49 };
  return { x: bx + s.dx, y: by + s.dy };
}

function syncNotes() {
  const locs = (state.noteLocations || ['mesa', 'mesa', 'mesa', 'mesa', 'mesa', 'mesa', 'mesa']).slice();
  let c1 = 0, c2 = 0, c3 = 0, m = 0;
  locs.forEach(l => {
    if (l === 'c1') c1++;
    else if (l === 'c2') c2++;
    else if (l === 'c3') c3++;
    else m++;
  });
  state.caixa_1_notas = c1;
  state.caixa_2_notas = c2;
  state.caixa_3_notas = c3;
  state.mesa_notas = m;

  b1.counter.textContent = `${c1} (${c1 * 10} reais)`;
  b2.counter.textContent = `${c2} (${c2 * 10} reais)`;
  b3.counter.textContent = `${c3} (${c3 * 10} reais)`;

  noteNodes.forEach((node, i) => {
    const p = getNoteCoords(i, locs[i], locs);
    node.g.setAttribute('transform', `translate(${p.x}, ${p.y})`);
  });
}

for (let i = 0; i < 7; i++) {
  const g = document.createElementNS(svgNS, 'g');
  g.style.cursor = 'grab';
  g.style.touchAction = 'none';

  const hit = document.createElementNS(svgNS, 'rect');
  hit.setAttribute('x', '-4');
  hit.setAttribute('y', '-10');
  hit.setAttribute('width', '52');
  hit.setAttribute('height', '50');
  hit.setAttribute('fill', 'transparent');
  g.appendChild(hit);

  const sh = document.createElementNS(svgNS, 'rect');
  sh.setAttribute('x', '0');
  sh.setAttribute('y', '3');
  sh.setAttribute('width', '44');
  sh.setAttribute('height', '28');
  sh.setAttribute('rx', '5');
  sh.setAttribute('fill', '#047857');
  g.appendChild(sh);

  const rect = document.createElementNS(svgNS, 'rect');
  rect.setAttribute('x', '0');
  rect.setAttribute('y', '0');
  rect.setAttribute('width', '44');
  rect.setAttribute('height', '28');
  rect.setAttribute('rx', '5');
  rect.setAttribute('fill', '#10b981');
  rect.setAttribute('stroke', '#ffffff');
  rect.setAttribute('stroke-width', '1.8');
  g.appendChild(rect);

  const txt = document.createElementNS(svgNS, 'text');
  txt.setAttribute('x', '22');
  txt.setAttribute('y', '14');
  txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  txt.setAttribute('font-size', '14');
  txt.setAttribute('font-weight', '700');
  txt.setAttribute('fill', '#ffffff');
  txt.setAttribute('text-anchor', 'middle');
  txt.setAttribute('dominant-baseline', 'central');
  txt.textContent = '10';
  g.appendChild(txt);

  let dragging = false;
  let ox = 0, oy = 0;

  g.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    dragging = true;
    g.setPointerCapture(e.pointerId);
    g.style.cursor = 'grabbing';
    notesLayer.appendChild(g);
    helpers.playSound('grab');

    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    const locs = (state.noteLocations || ['mesa', 'mesa', 'mesa', 'mesa', 'mesa', 'mesa', 'mesa']).slice();
    const cur = getNoteCoords(i, locs[i], locs);
    ox = svgP.x - cur.x;
    oy = svgP.y - cur.y;
  });

  g.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    const nx = Math.max(4, Math.min(330, svgP.x - ox));
    const ny = Math.max(4, Math.min(225, svgP.y - oy));
    g.setAttribute('transform', `translate(${nx}, ${ny})`);
  });

  function finishStep3Drag(e) {
    if (!dragging) return;
    dragging = false;
    try { g.releasePointerCapture(e.pointerId); } catch (err) {}
    g.style.cursor = 'grab';

    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    const cx = svgP.x - ox + 22;
    const cy = svgP.y - oy + 14;

    const locs = (state.noteLocations || ['mesa', 'mesa', 'mesa', 'mesa', 'mesa', 'mesa', 'mesa']).slice();
    if (cy >= 115 && cx >= 8 && cx <= 128) {
      locs[i] = 'c1';
      helpers.playSound('snap');
    } else if (cy >= 115 && cx > 128 && cx <= 252) {
      locs[i] = 'c2';
      helpers.playSound('snap');
    } else if (cy >= 115 && cx > 252 && cx <= 372) {
      locs[i] = 'c3';
      helpers.playSound('snap');
    } else {
      locs[i] = 'mesa';
      helpers.playSound('release');
    }
    state.noteLocations = locs;
    syncNotes();
    onInteract(Object.assign({}, state));
  }

  g.addEventListener('pointerup', finishStep3Drag);
  g.addEventListener('pointercancel', finishStep3Drag);

  notesLayer.appendChild(g);
  noteNodes.push({ g });
}

syncNotes();
containerEl.appendChild(svg);
},
      validate: function(state) {
const c1 = state.caixa_1_notas || 0;
const c2 = state.caixa_2_notas || 0;
const c3 = state.caixa_3_notas || 0;
const m = state.mesa_notas !== undefined ? state.mesa_notas : 7;

if (c1 === 2 && c2 === 2 && c3 === 2 && m === 1) {
  return {
    isCorrect: true,
    title: 'Excelente observação',
    message: 'Cada amigo recebeu 2 notas de 10 (garantindo 20 reais logo de cara) e sobrou exatamente 1 nota de 10 na mesa. Essa sobra será trocada mais tarde por moedas para continuar a partilha!'
  };
}
if (m === 0) {
  return {
    isCorrect: false,
    title: 'Alguém recebeu mais',
    message: 'Como temos 7 notas para 3 caixas, é impossível dar a sétima nota para alguém sem deixar um dos amigos com mais dinheiro que os outros. O que deve acontecer com essa nota que sobrou?'
  };
}
if (c1 !== c2 || c2 !== c3) {
  return {
    isCorrect: false,
    title: 'Quantidades desiguais',
    message: 'Lembre-se de que a divisão precisa ser justa: todos os amigos devem receber exatamente o mesmo número de notas de dez reais.'
  };
}
return {
  isCorrect: false,
  title: 'Partilha justa',
  message: 'Coloque o maior número igual de notas em cada uma das três caixas e deixe o que não for possível dividir sobre a mesa.'
};
}
    },
    {
      stepId: "step-4-o-principio-do-maior-valor",
      stepType: "conceptual_screen",
      title: "O segredo da divisão rápida",
      pedagogicalIntent: "Formalizar conceitualmente o princípio de começar a divisão pela ordem de maior grandeza para estabelecer uma base sólida e imediata.",
      hook: "Quando atacamos o maior valor disponível primeiro, enxugamos o problema e descobrimos a base do valor de cada participante.",
      instruction: "Observe como a partilha das notas maiores define a maior parte do resultado antes mesmo de olharmos para os trocados.",
      fillBlankTarget: "",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.style.width = '100%';
svg.style.height = 'auto';

const defs = document.createElementNS(svgNS, 'defs');
const marker = document.createElementNS(svgNS, 'marker');
marker.setAttribute('id', 'arrow-blue');
marker.setAttribute('viewBox', '0 0 10 10');
marker.setAttribute('refX', '6');
marker.setAttribute('refY', '5');
marker.setAttribute('markerWidth', '6');
marker.setAttribute('markerHeight', '6');
marker.setAttribute('orient', 'auto-start-reverse');
const pathM = document.createElementNS(svgNS, 'path');
pathM.setAttribute('d', 'M 0 1 L 10 5 L 0 9 z');
pathM.setAttribute('fill', '#2563eb');
marker.appendChild(pathM);
defs.appendChild(marker);
svg.appendChild(defs);

// Coluna 1: Centenas (100)
const c1Shadow = document.createElementNS(svgNS, 'rect');
c1Shadow.setAttribute('x', '18');
c1Shadow.setAttribute('y', '36');
c1Shadow.setAttribute('width', '96');
c1Shadow.setAttribute('height', '150');
c1Shadow.setAttribute('rx', '16');
c1Shadow.setAttribute('fill', '#0f172a');
svg.appendChild(c1Shadow);

const c1Body = document.createElementNS(svgNS, 'rect');
c1Body.setAttribute('x', '18');
c1Body.setAttribute('y', '30');
c1Body.setAttribute('width', '96');
c1Body.setAttribute('height', '150');
c1Body.setAttribute('rx', '16');
c1Body.setAttribute('fill', '#1e293b');
svg.appendChild(c1Body);

const n100 = document.createElementNS(svgNS, 'rect');
n100.setAttribute('x', '31');
n100.setAttribute('y', '52');
n100.setAttribute('width', '70');
n100.setAttribute('height', '42');
n100.setAttribute('rx', '8');
n100.setAttribute('fill', '#2563eb');
n100.setAttribute('stroke', '#ffffff');
n100.setAttribute('stroke-width', '2');
svg.appendChild(n100);

const t100 = document.createElementNS(svgNS, 'text');
t100.setAttribute('x', '66');
t100.setAttribute('y', '73');
t100.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
t100.setAttribute('font-size', '20');
t100.setAttribute('font-weight', '700');
t100.setAttribute('fill', '#ffffff');
t100.setAttribute('text-anchor', 'middle');
t100.setAttribute('dominant-baseline', 'central');
t100.textContent = '100';
svg.appendChild(t100);

const b1Badge = document.createElementNS(svgNS, 'rect');
b1Badge.setAttribute('x', '31');
b1Badge.setAttribute('y', '120');
b1Badge.setAttribute('width', '70');
b1Badge.setAttribute('height', '34');
b1Badge.setAttribute('rx', '8');
b1Badge.setAttribute('fill', '#eff6ff');
svg.appendChild(b1Badge);

const b1Txt = document.createElementNS(svgNS, 'text');
b1Txt.setAttribute('x', '66');
b1Txt.setAttribute('y', '137');
b1Txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
b1Txt.setAttribute('font-size', '18');
b1Txt.setAttribute('font-weight', '700');
b1Txt.setAttribute('fill', '#2563eb');
b1Txt.setAttribute('text-anchor', 'middle');
b1Txt.setAttribute('dominant-baseline', 'central');
b1Txt.textContent = '1º';
svg.appendChild(b1Txt);

// Seta 1 -> 2
const arr1 = document.createElementNS(svgNS, 'line');
arr1.setAttribute('x1', '120');
arr1.setAttribute('y1', '105');
arr1.setAttribute('x2', '136');
arr1.setAttribute('y2', '105');
arr1.setAttribute('stroke', '#2563eb');
arr1.setAttribute('stroke-width', '3');
arr1.setAttribute('marker-end', 'url(#arrow-blue)');
svg.appendChild(arr1);

// Coluna 2: Dezenas (10)
const c2Shadow = document.createElementNS(svgNS, 'rect');
c2Shadow.setAttribute('x', '142');
c2Shadow.setAttribute('y', '36');
c2Shadow.setAttribute('width', '96');
c2Shadow.setAttribute('height', '150');
c2Shadow.setAttribute('rx', '16');
c2Shadow.setAttribute('fill', '#cbd5e1');
svg.appendChild(c2Shadow);

const c2Body = document.createElementNS(svgNS, 'rect');
c2Body.setAttribute('x', '142');
c2Body.setAttribute('y', '30');
c2Body.setAttribute('width', '96');
c2Body.setAttribute('height', '150');
c2Body.setAttribute('rx', '16');
c2Body.setAttribute('fill', '#f8fafc');
c2Body.setAttribute('stroke', '#94a3b8');
c2Body.setAttribute('stroke-width', '2');
svg.appendChild(c2Body);

const n10 = document.createElementNS(svgNS, 'rect');
n10.setAttribute('x', '155');
n10.setAttribute('y', '52');
n10.setAttribute('width', '70');
n10.setAttribute('height', '42');
n10.setAttribute('rx', '8');
n10.setAttribute('fill', '#10b981');
n10.setAttribute('stroke', '#ffffff');
n10.setAttribute('stroke-width', '2');
svg.appendChild(n10);

const t10 = document.createElementNS(svgNS, 'text');
t10.setAttribute('x', '190');
t10.setAttribute('y', '73');
t10.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
t10.setAttribute('font-size', '20');
t10.setAttribute('font-weight', '700');
t10.setAttribute('fill', '#ffffff');
t10.setAttribute('text-anchor', 'middle');
t10.setAttribute('dominant-baseline', 'central');
t10.textContent = '10';
svg.appendChild(t10);

const b2Badge = document.createElementNS(svgNS, 'rect');
b2Badge.setAttribute('x', '155');
b2Badge.setAttribute('y', '120');
b2Badge.setAttribute('width', '70');
b2Badge.setAttribute('height', '34');
b2Badge.setAttribute('rx', '8');
b2Badge.setAttribute('fill', '#f1f5f9');
svg.appendChild(b2Badge);

const b2Txt = document.createElementNS(svgNS, 'text');
b2Txt.setAttribute('x', '190');
b2Txt.setAttribute('y', '137');
b2Txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
b2Txt.setAttribute('font-size', '18');
b2Txt.setAttribute('font-weight', '700');
b2Txt.setAttribute('fill', '#475569');
b2Txt.setAttribute('text-anchor', 'middle');
b2Txt.setAttribute('dominant-baseline', 'central');
b2Txt.textContent = '2º';
svg.appendChild(b2Txt);

// Seta 2 -> 3
const arr2 = document.createElementNS(svgNS, 'line');
arr2.setAttribute('x1', '244');
arr2.setAttribute('y1', '105');
arr2.setAttribute('x2', '260');
arr2.setAttribute('y2', '105');
arr2.setAttribute('stroke', '#2563eb');
arr2.setAttribute('stroke-width', '3');
arr2.setAttribute('marker-end', 'url(#arrow-blue)');
svg.appendChild(arr2);

// Coluna 3: Unidades (1)
const c3Shadow = document.createElementNS(svgNS, 'rect');
c3Shadow.setAttribute('x', '266');
c3Shadow.setAttribute('y', '36');
c3Shadow.setAttribute('width', '96');
c3Shadow.setAttribute('height', '150');
c3Shadow.setAttribute('rx', '16');
c3Shadow.setAttribute('fill', '#cbd5e1');
svg.appendChild(c3Shadow);

const c3Body = document.createElementNS(svgNS, 'rect');
c3Body.setAttribute('x', '266');
c3Body.setAttribute('y', '30');
c3Body.setAttribute('width', '96');
c3Body.setAttribute('height', '150');
c3Body.setAttribute('rx', '16');
c3Body.setAttribute('fill', '#f8fafc');
c3Body.setAttribute('stroke', '#94a3b8');
c3Body.setAttribute('stroke-width', '2');
svg.appendChild(c3Body);

const coin = document.createElementNS(svgNS, 'circle');
coin.setAttribute('cx', '314');
coin.setAttribute('cy', '73');
coin.setAttribute('r', '21');
coin.setAttribute('fill', '#f59e0b');
coin.setAttribute('stroke', '#fef3c7');
coin.setAttribute('stroke-width', '2');
svg.appendChild(coin);

const t1 = document.createElementNS(svgNS, 'text');
t1.setAttribute('x', '314');
t1.setAttribute('y', '73');
t1.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
t1.setAttribute('font-size', '20');
t1.setAttribute('font-weight', '700');
t1.setAttribute('fill', '#78350f');
t1.setAttribute('text-anchor', 'middle');
t1.setAttribute('dominant-baseline', 'central');
t1.textContent = '1';
svg.appendChild(t1);

const b3Badge = document.createElementNS(svgNS, 'rect');
b3Badge.setAttribute('x', '279');
b3Badge.setAttribute('y', '120');
b3Badge.setAttribute('width', '70');
b3Badge.setAttribute('height', '34');
b3Badge.setAttribute('rx', '8');
b3Badge.setAttribute('fill', '#f1f5f9');
svg.appendChild(b3Badge);

const b3Txt = document.createElementNS(svgNS, 'text');
b3Txt.setAttribute('x', '314');
b3Txt.setAttribute('y', '137');
b3Txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
b3Txt.setAttribute('font-size', '18');
b3Txt.setAttribute('font-weight', '700');
b3Txt.setAttribute('fill', '#475569');
b3Txt.setAttribute('text-anchor', 'middle');
b3Txt.setAttribute('dominant-baseline', 'central');
b3Txt.textContent = '3º';
svg.appendChild(b3Txt);

containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.textContent = 'Começar pelas notas de maior valor garante a maior fatia do resultado logo no primeiro passo, deixando apenas os valores menores e eventuais trocas para o fechamento da conta.';
containerEl.appendChild(quote);
},
      validate: function(state) {
return {
  isCorrect: true,
  title: 'Princípio compreendido',
  message: 'Esse é exatamente o coração do Método da Chave: começamos sempre da esquerda para a direita, das maiores fatias para as menores!'
};
}
    },
    {
      stepId: "step-5-organizando-a-partilha",
      stepType: "drag_order",
      title: "A ordem natural dos passos",
      pedagogicalIntent: "Sequenciar de forma lógica e causal as etapas completas de uma partilha por ordens de valor.",
      hook: "Imagine que você precisa dividir 528 reais entre 4 pessoas usando notas de 100, notas de 10 e moedas de 1 real.",
      instruction: "Organize os passos abaixo na ordem lógica correta, do primeiro movimento até a finalização da partilha.",
      fillBlankTarget: "",
      initialState: {"order": ["passo-troca", "passo-cem", "passo-um", "passo-dez"]},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 95');
svg.style.width = '100%';
svg.style.height = 'auto';

const defs = document.createElementNS(svgNS, 'defs');
const marker = document.createElementNS(svgNS, 'marker');
marker.setAttribute('id', 'arrow-seq');
marker.setAttribute('viewBox', '0 0 10 10');
marker.setAttribute('refX', '6');
marker.setAttribute('refY', '5');
marker.setAttribute('markerWidth', '6');
marker.setAttribute('markerHeight', '6');
marker.setAttribute('orient', 'auto-start-reverse');
const pathM = document.createElementNS(svgNS, 'path');
pathM.setAttribute('d', 'M 0 1 L 10 5 L 0 9 z');
pathM.setAttribute('fill', '#2563eb');
marker.appendChild(pathM);
defs.appendChild(marker);
svg.appendChild(defs);

// Ícone 100
const r100 = document.createElementNS(svgNS, 'rect');
r100.setAttribute('x', '35');
r100.setAttribute('y', '24');
r100.setAttribute('width', '68');
r100.setAttribute('height', '42');
r100.setAttribute('rx', '8');
r100.setAttribute('fill', '#2563eb');
svg.appendChild(r100);

const t100 = document.createElementNS(svgNS, 'text');
t100.setAttribute('x', '69');
t100.setAttribute('y', '45');
t100.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
t100.setAttribute('font-size', '18');
t100.setAttribute('font-weight', '700');
t100.setAttribute('fill', '#ffffff');
t100.setAttribute('text-anchor', 'middle');
t100.setAttribute('dominant-baseline', 'central');
t100.textContent = '100';
svg.appendChild(t100);

const a1 = document.createElementNS(svgNS, 'line');
a1.setAttribute('x1', '115');
a1.setAttribute('y1', '45');
a1.setAttribute('x2', '145');
a1.setAttribute('y2', '45');
a1.setAttribute('stroke', '#2563eb');
a1.setAttribute('stroke-width', '2.5');
a1.setAttribute('marker-end', 'url(#arrow-seq)');
svg.appendChild(a1);

// Ícone 10
const r10 = document.createElementNS(svgNS, 'rect');
r10.setAttribute('x', '156');
r10.setAttribute('y', '24');
r10.setAttribute('width', '68');
r10.setAttribute('height', '42');
r10.setAttribute('rx', '8');
r10.setAttribute('fill', '#10b981');
svg.appendChild(r10);

const t10 = document.createElementNS(svgNS, 'text');
t10.setAttribute('x', '190');
t10.setAttribute('y', '45');
t10.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
t10.setAttribute('font-size', '18');
t10.setAttribute('font-weight', '700');
t10.setAttribute('fill', '#ffffff');
t10.setAttribute('text-anchor', 'middle');
t10.setAttribute('dominant-baseline', 'central');
t10.textContent = '10';
svg.appendChild(t10);

const a2 = document.createElementNS(svgNS, 'line');
a2.setAttribute('x1', '236');
a2.setAttribute('y1', '45');
a2.setAttribute('x2', '266');
a2.setAttribute('y2', '45');
a2.setAttribute('stroke', '#2563eb');
a2.setAttribute('stroke-width', '2.5');
a2.setAttribute('marker-end', 'url(#arrow-seq)');
svg.appendChild(a2);

// Ícone 1
const c1 = document.createElementNS(svgNS, 'circle');
c1.setAttribute('cx', '305');
c1.setAttribute('cy', '45');
c1.setAttribute('r', '21');
c1.setAttribute('fill', '#f59e0b');
svg.appendChild(c1);

const t1 = document.createElementNS(svgNS, 'text');
t1.setAttribute('x', '305');
t1.setAttribute('y', '45');
t1.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
t1.setAttribute('font-size', '18');
t1.setAttribute('font-weight', '700');
t1.setAttribute('fill', '#78350f');
t1.setAttribute('text-anchor', 'middle');
t1.setAttribute('dominant-baseline', 'central');
t1.textContent = '1';
svg.appendChild(t1);

containerEl.appendChild(svg);

const itemsData = {
  'passo-cem': 'Repartir as 5 notas de 100 reais, entregando 1 nota para cada pessoa.',
  'passo-troca': 'Pegar a 1 nota de 100 que sobrou e trocá-la por 10 notas de 10 reais.',
  'passo-dez': 'Juntar todas as notas de 10 reais e dividi-las entre as 4 pessoas.',
  'passo-um': 'Dividir as moedas de 1 real que restaram no final.'
};

const listEl = document.createElement('div');
listEl.className = 'order-list';
containerEl.appendChild(listEl);

function rebuildOrderUI() {
  listEl.innerHTML = '';
  const currentOrder = (state.order || ['passo-troca', 'passo-cem', 'passo-um', 'passo-dez']).slice();

  currentOrder.forEach((itemId, idx) => {
    const row = document.createElement('div');
    row.className = 'order-item';

    const left = document.createElement('div');
    left.className = 'order-item-left';

    const badge = document.createElement('span');
    badge.className = 'order-badge-idx';
    badge.textContent = String(idx + 1);

    const text = document.createElement('span');
    text.className = 'order-item-text';
    text.textContent = itemsData[itemId] || '';

    left.appendChild(badge);
    left.appendChild(text);

    const controls = document.createElement('div');
    controls.className = 'order-controls';

    const btnUp = document.createElement('button');
    btnUp.type = 'button';
    btnUp.className = 'btn-order-move';
    btnUp.textContent = '▲';
    btnUp.disabled = idx === 0;
    btnUp.addEventListener('click', () => {
      if (idx <= 0) return;
      const arr = (state.order || []).slice();
      const temp = arr[idx - 1];
      arr[idx - 1] = arr[idx];
      arr[idx] = temp;
      state.order = arr;
      helpers.playSound('tick');
      onInteract(Object.assign({}, state, { order: arr }));
      rebuildOrderUI();
    });

    const btnDown = document.createElement('button');
    btnDown.type = 'button';
    btnDown.className = 'btn-order-move';
    btnDown.textContent = '▼';
    btnDown.disabled = idx === currentOrder.length - 1;
    btnDown.addEventListener('click', () => {
      if (idx >= currentOrder.length - 1) return;
      const arr = (state.order || []).slice();
      const temp = arr[idx + 1];
      arr[idx + 1] = arr[idx];
      arr[idx] = temp;
      state.order = arr;
      helpers.playSound('tick');
      onInteract(Object.assign({}, state, { order: arr }));
      rebuildOrderUI();
    });

    controls.appendChild(btnUp);
    controls.appendChild(btnDown);

    row.appendChild(left);
    row.appendChild(controls);
    listEl.appendChild(row);
  });
}

rebuildOrderUI();
},
      validate: function(state) {
const order = state.order || [];
const target = ['passo-cem', 'passo-troca', 'passo-dez', 'passo-um'];
const isExact = order.length === target.length && order.every((v, i) => v === target[i]);

if (isExact) {
  return {
    isCorrect: true,
    title: 'Sequência impecável',
    message: 'Você reconstruiu perfeitamente o caminho: primeiro resolvemos as centenas, trocamos o que restou para somar às dezenas e deixamos as unidades para o fechamento!'
  };
}
if (order[0] === 'passo-um') {
  return {
    isCorrect: false,
    title: 'Atenção ao ponto de partida',
    message: 'Lembre-se da nossa regra de ouro: por qual tipo de cédula devemos começar para garantir o maior valor de imediato?'
  };
}
if (order.indexOf('passo-troca') < order.indexOf('passo-cem')) {
  return {
    isCorrect: false,
    title: 'O que veio antes?',
    message: 'Só podemos trocar a nota de 100 que sobrou depois que já tentamos distribuir todas as notas de 100 entre as pessoas.'
  };
}
return {
  isCorrect: false,
  title: 'Verifique a sequência',
  message: 'Pense no fluxo do dinheiro: comece pelas maiores cédulas, resolva a sobra e termine nos trocados.'
};
}
    },
    {
      stepId: "step-6-verificacao-imediata",
      stepType: "multiple_choice",
      title: "O valor imediato em mãos",
      pedagogicalIntent: "Calcular mentalmente quanto cada pessoa recebe de imediato ao focar exclusivamente no maior valor disponível.",
      hook: "Uma equipe de 4 colegas vai dividir 840 reais. O valor é composto por 8 notas de 100 reais e 4 notas de 10 reais.",
      instruction: "Ao começar a divisão pelas notas de maior valor, quanto dinheiro cada colega já recebe de imediato em mãos no primeiro passo?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 190');
svg.style.width = '100%';
svg.style.height = 'auto';

// 8 notas de 100 reais dispostas em 2 linhas de 4 no topo
for (let row = 0; row < 2; row++) {
  for (let col = 0; col < 4; col++) {
    const x = 35 + col * 82;
    const y = 14 + row * 40;

    const sh = document.createElementNS(svgNS, 'rect');
    sh.setAttribute('x', x);
    sh.setAttribute('y', y + 3);
    sh.setAttribute('width', '64');
    sh.setAttribute('height', '32');
    sh.setAttribute('rx', '6');
    sh.setAttribute('fill', '#1e40af');
    svg.appendChild(sh);

    const r = document.createElementNS(svgNS, 'rect');
    r.setAttribute('x', x);
    r.setAttribute('y', y);
    r.setAttribute('width', '64');
    r.setAttribute('height', '32');
    r.setAttribute('rx', '6');
    r.setAttribute('fill', '#2563eb');
    r.setAttribute('stroke', '#ffffff');
    r.setAttribute('stroke-width', '1.8');
    svg.appendChild(r);

    const t = document.createElementNS(svgNS, 'text');
    t.setAttribute('x', x + 32);
    t.setAttribute('y', y + 16);
    t.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    t.setAttribute('font-size', '14');
    t.setAttribute('font-weight', '700');
    t.setAttribute('fill', '#ffffff');
    t.setAttribute('text-anchor', 'middle');
    t.setAttribute('dominant-baseline', 'central');
    t.textContent = '100';
    svg.appendChild(t);
  }
}

// 4 silhuetas de colegas na parte inferior
for (let i = 0; i < 4; i++) {
  const cx = 67 + i * 82;
  const head = document.createElementNS(svgNS, 'circle');
  head.setAttribute('cx', cx);
  head.setAttribute('cy', '130');
  head.setAttribute('r', '14');
  head.setAttribute('fill', '#334155');
  svg.appendChild(head);

  const shoulders = document.createElementNS(svgNS, 'path');
  shoulders.setAttribute('d', `M ${cx - 24} 175 C ${cx - 24} 152, ${cx + 24} 152, ${cx + 24} 175 Z`);
  shoulders.setAttribute('fill', '#1e293b');
  svg.appendChild(shoulders);
}

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: '20 reais' },
  { id: 'opt-2', text: '80 reais' },
  { id: 'opt-3', text: '200 reais' },
  { id: 'opt-4', text: '800 reais' }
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
    title: 'Cálculo certeiro',
    message: 'Com 8 notas de 100 para 4 pessoas, cada uma recebe 2 notas de 100. Ou seja: 200 reais garantidos na hora para cada um, restando apenas os 40 reais para a etapa seguinte!'
  };
}
if (state.selectedOption === 'opt-4') {
  return {
    isCorrect: false,
    title: 'Esse é o total das notas',
    message: '800 reais é o valor de todas as notas de 100 juntas. Mas lembre-se: elas precisam ser repartidas igualmente entre os 4 colegas.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Cuidado com o valor da nota',
    message: 'Cada colega recebe 2 notas, mas são notas de 100 reais, não de 10 reais. Quanto valem duas notas de cem juntas?'
  };
}
return {
  isCorrect: false,
  title: 'Pense nas notas de cem',
  message: 'Divida as 8 notas de 100 reais igualmente entre os 4 colegas e veja quanto cada um tem em mãos.'
};
}
    }
  ]
};
