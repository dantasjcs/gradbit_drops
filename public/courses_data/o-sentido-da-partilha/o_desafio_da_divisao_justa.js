/**
 * Módulo de Lição Interativa: O Desafio da Divisão Justa
 * Curso: o-sentido-da-partilha
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "o-sentido-da-partilha",
  lessonId: "o-desafio-da-divisao-justa",
  title: "O Desafio da Divisão Justa",
  description: "Compreenda por que pedaços desiguais geram conflitos e descubra a condição indispensável para que partes divididas formem uma fração matemática real.",
  steps: [
    {
      stepId: "step-1-o-corte-do-chocolate",
      stepType: "svg_interactive",
      title: "O corte da discórdia",
      pedagogicalIntent: "Vivenciar sensorialmente que dividir um objeto em duas partes não garante que ambas representem metades justas se o ponto de corte for assimétrico.",
      hook: "Dois amigos pretendem repartir uma barra inteira de chocolate, mas a lâmina parou em uma posição qualquer.",
      instruction: "Arraste a linha de corte até o ponto em que ambos os amigos recebam exatamente a mesma quantidade de chocolate.",
      fillBlankTarget: "",
      initialState: {"posicaoCorteX": 114},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.userSelect = 'none';
svg.style.touchAction = 'none';

const barStartX = 50;
const barEndX = 330;
const barWidth = barEndX - barStartX;
const barY = 70;
const barHeight = 90;

const shadow = document.createElementNS(svgNS, 'rect');
shadow.setAttribute('x', String(barStartX));
shadow.setAttribute('y', String(barY + 6));
shadow.setAttribute('width', String(barWidth));
shadow.setAttribute('height', String(barHeight));
shadow.setAttribute('rx', '10');
shadow.setAttribute('fill', '#0f172a');
shadow.setAttribute('opacity', '0.15');
svg.appendChild(shadow);

const baseBar = document.createElementNS(svgNS, 'rect');
baseBar.setAttribute('x', String(barStartX));
baseBar.setAttribute('y', String(barY));
baseBar.setAttribute('width', String(barWidth));
baseBar.setAttribute('height', String(barHeight));
baseBar.setAttribute('rx', '10');
baseBar.setAttribute('fill', '#3e2723');
svg.appendChild(baseBar);

const cols = 4;
const rows = 2;
const pad = 8;
const cellW = (barWidth - pad * (cols + 1)) / cols;
const cellH = (barHeight - pad * (rows + 1)) / rows;

for (let r = 0; r < rows; r++) {
  for (let c = 0; c < cols; c++) {
    const cx = barStartX + pad + c * (cellW + pad);
    const cy = barY + pad + r * (cellH + pad);
    const sq = document.createElementNS(svgNS, 'rect');
    sq.setAttribute('x', String(cx));
    sq.setAttribute('y', String(cy));
    sq.setAttribute('width', String(cellW));
    sq.setAttribute('height', String(cellH));
    sq.setAttribute('rx', '4');
    sq.setAttribute('fill', '#4e342e');
    svg.appendChild(sq);

    const hl = document.createElementNS(svgNS, 'rect');
    hl.setAttribute('x', String(cx + 3));
    hl.setAttribute('y', String(cy + 3));
    hl.setAttribute('width', String(cellW - 6));
    hl.setAttribute('height', '4');
    hl.setAttribute('rx', '2');
    hl.setAttribute('fill', '#5d4037');
    svg.appendChild(hl);
  }
}

const rail = document.createElementNS(svgNS, 'line');
rail.setAttribute('x1', String(barStartX + 20));
rail.setAttribute('y1', '195');
rail.setAttribute('x2', String(barEndX - 20));
rail.setAttribute('y2', '195');
rail.setAttribute('stroke', '#cbd5e1');
rail.setAttribute('stroke-width', '2');
rail.setAttribute('stroke-dasharray', '5,5');
svg.appendChild(rail);

const cutGroup = document.createElementNS(svgNS, 'g');
cutGroup.style.cursor = 'ew-resize';

const cutGap = document.createElementNS(svgNS, 'line');
cutGap.setAttribute('y1', String(barY - 12));
cutGap.setAttribute('y2', '195');
cutGap.setAttribute('stroke', '#1e293b');
cutGap.setAttribute('stroke-width', '3.5');
cutGap.setAttribute('stroke-linecap', 'round');
cutGroup.appendChild(cutGap);

const bladeTop = document.createElementNS(svgNS, 'rect');
bladeTop.setAttribute('x', '-14');
bladeTop.setAttribute('y', String(barY - 26));
bladeTop.setAttribute('width', '28');
bladeTop.setAttribute('height', '16');
bladeTop.setAttribute('rx', '5');
bladeTop.setAttribute('fill', '#1e293b');
cutGroup.appendChild(bladeTop);

const halo = document.createElementNS(svgNS, 'circle');
halo.setAttribute('cx', '0');
halo.setAttribute('cy', '195');
halo.setAttribute('r', '26');
halo.setAttribute('fill', '#2563eb');
halo.setAttribute('opacity', '0.18');
cutGroup.appendChild(halo);

const knob = document.createElementNS(svgNS, 'circle');
knob.setAttribute('cx', '0');
knob.setAttribute('cy', '195');
knob.setAttribute('r', '18');
knob.setAttribute('fill', '#2563eb');
knob.setAttribute('stroke', '#ffffff');
knob.setAttribute('stroke-width', '2.5');
cutGroup.appendChild(knob);

const gripArrows = document.createElementNS(svgNS, 'path');
gripArrows.setAttribute('d', 'M-6,195 L-2,191 M-6,195 L-2,199 M6,195 L2,191 M6,195 L2,199');
gripArrows.setAttribute('stroke', '#ffffff');
gripArrows.setAttribute('stroke-width', '2');
gripArrows.setAttribute('stroke-linecap', 'round');
gripArrows.setAttribute('fill', 'none');
cutGroup.appendChild(gripArrows);

const touchTarget = document.createElementNS(svgNS, 'rect');
touchTarget.setAttribute('x', '-30');
touchTarget.setAttribute('y', String(barY - 30));
touchTarget.setAttribute('width', '60');
touchTarget.setAttribute('height', '190');
touchTarget.setAttribute('fill', 'transparent');
cutGroup.appendChild(touchTarget);

svg.appendChild(cutGroup);

function mapLogicalToSvg(logicalX) {
  const minL = 70;
  const maxL = 430;
  const clamped = Math.max(minL, Math.min(maxL, logicalX));
  const ratio = (clamped - minL) / (maxL - minL);
  return barStartX + ratio * barWidth;
}

function mapSvgToLogical(svgX) {
  const minS = barStartX + 20;
  const maxS = barEndX - 20;
  const clamped = Math.max(minS, Math.min(maxS, svgX));
  const ratio = (clamped - barStartX) / barWidth;
  return Math.round(70 + ratio * 360);
}

function updatePosition(logicalX) {
  const sx = mapLogicalToSvg(logicalX);
  cutGroup.setAttribute('transform', 'translate(' + sx + ', 0)');
}

const initialLogical = typeof state.posicaoCorteX === 'number' ? state.posicaoCorteX : 114;
updatePosition(initialLogical);

let isDragging = false;
let lastTickX = initialLogical;

function getSvgX(e) {
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  const ctm = svg.getScreenCTM();
  if (!ctm) return 190;
  return pt.matrixTransform(ctm.inverse()).x;
}

cutGroup.addEventListener('pointerdown', (e) => {
  isDragging = true;
  cutGroup.setPointerCapture(e.pointerId);
  helpers.playSound('grab');
});

cutGroup.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  const sx = getSvgX(e);
  let logicalX = mapSvgToLogical(sx);
  if (Math.abs(logicalX - 250) <= 6) {
    if (Math.abs(state.posicaoCorteX - 250) > 6) {
      helpers.playSound('snap');
    }
    logicalX = 250;
  } else if (Math.abs(logicalX - lastTickX) >= 18) {
    helpers.playSound('tick');
    lastTickX = logicalX;
  }
  state.posicaoCorteX = logicalX;
  updatePosition(logicalX);
  onInteract(Object.assign({}, state, { posicaoCorteX: logicalX }));
});

cutGroup.addEventListener('pointerup', (e) => {
  if (!isDragging) return;
  isDragging = false;
  cutGroup.releasePointerCapture(e.pointerId);
  helpers.playSound('release');
});

containerEl.appendChild(svg);
},
      validate: function(state) {
const x = state && typeof state.posicaoCorteX === 'number' ? state.posicaoCorteX : 114;
if (x >= 238 && x <= 262) {
  return {
    isCorrect: true,
    title: 'Simetria encontrada',
    message: 'Ao posicionar a linha no meio exato, a área de um lado passa a ser idêntica à do outro. A igualdade de tamanho é a base da partilha justa.'
  };
}
return {
  isCorrect: false,
  title: 'Observe a disparidade',
  message: 'Compare a extensão da barra à esquerda com a extensão à direita. Se você recebesse o lado menor, consideraria essa partilha equilibrada?'
};
}
    },
    {
      stepId: "step-2-dois-pedacos-e-metades",
      stepType: "multiple_choice",
      title: "Dois pedaços bastam?",
      pedagogicalIntent: "Desconstruir a confusão entre quantidade de partes (dois pedaços quaisquer) e o conceito matemático de metade (duas partes rigorosamente iguais).",
      hook: "Alguém quebrou a mesma barra de chocolate em dois pedaços, deixando uma ponta minúscula e um bloco enorme.",
      instruction: "Podemos afirmar que cada amigo recebeu a metade do chocolate apenas porque a barra agora possui dois pedaços?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 170');
svg.style.width = '100%';
svg.style.height = 'auto';

const leftShadow = document.createElementNS(svgNS, 'rect');
leftShadow.setAttribute('x', '45');
leftShadow.setAttribute('y', '51');
leftShadow.setAttribute('width', '58');
leftShadow.setAttribute('height', '80');
leftShadow.setAttribute('rx', '8');
leftShadow.setAttribute('fill', '#0f172a');
leftShadow.setAttribute('opacity', '0.15');
svg.appendChild(leftShadow);

const leftPiece = document.createElementNS(svgNS, 'rect');
leftPiece.setAttribute('x', '45');
leftPiece.setAttribute('y', '45');
leftPiece.setAttribute('width', '58');
leftPiece.setAttribute('height', '80');
leftPiece.setAttribute('rx', '8');
leftPiece.setAttribute('fill', '#3e2723');
svg.appendChild(leftPiece);

for (let r = 0; r < 2; r++) {
  const sq = document.createElementNS(svgNS, 'rect');
  sq.setAttribute('x', '53');
  sq.setAttribute('y', String(53 + r * 34));
  sq.setAttribute('width', '42');
  sq.setAttribute('height', '30');
  sq.setAttribute('rx', '4');
  sq.setAttribute('fill', '#4e342e');
  svg.appendChild(sq);
}

const rightShadow = document.createElementNS(svgNS, 'rect');
rightShadow.setAttribute('x', '125');
rightShadow.setAttribute('y', '51');
rightShadow.setAttribute('width', '210');
rightShadow.setAttribute('height', '80');
rightShadow.setAttribute('rx', '8');
rightShadow.setAttribute('fill', '#0f172a');
rightShadow.setAttribute('opacity', '0.15');
svg.appendChild(rightShadow);

const rightPiece = document.createElementNS(svgNS, 'rect');
rightPiece.setAttribute('x', '125');
rightPiece.setAttribute('y', '45');
rightPiece.setAttribute('width', '210');
rightPiece.setAttribute('height', '80');
rightPiece.setAttribute('rx', '8');
rightPiece.setAttribute('fill', '#3e2723');
svg.appendChild(rightPiece);

for (let r = 0; r < 2; r++) {
  for (let c = 0; c < 3; c++) {
    const sq = document.createElementNS(svgNS, 'rect');
    sq.setAttribute('x', String(135 + c * 66));
    sq.setAttribute('y', String(53 + r * 34));
    sq.setAttribute('width', '58');
    sq.setAttribute('height', '30');
    sq.setAttribute('rx', '4');
    sq.setAttribute('fill', '#4e342e');
    svg.appendChild(sq);
  }
}

const crackLine = document.createElementNS(svgNS, 'path');
crackLine.setAttribute('d', 'M114,40 L111,65 L117,85 L112,110 L115,130');
crackLine.setAttribute('stroke', '#cbd5e1');
crackLine.setAttribute('stroke-width', '2');
crackLine.setAttribute('stroke-dasharray', '4,4');
crackLine.setAttribute('fill', 'none');
svg.appendChild(crackLine);

containerEl.appendChild(svg);

const options = [
  {
    id: 'opt-1',
    text: 'Sim, pois se o chocolate foi dividido em dois pedaços, cada pedaço é uma metade.'
  },
  {
    id: 'opt-2',
    text: 'Não, pois o termo metade só existe quando ambas as partes possuem exatamente a mesma medida.'
  },
  {
    id: 'opt-3',
    text: 'Sim, desde que a pessoa que quebrou a barra fique com o pedaço menor por cortesia.'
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
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: true,
    title: 'Precisão conceitual',
    message: 'O número dois indica apenas a quantidade de fragmentos. Para que um fragmento receba o nome de metade, ele precisa medir exatamente o mesmo que o outro.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Considere o tamanho real',
    message: 'Pense no volume de chocolate recebido. Ter duas porções desproporcionais garante que a unidade foi repartida em valores equivalentes?'
  };
}
return {
  isCorrect: false,
  title: 'Regra matemática versus cortesia',
  message: 'A generosidade de quem escolhe não altera a geometria do objeto. A propriedade de ser metade depende da medida do pedaço, não de quem o consome.'
};
}
    },
    {
      stepId: "step-3-classificando-as-partilhas",
      stepType: "categorize_buckets",
      title: "Identificando a partilha justa",
      pedagogicalIntent: "Generalizar o critério de equi-partição para diferentes formatos de alimentos e quantidades de pedaços.",
      hook: "Nem todo corte que multiplica pedaços respeita a igualdade necessária para uma medição honesta.",
      instruction: "Classifique cada partilha de acordo com a compatibilidade dos seus pedaços.",
      fillBlankTarget: "",
      initialState: {"pool": ["item-pao-simetrico", "item-pao-lasca", "item-barra-quadrados", "item-barra-diagonal"], "buckets": {"iguais": [], "desiguais": []}, "selectedItem": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';

const itemsCatalog = {
  'item-pao-simetrico': {
    label: 'Pão com corte central simétrico',
    svgIcon: '<svg viewBox="0 0 60 36" width="48" height="28" style="vertical-align:middle;margin-right:8px;flex-shrink:0;"><rect x="4" y="6" width="24" height="24" rx="8" fill="#d97706"/><rect x="32" y="6" width="24" height="24" rx="8" fill="#d97706"/><line x1="30" y1="2" x2="30" y2="34" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3,3"/></svg>'
  },
  'item-pao-lasca': {
    label: 'Pão partido com uma lasca minúscula na ponta',
    svgIcon: '<svg viewBox="0 0 60 36" width="48" height="28" style="vertical-align:middle;margin-right:8px;flex-shrink:0;"><rect x="4" y="6" width="10" height="24" rx="5" fill="#d97706"/><rect x="18" y="6" width="38" height="24" rx="8" fill="#d97706"/><line x1="16" y1="2" x2="16" y2="34" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3,3"/></svg>'
  },
  'item-barra-quadrados': {
    label: 'Barra com 4 quadrados idênticos',
    svgIcon: '<svg viewBox="0 0 60 36" width="48" height="28" style="vertical-align:middle;margin-right:8px;flex-shrink:0;"><rect x="4" y="8" width="11" height="20" rx="2" fill="#4e342e"/><rect x="17" y="8" width="11" height="20" rx="2" fill="#4e342e"/><rect x="30" y="8" width="11" height="20" rx="2" fill="#4e342e"/><rect x="43" y="8" width="11" height="20" rx="2" fill="#4e342e"/></svg>'
  },
  'item-barra-diagonal': {
    label: 'Barra com 4 lascas diagonais desiguais',
    svgIcon: '<svg viewBox="0 0 60 36" width="48" height="28" style="vertical-align:middle;margin-right:8px;flex-shrink:0;"><polygon points="4,8 12,8 8,28 4,28" fill="#4e342e"/><polygon points="14,8 28,8 20,28 10,28" fill="#4e342e"/><polygon points="30,8 48,8 42,28 22,28" fill="#4e342e"/><polygon points="50,8 56,8 56,28 44,28" fill="#4e342e"/></svg>'
  }
};

if (!state.buckets) {
  state.buckets = { iguais: [], desiguais: [] };
}
if (!state.pool) {
  state.pool = ['item-pao-simetrico', 'item-pao-lasca', 'item-barra-quadrados', 'item-barra-diagonal'];
}

const board = document.createElement('div');
board.className = 'buckets-board';
board.style.display = 'flex';
board.style.flexDirection = 'column';
board.style.gap = '16px';

const poolEl = document.createElement('div');
poolEl.className = 'buckets-pool';
poolEl.style.display = 'flex';
poolEl.style.flexWrap = 'wrap';
poolEl.style.gap = '10px';
poolEl.style.padding = '14px';
poolEl.style.borderRadius = '12px';
poolEl.style.border = '2px dashed #cbd5e1';
poolEl.style.background = '#f8fafc';
poolEl.style.minHeight = '64px';

function createItemButton(itemId, inBucketId) {
  const info = itemsCatalog[itemId];
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'bucket-item' + (state.selectedItem === itemId ? ' selected' : '');
  btn.setAttribute('data-item-id', itemId);
  btn.style.display = 'flex';
  btn.style.alignItems = 'center';
  btn.style.minHeight = '48px';
  btn.style.padding = '8px 12px';
  btn.style.borderRadius = '10px';
  btn.style.border = state.selectedItem === itemId ? '2px solid #2563eb' : '2px solid #cbd5e1';
  btn.style.background = state.selectedItem === itemId ? '#eff6ff' : '#ffffff';
  btn.style.color = '#0f172a';
  btn.style.fontWeight = '600';
  btn.style.fontSize = '14px';
  btn.style.textAlign = 'left';
  btn.style.cursor = 'pointer';
  btn.style.width = '100%';
  btn.innerHTML = info.svgIcon + '<span>' + info.label + '</span>';

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (inBucketId) {
      state.buckets[inBucketId] = state.buckets[inBucketId].filter(id => id !== itemId);
      if (!state.pool.includes(itemId)) state.pool.push(itemId);
      state.selectedItem = null;
      helpers.playSound('release');
      onInteract(Object.assign({}, state));
      renderBoard();
    } else {
      if (state.selectedItem === itemId) {
        state.selectedItem = null;
        helpers.playSound('release');
      } else {
        state.selectedItem = itemId;
        helpers.playSound('grab');
      }
      onInteract(Object.assign({}, state));
      renderBoard();
    }
  });
  return btn;
}

const gridEl = document.createElement('div');
gridEl.className = 'buckets-grid';
gridEl.style.display = 'grid';
gridEl.style.gridTemplateColumns = 'repeat(auto-fit, minmax(150px, 1fr))';
gridEl.style.gap = '12px';

const bucketDefs = [
  { id: 'iguais', title: 'Partes Iguais' },
  { id: 'desiguais', title: 'Partes Desiguais' }
];

function renderBoard() {
  poolEl.innerHTML = '';
  if (state.pool.length === 0) {
    const emptyMsg = document.createElement('div');
    emptyMsg.style.color = '#64748b';
    emptyMsg.style.fontSize = '14px';
    emptyMsg.style.margin = 'auto';
    emptyMsg.textContent = 'Todos os itens foram classificados. Toque em um item para devolvê-lo.';
    poolEl.appendChild(emptyMsg);
  } else {
    state.pool.forEach(itemId => {
      poolEl.appendChild(createItemButton(itemId, null));
    });
  }

  gridEl.innerHTML = '';
  bucketDefs.forEach(bDef => {
    const col = document.createElement('div');
    col.className = 'bucket-col';
    col.style.display = 'flex';
    col.style.flexDirection = 'column';
    col.style.borderRadius = '12px';
    col.style.border = state.selectedItem ? '2px solid #93c5fd' : '2px solid #cbd5e1';
    col.style.background = '#f1f5f9';
    col.style.overflow = 'hidden';

    const header = document.createElement('div');
    header.className = 'bucket-header';
    header.style.padding = '10px 12px';
    header.style.background = '#1e293b';
    header.style.color = '#ffffff';
    header.style.fontWeight = '700';
    header.style.fontSize = '15px';
    header.style.textAlign = 'center';
    header.textContent = bDef.title;
    col.appendChild(header);

    const zone = document.createElement('div');
    zone.className = 'bucket-zone';
    zone.setAttribute('data-bucket-id', bDef.id);
    zone.style.display = 'flex';
    zone.style.flexDirection = 'column';
    zone.style.gap = '8px';
    zone.style.padding = '12px';
    zone.style.minHeight = '130px';
    zone.style.flex = '1';
    zone.style.cursor = state.selectedItem ? 'pointer' : 'default';

    const allocated = state.buckets[bDef.id] || [];
    if (allocated.length === 0) {
      const hint = document.createElement('div');
      hint.style.color = '#64748b';
      hint.style.fontSize = '13px';
      hint.style.textAlign = 'center';
      hint.style.margin = 'auto';
      hint.textContent = state.selectedItem ? 'Toque aqui para soltar' : 'Toque em um item acima e depois aqui';
      zone.appendChild(hint);
    } else {
      allocated.forEach(itemId => {
        zone.appendChild(createItemButton(itemId, bDef.id));
      });
    }

    zone.addEventListener('click', () => {
      if (!state.selectedItem) return;
      const itemId = state.selectedItem;
      state.pool = state.pool.filter(id => id !== itemId);
      Object.keys(state.buckets).forEach(k => {
        state.buckets[k] = state.buckets[k].filter(id => id !== itemId);
      });
      state.buckets[bDef.id].push(itemId);
      state.selectedItem = null;
      helpers.playSound('snap');
      onInteract(Object.assign({}, state));
      renderBoard();
    });

    col.appendChild(zone);
    gridEl.appendChild(col);
  });
}

renderBoard();
board.appendChild(poolEl);
board.appendChild(gridEl);
containerEl.appendChild(board);
},
      validate: function(state) {
if (!state || !state.buckets) {
  return {
    isCorrect: false,
    title: 'Classifique os itens',
    message: 'Distribua todos os alimentos nas duas categorias antes de verificar.'
  };
}
const ig = state.buckets['iguais'] || [];
const des = state.buckets['desiguais'] || [];
if (ig.length + des.length < 4) {
  return {
    isCorrect: false,
    title: 'Classificação incompleta',
    message: 'Ainda restam alimentos na bandeja superior. Classifique todos os quatro exemplos.'
  };
}
const isCorrect =
  ig.includes('item-pao-simetrico') &&
  ig.includes('item-barra-quadrados') &&
  des.includes('item-pao-lasca') &&
  des.includes('item-barra-diagonal') &&
  ig.length === 2 &&
  des.length === 2;

if (isCorrect) {
  return {
    isCorrect: true,
    title: 'Critério consolidado',
    message: 'Independentemente do formato ou do alimento, apenas as divisões em partes equivalentes criam porções intercambiáveis e matematicamente válidas.'
  };
}
return {
  isCorrect: false,
  title: 'Examine a correspondência',
  message: 'Coloque mentalmente um pedaço sobre o outro. Se eles não se sobrepõem perfeitamente em área, eles podem ser considerados idênticos?'
};
}
    },
    {
      stepId: "step-4-o-sentido-da-fracao",
      stepType: "conceptual_screen",
      title: "O nascimento da fração",
      pedagogicalIntent: "Compreender que o conceito formal de fração nasce da necessidade humana de medir grandezas através de subunidades rigorosamente idênticas.",
      hook: "A palavra fração vem do latim fractio, que significa quebrar. Mas a matemática exige que essa quebra seja perfeita.",
      instruction: "Examine a relação de equilíbrio na ilustração e clique em Continuar para consolidar este princípio fundamental.",
      fillBlankTarget: "",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';

svg.innerHTML = `
  <!-- Arco de fundo editorial -->
  <path d="M 70 220 A 120 120 0 0 1 310 220 Z" fill="#e2e8f0" opacity="0.55" />

  <!-- Sombra de base da balança -->
  <rect x="110" y="222" width="160" height="14" rx="7" fill="#0f172a" opacity="0.15" />

  <!-- Pedestal em camadas (ardósia) -->
  <rect x="120" y="210" width="140" height="16" rx="8" fill="#1e293b" />
  <rect x="145" y="198" width="90" height="14" rx="6" fill="#334155" />

  <!-- Coluna central dourada -->
  <rect x="183" y="65" width="14" height="135" rx="4" fill="#b45309" />
  <rect x="186" y="65" width="5" height="135" fill="#d97706" />

  <!-- Braço horizontal perfeitamente equilibrado -->
  <rect x="55" y="72" width="270" height="10" rx="5" fill="#d97706" />
  <rect x="55" y="77" width="270" height="5" rx="2.5" fill="#b45309" />

  <!-- Mostrador e fiel central apontando em 90 graus -->
  <circle cx="190" cy="77" r="18" fill="#1e293b" stroke="#d97706" stroke-width="3" />
  <circle cx="190" cy="77" r="12" fill="#f8fafc" />
  <line x1="190" y1="77" x2="190" y2="66" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round" />
  <circle cx="190" cy="77" r="3.5" fill="#1e293b" />

  <!-- Correntes e Prato Esquerdo -->
  <line x1="75" y1="80" x2="50" y2="155" stroke="#94a3b8" stroke-width="2" />
  <line x1="75" y1="80" x2="100" y2="155" stroke="#94a3b8" stroke-width="2" />
  <circle cx="75" cy="77" r="5" fill="#1e293b" />

  <!-- Pão metade esquerda (perfeitamente simétrica) -->
  <path d="M 52 152 C 52 126, 98 126, 98 152 Z" fill="#d97706" />
  <path d="M 62 135 L 68 142 M 78 133 L 84 140" stroke="#b45309" stroke-width="2.5" stroke-linecap="round" />
  <!-- Prato esquerdo -->
  <path d="M 38 152 L 112 152 C 108 164, 42 164, 38 152 Z" fill="#b45309" />
  <rect x="36" y="150" width="78" height="4" rx="2" fill="#f59e0b" />

  <!-- Correntes e Prato Direito -->
  <line x1="305" y1="80" x2="280" y2="155" stroke="#94a3b8" stroke-width="2" />
  <line x1="305" y1="80" x2="330" y2="155" stroke="#94a3b8" stroke-width="2" />
  <circle cx="305" cy="77" r="5" fill="#1e293b" />

  <!-- Pão metade direita (perfeitamente simétrica) -->
  <path d="M 282 152 C 282 126, 328 126, 328 152 Z" fill="#d97706" />
  <path d="M 292 135 L 298 142 M 308 133 L 314 140" stroke="#b45309" stroke-width="2.5" stroke-linecap="round" />
  <!-- Prato direito -->
  <path d="M 268 152 L 342 152 C 338 164, 272 164, 268 152 Z" fill="#b45309" />
  <rect x="266" y="150" width="78" height="4" rx="2" fill="#f59e0b" />
`;

containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.textContent = 'Na matemática, dividir um inteiro em uma fração exige que todas as partes geradas tenham rigorosamente a mesma medida. Sem igualdade entre os pedaços, não há fração da unidade.';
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
      stepId: "step-5-desvendando-o-quarto",
      stepType: "multiple_choice",
      title: "O enigma de um quarto",
      pedagogicalIntent: "Aplicar o princípio de partilha justa para refutar o erro comum de associar qualquer grupo de quatro fatias à fração um quarto (1/4).",
      hook: "Quatro amigos ganham uma torta. Uma pessoa a corta às pressas em quatro pedaços completamente desiguais e entrega um deles a você.",
      instruction: "É correto afirmar que você recebeu exatamente um quarto (1/4) da torta?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 200');
svg.style.width = '100%';
svg.style.height = 'auto';

svg.innerHTML = `
  <!-- Sombra do prato -->
  <circle cx="190" cy="106" r="82" fill="#0f172a" opacity="0.14" />
  <!-- Prato de cerâmica -->
  <circle cx="190" cy="100" r="82" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2.5" />

  <!-- Borda da torta (crosta) -->
  <circle cx="190" cy="100" r="70" fill="#b45309" />
  <!-- Recheio dourado da torta -->
  <circle cx="190" cy="100" r="60" fill="#d97706" />

  <!-- Detalhes de textura da torta -->
  <circle cx="160" cy="75" r="3" fill="#b45309" opacity="0.5" />
  <circle cx="215" cy="70" r="3" fill="#b45309" opacity="0.5" />
  <circle cx="225" cy="120" r="3" fill="#b45309" opacity="0.5" />
  <circle cx="155" cy="125" r="3" fill="#b45309" opacity="0.5" />

  <!-- Cortes assimétricos e desalinhados (4 setores muito diferentes: ~30°, ~60°, ~120°, ~150°) -->
  <!-- Centro dos cortes deslocado para (205, 88) para acentuar a desigualdade -->
  <line x1="205" y1="88" x2="262" y2="100" stroke="#f1f5f9" stroke-width="4" stroke-linecap="round" />
  <line x1="205" y1="88" x2="248" y2="52" stroke="#f1f5f9" stroke-width="4" stroke-linecap="round" />
  <line x1="205" y1="88" x2="175" y2="28" stroke="#f1f5f9" stroke-width="4" stroke-linecap="round" />
  <line x1="205" y1="88" x2="132" y2="138" stroke="#f1f5f9" stroke-width="4" stroke-linecap="round" />

  <!-- Destaque sutil na fatia minúscula (30 graus) -->
  <path d="M 212 86 L 269 98 A 70 70 0 0 0 255 50 Z" fill="#f59e0b" stroke="#1e293b" stroke-width="2" />
`;

containerEl.appendChild(svg);

const options = [
  {
    id: 'opt-1',
    text: 'Sim, pois havia 4 pedaços no prato e você ficou com 1 deles.'
  },
  {
    id: 'opt-2',
    text: 'Não, pois um quarto representa uma das quatro partes exatamente iguais em que a torta deveria ter sido dividida.'
  },
  {
    id: 'opt-3',
    text: 'Sim, porque o número de pessoas presentes determina o valor da fração, independentemente do corte.'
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
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: true,
    title: 'Domínio da unidade',
    message: 'Perfeito. O denominador 4 não expressa apenas que existem quatro pedaços no prato, mas sim que a unidade inteira foi particionada em quatro porções rigorosamente iguais.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Pense no valor da fatia',
    message: 'Se alguém ficar com a fatia minúscula e outra pessoa com a fatia gigante, ambas comeram a mesma fração da torta?'
  };
}
return {
  isCorrect: false,
  title: 'Pessoas versus porções',
  message: 'Ter quatro pessoas na mesa é a intenção da partilha, mas a fração mede o que aconteceu de fato com o alimento físico.'
};
}
    }
  ]
};
