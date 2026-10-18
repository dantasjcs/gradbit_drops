/**
 * Módulo de Lição Interativa: Distribuindo Fichas
 * Curso: entendendo-o-repartir
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "entendendo-o-repartir",
  lessonId: "distribuindo-fichas",
  title: "Distribuindo Fichas",
  description: "Experimente distribuir itens de um em um para descobrir quantos cabem em cada grupo.",
  steps: [
    {
      stepId: "step-1-partilha-inicial",
      stepType: "svg_interactive",
      title: "Uma para você, uma para mim",
      pedagogicalIntent: "Perceber fisicamente que entregar uma ficha por vez para cada recipiente garante que nenhum lado fique em desvantagem, descobrindo o resultado no final do processo.",
      hook: "Quando você vai dividir figurinhas ou cartas com um amigo, qual é a maneira mais segura de garantir que ninguém saia no prejuízo?",
      instruction: "Arraste as 6 fichas da mesa para os dois copos, alternando uma de cada vez entre eles, até a mesa ficar vazia.",
      fillBlankTarget: "",
      initialState: {"tokens":[{"id":0,"loc":"mesa"},{"id":1,"loc":"mesa"},{"id":2,"loc":"mesa"},{"id":3,"loc":"mesa"},{"id":4,"loc":"mesa"},{"id":5,"loc":"mesa"}],"copoA_count":0,"copoB_count":0,"mesa_count":6},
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

const tableShelf = document.createElementNS(svgNS, 'rect');
tableShelf.setAttribute('x', '25');
tableShelf.setAttribute('y', '16');
tableShelf.setAttribute('width', '330');
tableShelf.setAttribute('height', '68');
tableShelf.setAttribute('rx', '14');
tableShelf.setAttribute('fill', '#f8fafc');
tableShelf.setAttribute('stroke', '#cbd5e1');
tableShelf.setAttribute('stroke-width', '2');
tableShelf.setAttribute('stroke-dasharray', '5,5');
svg.appendChild(tableShelf);

const bench = document.createElementNS(svgNS, 'rect');
bench.setAttribute('x', '15');
bench.setAttribute('y', '238');
bench.setAttribute('width', '350');
bench.setAttribute('height', '12');
bench.setAttribute('rx', '6');
bench.setAttribute('fill', '#cbd5e1');
svg.appendChild(bench);

function createCup(x, y, label) {
  const g = document.createElementNS(svgNS, 'g');
  const shadow = document.createElementNS(svgNS, 'rect');
  shadow.setAttribute('x', x);
  shadow.setAttribute('y', y + 5);
  shadow.setAttribute('width', '120');
  shadow.setAttribute('height', '115');
  shadow.setAttribute('rx', '16');
  shadow.setAttribute('fill', '#cbd5e1');
  g.appendChild(shadow);

  const body = document.createElementNS(svgNS, 'rect');
  body.setAttribute('x', x);
  body.setAttribute('y', y);
  body.setAttribute('width', '120');
  body.setAttribute('height', '115');
  body.setAttribute('rx', '16');
  body.setAttribute('fill', '#eff6ff');
  body.setAttribute('stroke', '#3b82f6');
  body.setAttribute('stroke-width', '2.5');
  g.appendChild(body);

  const rim = document.createElementNS(svgNS, 'rect');
  rim.setAttribute('x', x - 4);
  rim.setAttribute('y', y - 4);
  rim.setAttribute('width', '128');
  rim.setAttribute('height', '10');
  rim.setAttribute('rx', '5');
  rim.setAttribute('fill', '#2563eb');
  g.appendChild(rim);

  const txt = document.createElementNS(svgNS, 'text');
  txt.setAttribute('x', x + 60);
  txt.setAttribute('y', y + 24);
  txt.setAttribute('fill', '#1e40af');
  txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  txt.setAttribute('font-size', '16');
  txt.setAttribute('font-weight', '700');
  txt.setAttribute('text-anchor', 'middle');
  txt.setAttribute('dominant-baseline', 'central');
  txt.textContent = label;
  g.appendChild(txt);

  const badge = document.createElementNS(svgNS, 'circle');
  badge.setAttribute('cx', x + 100);
  badge.setAttribute('cy', y + 24);
  badge.setAttribute('r', '13');
  badge.setAttribute('fill', '#2563eb');
  g.appendChild(badge);

  const countTxt = document.createElementNS(svgNS, 'text');
  countTxt.setAttribute('x', x + 100);
  countTxt.setAttribute('y', y + 24);
  countTxt.setAttribute('fill', '#ffffff');
  countTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  countTxt.setAttribute('font-size', '14');
  countTxt.setAttribute('font-weight', '700');
  countTxt.setAttribute('text-anchor', 'middle');
  countTxt.setAttribute('dominant-baseline', 'central');
  countTxt.textContent = '0';
  g.appendChild(countTxt);

  return { g, countTxt, body };
}

const cupA = createCup(40, 120, 'Copo A');
const cupB = createCup(220, 120, 'Copo B');
svg.appendChild(cupA.g);
svg.appendChild(cupB.g);

const tokensLayer = document.createElementNS(svgNS, 'g');
svg.appendChild(tokensLayer);

const mesaBaseCoords = [
  { x: 65, y: 50 },
  { x: 115, y: 50 },
  { x: 165, y: 50 },
  { x: 215, y: 50 },
  { x: 265, y: 50 },
  { x: 315, y: 50 }
];

const cupACoords = [
  { x: 75, y: 170 }, { x: 125, y: 170 },
  { x: 75, y: 210 }, { x: 125, y: 210 },
  { x: 100, y: 190 }, { x: 100, y: 220 }
];

const cupBCoords = [
  { x: 255, y: 170 }, { x: 305, y: 170 },
  { x: 255, y: 210 }, { x: 305, y: 210 },
  { x: 280, y: 190 }, { x: 280, y: 220 }
];

if (!state.tokens || state.tokens.length !== 6) {
  state.tokens = [
    { id: 0, loc: 'mesa' }, { id: 1, loc: 'mesa' },
    { id: 2, loc: 'mesa' }, { id: 3, loc: 'mesa' },
    { id: 4, loc: 'mesa' }, { id: 5, loc: 'mesa' }
  ];
}

const tokenNodes = [];

function getTargetPos(tokenObj, idxInGroup) {
  if (tokenObj.loc === 'copoA') return cupACoords[idxInGroup % cupACoords.length];
  if (tokenObj.loc === 'copoB') return cupBCoords[idxInGroup % cupBCoords.length];
  return mesaBaseCoords[tokenObj.id];
}

function syncPositions() {
  let aIdx = 0, bIdx = 0, mCount = 0;
  state.tokens.forEach((t, i) => {
    let pos;
    if (t.loc === 'copoA') {
      pos = getTargetPos(t, aIdx++);
    } else if (t.loc === 'copoB') {
      pos = getTargetPos(t, bIdx++);
    } else {
      mCount++;
      pos = getTargetPos(t, 0);
    }
    const node = tokenNodes[i];
    if (node && !node.dragging) {
      node.setPos(pos.x, pos.y);
    }
  });
  state.copoA_count = aIdx;
  state.copoB_count = bIdx;
  state.mesa_count = mCount;
  cupA.countTxt.textContent = String(aIdx);
  cupB.countTxt.textContent = String(bIdx);
}

state.tokens.forEach((t, idx) => {
  const g = document.createElementNS(svgNS, 'g');
  g.style.cursor = 'grab';
  g.style.touchAction = 'none';

  const touchCircle = document.createElementNS(svgNS, 'circle');
  touchCircle.setAttribute('r', '26');
  touchCircle.setAttribute('fill', 'transparent');
  g.appendChild(touchCircle);

  const shadow = document.createElementNS(svgNS, 'circle');
  shadow.setAttribute('r', '17');
  shadow.setAttribute('cy', '3');
  shadow.setAttribute('fill', '#b45309');
  g.appendChild(shadow);

  const coin = document.createElementNS(svgNS, 'circle');
  coin.setAttribute('r', '17');
  coin.setAttribute('fill', '#f59e0b');
  coin.setAttribute('stroke', '#b45309');
  coin.setAttribute('stroke-width', '2.5');
  g.appendChild(coin);

  const innerRing = document.createElementNS(svgNS, 'circle');
  innerRing.setAttribute('r', '11');
  innerRing.setAttribute('fill', 'none');
  innerRing.setAttribute('stroke', '#fef3c7');
  innerRing.setAttribute('stroke-width', '1.5');
  innerRing.setAttribute('stroke-dasharray', '3,2');
  g.appendChild(innerRing);

  let curX = mesaBaseCoords[idx].x;
  let curY = mesaBaseCoords[idx].y;

  function setPos(x, y) {
    curX = x;
    curY = y;
    g.setAttribute('transform', 'translate(' + x + ',' + y + ')');
  }

  const nodeObj = { g, setPos, dragging: false };
  tokenNodes.push(nodeObj);
  tokensLayer.appendChild(g);

  let offsetX = 0;
  let offsetY = 0;
  let startPt = { x: 0, y: 0 };
  let hasMoved = false;

  g.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    g.setPointerCapture(e.pointerId);
    nodeObj.dragging = true;
    hasMoved = false;
    g.style.cursor = 'grabbing';
    tokensLayer.appendChild(g);
    helpers.playSound('grab');

    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    startPt = { x: svgP.x, y: svgP.y };
    offsetX = svgP.x - curX;
    offsetY = svgP.y - curY;
  });

  g.addEventListener('pointermove', (e) => {
    if (!nodeObj.dragging) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    if (Math.hypot(svgP.x - startPt.x, svgP.y - startPt.y) > 6) {
      hasMoved = true;
    }
    const nx = Math.max(24, Math.min(356, svgP.x - offsetX));
    const ny = Math.max(24, Math.min(236, svgP.y - offsetY));
    setPos(nx, ny);
  });

  function finishDrag(e) {
    if (!nodeObj.dragging) return;
    nodeObj.dragging = false;
    try { g.releasePointerCapture(e.pointerId); } catch (err) {}
    g.style.cursor = 'grab';

    if (!hasMoved) {
      // Tap-to-move: alterna para o copo com menos fichas ou volta para a mesa
      const loc = state.tokens[idx].loc;
      if (loc === 'mesa') {
        const cA = state.tokens.filter(t => t.loc === 'copoA').length;
        const cB = state.tokens.filter(t => t.loc === 'copoB').length;
        state.tokens[idx].loc = cA <= cB ? 'copoA' : 'copoB';
        helpers.playSound('snap');
      } else {
        state.tokens[idx].loc = 'mesa';
        helpers.playSound('release');
      }
    } else {
      if (curX >= 35 && curX <= 165 && curY >= 110 && curY <= 245) {
        state.tokens[idx].loc = 'copoA';
        helpers.playSound('snap');
      } else if (curX >= 215 && curX <= 345 && curY >= 110 && curY <= 245) {
        state.tokens[idx].loc = 'copoB';
        helpers.playSound('snap');
      } else {
        state.tokens[idx].loc = 'mesa';
        helpers.playSound('release');
      }
    }
    syncPositions();
    onInteract(Object.assign({}, state));
  }

  g.addEventListener('pointerup', finishDrag);
  g.addEventListener('pointercancel', finishDrag);
});

syncPositions();
containerEl.appendChild(svg);
},
      validate: function(state) {
const a = state.copoA_count || 0;
const b = state.copoB_count || 0;
const m = state.mesa_count !== undefined ? state.mesa_count : 6;

if (a === 3 && b === 3 && m === 0) {
  return {
    isCorrect: true,
    title: 'Partilha equilibrada',
    message: 'Ao entregar uma ficha para cada lado em rodadas, as 6 fichas se acomodaram naturalmente em 3 para cada copo, sem sobras e sem discussões.'
  };
}
if (m > 0) {
  return {
    isCorrect: false,
    title: 'Ainda restam itens na mesa',
    message: 'Enquanto houver fichas disponíveis para entregar a todos os copos, a rodada pode continuar. Distribua as que sobraram.'
  };
}
if (a !== b) {
  return {
    isCorrect: false,
    title: 'Observe o equilíbrio',
    message: 'Se um copo recebeu mais peças do que o outro na primeira rodada, como podemos garantir que ambos tenham exatamente a mesma quantia ao final?'
  };
}
return {
  isCorrect: false,
  title: 'Distribuição desigual',
  message: 'Experimente distribuir uma para o Copo A, depois uma para o Copo B, repetindo essa rodada até que a mesa fique completamente limpa.'
};
}
    },
    {
      stepId: "step-2-ciclo-das-rodadas",
      stepType: "drag_order",
      title: "O ritmo da partilha",
      pedagogicalIntent: "Organizar mentalmente a lógica sequencial e o encadeamento causal de uma partilha justa por etapas sucessivas.",
      hook: "Repartir não é dar um palpite de quanto cada um deve ganhar, mas seguir um ritmo constante até o monte acabar.",
      instruction: "Ordene as etapas do processo de distribuição justa, do primeiro passo até a conclusão.",
      fillBlankTarget: "",
      initialState: {"order":["passo-rodada","passo-contar","passo-reunir","passo-repetir"]},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 120');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 14px auto';

svg.innerHTML = `
  <defs>
    <marker id="arrow-cycle" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>
  <rect x="65" y="14" width="250" height="92" rx="20" fill="#0f172a" />
  <rect x="65" y="10" width="250" height="92" rx="20" fill="#1e293b" stroke="#334155" stroke-width="2" />
  <path d="M 125 56 C 125 26, 255 26, 255 56" fill="none" stroke="#3b82f6" stroke-width="2.5" stroke-dasharray="4,4" marker-end="url(#arrow-cycle)" />
  <path d="M 255 62 C 255 92, 125 92, 125 62" fill="none" stroke="#3b82f6" stroke-width="2.5" stroke-dasharray="4,4" marker-end="url(#arrow-cycle)" />
  <g transform="translate(155, 36) rotate(-10)">
    <rect x="0" y="3" width="30" height="42" rx="5" fill="#0f172a" />
    <rect x="0" y="0" width="30" height="42" rx="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <circle cx="15" cy="21" r="6" fill="#f59e0b" />
  </g>
  <g transform="translate(175, 33)">
    <rect x="0" y="3" width="30" height="42" rx="5" fill="#0f172a" />
    <rect x="0" y="0" width="30" height="42" rx="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <circle cx="15" cy="21" r="6" fill="#2563eb" />
  </g>
  <g transform="translate(195, 36) rotate(10)">
    <rect x="0" y="3" width="30" height="42" rx="5" fill="#0f172a" />
    <rect x="0" y="0" width="30" height="42" rx="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <circle cx="15" cy="21" r="6" fill="#10b981" />
  </g>
`;
containerEl.appendChild(svg);

const itemsMap = {
  'passo-reunir': 'Reunir todas as fichas no centro da mesa',
  'passo-rodada': 'Entregar 1 ficha para cada participante na rodada',
  'passo-repetir': 'Repetir as rodadas enquanto houver fichas suficientes',
  'passo-contar': 'Contar quantas fichas cada grupo recebeu ao final'
};

if (!Array.isArray(state.order) || state.order.length !== 4) {
  state.order = ['passo-rodada', 'passo-contar', 'passo-reunir', 'passo-repetir'];
}

const listEl = document.createElement('div');
listEl.className = 'order-list';
containerEl.appendChild(listEl);

function rebuildOrderUI() {
  listEl.innerHTML = '';
  const currentOrder = state.order.slice();
  currentOrder.forEach((itemId, idx) => {
    const row = document.createElement('div');
    row.className = 'order-item';

    const left = document.createElement('div');
    left.className = 'order-item-left';

    const badge = document.createElement('span');
    badge.className = 'order-badge-idx';
    badge.textContent = String(idx + 1);

    const textSpan = document.createElement('span');
    textSpan.className = 'order-item-text';
    textSpan.textContent = itemsMap[itemId] || itemId;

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
        const arr = state.order.slice();
        const temp = arr[idx - 1];
        arr[idx - 1] = arr[idx];
        arr[idx] = temp;
        state.order = arr;
        helpers.playSound('tick');
        onInteract(Object.assign({}, state));
        rebuildOrderUI();
      }
    });

    const btnDown = document.createElement('button');
    btnDown.type = 'button';
    btnDown.className = 'btn-order-move';
    btnDown.textContent = '▼';
    btnDown.disabled = idx === currentOrder.length - 1;
    btnDown.addEventListener('click', () => {
      if (idx < currentOrder.length - 1) {
        const arr = state.order.slice();
        const temp = arr[idx + 1];
        arr[idx + 1] = arr[idx];
        arr[idx] = temp;
        state.order = arr;
        helpers.playSound('tick');
        onInteract(Object.assign({}, state));
        rebuildOrderUI();
      }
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
const target = ['passo-reunir', 'passo-rodada', 'passo-repetir', 'passo-contar'];
const isCorrect = order.length === target.length && order.every((v, i) => v === target[i]);

if (isCorrect) {
  return {
    isCorrect: true,
    title: 'Sequência impecável',
    message: 'Primeiro reunimos o total, entregamos uma unidade para cada participante por rodada, repetimos o ciclo enquanto houver peças e contamos o total recebido por cada um.'
  };
}
if (order[0] === 'passo-contar' || order[1] === 'passo-contar') {
  return {
    isCorrect: false,
    title: 'Antes ou depois da entrega?',
    message: 'Pense no momento em que você sabe quantas fichas cada jogador recebeu. Isso acontece antes de começar ou só depois que a mesa esvazia?'
  };
}
if (order.indexOf('passo-repetir') < order.indexOf('passo-rodada')) {
  return {
    isCorrect: false,
    title: 'Qual ação vem primeiro?',
    message: 'Para poder repetir um ciclo com todos os participantes, precisamos primeiro concluir a primeira rodada completa de entrega.'
  };
}
return {
  isCorrect: false,
  title: 'Ajuste a ordem lógica',
  message: 'Acompanhe o que você faria com as mãos em um jogo de tabuleiro: juntar as peças, dar uma a cada amigo, rodar novamente e só então ver o saldo de cada um.'
};
}
    },
    {
      stepId: "step-3-tres-recipientes",
      stepType: "svg_interactive",
      title: "Mais peças na roda",
      pedagogicalIntent: "Aplicar a mesma intuição de distribuição por rodadas em um cenário com maior quantidade de itens e mais grupos receptores.",
      hook: "E se agora tivermos 3 amigos na partida é um monte maior de fichas no centro?",
      instruction: "Distribua as 12 fichas entre as 3 bandejas coloridas, colocando uma em cada bandeja a cada rodada.",
      fillBlankTarget: "",
      initialState: {"tokens":[{"id":0,"loc":"monte"},{"id":1,"loc":"monte"},{"id":2,"loc":"monte"},{"id":3,"loc":"monte"},{"id":4,"loc":"monte"},{"id":5,"loc":"monte"},{"id":6,"loc":"monte"},{"id":7,"loc":"monte"},{"id":8,"loc":"monte"},{"id":9,"loc":"monte"},{"id":10,"loc":"monte"},{"id":11,"loc":"monte"}],"bandeja1_count":0,"bandeja2_count":0,"bandeja3_count":0,"monte_count":12},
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

const topBox = document.createElementNS(svgNS, 'rect');
topBox.setAttribute('x', '25');
topBox.setAttribute('y', '10');
topBox.setAttribute('width', '330');
topBox.setAttribute('height', '95');
topBox.setAttribute('rx', '14');
topBox.setAttribute('fill', '#f8fafc');
topBox.setAttribute('stroke', '#cbd5e1');
topBox.setAttribute('stroke-width', '2');
topBox.setAttribute('stroke-dasharray', '4,4');
svg.appendChild(topBox);

function createTray(x, y, label) {
  const g = document.createElementNS(svgNS, 'g');
  const shadow = document.createElementNS(svgNS, 'rect');
  shadow.setAttribute('x', x);
  shadow.setAttribute('y', y + 4);
  shadow.setAttribute('width', '108');
  shadow.setAttribute('height', '115');
  shadow.setAttribute('rx', '14');
  shadow.setAttribute('fill', '#cbd5e1');
  g.appendChild(shadow);

  const rect = document.createElementNS(svgNS, 'rect');
  rect.setAttribute('x', x);
  rect.setAttribute('y', y);
  rect.setAttribute('width', '108');
  rect.setAttribute('height', '115');
  rect.setAttribute('rx', '14');
  rect.setAttribute('fill', '#f1f5f9');
  rect.setAttribute('stroke', '#94a3b8');
  rect.setAttribute('stroke-width', '2');
  g.appendChild(rect);

  const title = document.createElementNS(svgNS, 'text');
  title.setAttribute('x', x + 42);
  title.setAttribute('y', y + 20);
  title.setAttribute('fill', '#334155');
  title.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  title.setAttribute('font-size', '14');
  title.setAttribute('font-weight', '700');
  title.setAttribute('text-anchor', 'middle');
  title.setAttribute('dominant-baseline', 'central');
  title.textContent = label;
  g.appendChild(title);

  const badge = document.createElementNS(svgNS, 'circle');
  badge.setAttribute('cx', x + 90);
  badge.setAttribute('cy', y + 20);
  badge.setAttribute('r', '11');
  badge.setAttribute('fill', '#2563eb');
  g.appendChild(badge);

  const countTxt = document.createElementNS(svgNS, 'text');
  countTxt.setAttribute('x', x + 90);
  countTxt.setAttribute('y', y + 20);
  countTxt.setAttribute('fill', '#ffffff');
  countTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  countTxt.setAttribute('font-size', '13');
  countTxt.setAttribute('font-weight', '700');
  countTxt.setAttribute('text-anchor', 'middle');
  countTxt.setAttribute('dominant-baseline', 'central');
  countTxt.textContent = '0';
  g.appendChild(countTxt);

  return { g, countTxt };
}

const tray1 = createTray(14, 130, 'Bandeja 1');
const tray2 = createTray(136, 130, 'Bandeja 2');
const tray3 = createTray(258, 130, 'Bandeja 3');
svg.appendChild(tray1.g);
svg.appendChild(tray2.g);
svg.appendChild(tray3.g);

const tokensLayer = document.createElementNS(svgNS, 'g');
svg.appendChild(tokensLayer);

const monteCoords = [];
for (let r = 0; r < 2; r++) {
  for (let c = 0; c < 6; c++) {
    monteCoords.push({ x: 65 + c * 50, y: 36 + r * 42 });
  }
}

function makeTraySlots(baseX, baseY) {
  return [
    { x: baseX + 34, y: baseY + 55 }, { x: baseX + 74, y: baseY + 55 },
    { x: baseX + 34, y: baseY + 90 }, { x: baseX + 74, y: baseY + 90 },
    { x: baseX + 54, y: baseY + 72 }, { x: baseX + 54, y: baseY + 98 }
  ];
}

const slots1 = makeTraySlots(14, 130);
const slots2 = makeTraySlots(136, 130);
const slots3 = makeTraySlots(258, 130);

if (!state.tokens || state.tokens.length !== 12) {
  state.tokens = Array.from({ length: 12 }, (_, i) => ({ id: i, loc: 'monte' }));
}

const tokenNodes = [];

function syncAll() {
  let c1 = 0, c2 = 0, c3 = 0, cm = 0;
  state.tokens.forEach((t, i) => {
    let pos;
    if (t.loc === 'b1') pos = slots1[c1++ % slots1.length];
    else if (t.loc === 'b2') pos = slots2[c2++ % slots2.length];
    else if (t.loc === 'b3') pos = slots3[c3++ % slots3.length];
    else {
      cm++;
      pos = monteCoords[t.id];
    }
    const node = tokenNodes[i];
    if (node && !node.dragging) {
      node.setPos(pos.x, pos.y);
    }
  });
  state.bandeja1_count = c1;
  state.bandeja2_count = c2;
  state.bandeja3_count = c3;
  state.monte_count = cm;
  tray1.countTxt.textContent = String(c1);
  tray2.countTxt.textContent = String(c2);
  tray3.countTxt.textContent = String(c3);
}

state.tokens.forEach((t, idx) => {
  const g = document.createElementNS(svgNS, 'g');
  g.style.cursor = 'grab';
  g.style.touchAction = 'none';

  const touchTarget = document.createElementNS(svgNS, 'circle');
  touchTarget.setAttribute('r', '24');
  touchTarget.setAttribute('fill', 'transparent');
  g.appendChild(touchTarget);

  const shadow = document.createElementNS(svgNS, 'circle');
  shadow.setAttribute('r', '14');
  shadow.setAttribute('cy', '2.5');
  shadow.setAttribute('fill', '#1e40af');
  g.appendChild(shadow);

  const circle = document.createElementNS(svgNS, 'circle');
  circle.setAttribute('r', '14');
  circle.setAttribute('fill', '#2563eb');
  circle.setAttribute('stroke', '#ffffff');
  circle.setAttribute('stroke-width', '2');
  g.appendChild(circle);

  const core = document.createElementNS(svgNS, 'circle');
  core.setAttribute('r', '6');
  core.setAttribute('fill', '#93c5fd');
  g.appendChild(core);

  let curX = monteCoords[idx].x;
  let curY = monteCoords[idx].y;

  function setPos(x, y) {
    curX = x;
    curY = y;
    g.setAttribute('transform', 'translate(' + x + ',' + y + ')');
  }

  const nodeObj = { g, setPos, dragging: false };
  tokenNodes.push(nodeObj);
  tokensLayer.appendChild(g);

  let offsetX = 0;
  let offsetY = 0;
  let startPt = { x: 0, y: 0 };
  let hasMoved = false;

  g.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    g.setPointerCapture(e.pointerId);
    nodeObj.dragging = true;
    hasMoved = false;
    g.style.cursor = 'grabbing';
    tokensLayer.appendChild(g);
    helpers.playSound('grab');

    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    startPt = { x: svgP.x, y: svgP.y };
    offsetX = svgP.x - curX;
    offsetY = svgP.y - curY;
  });

  g.addEventListener('pointermove', (e) => {
    if (!nodeObj.dragging) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    if (Math.hypot(svgP.x - startPt.x, svgP.y - startPt.y) > 6) {
      hasMoved = true;
    }
    const nx = Math.max(20, Math.min(360, svgP.x - offsetX));
    const ny = Math.max(20, Math.min(240, svgP.y - offsetY));
    setPos(nx, ny);
  });

  function endDrag(e) {
    if (!nodeObj.dragging) return;
    nodeObj.dragging = false;
    try { g.releasePointerCapture(e.pointerId); } catch (err) {}
    g.style.cursor = 'grab';

    if (!hasMoved) {
      // Tap-to-move
      const loc = state.tokens[idx].loc;
      if (loc === 'monte') {
        const c1 = state.tokens.filter(t => t.loc === 'b1').length;
        const c2 = state.tokens.filter(t => t.loc === 'b2').length;
        const c3 = state.tokens.filter(t => t.loc === 'b3').length;
        if (c1 <= c2 && c1 <= c3) state.tokens[idx].loc = 'b1';
        else if (c2 <= c3) state.tokens[idx].loc = 'b2';
        else state.tokens[idx].loc = 'b3';
        helpers.playSound('snap');
      } else {
        state.tokens[idx].loc = 'monte';
        helpers.playSound('release');
      }
    } else {
      if (curY >= 120) {
        if (curX < 130) {
          state.tokens[idx].loc = 'b1';
          helpers.playSound('snap');
        } else if (curX >= 130 && curX <= 252) {
          state.tokens[idx].loc = 'b2';
          helpers.playSound('snap');
        } else {
          state.tokens[idx].loc = 'b3';
          helpers.playSound('snap');
        }
      } else {
        state.tokens[idx].loc = 'monte';
        helpers.playSound('release');
      }
    }
    syncAll();
    onInteract(Object.assign({}, state));
  }

  g.addEventListener('pointerup', endDrag);
  g.addEventListener('pointercancel', endDrag);
});

syncAll();
containerEl.appendChild(svg);
},
      validate: function(state) {
const b1 = state.bandeja1_count || 0;
const b2 = state.bandeja2_count || 0;
const b3 = state.bandeja3_count || 0;
const m = state.monte_count !== undefined ? state.monte_count : 12;

if (b1 === 4 && b2 === 4 && b3 === 4 && m === 0) {
  return {
    isCorrect: true,
    title: 'Descoberta na prática',
    message: 'A cada rodada completa, 3 fichas saíram da mesa. Foram necessárias 4 rodadas completas para esvaziar o monte, deixando 4 fichas em cada bandeja.'
  };
}
if (m > 0) {
  return {
    isCorrect: false,
    title: 'Ainda há fichas para jogar',
    message: 'Se ainda existem fichas no centro suficientes para dar uma a cada uma das três bandejas, continue a rodada.'
  };
}
if (b1 !== b2 || b2 !== b3) {
  return {
    isCorrect: false,
    title: 'Verifique o saldo de cada bandeja',
    message: 'Observe se alguma bandeja recebeu uma ficha a mais enquanto outra ainda esperava a sua vez na mesma rodada.'
  };
}
return {
  isCorrect: false,
  title: 'Distribuição incompleta',
  message: 'Garanta que todas as 12 fichas saiam do centro e que todas as 3 bandejas terminem com exatamente a mesma contagem.'
};
}
    },
    {
      stepId: "step-4-sintese-das-rodadas",
      stepType: "conceptual_screen",
      title: "O segredo das rodadas",
      pedagogicalIntent: "Formalizar conceitualmente a equivalência entre o número de rodadas de distribuição e a quantidade final que cada grupo recebe.",
      hook: "Repartir nada mais é do que gastar um lote de fichas a cada volta completa da mesa.",
      instruction: "Observe como cada rodada consome exatamente uma ficha por grupo até o estoque central se esgotar.",
      fillBlankTarget: "",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 14px auto';

svg.innerHTML = `
  <defs>
    <marker id="arrow-down" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>
  <rect x="20" y="14" width="340" height="138" rx="16" fill="#0f172a" />
  <rect x="20" y="8" width="340" height="138" rx="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" />

  <rect x="32" y="18" width="316" height="26" rx="8" fill="#eff6ff" />
  <rect x="32" y="49" width="316" height="26" rx="8" fill="#f8fafc" />
  <rect x="32" y="80" width="316" height="26" rx="8" fill="#eff6ff" />
  <rect x="32" y="111" width="316" height="26" rx="8" fill="#f8fafc" />

  <text x="75" y="31" fill="#1e40af" font-family="system-ui, sans-serif" font-size="13" font-weight="700" text-anchor="middle" dominant-baseline="central">1ª Rodada</text>
  <text x="75" y="62" fill="#334155" font-family="system-ui, sans-serif" font-size="13" font-weight="700" text-anchor="middle" dominant-baseline="central">2ª Rodada</text>
  <text x="75" y="93" fill="#1e40af" font-family="system-ui, sans-serif" font-size="13" font-weight="700" text-anchor="middle" dominant-baseline="central">3ª Rodada</text>
  <text x="75" y="124" fill="#334155" font-family="system-ui, sans-serif" font-size="13" font-weight="700" text-anchor="middle" dominant-baseline="central">4ª Rodada</text>

  <g fill="#2563eb" stroke="#ffffff" stroke-width="1.5">
    <circle cx="150" cy="31" r="9" /><circle cx="225" cy="31" r="9" /><circle cx="300" cy="31" r="9" />
    <circle cx="150" cy="62" r="9" /><circle cx="225" cy="62" r="9" /><circle cx="300" cy="62" r="9" />
    <circle cx="150" cy="93" r="9" /><circle cx="225" cy="93" r="9" /><circle cx="300" cy="93" r="9" />
    <circle cx="150" cy="124" r="9" /><circle cx="225" cy="124" r="9" /><circle cx="300" cy="124" r="9" />
  </g>

  <line x1="150" y1="148" x2="150" y2="182" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="3,3" marker-end="url(#arrow-down)" />
  <line x1="225" y1="148" x2="225" y2="182" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="3,3" marker-end="url(#arrow-down)" />
  <line x1="300" y1="148" x2="300" y2="182" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="3,3" marker-end="url(#arrow-down)" />

  <g transform="translate(118, 190)">
    <rect x="0" y="4" width="64" height="56" rx="12" fill="#cbd5e1" />
    <rect x="0" y="0" width="64" height="56" rx="12" fill="#1e293b" />
    <text x="32" y="28" fill="#ffffff" font-family="system-ui, sans-serif" font-size="24" font-weight="700" text-anchor="middle" dominant-baseline="central">4</text>
  </g>
  <g transform="translate(193, 190)">
    <rect x="0" y="4" width="64" height="56" rx="12" fill="#cbd5e1" />
    <rect x="0" y="0" width="64" height="56" rx="12" fill="#1e293b" />
    <text x="32" y="28" fill="#ffffff" font-family="system-ui, sans-serif" font-size="24" font-weight="700" text-anchor="middle" dominant-baseline="central">4</text>
  </g>
  <g transform="translate(268, 190)">
    <rect x="0" y="4" width="64" height="56" rx="12" fill="#cbd5e1" />
    <rect x="0" y="0" width="64" height="56" rx="12" fill="#1e293b" />
    <text x="32" y="28" fill="#ffffff" font-family="system-ui, sans-serif" font-size="24" font-weight="700" text-anchor="middle" dominant-baseline="central">4</text>
  </g>
`;
containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.textContent = 'Cada rodada completa consome 1 ficha para cada grupo. Por isso, o número de rodadas realizadas é exatamente igual à quantidade que cada grupo recebe.';
containerEl.appendChild(quote);
},
      validate: function(state) {
return {
  isCorrect: true,
  title: 'Compreensão consolidada',
  message: 'Cada rodada consome tantas fichas quantos forem os grupos. O número de voltas completas é exatamente o que cabe em cada grupo.'
};
}
    },
    {
      stepId: "step-5-previsao-sem-adivinhacao",
      stepType: "multiple_choice",
      title: "Prevendo as rodadas",
      pedagogicalIntent: "Utilizar a lógica dedutiva das rodadas para prever o resultado de uma partilha sem precisar contar no chute.",
      hook: "Imagine que você tem 8 biscoitos e quer repartir igualmente entre 4 pratinhos.",
      instruction: "Se em cada rodada você coloca 1 biscoito em cada um dos 4 pratinhos, quantas rodadas completas serão feitas até acabarem os 8 biscoitos?",
      fillBlankTarget: "",
      initialState: {"selectedOption":null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 165');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 14px auto';

function cookieSVG(cx, cy) {
  return `
    <circle cx="${cx}" cy="${cy + 2}" r="14" fill="#78350f" />
    <circle cx="${cx}" cy="${cy}" r="14" fill="#d97706" stroke="#92400e" stroke-width="1.5" />
    <circle cx="${cx - 4}" cy="${cy - 4}" r="2" fill="#451a03" />
    <circle cx="${cx + 5}" cy="${cy - 2}" r="2" fill="#451a03" />
    <circle cx="${cx - 2}" cy="${cy + 5}" r="2.2" fill="#451a03" />
    <circle cx="${cx + 4}" cy="${cy + 4}" r="1.8" fill="#451a03" />
  `;
}

svg.innerHTML = `
  <rect x="22" y="10" width="158" height="52" rx="12" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4,4" />
  ${cookieSVG(46, 36)}
  ${cookieSVG(82, 36)}
  ${cookieSVG(118, 36)}
  ${cookieSVG(154, 36)}

  <rect x="200" y="10" width="158" height="52" rx="12" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4,4" />
  ${cookieSVG(224, 36)}
  ${cookieSVG(260, 36)}
  ${cookieSVG(296, 36)}
  ${cookieSVG(332, 36)}

  <g transform="translate(52, 122)">
    <ellipse cx="0" cy="4" rx="34" ry="16" fill="#94a3b8" />
    <ellipse cx="0" cy="0" rx="34" ry="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5" />
    <ellipse cx="0" cy="0" rx="22" ry="9" fill="#e2e8f0" />
  </g>
  <g transform="translate(144, 122)">
    <ellipse cx="0" cy="4" rx="34" ry="16" fill="#94a3b8" />
    <ellipse cx="0" cy="0" rx="34" ry="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5" />
    <ellipse cx="0" cy="0" rx="22" ry="9" fill="#e2e8f0" />
  </g>
  <g transform="translate(236, 122)">
    <ellipse cx="0" cy="4" rx="34" ry="16" fill="#94a3b8" />
    <ellipse cx="0" cy="0" rx="34" ry="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5" />
    <ellipse cx="0" cy="0" rx="22" ry="9" fill="#e2e8f0" />
  </g>
  <g transform="translate(328, 122)">
    <ellipse cx="0" cy="4" rx="34" ry="16" fill="#94a3b8" />
    <ellipse cx="0" cy="0" rx="34" ry="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5" />
    <ellipse cx="0" cy="0" rx="22" ry="9" fill="#e2e8f0" />
  </g>
`;
containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: '4 rodadas, porque são 4 pratinhos na mesa' },
  { id: 'opt-2', text: '1 rodada apenas, pois os 8 biscoitos saem juntos' },
  { id: 'opt-3', text: '2 rodadas, pois cada rodada consome 4 biscoitos e 4 mais 4 completa 8' },
  { id: 'opt-4', text: '8 rodadas, pois temos 8 biscoitos ao todo' }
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
    title: 'Previsão exata',
    message: 'Como cada rodada entrega 1 biscoito para cada um dos 4 pratos, você gasta 4 biscoitos por rodada. Com 8 biscoitos, você consegue realizar exatamente 2 rodadas completas.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Pense no consumo das peças',
    message: 'Na primeira rodada, você atende todos os 4 pratinhos e gasta 4 biscoitos. Quantos biscoitos ainda sobram dos 8 originais para a próxima volta?'
  };
}
if (state.selectedOption === 'opt-4') {
  return {
    isCorrect: false,
    title: 'Lembre-se da entrega coletiva',
    message: 'Você não entrega para apenas um prato por vez; em cada rodada, os 4 pratinhos recebem 1 biscoito ao mesmo tempo.'
  };
}
return {
  isCorrect: false,
  title: 'Analise o passo a passo',
  message: 'Calcule quantos biscoitos vão embora na primeira volta de 4 pratos e veja se o estoque permite mais uma volta igual.'
};
}
    },
    {
      stepId: "step-6-fechamento-formal",
      stepType: "formula_builder",
      title: "Escrevendo a partilha",
      pedagogicalIntent: "Conectar formalmente as ações físicas observadas (total inicial, grupos que recebem e quantidade por grupo) aos termos da operação matemática de repartir.",
      hook: "Toda a ação de distribuir que você experimentou com as mãos pode ser resumida em uma única relação matemática.",
      instruction: "Monte a sentença que resume como descobrimos quanto cada grupo ganha ao repartir.",
      fillBlankTarget: "",
      initialState: {"slots":{"slot-1":null,"slot-2":null,"slot-3":null},"selectedToken":null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 95');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 12px auto';

svg.innerHTML = `
  <rect x="15" y="12" width="350" height="72" rx="16" fill="#0f172a" />
  <rect x="15" y="8" width="350" height="72" rx="16" fill="#1e293b" stroke="#334155" stroke-width="2" />
  <circle cx="65" cy="44" r="16" fill="#f59e0b" stroke="#fef3c7" stroke-width="2" />
  <circle cx="82" cy="44" r="16" fill="#2563eb" stroke="#eff6ff" stroke-width="2" />
  <text x="148" y="44" fill="#93c5fd" font-family="system-ui, sans-serif" font-size="28" font-weight="700" text-anchor="middle" dominant-baseline="central">÷</text>
  <rect x="190" y="28" width="48" height="32" rx="8" fill="#334155" stroke="#94a3b8" stroke-width="2" />
  <text x="268" y="44" fill="#93c5fd" font-family="system-ui, sans-serif" font-size="28" font-weight="700" text-anchor="middle" dominant-baseline="central">=</text>
  <circle cx="315" cy="44" r="16" fill="#10b981" stroke="#ecfdf5" stroke-width="2" />
`;
containerEl.appendChild(svg);

if (!state.slots) {
  state.slots = { 'slot-1': null, 'slot-2': null, 'slot-3': null };
}

const allTokens = [
  'Total de fichas',
  'Número de grupos',
  'Fichas em cada grupo',
  'Tamanho da mesa'
];

const board = document.createElement('div');
board.className = 'formula-board';
containerEl.appendChild(board);

function rebuildFormulaUI() {
  board.innerHTML = '';
  const eqWrapper = document.createElement('div');
  eqWrapper.className = 'formula-equation-wrapper';
  eqWrapper.style.display = 'flex';
  eqWrapper.style.flexWrap = 'wrap';
  eqWrapper.style.alignItems = 'center';
  eqWrapper.style.justifyContent = 'center';
  eqWrapper.style.gap = '8px';

  const slotOrder = ['slot-1', 'slot-2', 'slot-3'];
  const symbolsBetween = ['÷', '='];

  slotOrder.forEach((slotId, idx) => {
    const slotEl = document.createElement('button');
    slotEl.type = 'button';
    slotEl.className = 'formula-slot';
    slotEl.setAttribute('data-slot-id', slotId);
    slotEl.style.minWidth = '92px';
    slotEl.style.minHeight = '48px';
    slotEl.style.padding = '6px 10px';
    slotEl.style.fontSize = '14px';
    slotEl.style.fontWeight = '700';

    const currentVal = state.slots[slotId];
    if (currentVal) {
      slotEl.textContent = currentVal;
      slotEl.style.background = '#eff6ff';
      slotEl.style.border = '2px solid #2563eb';
      slotEl.style.color = '#1e40af';
    } else {
      slotEl.textContent = '?';
      slotEl.style.background = '#f8fafc';
      slotEl.style.border = '2px dashed #cbd5e1';
      slotEl.style.color = '#94a3b8';
    }

    slotEl.addEventListener('click', () => {
      if (state.selectedToken) {
        Object.keys(state.slots).forEach(k => {
          if (state.slots[k] === state.selectedToken) state.slots[k] = null;
        });
        state.slots[slotId] = state.selectedToken;
        state.selectedToken = null;
        helpers.playSound('snap');
        onInteract(Object.assign({}, state));
        rebuildFormulaUI();
      } else if (state.slots[slotId]) {
        state.slots[slotId] = null;
        helpers.playSound('release');
        onInteract(Object.assign({}, state));
        rebuildFormulaUI();
      }
    });

    eqWrapper.appendChild(slotEl);

    if (idx < symbolsBetween.length) {
      const sym = document.createElement('span');
      sym.className = 'formula-symbol';
      sym.style.fontSize = '22px';
      sym.style.fontWeight = '700';
      sym.style.color = '#0f172a';
      sym.textContent = symbolsBetween[idx];
      eqWrapper.appendChild(sym);
    }
  });

  board.appendChild(eqWrapper);

  const pool = document.createElement('div');
  pool.className = 'formula-tokens-pool';
  pool.style.display = 'flex';
  pool.style.flexWrap = 'wrap';
  pool.style.gap = '10px';
  pool.style.justifyContent = 'center';
  pool.style.marginTop = '14px';

  const usedSet = new Set(Object.values(state.slots).filter(Boolean));

  allTokens.forEach(tokenText => {
    if (usedSet.has(tokenText)) return;
    const tokenBtn = document.createElement('button');
    tokenBtn.type = 'button';
    const isSel = state.selectedToken === tokenText;
    tokenBtn.className = 'formula-token' + (isSel ? ' selected' : '');
    tokenBtn.style.padding = '8px 14px';
    tokenBtn.style.minHeight = '48px';
    tokenBtn.style.fontSize = '15px';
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
      rebuildFormulaUI();
    });

    pool.appendChild(tokenBtn);
  });

  board.appendChild(pool);
}

rebuildFormulaUI();
},
      validate: function(state) {
const slots = (state && state.slots) || {};
const s1 = slots['slot-1'];
const s2 = slots['slot-2'];
const s3 = slots['slot-3'];

if (!s1 || !s2 || !s3) {
  return {
    isCorrect: false,
    title: 'Fórmula incompleta',
    message: 'Preencha todos os três espaços da relação antes de verificar sua resposta.'
  };
}
if (s1 === 'Total de fichas' && s2 === 'Número de grupos' && s3 === 'Fichas em cada grupo') {
  return {
    isCorrect: true,
    title: 'Síntese perfeita',
    message: 'Pegamos o total de itens que tínhamos no início, repartimos entre a quantidade de grupos disponíveis e encontramos exatamente quantas fichas couberam em cada um.'
  };
}
if (s1 === 'Tamanho da mesa' || s2 === 'Tamanho da mesa' || s3 === 'Tamanho da mesa') {
  return {
    isCorrect: false,
    title: 'Foco no que foi dividido',
    message: 'O espaço da mesa não altera quantas peças cada um ganha; o que importa é a quantidade de fichas e de amigos participando.'
  };
}
if (s1 === 'Fichas em cada grupo' || s3 === 'Total de fichas') {
  return {
    isCorrect: false,
    title: 'Qual era a quantidade inicial?',
    message: 'Pense de onde tudo começou: começamos com o monte cheio de peças antes de dividir entre os recipientes.'
  };
}
return {
  isCorrect: false,
  title: 'Estrutura da partilha',
  message: 'Lembre-se da história: você pega tudo o que tem (total), reparte entre os amigos (grupos) e obtém a porção de cada um.'
};
}
    }
  ]
};
