/**
 * Módulo de Lição Interativa: Saltos em Vez de Unidades
 * Curso: entendendo-o-repartir
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "entendendo-o-repartir",
  lessonId: "saltos-em-vez-de-unidades",
  title: "Saltos em Vez de Unidades",
  description: "Distribua pacotes de 10 em vez de fichas soltas para acelerar a entrega e descubra como fazer partilhas grandes com agilidade.",
  steps: [
    {
      stepId: "step-1-o-desafio-das-dezenas",
      stepType: "svg_interactive",
      title: "O salto dos pacotes",
      pedagogicalIntent: "Perceber o cansaço e a ineficiência de distribuir dezenas de fichas de uma em uma e sentir o alívio imediato de entregar blocos inteiros de dez.",
      hook: "Entregar 60 moedas de uma em uma levaria uma eternidade.",
      instruction: "Arraste os pacotes fechados com 10 fichas para as duas bandejas até que cada uma receba a mesma quantidade e a mesa fique vazia.",
      fillBlankTarget: "",
      initialState: {"packs":{"p1":"table","p2":"table","p3":"table","p4":"table","p5":"table","p6":"table"}},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '500px';
svg.style.margin = '0 auto';
svg.style.display = 'block';
svg.style.touchAction = 'none';

const tableBg = document.createElementNS(svgNS, 'rect');
tableBg.setAttribute('x', '15');
tableBg.setAttribute('y', '12');
tableBg.setAttribute('width', '350');
tableBg.setAttribute('height', '96');
tableBg.setAttribute('rx', '12');
tableBg.setAttribute('fill', '#e2e8f0');
tableBg.setAttribute('stroke', '#cbd5e1');
tableBg.setAttribute('stroke-width', '2');
svg.appendChild(tableBg);

const trayA = document.createElementNS(svgNS, 'rect');
trayA.setAttribute('x', '15');
trayA.setAttribute('y', '132');
trayA.setAttribute('width', '165');
trayA.setAttribute('height', '115');
trayA.setAttribute('rx', '12');
trayA.setAttribute('fill', '#f8fafc');
trayA.setAttribute('stroke', '#94a3b8');
trayA.setAttribute('stroke-width', '2');
trayA.setAttribute('stroke-dasharray', '5,5');
svg.appendChild(trayA);

const labelA = document.createElementNS(svgNS, 'text');
labelA.setAttribute('x', '97.5');
labelA.setAttribute('y', '152');
labelA.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
labelA.setAttribute('font-size', '18');
labelA.setAttribute('font-weight', '700');
labelA.setAttribute('fill', '#334155');
labelA.setAttribute('text-anchor', 'middle');
labelA.textContent = 'Caixa A';
svg.appendChild(labelA);

const countTextA = document.createElementNS(svgNS, 'text');
countTextA.setAttribute('x', '97.5');
countTextA.setAttribute('y', '234');
countTextA.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
countTextA.setAttribute('font-size', '18');
countTextA.setAttribute('font-weight', '700');
countTextA.setAttribute('fill', '#2563eb');
countTextA.setAttribute('text-anchor', 'middle');
svg.appendChild(countTextA);

const trayB = document.createElementNS(svgNS, 'rect');
trayB.setAttribute('x', '200');
trayB.setAttribute('y', '132');
trayB.setAttribute('width', '165');
trayB.setAttribute('height', '115');
trayB.setAttribute('rx', '12');
trayB.setAttribute('fill', '#f8fafc');
trayB.setAttribute('stroke', '#94a3b8');
trayB.setAttribute('stroke-width', '2');
trayB.setAttribute('stroke-dasharray', '5,5');
svg.appendChild(trayB);

const labelB = document.createElementNS(svgNS, 'text');
labelB.setAttribute('x', '282.5');
labelB.setAttribute('y', '152');
labelB.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
labelB.setAttribute('font-size', '18');
labelB.setAttribute('font-weight', '700');
labelB.setAttribute('fill', '#334155');
labelB.setAttribute('text-anchor', 'middle');
labelB.textContent = 'Caixa B';
svg.appendChild(labelB);

const countTextB = document.createElementNS(svgNS, 'text');
countTextB.setAttribute('x', '282.5');
countTextB.setAttribute('y', '234');
countTextB.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
countTextB.setAttribute('font-size', '18');
countTextB.setAttribute('font-weight', '700');
countTextB.setAttribute('fill', '#2563eb');
countTextB.setAttribute('text-anchor', 'middle');
svg.appendChild(countTextB);

const packIds = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'];
const tableSlots = [
  { x: 50, y: 60 },
  { x: 106, y: 60 },
  { x: 162, y: 60 },
  { x: 218, y: 60 },
  { x: 274, y: 60 },
  { x: 330, y: 60 }
];
const trayASlots = [
  { x: 47, y: 190 },
  { x: 97, y: 190 },
  { x: 147, y: 190 },
  { x: 65, y: 190 },
  { x: 115, y: 190 },
  { x: 135, y: 190 }
];
const trayBSlots = [
  { x: 232, y: 190 },
  { x: 282, y: 190 },
  { x: 332, y: 190 },
  { x: 250, y: 190 },
  { x: 300, y: 190 },
  { x: 320, y: 190 }
];

const packGroups = {};

packIds.forEach((id) => {
  const g = document.createElementNS(svgNS, 'g');
  g.style.cursor = 'grab';
  g.style.touchAction = 'none';

  const hit = document.createElementNS(svgNS, 'rect');
  hit.setAttribute('x', '-26');
  hit.setAttribute('y', '-28');
  hit.setAttribute('width', '52');
  hit.setAttribute('height', '56');
  hit.setAttribute('fill', 'transparent');
  g.appendChild(hit);

  const shadow = document.createElementNS(svgNS, 'rect');
  shadow.setAttribute('x', '-19');
  shadow.setAttribute('y', '-19');
  shadow.setAttribute('width', '38');
  shadow.setAttribute('height', '44');
  shadow.setAttribute('rx', '8');
  shadow.setAttribute('fill', '#0f172a');
  g.appendChild(shadow);

  const body = document.createElementNS(svgNS, 'rect');
  body.setAttribute('x', '-19');
  body.setAttribute('y', '-22');
  body.setAttribute('width', '38');
  body.setAttribute('height', '42');
  body.setAttribute('rx', '8');
  body.setAttribute('fill', '#2563eb');
  body.setAttribute('stroke', '#ffffff');
  body.setAttribute('stroke-width', '2');
  g.appendChild(body);

  const topCap = document.createElementNS(svgNS, 'ellipse');
  topCap.setAttribute('cx', '0');
  topCap.setAttribute('cy', '-17');
  topCap.setAttribute('rx', '13');
  topCap.setAttribute('ry', '3.5');
  topCap.setAttribute('fill', '#93c5fd');
  g.appendChild(topCap);

  const txt = document.createElementNS(svgNS, 'text');
  txt.setAttribute('x', '0');
  txt.setAttribute('y', '4');
  txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  txt.setAttribute('font-size', '18');
  txt.setAttribute('font-weight', '700');
  txt.setAttribute('fill', '#ffffff');
  txt.setAttribute('text-anchor', 'middle');
  txt.setAttribute('dominant-baseline', 'central');
  txt.textContent = '10';
  g.appendChild(txt);

  let isDragging = false;

  g.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    isDragging = true;
    g.setPointerCapture(e.pointerId);
    g.style.cursor = 'grabbing';
    svg.appendChild(g);
    helpers.playSound('grab');
  });

  g.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    const cx = Math.max(25, Math.min(355, svgP.x));
    const cy = Math.max(25, Math.min(235, svgP.y));
    g.setAttribute('transform', 'translate(' + cx + ',' + cy + ')');
  });

  g.addEventListener('pointerup', (e) => {
    if (!isDragging) return;
    isDragging = false;
    g.style.cursor = 'grab';
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());

    const currentPacks = Object.assign({}, state.packs || { p1: 'table', p2: 'table', p3: 'table', p4: 'table', p5: 'table', p6: 'table' });
    let targetZone = 'table';
    if (svgP.y >= 122) {
      if (svgP.x < 190) {
        targetZone = 'A';
      } else {
        targetZone = 'B';
      }
    }

    currentPacks[id] = targetZone;
    state.packs = currentPacks;
    helpers.playSound('snap');
    updatePositions();
    onInteract(Object.assign({}, state));
  });

  packGroups[id] = g;
  svg.appendChild(g);
});

function updatePositions() {
  const currentPacks = state.packs || { p1: 'table', p2: 'table', p3: 'table', p4: 'table', p5: 'table', p6: 'table' };
  const listA = [];
  const listB = [];

  packIds.forEach((id, idx) => {
    const zone = currentPacks[id] || 'table';
    if (zone === 'A') listA.push(id);
    else if (zone === 'B') listB.push(id);
    else {
      const pos = tableSlots[idx];
      packGroups[id].setAttribute('transform', 'translate(' + pos.x + ',' + pos.y + ')');
    }
  });

  listA.forEach((id, i) => {
    const spacing = listA.length <= 3 ? 48 : 28;
    const startX = 97.5 - ((listA.length - 1) * spacing) / 2;
    const x = startX + i * spacing;
    packGroups[id].setAttribute('transform', 'translate(' + x + ',190)');
  });

  listB.forEach((id, i) => {
    const spacing = listB.length <= 3 ? 48 : 28;
    const startX = 282.5 - ((listB.length - 1) * spacing) / 2;
    const x = startX + i * spacing;
    packGroups[id].setAttribute('transform', 'translate(' + x + ',190)');
  });

  countTextA.textContent = (listA.length * 10) + ' fichas';
  countTextB.textContent = (listB.length * 10) + ' fichas';
}

updatePositions();
containerEl.appendChild(svg);
},
      validate: function(state) {
const packs = (state && state.packs) ? state.packs : {};
let countA = 0;
let countB = 0;
let countTable = 0;
['p1', 'p2', 'p3', 'p4', 'p5', 'p6'].forEach(id => {
  if (packs[id] === 'A') countA++;
  else if (packs[id] === 'B') countB++;
  else countTable++;
});

if (countA === 3 && countB === 3 && countTable === 0) {
  return {
    isCorrect: true,
    title: 'Entrega relâmpago',
    message: 'Com apenas seis movimentos de pacotes de dez, você distribuiu sessenta fichas completas sem precisar contar moeda por moeda.'
  };
}

if (countTable > 0) {
  return {
    isCorrect: false,
    title: 'Mantenha a igualdade',
    message: 'Distribua todos os pacotes disponíveis na bancada superior de modo que nenhuma caixa fique com mais itens que a outra.'
  };
}

return {
  isCorrect: false,
  title: 'Equilíbrio entre as caixas',
  message: 'Lembre-se de que a partilha justa exige a mesma quantidade para cada bandeja. Se uma tem mais pacotes que a outra, como igualar essa entrega?'
};
}
    },
    {
      stepId: "step-2-combinando-dezenas-e-unidades",
      stepType: "svg_interactive",
      title: "Grandes blocos primeiro",
      pedagogicalIntent: "Compreender indutivamente que a partilha eficiente resolve primeiro os grandes blocos de 10 e só depois distribui as unidades avulsas que sobraram.",
      hook: "Temos 4 pacotes de dez e 6 moedas soltas para dividir igualmente entre 2 amigos.",
      instruction: "Distribua os itens de forma que cada amigo receba exatamente o mesmo valor total.",
      fillBlankTarget: "",
      initialState: {"items":{"p1":"table","p2":"table","p3":"table","p4":"table","u1":"table","u2":"table","u3":"table","u4":"table","u5":"table","u6":"table"}},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '500px';
svg.style.margin = '0 auto';
svg.style.display = 'block';
svg.style.touchAction = 'none';

const bench = document.createElementNS(svgNS, 'rect');
bench.setAttribute('x', '12');
bench.setAttribute('y', '10');
bench.setAttribute('width', '356');
bench.setAttribute('height', '104');
bench.setAttribute('rx', '12');
bench.setAttribute('fill', '#e2e8f0');
bench.setAttribute('stroke', '#cbd5e1');
bench.setAttribute('stroke-width', '2');
svg.appendChild(bench);

const plate1 = document.createElementNS(svgNS, 'rect');
plate1.setAttribute('x', '12');
plate1.setAttribute('y', '128');
plate1.setAttribute('width', '170');
plate1.setAttribute('height', '122');
plate1.setAttribute('rx', '14');
plate1.setAttribute('fill', '#f8fafc');
plate1.setAttribute('stroke', '#64748b');
plate1.setAttribute('stroke-width', '2');
plate1.setAttribute('stroke-dasharray', '5,5');
svg.appendChild(plate1);

const label1 = document.createElementNS(svgNS, 'text');
label1.setAttribute('x', '97');
label1.setAttribute('y', '148');
label1.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
label1.setAttribute('font-size', '18');
label1.setAttribute('font-weight', '700');
label1.setAttribute('fill', '#1e293b');
label1.setAttribute('text-anchor', 'middle');
label1.textContent = 'Amigo 1';
svg.appendChild(label1);

const total1 = document.createElementNS(svgNS, 'text');
total1.setAttribute('x', '97');
total1.setAttribute('y', '238');
total1.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
total1.setAttribute('font-size', '18');
total1.setAttribute('font-weight', '700');
total1.setAttribute('fill', '#2563eb');
total1.setAttribute('text-anchor', 'middle');
svg.appendChild(total1);

const plate2 = document.createElementNS(svgNS, 'rect');
plate2.setAttribute('x', '198');
plate2.setAttribute('y', '128');
plate2.setAttribute('width', '170');
plate2.setAttribute('height', '122');
plate2.setAttribute('rx', '14');
plate2.setAttribute('fill', '#f8fafc');
plate2.setAttribute('stroke', '#64748b');
plate2.setAttribute('stroke-width', '2');
plate2.setAttribute('stroke-dasharray', '5,5');
svg.appendChild(plate2);

const label2 = document.createElementNS(svgNS, 'text');
label2.setAttribute('x', '283');
label2.setAttribute('y', '148');
label2.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
label2.setAttribute('font-size', '18');
label2.setAttribute('font-weight', '700');
label2.setAttribute('fill', '#1e293b');
label2.setAttribute('text-anchor', 'middle');
label2.textContent = 'Amigo 2';
svg.appendChild(label2);

const total2 = document.createElementNS(svgNS, 'text');
total2.setAttribute('x', '283');
total2.setAttribute('y', '238');
total2.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
total2.setAttribute('font-size', '18');
total2.setAttribute('font-weight', '700');
total2.setAttribute('fill', '#2563eb');
total2.setAttribute('text-anchor', 'middle');
svg.appendChild(total2);

const packIds = ['p1', 'p2', 'p3', 'p4'];
const unitIds = ['u1', 'u2', 'u3', 'u4', 'u5', 'u6'];

const tablePackCoords = [
  { x: 42, y: 62 },
  { x: 88, y: 62 },
  { x: 134, y: 62 },
  { x: 180, y: 62 }
];

const tableUnitCoords = [
  { x: 238, y: 44 },
  { x: 286, y: 44 },
  { x: 334, y: 44 },
  { x: 238, y: 84 },
  { x: 286, y: 84 },
  { x: 334, y: 84 }
];

const itemNodes = {};

function makeDraggable(id, isPack) {
  const g = document.createElementNS(svgNS, 'g');
  g.style.cursor = 'grab';
  g.style.touchAction = 'none';

  const hit = document.createElementNS(svgNS, 'circle');
  hit.setAttribute('cx', '0');
  hit.setAttribute('cy', '0');
  hit.setAttribute('r', '25');
  hit.setAttribute('fill', 'transparent');
  g.appendChild(hit);

  if (isPack) {
    const sh = document.createElementNS(svgNS, 'rect');
    sh.setAttribute('x', '-17');
    sh.setAttribute('y', '-17');
    sh.setAttribute('width', '34');
    sh.setAttribute('height', '40');
    sh.setAttribute('rx', '7');
    sh.setAttribute('fill', '#0f172a');
    g.appendChild(sh);

    const body = document.createElementNS(svgNS, 'rect');
    body.setAttribute('x', '-17');
    body.setAttribute('y', '-20');
    body.setAttribute('width', '34');
    body.setAttribute('height', '38');
    body.setAttribute('rx', '7');
    body.setAttribute('fill', '#2563eb');
    body.setAttribute('stroke', '#ffffff');
    body.setAttribute('stroke-width', '2');
    g.appendChild(body);

    const txt = document.createElementNS(svgNS, 'text');
    txt.setAttribute('x', '0');
    txt.setAttribute('y', '0');
    txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    txt.setAttribute('font-size', '18');
    txt.setAttribute('font-weight', '700');
    txt.setAttribute('fill', '#ffffff');
    txt.setAttribute('text-anchor', 'middle');
    txt.setAttribute('dominant-baseline', 'central');
    txt.textContent = '10';
    g.appendChild(txt);
  } else {
    const sh = document.createElementNS(svgNS, 'circle');
    sh.setAttribute('cx', '0');
    sh.setAttribute('cy', '3');
    sh.setAttribute('r', '15');
    sh.setAttribute('fill', '#b45309');
    g.appendChild(sh);

    const coin = document.createElementNS(svgNS, 'circle');
    coin.setAttribute('cx', '0');
    coin.setAttribute('cy', '0');
    coin.setAttribute('r', '15');
    coin.setAttribute('fill', '#f59e0b');
    coin.setAttribute('stroke', '#ffffff');
    coin.setAttribute('stroke-width', '2');
    g.appendChild(coin);

    const txt = document.createElementNS(svgNS, 'text');
    txt.setAttribute('x', '0');
    txt.setAttribute('y', '0');
    txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    txt.setAttribute('font-size', '18');
    txt.setAttribute('font-weight', '700');
    txt.setAttribute('fill', '#0f172a');
    txt.setAttribute('text-anchor', 'middle');
    txt.setAttribute('dominant-baseline', 'central');
    txt.textContent = '1';
    g.appendChild(txt);
  }

  let dragging = false;
  g.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    dragging = true;
    g.setPointerCapture(e.pointerId);
    g.style.cursor = 'grabbing';
    svg.appendChild(g);
    helpers.playSound('grab');
  });

  g.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    const cx = Math.max(24, Math.min(356, svgP.x));
    const cy = Math.max(24, Math.min(236, svgP.y));
    g.setAttribute('transform', 'translate(' + cx + ',' + cy + ')');
  });

  g.addEventListener('pointerup', (e) => {
    if (!dragging) return;
    dragging = false;
    g.style.cursor = 'grab';
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());

    const currentItems = Object.assign({}, state.items || {});
    let zone = 'table';
    if (svgP.y >= 120) {
      zone = svgP.x < 190 ? 'p1' : 'p2';
    }
    currentItems[id] = zone;
    state.items = currentItems;
    helpers.playSound('snap');
    layoutAll();
    onInteract(Object.assign({}, state));
  });

  itemNodes[id] = g;
  svg.appendChild(g);
}

packIds.forEach(id => makeDraggable(id, true));
unitIds.forEach(id => makeDraggable(id, false));

function layoutAll() {
  const currentItems = state.items || {};
  const p1Packs = [];
  const p1Units = [];
  const p2Packs = [];
  const p2Units = [];

  packIds.forEach((id, i) => {
    const z = currentItems[id] || 'table';
    if (z === 'p1') p1Packs.push(id);
    else if (z === 'p2') p2Packs.push(id);
    else {
      const c = tablePackCoords[i];
      itemNodes[id].setAttribute('transform', 'translate(' + c.x + ',' + c.y + ')');
    }
  });

  unitIds.forEach((id, i) => {
    const z = currentItems[id] || 'table';
    if (z === 'p1') p1Units.push(id);
    else if (z === 'p2') p2Units.push(id);
    else {
      const c = tableUnitCoords[i];
      itemNodes[id].setAttribute('transform', 'translate(' + c.x + ',' + c.y + ')');
    }
  });

  p1Packs.forEach((id, i) => {
    const x = 42 + i * 38;
    itemNodes[id].setAttribute('transform', 'translate(' + x + ',182)');
  });
  p1Units.forEach((id, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 116 + col * 24;
    const y = 172 + row * 28;
    itemNodes[id].setAttribute('transform', 'translate(' + x + ',' + y + ')');
  });

  p2Packs.forEach((id, i) => {
    const x = 228 + i * 38;
    itemNodes[id].setAttribute('transform', 'translate(' + x + ',182)');
  });
  p2Units.forEach((id, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 302 + col * 24;
    const y = 172 + row * 28;
    itemNodes[id].setAttribute('transform', 'translate(' + x + ',' + y + ')');
  });

  const sum1 = p1Packs.length * 10 + p1Units.length;
  const sum2 = p2Packs.length * 10 + p2Units.length;
  total1.textContent = sum1 + ' fichas';
  total2.textContent = sum2 + ' fichas';
}

layoutAll();
containerEl.appendChild(svg);
},
      validate: function(state) {
const items = (state && state.items) ? state.items : {};
let p1Packs = 0, p1Units = 0, p2Packs = 0, p2Units = 0, tableCount = 0;

['p1', 'p2', 'p3', 'p4'].forEach(id => {
  if (items[id] === 'p1') p1Packs++;
  else if (items[id] === 'p2') p2Packs++;
  else tableCount++;
});

['u1', 'u2', 'u3', 'u4', 'u5', 'u6'].forEach(id => {
  if (items[id] === 'p1') p1Units++;
  else if (items[id] === 'p2') p2Units++;
  else tableCount++;
});

if (p1Packs === 2 && p1Units === 3 && p2Packs === 2 && p2Units === 3) {
  return {
    isCorrect: true,
    title: 'Ordem perfeita',
    message: 'Entregar dois pacotes de dez para cada um garantiu vinte fichas num piscar de olhos. Depois, bastou dividir as seis moedas soltas dando três para cada amigo.'
  };
}

if (p1Packs !== p2Packs && tableCount === 0) {
  return {
    isCorrect: false,
    title: 'Observe os pacotes inteiros',
    message: 'Se temos quatro pacotes fechados de dez para duas pessoas, não é mais rápido entregar os pacotes inteiros igualmente antes de mexer nas moedas soltas?'
  };
}

return {
  isCorrect: false,
  title: 'Partilha justa',
  message: 'Garanta que ambos os amigos recebam exatamente o mesmo número de pacotes fechados e a mesma quantidade de moedas soltas.'
};
}
    },
    {
      stepId: "step-3-limite-dos-saltos",
      stepType: "multiple_choice",
      title: "Quando o salto é possível",
      pedagogicalIntent: "Reconhecer que só podemos dar uma rodada de pacotes de 10 se a quantidade disponível for suficiente para abastecer todos os recipientes ao mesmo tempo.",
      hook: "Imagine que você precisa repartir 28 fichas entre 3 caixas organizadoras.",
      instruction: "Quantos pacotes de 10 fichas você consegue entregar para cada uma das 3 caixas?",
      fillBlankTarget: "",
      initialState: {"selectedOption":null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '480px';
svg.style.margin = '0 auto 12px auto';
svg.style.display = 'block';

function drawPack(x, y) {
  const g = document.createElementNS(svgNS, 'g');
  g.setAttribute('transform', 'translate(' + x + ',' + y + ')');
  const sh = document.createElementNS(svgNS, 'rect');
  sh.setAttribute('x', '-18');
  sh.setAttribute('y', '-18');
  sh.setAttribute('width', '36');
  sh.setAttribute('height', '44');
  sh.setAttribute('rx', '8');
  sh.setAttribute('fill', '#0f172a');
  g.appendChild(sh);

  const b = document.createElementNS(svgNS, 'rect');
  b.setAttribute('x', '-18');
  b.setAttribute('y', '-22');
  b.setAttribute('width', '36');
  b.setAttribute('height', '42');
  b.setAttribute('rx', '8');
  b.setAttribute('fill', '#2563eb');
  b.setAttribute('stroke', '#ffffff');
  b.setAttribute('stroke-width', '2');
  g.appendChild(b);

  const t = document.createElementNS(svgNS, 'text');
  t.setAttribute('x', '0');
  t.setAttribute('y', '0');
  t.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  t.setAttribute('font-size', '18');
  t.setAttribute('font-weight', '700');
  t.setAttribute('fill', '#ffffff');
  t.setAttribute('text-anchor', 'middle');
  t.setAttribute('dominant-baseline', 'central');
  t.textContent = '10';
  g.appendChild(t);
  svg.appendChild(g);
}

drawPack(80, 48);
drawPack(134, 48);

const coinPositions = [
  [210, 32], [248, 32], [286, 32], [324, 32],
  [210, 68], [248, 68], [286, 68], [324, 68]
];

coinPositions.forEach(pos => {
  const g = document.createElementNS(svgNS, 'g');
  g.setAttribute('transform', 'translate(' + pos[0] + ',' + pos[1] + ')');
  const c = document.createElementNS(svgNS, 'circle');
  c.setAttribute('r', '13');
  c.setAttribute('fill', '#f59e0b');
  c.setAttribute('stroke', '#ffffff');
  c.setAttribute('stroke-width', '2');
  g.appendChild(c);
  const t = document.createElementNS(svgNS, 'text');
  t.setAttribute('x', '0');
  t.setAttribute('y', '0');
  t.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  t.setAttribute('font-size', '18');
  t.setAttribute('font-weight', '700');
  t.setAttribute('fill', '#0f172a');
  t.setAttribute('text-anchor', 'middle');
  t.setAttribute('dominant-baseline', 'central');
  t.textContent = '1';
  g.appendChild(t);
  svg.appendChild(g);
});

const chestX = [65, 190, 315];
chestX.forEach((cx, idx) => {
  const g = document.createElementNS(svgNS, 'g');
  g.setAttribute('transform', 'translate(' + cx + ', 162)');

  const sh = document.createElementNS(svgNS, 'rect');
  sh.setAttribute('x', '-48');
  sh.setAttribute('y', '-30');
  sh.setAttribute('width', '96');
  sh.setAttribute('height', '68');
  sh.setAttribute('rx', '12');
  sh.setAttribute('fill', '#cbd5e1');
  g.appendChild(sh);

  const box = document.createElementNS(svgNS, 'rect');
  box.setAttribute('x', '-48');
  box.setAttribute('y', '-34');
  box.setAttribute('width', '96');
  box.setAttribute('height', '68');
  box.setAttribute('rx', '12');
  box.setAttribute('fill', '#f8fafc');
  box.setAttribute('stroke', '#64748b');
  box.setAttribute('stroke-width', '2.5');
  g.appendChild(box);

  const txt = document.createElementNS(svgNS, 'text');
  txt.setAttribute('x', '0');
  txt.setAttribute('y', '0');
  txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  txt.setAttribute('font-size', '22');
  txt.setAttribute('font-weight', '700');
  txt.setAttribute('fill', '#334155');
  txt.setAttribute('text-anchor', 'middle');
  txt.setAttribute('dominant-baseline', 'central');
  txt.textContent = String(idx + 1);
  g.appendChild(txt);
  svg.appendChild(g);
});

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: '2 pacotes para cada caixa' },
  { id: 'opt-2', text: '1 pacote para cada caixa' },
  { id: 'opt-3', text: 'Nenhum pacote inteiro para cada caixa' },
  { id: 'opt-4', text: '3 pacotes para cada caixa' }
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
    title: 'Atenção aos recursos',
    message: 'Para dar 1 pacote de dez a cada uma das 3 caixas, você precisaria de pelo menos 3 pacotes inteiros (30 fichas). Como só temos 2 pacotes (20 fichas), nenhum baú pode receber um pacote fechado se quisermos manter a partilha justa.'
  };
}

if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Faltam pacotes',
    message: 'Se você entregar 1 pacote para a primeira caixa e 1 para a segunda, ficarão 2 caixas com dez fichas e a terceira sem nenhum pacote. Isso seria uma partilha desigual!'
  };
}

if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Contagem de pacotes',
    message: 'Para dar 2 pacotes a cada uma das 3 caixas seriam necessários 6 pacotes no total, mas temos apenas 2 pacotes na mesa.'
  };
}

return {
  isCorrect: false,
  title: 'Pense no grupo todo',
  message: 'Para fazer uma entrega em bloco, todos os participantes devem receber a mesma quantia sem exceção.'
};
}
    },
    {
      stepId: "step-4-o-pacote-desmanchado",
      stepType: "svg_interactive",
      title: "Abrindo o pacote que sobrou",
      pedagogicalIntent: "Descobrir o mecanismo de conversão: quando sobra um pacote de 10 que não dá para dividir entre os grupos, ele deve ser aberto e transformado em unidades soltas.",
      hook: "Temos 3 pacotes de dez e 2 moedas soltas para repartir entre 2 pessoas. Cada pessoa já recebeu 1 pacote.",
      instruction: "Toque no pacote restante de 10 para abri-lo em moedas soltas e termine a entrega justa.",
      fillBlankTarget: "",
      initialState: {"unpacked":false,"coins":{"c1":"table","c2":"table","c3":"table","c4":"table","c5":"table","c6":"table","c7":"table","c8":"table","c9":"table","c10":"table","c11":"table","c12":"table"}},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '500px';
svg.style.margin = '0 auto';
svg.style.display = 'block';
svg.style.touchAction = 'none';

const centerTray = document.createElementNS(svgNS, 'rect');
centerTray.setAttribute('x', '12');
centerTray.setAttribute('y', '10');
centerTray.setAttribute('width', '356');
centerTray.setAttribute('height', '102');
centerTray.setAttribute('rx', '12');
centerTray.setAttribute('fill', '#e2e8f0');
centerTray.setAttribute('stroke', '#cbd5e1');
centerTray.setAttribute('stroke-width', '2');
svg.appendChild(centerTray);

const leftBox = document.createElementNS(svgNS, 'rect');
leftBox.setAttribute('x', '12');
leftBox.setAttribute('y', '126');
leftBox.setAttribute('width', '170');
leftBox.setAttribute('height', '124');
leftBox.setAttribute('rx', '12');
leftBox.setAttribute('fill', '#f8fafc');
leftBox.setAttribute('stroke', '#94a3b8');
leftBox.setAttribute('stroke-width', '2');
leftBox.setAttribute('stroke-dasharray', '5,5');
svg.appendChild(leftBox);

const rightBox = document.createElementNS(svgNS, 'rect');
rightBox.setAttribute('x', '198');
rightBox.setAttribute('y', '126');
rightBox.setAttribute('width', '170');
rightBox.setAttribute('height', '124');
rightBox.setAttribute('rx', '12');
rightBox.setAttribute('fill', '#f8fafc');
rightBox.setAttribute('stroke', '#94a3b8');
rightBox.setAttribute('stroke-width', '2');
rightBox.setAttribute('stroke-dasharray', '5,5');
svg.appendChild(rightBox);

function drawFixedPack(x, y) {
  const g = document.createElementNS(svgNS, 'g');
  g.setAttribute('transform', 'translate(' + x + ',' + y + ')');
  const sh = document.createElementNS(svgNS, 'rect');
  sh.setAttribute('x', '-16');
  sh.setAttribute('y', '-17');
  sh.setAttribute('width', '32');
  sh.setAttribute('height', '38');
  sh.setAttribute('rx', '7');
  sh.setAttribute('fill', '#0f172a');
  g.appendChild(sh);

  const body = document.createElementNS(svgNS, 'rect');
  body.setAttribute('x', '-16');
  body.setAttribute('y', '-20');
  body.setAttribute('width', '32');
  body.setAttribute('height', '36');
  body.setAttribute('rx', '7');
  body.setAttribute('fill', '#1e40af');
  body.setAttribute('stroke', '#ffffff');
  body.setAttribute('stroke-width', '2');
  g.appendChild(body);

  const txt = document.createElementNS(svgNS, 'text');
  txt.setAttribute('x', '0');
  txt.setAttribute('y', '-1');
  txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  txt.setAttribute('font-size', '18');
  txt.setAttribute('font-weight', '700');
  txt.setAttribute('fill', '#ffffff');
  txt.setAttribute('text-anchor', 'middle');
  txt.setAttribute('dominant-baseline', 'central');
  txt.textContent = '10';
  g.appendChild(txt);
  svg.appendChild(g);
}

drawFixedPack(40, 185);
drawFixedPack(226, 185);

const leftCounter = document.createElementNS(svgNS, 'text');
leftCounter.setAttribute('x', '97');
leftCounter.setAttribute('y', '238');
leftCounter.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
leftCounter.setAttribute('font-size', '18');
leftCounter.setAttribute('font-weight', '700');
leftCounter.setAttribute('fill', '#2563eb');
leftCounter.setAttribute('text-anchor', 'middle');
svg.appendChild(leftCounter);

const rightCounter = document.createElementNS(svgNS, 'text');
rightCounter.setAttribute('x', '283');
rightCounter.setAttribute('y', '238');
rightCounter.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
rightCounter.setAttribute('font-size', '18');
rightCounter.setAttribute('font-weight', '700');
rightCounter.setAttribute('fill', '#2563eb');
rightCounter.setAttribute('text-anchor', 'middle');
svg.appendChild(rightCounter);

const sparePackGroup = document.createElementNS(svgNS, 'g');
sparePackGroup.setAttribute('transform', 'translate(135, 61)');
sparePackGroup.style.cursor = 'pointer';

const spHit = document.createElementNS(svgNS, 'rect');
spHit.setAttribute('x', '-65');
spHit.setAttribute('y', '-32');
spHit.setAttribute('width', '130');
spHit.setAttribute('height', '64');
spHit.setAttribute('fill', 'transparent');
sparePackGroup.appendChild(spHit);

const spShadow = document.createElementNS(svgNS, 'rect');
spShadow.setAttribute('x', '-58');
spShadow.setAttribute('y', '-22');
spShadow.setAttribute('width', '116');
spShadow.setAttribute('height', '48');
spShadow.setAttribute('rx', '12');
spShadow.setAttribute('fill', '#1e3a8a');
sparePackGroup.appendChild(spShadow);

const spBtn = document.createElementNS(svgNS, 'rect');
spBtn.setAttribute('x', '-58');
spBtn.setAttribute('y', '-26');
spBtn.setAttribute('width', '116');
spBtn.setAttribute('height', '48');
spBtn.setAttribute('rx', '12');
spBtn.setAttribute('fill', '#2563eb');
spBtn.setAttribute('stroke', '#ffffff');
spBtn.setAttribute('stroke-width', '2.5');
sparePackGroup.appendChild(spBtn);

const spLabel = document.createElementNS(svgNS, 'text');
spLabel.setAttribute('x', '0');
spLabel.setAttribute('y', '-2');
spLabel.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
spLabel.setAttribute('font-size', '18');
spLabel.setAttribute('font-weight', '700');
spLabel.setAttribute('fill', '#ffffff');
spLabel.setAttribute('text-anchor', 'middle');
spLabel.setAttribute('dominant-baseline', 'central');
spLabel.textContent = 'Abrir 10';
sparePackGroup.appendChild(spLabel);

sparePackGroup.addEventListener('click', () => {
  if (state.unpacked) return;
  state.unpacked = true;
  helpers.playSound('snap');
  refreshScene();
  onInteract(Object.assign({}, state));
});
svg.appendChild(sparePackGroup);

const allCoinIds = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9', 'c10', 'c11', 'c12'];
const coinNodes = {};

allCoinIds.forEach((cid) => {
  const g = document.createElementNS(svgNS, 'g');
  g.style.cursor = 'grab';
  g.style.touchAction = 'none';

  const hit = document.createElementNS(svgNS, 'circle');
  hit.setAttribute('r', '24');
  hit.setAttribute('fill', 'transparent');
  g.appendChild(hit);

  const sh = document.createElementNS(svgNS, 'circle');
  sh.setAttribute('cy', '2.5');
  sh.setAttribute('r', '14');
  sh.setAttribute('fill', '#b45309');
  g.appendChild(sh);

  const circle = document.createElementNS(svgNS, 'circle');
  circle.setAttribute('r', '14');
  circle.setAttribute('fill', '#f59e0b');
  circle.setAttribute('stroke', '#ffffff');
  circle.setAttribute('stroke-width', '2');
  g.appendChild(circle);

  const t = document.createElementNS(svgNS, 'text');
  t.setAttribute('x', '0');
  t.setAttribute('y', '0');
  t.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  t.setAttribute('font-size', '18');
  t.setAttribute('font-weight', '700');
  t.setAttribute('fill', '#0f172a');
  t.setAttribute('text-anchor', 'middle');
  t.setAttribute('dominant-baseline', 'central');
  t.textContent = '1';
  g.appendChild(t);

  let isDragging = false;
  g.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    isDragging = true;
    g.setPointerCapture(e.pointerId);
    g.style.cursor = 'grabbing';
    svg.appendChild(g);
    helpers.playSound('grab');
  });

  g.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    const cx = Math.max(22, Math.min(358, svgP.x));
    const cy = Math.max(22, Math.min(238, svgP.y));
    g.setAttribute('transform', 'translate(' + cx + ',' + cy + ')');
  });

  g.addEventListener('pointerup', (e) => {
    if (!isDragging) return;
    isDragging = false;
    g.style.cursor = 'grab';
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());

    const currentCoins = Object.assign({}, state.coins || {});
    let target = 'table';
    if (svgP.y >= 120) {
      target = svgP.x < 190 ? 'left' : 'right';
    }
    currentCoins[cid] = target;
    state.coins = currentCoins;
    helpers.playSound('snap');
    refreshScene();
    onInteract(Object.assign({}, state));
  });

  coinNodes[cid] = g;
  svg.appendChild(g);
});

function refreshScene() {
  const unpacked = !!state.unpacked;
  const coinsMap = state.coins || {};
  sparePackGroup.style.display = unpacked ? 'none' : 'block';

  const leftList = [];
  const rightList = [];

  allCoinIds.forEach((cid, idx) => {
    const visible = unpacked || idx < 2;
    const node = coinNodes[cid];
    if (!visible) {
      node.style.display = 'none';
      return;
    }
    node.style.display = 'block';
    const loc = coinsMap[cid] || 'table';
    if (loc === 'left') leftList.push(cid);
    else if (loc === 'right') rightList.push(cid);
    else {
      if (!unpacked) {
        const x = 250 + idx * 45;
        node.setAttribute('transform', 'translate(' + x + ',61)');
      } else {
        const col = idx % 6;
        const row = Math.floor(idx / 6);
        const x = 52 + col * 55;
        const y = 40 + row * 42;
        node.setAttribute('transform', 'translate(' + x + ',' + y + ')');
      }
    }
  });

  leftList.forEach((cid, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 82 + col * 36;
    const y = 152 + row * 30;
    coinNodes[cid].setAttribute('transform', 'translate(' + x + ',' + y + ')');
  });

  rightList.forEach((cid, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 268 + col * 36;
    const y = 152 + row * 30;
    coinNodes[cid].setAttribute('transform', 'translate(' + x + ',' + y + ')');
  });

  leftCounter.textContent = (10 + leftList.length) + ' fichas';
  rightCounter.textContent = (10 + rightList.length) + ' fichas';
}

refreshScene();
containerEl.appendChild(svg);
},
      validate: function(state) {
if (!state || !state.unpacked) {
  return {
    isCorrect: false,
    title: 'Pacote fechado na mesa',
    message: 'Toque no pacote azul de 10 que sobrou na bancada para abri-lo em moedas soltas e continuar a partilha.'
  };
}

const coins = state.coins || {};
let leftCount = 0;
let rightCount = 0;
let tableCount = 0;

['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9', 'c10', 'c11', 'c12'].forEach(id => {
  if (coins[id] === 'left') leftCount++;
  else if (coins[id] === 'right') rightCount++;
  else tableCount++;
});

if (leftCount === 6 && rightCount === 6 && tableCount === 0) {
  return {
    isCorrect: true,
    title: 'Transformação inteligente',
    message: 'O pacote solitário de dez virou dez moedas soltas. Juntando com as duas que já estavam na mesa, ficamos com doze moedas: seis para cada amigo.'
  };
}

if (tableCount === 0 && leftCount !== rightCount) {
  return {
    isCorrect: false,
    title: 'Equilibre as moedas',
    message: 'Com doze moedas soltas no centro, quantas cada um deve receber para que fiquem com quantidades rigorosamente iguais?'
  };
}

return {
  isCorrect: false,
  title: 'Distribua todas as sobras',
  message: 'Abra o pacote de dez e distribua as moedas até que não sobre nenhuma na mesa.'
};
}
    },
    {
      stepId: "step-5-sequencia-da-partilha-agil",
      stepType: "drag_order",
      title: "A rota dos passos rápidos",
      pedagogicalIntent: "Organizar a cadeia lógica completa da partilha em saltos: pacotes fechados primeiro, conversão da sobra em unidades e partilha final das unidades.",
      hook: "Para não se perder em montes gigantes de peças, existe uma ordem certeira.",
      instruction: "Organize as etapas da partilha rápida na ordem correta, da primeira ação até o fechamento.",
      fillBlankTarget: "",
      initialState: {"order":["passo-abrir-unidades","passo-dezenas","passo-repartir-unidades","passo-sobra-dezena"]},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const itemsMeta = {
  'passo-dezenas': 'Entregar os pacotes fechados de 10 igualmente',
  'passo-sobra-dezena': 'Identificar os pacotes de 10 que sobraram',
  'passo-abrir-unidades': 'Abrir os pacotes que sobraram em moedas soltas',
  'passo-repartir-unidades': 'Distribuir todas as moedas unitárias igualmente'
};

const listEl = document.createElement('div');
listEl.className = 'order-list';
containerEl.appendChild(listEl);

function rebuildOrderUI() {
  listEl.innerHTML = '';
  const currentOrder = (state.order || ['passo-abrir-unidades', 'passo-dezenas', 'passo-repartir-unidades', 'passo-sobra-dezena']).slice();

  currentOrder.forEach((itemId, index) => {
    const row = document.createElement('div');
    row.className = 'order-item';

    const left = document.createElement('div');
    left.className = 'order-item-left';

    const badge = document.createElement('span');
    badge.className = 'order-badge-idx';
    badge.textContent = String(index + 1);

    const text = document.createElement('span');
    text.className = 'order-item-text';
    text.textContent = itemsMeta[itemId] || itemId;

    left.appendChild(badge);
    left.appendChild(text);

    const controls = document.createElement('div');
    controls.className = 'order-controls';

    const btnUp = document.createElement('button');
    btnUp.type = 'button';
    btnUp.className = 'btn-order-move';
    btnUp.textContent = '▲';
    btnUp.disabled = index === 0;
    btnUp.addEventListener('click', () => {
      if (index === 0) return;
      const nextOrder = (state.order || currentOrder).slice();
      const temp = nextOrder[index - 1];
      nextOrder[index - 1] = nextOrder[index];
      nextOrder[index] = temp;
      state.order = nextOrder;
      helpers.playSound('tick');
      rebuildOrderUI();
      onInteract(Object.assign({}, state, { order: nextOrder }));
    });

    const btnDown = document.createElement('button');
    btnDown.type = 'button';
    btnDown.className = 'btn-order-move';
    btnDown.textContent = '▼';
    btnDown.disabled = index === currentOrder.length - 1;
    btnDown.addEventListener('click', () => {
      if (index >= currentOrder.length - 1) return;
      const nextOrder = (state.order || currentOrder).slice();
      const temp = nextOrder[index + 1];
      nextOrder[index + 1] = nextOrder[index];
      nextOrder[index] = temp;
      state.order = nextOrder;
      helpers.playSound('tick');
      rebuildOrderUI();
      onInteract(Object.assign({}, state, { order: nextOrder }));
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
const current = (state && Array.isArray(state.order)) ? state.order : [];
const target = ['passo-dezenas', 'passo-sobra-dezena', 'passo-abrir-unidades', 'passo-repartir-unidades'];

const isCorrect = current.length === target.length && current.every((val, idx) => val === target[idx]);

if (isCorrect) {
  return {
    isCorrect: true,
    title: 'Estratégia cristalina',
    message: 'Você primeiro entrega os pacotes fechados de dez, observa o que não deu para entregar em bloco, abre esses pacotes em moedas soltas e termina distribuindo as unidades.'
  };
}

const idxOpen = current.indexOf('passo-abrir-unidades');
const idxTens = current.indexOf('passo-dezenas');
if (idxOpen !== -1 && idxTens !== -1 && idxOpen < idxTens) {
  return {
    isCorrect: false,
    title: 'Poupe esforço',
    message: 'Se abrirmos todos os pacotes logo no começo, voltamos ao trabalho cansativo de contar dezenas de moedas uma por uma. Qual etapa poupa trabalho se vier primeiro?'
  };
}

return {
  isCorrect: false,
  title: 'Pense no caminho mais rápido',
  message: 'Comece sempre pelas maiores entregas possíveis antes de lidar com as moedas individuais.'
};
}
    },
    {
      stepId: "step-6-o-poder-dos-agrupamentos",
      stepType: "conceptual_screen",
      title: "A anatomia dos grandes saltos",
      pedagogicalIntent: "Sintetizar a visão de que saltar em grupos de 10 é o motor fundamental para repartir valores grandes sem esforço repetitivo.",
      hook: "Grandes entregadores não contam moedas: eles contam fardos.",
      instruction: "Observe como os pacotes de dez resolvem a maior parte da entrega antes que as unidades entrem em jogo.",
      fillBlankTarget: "",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '500px';
svg.style.margin = '0 auto 14px auto';
svg.style.display = 'block';

// Base da balança editorial flat
const baseShadow = document.createElementNS(svgNS, 'rect');
baseShadow.setAttribute('x', '110');
baseShadow.setAttribute('y', '232');
baseShadow.setAttribute('width', '160');
baseShadow.setAttribute('height', '16');
baseShadow.setAttribute('rx', '8');
baseShadow.setAttribute('fill', '#0f172a');
svg.appendChild(baseShadow);

const baseTop = document.createElementNS(svgNS, 'rect');
baseTop.setAttribute('x', '110');
baseTop.setAttribute('y', '226');
baseTop.setAttribute('width', '160');
baseTop.setAttribute('height', '16');
baseTop.setAttribute('rx', '8');
baseTop.setAttribute('fill', '#1e293b');
svg.appendChild(baseTop);

const pillar = document.createElementNS(svgNS, 'rect');
pillar.setAttribute('x', '182');
pillar.setAttribute('y', '118');
pillar.setAttribute('width', '16');
pillar.setAttribute('height', '112');
pillar.setAttribute('rx', '6');
pillar.setAttribute('fill', '#334155');
svg.appendChild(pillar);

const beam = document.createElementNS(svgNS, 'rect');
beam.setAttribute('x', '55');
beam.setAttribute('y', '132');
beam.setAttribute('width', '270');
beam.setAttribute('height', '10');
beam.setAttribute('rx', '5');
beam.setAttribute('fill', '#1e293b');
svg.appendChild(beam);

const pivot = document.createElementNS(svgNS, 'circle');
pivot.setAttribute('cx', '190');
pivot.setAttribute('cy', '137');
pivot.setAttribute('r', '11');
pivot.setAttribute('fill', '#2563eb');
pivot.setAttribute('stroke', '#ffffff');
pivot.setAttribute('stroke-width', '2.5');
svg.appendChild(pivot);

// Suportes dos pratos
const stemL = document.createElementNS(svgNS, 'rect');
stemL.setAttribute('x', '86');
stemL.setAttribute('y', '112');
stemL.setAttribute('width', '6');
stemL.setAttribute('height', '24');
stemL.setAttribute('fill', '#64748b');
svg.appendChild(stemL);

const stemR = document.createElementNS(svgNS, 'rect');
stemR.setAttribute('x', '288');
stemR.setAttribute('y', '112');
stemR.setAttribute('width', '6');
stemR.setAttribute('height', '24');
stemR.setAttribute('fill', '#64748b');
svg.appendChild(stemR);

const panL = document.createElementNS(svgNS, 'rect');
panL.setAttribute('x', '34');
panL.setAttribute('y', '106');
panL.setAttribute('width', '110');
panL.setAttribute('height', '10');
panL.setAttribute('rx', '5');
panL.setAttribute('fill', '#475569');
svg.appendChild(panL);

const panR = document.createElementNS(svgNS, 'rect');
panR.setAttribute('x', '236');
panR.setAttribute('y', '106');
panR.setAttribute('width', '110');
panR.setAttribute('height', '10');
panR.setAttribute('rx', '5');
panR.setAttribute('fill', '#475569');
svg.appendChild(panR);

function drawPackEditorial(cx, cy) {
  const g = document.createElementNS(svgNS, 'g');
  g.setAttribute('transform', 'translate(' + cx + ',' + cy + ')');

  const sh = document.createElementNS(svgNS, 'rect');
  sh.setAttribute('x', '-18');
  sh.setAttribute('y', '-22');
  sh.setAttribute('width', '36');
  sh.setAttribute('height', '48');
  sh.setAttribute('rx', '8');
  sh.setAttribute('fill', '#0f172a');
  g.appendChild(sh);

  const b = document.createElementNS(svgNS, 'rect');
  b.setAttribute('x', '-18');
  b.setAttribute('y', '-26');
  b.setAttribute('width', '36');
  b.setAttribute('height', '48');
  b.setAttribute('rx', '8');
  b.setAttribute('fill', '#2563eb');
  b.setAttribute('stroke', '#ffffff');
  b.setAttribute('stroke-width', '2');
  g.appendChild(b);

  const cap = document.createElementNS(svgNS, 'ellipse');
  cap.setAttribute('cx', '0');
  cap.setAttribute('cy', '-20');
  cap.setAttribute('rx', '12');
  cap.setAttribute('ry', '3');
  cap.setAttribute('fill', '#93c5fd');
  g.appendChild(cap);

  const t = document.createElementNS(svgNS, 'text');
  t.setAttribute('x', '0');
  t.setAttribute('y', '2');
  t.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  t.setAttribute('font-size', '18');
  t.setAttribute('font-weight', '700');
  t.setAttribute('fill', '#ffffff');
  t.setAttribute('text-anchor', 'middle');
  t.setAttribute('dominant-baseline', 'central');
  t.textContent = '10';
  g.appendChild(t);
  svg.appendChild(g);
}

drawPackEditorial(66, 82);
drawPackEditorial(112, 82);
drawPackEditorial(268, 82);
drawPackEditorial(314, 82);

// Visor digital central na coluna da balança
const dispShadow = document.createElementNS(svgNS, 'rect');
dispShadow.setAttribute('x', '125');
dispShadow.setAttribute('y', '164');
dispShadow.setAttribute('width', '130');
dispShadow.setAttribute('height', '46');
dispShadow.setAttribute('rx', '12');
dispShadow.setAttribute('fill', '#0f172a');
svg.appendChild(dispShadow);

const dispFrame = document.createElementNS(svgNS, 'rect');
dispFrame.setAttribute('x', '125');
dispFrame.setAttribute('y', '158');
dispFrame.setAttribute('width', '130');
dispFrame.setAttribute('height', '46');
dispFrame.setAttribute('rx', '12');
dispFrame.setAttribute('fill', '#eff6ff');
dispFrame.setAttribute('stroke', '#2563eb');
dispFrame.setAttribute('stroke-width', '2.5');
svg.appendChild(dispFrame);

const dispText = document.createElementNS(svgNS, 'text');
dispText.setAttribute('x', '190');
dispText.setAttribute('y', '181');
dispText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
dispText.setAttribute('font-size', '22');
dispText.setAttribute('font-weight', '700');
dispText.setAttribute('fill', '#1e40af');
dispText.setAttribute('text-anchor', 'middle');
dispText.setAttribute('dominant-baseline', 'central');
dispText.textContent = '20 = 20';
svg.appendChild(dispText);

containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.textContent = 'Saltar em blocos de 10 resolve a parte mais pesada da divisão em segundos, deixando apenas poucos itens soltos para o ajuste final.';
containerEl.appendChild(quote);
},
      validate: function(state) {
return {
  isCorrect: true,
  title: 'Salto consolidado',
  message: 'Você agora domina a técnica de queimar etapas longas avançando em blocos de dez.'
};
}
    },
    {
      stepId: "step-7-calculo-do-salto-inicial",
      stepType: "fill_in_the_blank",
      title: "Calculando a primeira rodada",
      pedagogicalIntent: "Aplicar de forma autônoma a dedução de quantos pacotes de 10 cabem em cada grupo antes de precisar olhar para as sobras.",
      hook: "Você tem 73 fichas no estoque para distribuir igualmente entre 3 jogadores.",
      instruction: "Quantos pacotes inteiros de 10 fichas cada jogador receberá logo na primeira rodada?",
      fillBlankTarget: "2",
      initialState: {"input_value":"","error_count":0},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 210');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '480px';
svg.style.margin = '0 auto 14px auto';
svg.style.display = 'block';

function drawPackSmall(x, y) {
  const g = document.createElementNS(svgNS, 'g');
  g.setAttribute('transform', 'translate(' + x + ',' + y + ')');

  const sh = document.createElementNS(svgNS, 'rect');
  sh.setAttribute('x', '-15');
  sh.setAttribute('y', '-17');
  sh.setAttribute('width', '30');
  sh.setAttribute('height', '38');
  sh.setAttribute('rx', '7');
  sh.setAttribute('fill', '#0f172a');
  g.appendChild(sh);

  const b = document.createElementNS(svgNS, 'rect');
  b.setAttribute('x', '-15');
  b.setAttribute('y', '-20');
  b.setAttribute('width', '30');
  b.setAttribute('height', '36');
  b.setAttribute('rx', '7');
  b.setAttribute('fill', '#2563eb');
  b.setAttribute('stroke', '#ffffff');
  b.setAttribute('stroke-width', '2');
  g.appendChild(b);

  const t = document.createElementNS(svgNS, 'text');
  t.setAttribute('x', '0');
  t.setAttribute('y', '-2');
  t.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  t.setAttribute('font-size', '18');
  t.setAttribute('font-weight', '700');
  t.setAttribute('fill', '#ffffff');
  t.setAttribute('text-anchor', 'middle');
  t.setAttribute('dominant-baseline', 'central');
  t.textContent = '10';
  g.appendChild(t);
  svg.appendChild(g);
}

const packX = [28, 66, 104, 142, 180, 218, 256];
packX.forEach(px => drawPackSmall(px, 46));

const unitCoords = [[306, 32], [342, 32], [324, 64]];
unitCoords.forEach(pos => {
  const g = document.createElementNS(svgNS, 'g');
  g.setAttribute('transform', 'translate(' + pos[0] + ',' + pos[1] + ')');
  const c = document.createElementNS(svgNS, 'circle');
  c.setAttribute('r', '13');
  c.setAttribute('fill', '#f59e0b');
  c.setAttribute('stroke', '#ffffff');
  c.setAttribute('stroke-width', '2');
  g.appendChild(c);
  const t = document.createElementNS(svgNS, 'text');
  t.setAttribute('x', '0');
  t.setAttribute('y', '0');
  t.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  t.setAttribute('font-size', '18');
  t.setAttribute('font-weight', '700');
  t.setAttribute('fill', '#0f172a');
  t.setAttribute('text-anchor', 'middle');
  t.setAttribute('dominant-baseline', 'central');
  t.textContent = '1';
  g.appendChild(t);
  svg.appendChild(g);
});

const boxX = [65, 190, 315];
boxX.forEach((bx, i) => {
  const g = document.createElementNS(svgNS, 'g');
  g.setAttribute('transform', 'translate(' + bx + ', 152)');

  const box = document.createElementNS(svgNS, 'rect');
  box.setAttribute('x', '-48');
  box.setAttribute('y', '-32');
  box.setAttribute('width', '96');
  box.setAttribute('height', '64');
  box.setAttribute('rx', '12');
  box.setAttribute('fill', '#f8fafc');
  box.setAttribute('stroke', '#94a3b8');
  box.setAttribute('stroke-width', '2');
  box.setAttribute('stroke-dasharray', '5,5');
  g.appendChild(box);

  const t = document.createElementNS(svgNS, 'text');
  t.setAttribute('x', '0');
  t.setAttribute('y', '0');
  t.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  t.setAttribute('font-size', '22');
  t.setAttribute('font-weight', '700');
  t.setAttribute('fill', '#334155');
  t.setAttribute('text-anchor', 'middle');
  t.setAttribute('dominant-baseline', 'central');
  t.textContent = String(i + 1);
  g.appendChild(t);
  svg.appendChild(g);
});

containerEl.appendChild(svg);

const inputWrap = document.createElement('div');
inputWrap.style.display = 'flex';
inputWrap.style.justifyContent = 'center';
inputWrap.style.marginTop = '8px';

const input = document.createElement('input');
input.type = 'text';
input.inputMode = 'numeric';
input.placeholder = 'Digite a quantidade...';
input.value = state.input_value || '';
input.style.width = '220px';
input.style.height = '52px';
input.style.padding = '0 16px';
input.style.fontSize = '20px';
input.style.fontWeight = '700';
input.style.textAlign = 'center';
input.style.border = '2px solid #cbd5e1';
input.style.borderRadius = '12px';
input.style.color = '#0f172a';
input.style.backgroundColor = '#ffffff';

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
const rawVal = (state.input_value || state.input || '').trim().toLowerCase();
const normalizedVal = rawVal.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

if (!normalizedVal) {
  return {
    isCorrect: false,
    title: 'Digite um valor',
    message: 'Preencha o espaço acima com a quantidade de pacotes inteiros para verificar sua resposta.'
  };
}

if (normalizedVal === '2' || normalizedVal === 'dois') {
  return {
    isCorrect: true,
    title: 'Precisão absoluta',
    message: 'Com 7 pacotes de dez disponíveis para 3 jogadores, cada um recebe 2 pacotes inteiros (gastando 6 pacotes, ou seja, 60 fichas). O pacote que sobrou se juntará depois às 3 moedas soltas para a partilha final.'
  };
}

state.error_count = (state.error_count || 0) + 1;

if (state.error_count >= 3) {
  return {
    isCorrect: false,
    advance: true,
    title: 'Resposta Correta',
    message: 'A resposta correta é: 2. Com 7 pacotes de dez disponíveis para 3 jogadores, cada um recebe 2 pacotes inteiros (gastando 6 pacotes, ou seja, 60 fichas).'
  };
}

if (normalizedVal === '7' || normalizedVal === 'sete') {
  return {
    isCorrect: false,
    title: 'Atenção ao número de jogadores',
    message: 'Sete é o total de pacotes na mesa inteira. Se dividirmos esses sete pacotes entre três pessoas, quantos pacotes inteiros cada uma ganha?'
  };
}

if (normalizedVal === '20' || normalizedVal === 'vinte') {
  return {
    isCorrect: false,
    title: 'Pacotes ou fichas?',
    message: 'Vinte é o total de fichas que cada um ganha com esses pacotes. Mas a pergunta pede o número de pacotes fechados de dez!'
  };
}

if (normalizedVal === '3' || normalizedVal === 'tres') {
  return {
    isCorrect: false,
    title: 'Verifique a conta',
    message: 'Se déssemos 3 pacotes para cada um dos 3 jogadores, precisaríamos de 9 pacotes de dez (90 fichas). Mas nós só temos 7 pacotes!'
  };
}

return {
  isCorrect: false,
  title: 'Pense nos pacotes inteiros',
  message: 'Quantas vezes o número 3 cabe dentro dos 7 pacotes de dez que temos na mesa?'
};
}
    }
  ]
};
