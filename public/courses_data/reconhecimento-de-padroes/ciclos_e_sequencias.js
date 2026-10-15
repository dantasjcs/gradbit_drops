/**
 * Módulo de Lição Interativa: Ciclos e Sequências Previsíveis
 * Curso: reconhecimento-de-padroes
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "reconhecimento-de-padroes",
  lessonId: "ciclos-e-sequencias",
  title: "Ciclos e Sequências Previsíveis",
  description: "Descubra como identificar blocos de repetição e regras internas para antecipar com precisão o próximo elemento de uma sequência.",
  steps: [
    {
      stepId: "step-1-bloco-basico",
      stepType: "multiple_choice",
      title: "A menor parte que se repete",
      hook: "Uma fita decorativa foi montada com formas geométricas. Olhar para o todo pode parecer confuso, mas existe um ritmo oculto.",
      instruction: "Observe a fita na ilustração e identifique qual é o menor grupo de figuras que se repete continuamente do início ao fim.",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 180');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';

const track = document.createElementNS(svgNS, 'rect');
track.setAttribute('x', '10');
track.setAttribute('y', '52');
track.setAttribute('width', '360');
track.setAttribute('height', '68');
track.setAttribute('rx', '12');
track.setAttribute('fill', '#f8fafc');
track.setAttribute('stroke', '#cbd5e1');
track.setAttribute('stroke-width', '2');
svg.appendChild(track);

for (let i = 0; i < 9; i++) {
  const cx = 34 + i * 39;
  const cy = 86;
  const type = i % 3;
  if (type === 0) {
    const c = document.createElementNS(svgNS, 'circle');
    c.setAttribute('cx', cx);
    c.setAttribute('cy', cy);
    c.setAttribute('r', '13');
    c.setAttribute('fill', '#3b82f6');
    c.setAttribute('stroke', '#1d4ed8');
    c.setAttribute('stroke-width', '2');
    svg.appendChild(c);
  } else if (type === 1) {
    const p = document.createElementNS(svgNS, 'polygon');
    const pts = `${cx},${cy - 14} ${cx - 14},${cy + 12} ${cx + 14},${cy + 12}`;
    p.setAttribute('points', pts);
    p.setAttribute('fill', '#f59e0b');
    p.setAttribute('stroke', '#b45309');
    p.setAttribute('stroke-width', '2');
    p.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(p);
  } else {
    const r = document.createElementNS(svgNS, 'rect');
    r.setAttribute('x', cx - 12);
    r.setAttribute('y', cy - 12);
    r.setAttribute('width', '24');
    r.setAttribute('height', '24');
    r.setAttribute('rx', '4');
    r.setAttribute('fill', '#10b981');
    r.setAttribute('stroke', '#047857');
    r.setAttribute('stroke-width', '2');
    svg.appendChild(r);
  }
}

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Círculo, Triângulo' },
  { id: 'opt-2', text: 'Círculo, Triângulo, Quadrado' },
  { id: 'opt-3', text: 'Triângulo, Quadrado, Quadrado' },
  { id: 'opt-4', text: 'Quadrado, Círculo, Triângulo, Triângulo' }
];

const grid = document.createElement('div');
grid.className = 'options-grid';
options.forEach(opt => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'option-card' + (state.selectedOption === opt.id ? ' selected' : '');
  btn.innerHTML = '<span class="option-indicator"></span><span class="option-text">' + opt.text + '</span>';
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
if (!state.selectedOption) {
  return {
    isCorrect: false,
    title: 'Selecione uma opção',
    message: 'Escolha uma das alternativas para verificar qual é o menor bloco que se repete.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: true,
    title: 'Ritmo identificado',
    message: 'Você percebeu a unidade fundamental da sequência: um grupo de três elementos que reaparece sempre na mesma ordem, gerando estabilidade e previsão.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Observe o elemento seguinte',
    message: 'Se o bloco fosse apenas Círculo e Triângulo, que figura deveria surgir imediatamente após o primeiro Triângulo?'
  };
}
return {
  isCorrect: false,
  title: 'Verifique a repetição',
  message: 'Isole o menor trecho que, ao ser carimbado repetidamente para a direita, reproduz com perfeição a fita inteira sem sobrar nem faltar figuras.'
};
}
    },
    {
      stepId: "step-2-completando-a-sequencia",
      stepType: "svg_interactive",
      title: "Prevendo a próxima peça",
      hook: "Quando conhecemos a regra de repetição, o futuro da sequência deixa de ser uma adivinhação.",
      instruction: "Arraste a peça geométrica correta da bandeja inferior para a posição vaga indicada pelo ponto de interrogação.",
      initialState: {"slot_6_content": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 250');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

function createShape(type, cx, cy, scale) {
  const s = scale || 1;
  if (type === 'estrela') {
    const p = document.createElementNS(svgNS, 'polygon');
    const outer = 16 * s;
    const inner = 7 * s;
    let pts = '';
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outer : inner;
      const angle = (Math.PI * 2 * i) / 10 - Math.PI / 2;
      const px = cx + r * Math.cos(angle);
      const py = cy + r * Math.sin(angle);
      pts += `${px.toFixed(1)},${py.toFixed(1)} `;
    }
    p.setAttribute('points', pts.trim());
    p.setAttribute('fill', '#6366f1');
    p.setAttribute('stroke', '#4338ca');
    p.setAttribute('stroke-width', '2');
    p.setAttribute('stroke-linejoin', 'round');
    return p;
  } else if (type === 'losango') {
    const p = document.createElementNS(svgNS, 'polygon');
    const r = 16 * s;
    const pts = `${cx},${cy - r} ${cx + r * 0.85},${cy} ${cx},${cy + r} ${cx - r * 0.85},${cy}`;
    p.setAttribute('points', pts);
    p.setAttribute('fill', '#ec4899');
    p.setAttribute('stroke', '#be185d');
    p.setAttribute('stroke-width', '2');
    p.setAttribute('stroke-linejoin', 'round');
    return p;
  } else {
    const p = document.createElementNS(svgNS, 'polygon');
    const r = 15 * s;
    let pts = '';
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
      const px = cx + r * Math.cos(angle);
      const py = cy + r * Math.sin(angle);
      pts += `${px.toFixed(1)},${py.toFixed(1)} `;
    }
    p.setAttribute('points', pts.trim());
    p.setAttribute('fill', '#64748b');
    p.setAttribute('stroke', '#334155');
    p.setAttribute('stroke-width', '2');
    p.setAttribute('stroke-linejoin', 'round');
    return p;
  }
}

const fixedSeq = ['estrela', 'losango', 'losango', 'estrela', 'losango'];
const slotW = 50;
const slotY = 40;
let targetSlotCx = 0;
let targetSlotCy = slotY + slotW / 2;

let targetSlotRect = null;
let targetSlotQText = null;

for (let i = 0; i < 6; i++) {
  const x = 18 + i * 58;
  const cx = x + slotW / 2;
  const cy = slotY + slotW / 2;
  const rect = document.createElementNS(svgNS, 'rect');
  rect.setAttribute('x', x);
  rect.setAttribute('y', slotY);
  rect.setAttribute('width', slotW);
  rect.setAttribute('height', slotW);
  rect.setAttribute('rx', '8');
  if (i < 5) {
    rect.setAttribute('fill', '#f8fafc');
    rect.setAttribute('stroke', '#cbd5e1');
    rect.setAttribute('stroke-width', '2');
    svg.appendChild(rect);
    svg.appendChild(createShape(fixedSeq[i], cx, cy, 1));
  } else {
    targetSlotCx = cx;
    targetSlotRect = rect;
    rect.setAttribute('fill', state.slot_6_content ? '#eff6ff' : '#f8fafc');
    rect.setAttribute('stroke', state.slot_6_content ? '#2563eb' : '#94a3b8');
    rect.setAttribute('stroke-width', '2.5');
    if (!state.slot_6_content) {
      rect.setAttribute('stroke-dasharray', '5,5');
    }
    svg.appendChild(rect);
    const qText = document.createElementNS(svgNS, 'text');
    targetSlotQText = qText;
    qText.setAttribute('x', cx);
    qText.setAttribute('y', cy);
    qText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    qText.setAttribute('font-size', '24');
    qText.setAttribute('font-weight', '700');
    qText.setAttribute('fill', '#94a3b8');
    qText.setAttribute('text-anchor', 'middle');
    qText.setAttribute('dominant-baseline', 'central');
    qText.textContent = state.slot_6_content ? '' : '?';
    svg.appendChild(qText);
    if (state.slot_6_content) {
      const initPlaced = createShape(state.slot_6_content, cx, cy, 1);
      initPlaced.setAttribute('id', 'placed-shape');
      svg.appendChild(initPlaced);
    }
  }
}

const trayLine = document.createElementNS(svgNS, 'line');
trayLine.setAttribute('x1', '40');
trayLine.setAttribute('y1', '128');
trayLine.setAttribute('x2', '340');
trayLine.setAttribute('y2', '128');
trayLine.setAttribute('stroke', '#cbd5e1');
trayLine.setAttribute('stroke-width', '1.5');
trayLine.setAttribute('stroke-dasharray', '4,4');
svg.appendChild(trayLine);

const pieces = [
  { id: 'estrela', homeX: 90, homeY: 185 },
  { id: 'losango', homeX: 190, homeY: 185 },
  { id: 'hexagono', homeX: 290, homeY: 185 }
];

const pieceElements = {};

function applyPieceSelection(selectedPieceId) {
  state.slot_6_content = selectedPieceId;
  onInteract(Object.assign({}, state, { slot_6_content: selectedPieceId }));

  // Atualiza visualmente o 6º slot com a peça escolhida
  if (targetSlotRect) {
    targetSlotRect.setAttribute('fill', selectedPieceId ? '#eff6ff' : '#f8fafc');
    targetSlotRect.setAttribute('stroke', selectedPieceId ? '#2563eb' : '#94a3b8');
    if (selectedPieceId) {
      targetSlotRect.removeAttribute('stroke-dasharray');
      if (targetSlotQText) targetSlotQText.textContent = '';
    } else {
      targetSlotRect.setAttribute('stroke-dasharray', '5,5');
      if (targetSlotQText) targetSlotQText.textContent = '?';
    }
  }

  const oldPlaced = svg.querySelector('#placed-shape');
  if (oldPlaced) oldPlaced.remove();
  if (selectedPieceId) {
    const newShape = createShape(selectedPieceId, targetSlotCx, targetSlotCy, 1);
    newShape.setAttribute('id', 'placed-shape');
    svg.insertBefore(newShape, trayLine);
  }

  // Atualiza as bordas dos 3 cartões inferiores - CADA UM VINCULADO PELO SEU PRÓPRIO ID
  pieces.forEach(p => {
    const el = pieceElements[p.id];
    if (el) {
      const isSelected = (selectedPieceId === p.id);
      el.hit.setAttribute('fill', isSelected ? '#eff6ff' : '#f8fafc');
      el.hit.setAttribute('stroke', isSelected ? '#2563eb' : '#94a3b8');
      el.hit.setAttribute('stroke-width', isSelected ? '2.5' : '2');
      el.g.style.transform = 'translate(0px, 0px)';
    }
  });
}

pieces.forEach(p => {
  const g = document.createElementNS(svgNS, 'g');
  g.style.cursor = 'grab';
  g.style.transition = 'transform 0.2s ease';
  const isSelected = (state.slot_6_content === p.id);

  const hit = document.createElementNS(svgNS, 'rect');
  hit.setAttribute('x', p.homeX - 32);
  hit.setAttribute('y', p.homeY - 32);
  hit.setAttribute('width', '64');
  hit.setAttribute('height', '64');
  hit.setAttribute('rx', '12');
  hit.setAttribute('fill', isSelected ? '#eff6ff' : '#f8fafc');
  hit.setAttribute('stroke', isSelected ? '#2563eb' : '#94a3b8');
  hit.setAttribute('stroke-width', isSelected ? '2.5' : '2');
  g.appendChild(hit);

  g.appendChild(createShape(p.id, p.homeX, p.homeY, 1.05));
  pieceElements[p.id] = { g, hit, p };

  let dragging = false;
  let startX = 0;
  let startY = 0;
  let dx = 0;
  let dy = 0;

  function getSvgPoint(evt) {
    const rect = svg.getBoundingClientRect();
    const clientX = evt.touches ? evt.touches[0].clientX : evt.clientX;
    const clientY = evt.touches ? evt.touches[0].clientY : evt.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * 380,
      y: ((clientY - rect.top) / rect.height) * 250
    };
  }

  g.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    g.setPointerCapture(e.pointerId);
    dragging = true;
    g.style.transition = 'none';
    g.style.cursor = 'grabbing';
    svg.appendChild(g);
    const pt = getSvgPoint(e);
    startX = pt.x;
    startY = pt.y;
    dx = 0;
    dy = 0;
    helpers.playSound('grab');
  });

  g.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const pt = getSvgPoint(e);
    dx = pt.x - startX;
    dy = pt.y - startY;
    g.style.transform = `translate(${dx}px, ${dy}px)`;
  });

  g.addEventListener('pointerup', (e) => {
    if (!dragging) return;
    dragging = false;
    g.style.cursor = 'grab';
    g.style.transition = 'transform 0.2s ease';
    const finalX = p.homeX + dx;
    const finalY = p.homeY + dy;
    const distToSlot = Math.hypot(finalX - targetSlotCx, finalY - targetSlotCy);
    const movedMinimal = Math.hypot(dx, dy) < 10;

    if (distToSlot < 75 || finalY < 130 || movedMinimal) {
      helpers.playSound('snap');
      applyPieceSelection(p.id);
    } else {
      helpers.playSound('release');
      g.style.transform = 'translate(0px, 0px)';
    }
  });

  svg.appendChild(g);
});

containerEl.appendChild(svg);
},
      validate: function(state) {
if (!state.slot_6_content) {
  return {
    isCorrect: false,
    title: 'Posição vazia',
    message: 'Arraste ou toque em uma das figuras geométricas da bandeja inferior para preencher a 6ª posição.'
  };
}
if (state.slot_6_content === 'losango') {
  return {
    isCorrect: true,
    title: 'Previsão exata',
    message: 'Ao reconhecer que o ciclo é composto por uma Estrela seguida de dois Losangos, fica evidente que o elemento que fecha a segunda repetição só pode ser outro Losango.'
  };
}
if (state.slot_6_content === 'estrela') {
  return {
    isCorrect: false,
    title: 'Conte a frequência interna',
    message: 'Quantos losangos apareceram juntos no primeiro ciclo da sequência antes de retornar à estrela?'
  };
}
if (state.slot_6_content === 'hexagono') {
  return {
    isCorrect: false,
    title: 'Atenção ao repertório',
    message: 'Uma nova figura pode surgir espontaneamente se a regra de repetição estabelecida até agora utiliza apenas dois tipos de formas?'
  };
}
return {
  isCorrect: false,
  title: 'Analise a estrutura do ciclo',
  message: 'Observe a ordem em que as peças aparecem desde a primeira posição e identifique onde o ciclo recomeça.'
};
}
    },
    {
      stepId: "step-3-o-ciclo-como-uma-roda",
      stepType: "conceptual_screen",
      title: "O ciclo como uma roda giratória",
      hook: "Uma sequência repetitiva linear pode ser entendida como uma roda girando continuamente pelo mesmo caminho.",
      instruction: "Observe como os elementos dispostos em círculo produzem uma linha infinita e clique em Continuar para consolidar essa ideia.",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';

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

const cx = 92;
const cy = 120;
const r = 56;

const sectors = [
  { d: `M ${cx} ${cy} L ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx + r} ${cy} Z`, fill: '#fef3c7', stroke: '#f59e0b', num: '1', tx: cx + 22, ty: cy - 22, col: '#b45309' },
  { d: `M ${cx} ${cy} L ${cx + r} ${cy} A ${r} ${r} 0 0 1 ${cx} ${cy + r} Z`, fill: '#e0f2fe', stroke: '#38bdf8', num: '2', tx: cx + 22, ty: cy + 22, col: '#0369a1' },
  { d: `M ${cx} ${cy} L ${cx} ${cy + r} A ${r} ${r} 0 0 1 ${cx - r} ${cy} Z`, fill: '#dbeafe', stroke: '#0284c7', num: '3', tx: cx - 22, ty: cy + 22, col: '#1d4ed8' },
  { d: `M ${cx} ${cy} L ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx} ${cy - r} Z`, fill: '#f1f5f9', stroke: '#94a3b8', num: '4', tx: cx - 22, ty: cy - 22, col: '#334155' }
];

sectors.forEach(s => {
  const p = document.createElementNS(svgNS, 'path');
  p.setAttribute('d', s.d);
  p.setAttribute('fill', s.fill);
  p.setAttribute('stroke', s.stroke);
  p.setAttribute('stroke-width', '2');
  svg.appendChild(p);

  const t = document.createElementNS(svgNS, 'text');
  t.setAttribute('x', s.tx);
  t.setAttribute('y', s.ty);
  t.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  t.setAttribute('font-size', '18');
  t.setAttribute('font-weight', '700');
  t.setAttribute('fill', s.col);
  t.setAttribute('text-anchor', 'middle');
  t.setAttribute('dominant-baseline', 'central');
  t.textContent = s.num;
  svg.appendChild(t);
});

const arc1 = document.createElementNS(svgNS, 'path');
arc1.setAttribute('d', `M ${cx - 50} ${cy - 54} A 72 72 0 0 1 ${cx + 50} ${cy - 54}`);
arc1.setAttribute('fill', 'none');
arc1.setAttribute('stroke', '#2563eb');
arc1.setAttribute('stroke-width', '2.5');
arc1.setAttribute('marker-end', 'url(#arrow-blue)');
svg.appendChild(arc1);

const arc2 = document.createElementNS(svgNS, 'path');
arc2.setAttribute('d', `M ${cx + 50} ${cy + 54} A 72 72 0 0 1 ${cx - 50} ${cy + 54}`);
arc2.setAttribute('fill', 'none');
arc2.setAttribute('stroke', '#2563eb');
arc2.setAttribute('stroke-width', '2.5');
arc2.setAttribute('marker-end', 'url(#arrow-blue)');
svg.appendChild(arc2);

const conn = document.createElementNS(svgNS, 'line');
conn.setAttribute('x1', cx);
conn.setAttribute('y1', cy - r);
conn.setAttribute('x2', '186');
conn.setAttribute('y2', '64');
conn.setAttribute('stroke', '#cbd5e1');
conn.setAttribute('stroke-width', '2');
conn.setAttribute('stroke-dasharray', '4,4');
svg.appendChild(conn);

const ribbonItems = [
  { num: '1', fill: '#fef3c7', stroke: '#f59e0b', col: '#b45309' },
  { num: '2', fill: '#e0f2fe', stroke: '#38bdf8', col: '#0369a1' },
  { num: '3', fill: '#dbeafe', stroke: '#0284c7', col: '#1d4ed8' },
  { num: '4', fill: '#f1f5f9', stroke: '#94a3b8', col: '#334155' }
];

for (let row = 0; row < 2; row++) {
  const yPos = 64 + row * 68;
  for (let col = 0; col < 4; col++) {
    if (row === 1 && col === 3) {
      const dots = document.createElementNS(svgNS, 'text');
      dots.setAttribute('x', 190 + col * 44 + 18);
      dots.setAttribute('y', yPos + 18);
      dots.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
      dots.setAttribute('font-size', '22');
      dots.setAttribute('font-weight', '700');
      dots.setAttribute('fill', '#64748b');
      dots.setAttribute('text-anchor', 'middle');
      dots.setAttribute('dominant-baseline', 'central');
      dots.textContent = '...';
      svg.appendChild(dots);
      continue;
    }
    const item = ribbonItems[col];
    const xPos = 190 + col * 44;
    const box = document.createElementNS(svgNS, 'rect');
    box.setAttribute('x', xPos);
    box.setAttribute('y', yPos);
    box.setAttribute('width', '36');
    box.setAttribute('height', '36');
    box.setAttribute('rx', '8');
    box.setAttribute('fill', item.fill);
    box.setAttribute('stroke', item.stroke);
    box.setAttribute('stroke-width', '2');
    svg.appendChild(box);

    const lbl = document.createElementNS(svgNS, 'text');
    lbl.setAttribute('x', xPos + 18);
    lbl.setAttribute('y', yPos + 18);
    lbl.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    lbl.setAttribute('font-size', '18');
    lbl.setAttribute('font-weight', '700');
    lbl.setAttribute('fill', item.col);
    lbl.setAttribute('text-anchor', 'middle');
    lbl.setAttribute('dominant-baseline', 'central');
    lbl.textContent = item.num;
    svg.appendChild(lbl);
  }
}

const loopArrow = document.createElementNS(svgNS, 'path');
loopArrow.setAttribute('d', 'M 340 104 C 355 118, 200 116, 208 128');
loopArrow.setAttribute('fill', 'none');
loopArrow.setAttribute('stroke', '#cbd5e1');
loopArrow.setAttribute('stroke-width', '2');
loopArrow.setAttribute('stroke-dasharray', '4,4');
svg.appendChild(loopArrow);

containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.textContent = 'Ao completar o 4º passo da roda (1 → 2 → 3 → 4), o giro retorna naturalmente ao 1º elemento, gerando uma linha previsível sem fim.';
containerEl.appendChild(quoteEl);
},
      validate: function(state) {
return {
  isCorrect: true,
  title: 'Conceito assimilado',
  message: 'Quando os elementos de uma sequência chegam ao fim do ciclo, eles voltam exatamente ao ponto de partida. Essa regularidade circular permite prever qualquer posição distante.'
};
}
    },
    {
      stepId: "step-4-tamanho-do-ciclo",
      stepType: "fill_in_the_blank",
      title: "Medindo o período da repetição",
      hook: "Saber a quantidade exata de passos em um ciclo completo nos dá o poder de calcular posições futuras sem desenhar tudo.",
      instruction: "Analise a sequência de luzes e digite o número exato de passos necessários para que o padrão complete uma volta inteira e recomece.",
      initialState: {"input_value": ""},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 150');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';

const wire = document.createElementNS(svgNS, 'line');
wire.setAttribute('x1', '12');
wire.setAttribute('y1', '65');
wire.setAttribute('x2', '368');
wire.setAttribute('y2', '65');
wire.setAttribute('stroke', '#cbd5e1');
wire.setAttribute('stroke-width', '2');
svg.appendChild(wire);

const colors = [
  { fill: '#ef4444', stroke: '#b91c1c' },
  { fill: '#3b82f6', stroke: '#1d4ed8' },
  { fill: '#eab308', stroke: '#a16207' },
  { fill: '#10b981', stroke: '#047857' }
];

for (let i = 0; i < 12; i++) {
  const cx = 22.5 + i * 30.4;
  const cy = 65;
  const col = colors[i % 4];

  const halo = document.createElementNS(svgNS, 'circle');
  halo.setAttribute('cx', cx);
  halo.setAttribute('cy', cy);
  halo.setAttribute('r', '14');
  halo.setAttribute('fill', col.fill);
  halo.setAttribute('opacity', '0.18');
  svg.appendChild(halo);

  const bulb = document.createElementNS(svgNS, 'circle');
  bulb.setAttribute('cx', cx);
  bulb.setAttribute('cy', cy);
  bulb.setAttribute('r', '10.5');
  bulb.setAttribute('fill', col.fill);
  bulb.setAttribute('stroke', col.stroke);
  bulb.setAttribute('stroke-width', '2');
  svg.appendChild(bulb);

  const num = document.createElementNS(svgNS, 'text');
  num.setAttribute('x', cx);
  num.setAttribute('y', '105');
  num.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  num.setAttribute('font-size', '18');
  num.setAttribute('font-weight', '700');
  num.setAttribute('fill', '#64748b');
  num.setAttribute('text-anchor', 'middle');
  num.setAttribute('dominant-baseline', 'central');
  num.textContent = String(i + 1);
  svg.appendChild(num);
}

containerEl.appendChild(svg);

const inputWrap = document.createElement('div');
inputWrap.style.display = 'flex';
inputWrap.style.flexDirection = 'column';
inputWrap.style.alignItems = 'center';
inputWrap.style.gap = '10px';
inputWrap.style.marginTop = '8px';

const label = document.createElement('label');
label.style.fontFamily = 'system-ui, -apple-system, sans-serif';
label.style.fontSize = '16px';
label.style.fontWeight = '600';
label.style.color = '#334155';
label.textContent = 'Tamanho do ciclo (número de passos):';
inputWrap.appendChild(label);

const input = document.createElement('input');
input.type = 'number';
input.inputMode = 'numeric';
input.placeholder = '?';
input.value = state.input_value || '';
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

input.addEventListener('focus', () => {
  input.style.borderColor = '#2563eb';
});
input.addEventListener('blur', () => {
  input.style.borderColor = '#94a3b8';
});
input.addEventListener('input', (e) => {
  helpers.playSound('click');
  const val = e.target.value.trim();
  state.input_value = val;
  onInteract(Object.assign({}, state, { input_value: val }));
});

inputWrap.appendChild(input);
containerEl.appendChild(inputWrap);
},
      validate: function(state) {
const val = String(state.input_value || '').trim();
if (!val) {
  return {
    isCorrect: false,
    title: 'Digite um valor',
    message: 'Insira o número de passos necessários para que o grupo de cores comece a se repetir.'
  };
}
if (val === '4') {
  return {
    isCorrect: true,
    title: 'Tamanho exato do ciclo',
    message: 'O padrão se renova a cada 4 passos. Saber que o comprimento do ciclo é 4 é o fundamento para antecipar qualquer posição, seja a 8ª, a 12ª ou a centésima.'
  };
}
if (val === '12') {
  return {
    isCorrect: false,
    title: 'Total de elementos versus tamanho do ciclo',
    message: 'Doze é o total de elementos visíveis na esteira, mas quantas cores distintas formam o menor grupo que se repete?'
  };
}
if (val === '3') {
  return {
    isCorrect: false,
    title: 'Conte todas as cores do grupo',
    message: 'Verifique com atenção: entre a primeira lâmpada vermelha e a próxima lâmpada vermelha, quantas posições existem no total incluindo a inicial?'
  };
}
return {
  isCorrect: false,
  title: 'Conte o intervalo de repetição',
  message: 'Comece na primeira cor e caminhe para a direita até encontrar a mesma cor recomeçando o ciclo. Quantos passos foram dados?'
};
}
    },
    {
      stepId: "step-5-antecipando-o-distante",
      stepType: "multiple_choice",
      title: "Calculando sem desenhar tudo",
      hook: "Podemos deduzir o que acontecerá em uma posição distante usando apenas o tamanho do ciclo.",
      instruction: "Uma máquina emite três sons em sequência contínua: Som A, depois Som B, depois Som C, e então recomeça. Qual som será emitido exatamente na 10ª vez?",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 180');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';

const defs = document.createElementNS(svgNS, 'defs');
const marker = document.createElementNS(svgNS, 'marker');
marker.setAttribute('id', 'arrow-step5');
marker.setAttribute('viewBox', '0 0 10 10');
marker.setAttribute('refX', '6');
marker.setAttribute('refY', '5');
marker.setAttribute('markerWidth', '5');
marker.setAttribute('markerHeight', '5');
marker.setAttribute('orient', 'auto-start-reverse');
const pathM = document.createElementNS(svgNS, 'path');
pathM.setAttribute('d', 'M 0 1 L 10 5 L 0 9 z');
pathM.setAttribute('fill', '#2563eb');
marker.appendChild(pathM);
defs.appendChild(marker);
svg.appendChild(defs);

const cards = [
  { pos: '1º', val: 'A', x: 14, highlight: false },
  { pos: '2º', val: 'B', x: 96, highlight: false },
  { pos: '3º', val: 'C', x: 178, highlight: false },
  { pos: '10º', val: '?', x: 298, highlight: true }
];

cards.forEach(c => {
  const rect = document.createElementNS(svgNS, 'rect');
  rect.setAttribute('x', c.x);
  rect.setAttribute('y', '45');
  rect.setAttribute('width', '66');
  rect.setAttribute('height', '86');
  rect.setAttribute('rx', '10');
  rect.setAttribute('fill', c.highlight ? '#eff6ff' : '#f8fafc');
  rect.setAttribute('stroke', c.highlight ? '#2563eb' : '#94a3b8');
  rect.setAttribute('stroke-width', c.highlight ? '2.5' : '2');
  if (c.highlight) {
    rect.setAttribute('stroke-dasharray', '5,4');
  }
  svg.appendChild(rect);

  const tPos = document.createElementNS(svgNS, 'text');
  tPos.setAttribute('x', c.x + 33);
  tPos.setAttribute('y', '66');
  tPos.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  tPos.setAttribute('font-size', '18');
  tPos.setAttribute('font-weight', '700');
  tPos.setAttribute('fill', '#64748b');
  tPos.setAttribute('text-anchor', 'middle');
  tPos.setAttribute('dominant-baseline', 'central');
  tPos.textContent = c.pos;
  svg.appendChild(tPos);

  const tVal = document.createElementNS(svgNS, 'text');
  tVal.setAttribute('x', c.x + 33);
  tVal.setAttribute('y', '102');
  tVal.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  tVal.setAttribute('font-size', '28');
  tVal.setAttribute('font-weight', '700');
  tVal.setAttribute('fill', c.highlight ? '#2563eb' : '#1e293b');
  tVal.setAttribute('text-anchor', 'middle');
  tVal.setAttribute('dominant-baseline', 'central');
  tVal.textContent = c.val;
  svg.appendChild(tVal);
});

const a1 = document.createElementNS(svgNS, 'line');
a1.setAttribute('x1', '82');
a1.setAttribute('y1', '88');
a1.setAttribute('x2', '92');
a1.setAttribute('y2', '88');
a1.setAttribute('stroke', '#2563eb');
a1.setAttribute('stroke-width', '2.5');
a1.setAttribute('marker-end', 'url(#arrow-step5)');
svg.appendChild(a1);

const a2 = document.createElementNS(svgNS, 'line');
a2.setAttribute('x1', '164');
a2.setAttribute('y1', '88');
a2.setAttribute('x2', '174');
a2.setAttribute('y2', '88');
a2.setAttribute('stroke', '#2563eb');
a2.setAttribute('stroke-width', '2.5');
a2.setAttribute('marker-end', 'url(#arrow-step5)');
svg.appendChild(a2);

const loopBack = document.createElementNS(svgNS, 'path');
loopBack.setAttribute('d', 'M 211 133 C 211 162, 47 162, 47 136');
loopBack.setAttribute('fill', 'none');
loopBack.setAttribute('stroke', '#2563eb');
loopBack.setAttribute('stroke-width', '2');
loopBack.setAttribute('stroke-dasharray', '4,4');
loopBack.setAttribute('marker-end', 'url(#arrow-step5)');
svg.appendChild(loopBack);

const dots = document.createElementNS(svgNS, 'text');
dots.setAttribute('x', '271');
dots.setAttribute('y', '88');
dots.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
dots.setAttribute('font-size', '26');
dots.setAttribute('font-weight', '700');
dots.setAttribute('fill', '#64748b');
dots.setAttribute('text-anchor', 'middle');
dots.setAttribute('dominant-baseline', 'central');
dots.textContent = '...';
svg.appendChild(dots);

containerEl.appendChild(svg);

const options = [
  { id: 'opt-a', text: 'Som A' },
  { id: 'opt-b', text: 'Som B' },
  { id: 'opt-c', text: 'Som C' }
];

const grid = document.createElement('div');
grid.className = 'options-grid';
options.forEach(opt => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'option-card' + (state.selectedOption === opt.id ? ' selected' : '');
  btn.innerHTML = '<span class="option-indicator"></span><span class="option-text">' + opt.text + '</span>';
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
if (!state.selectedOption) {
  return {
    isCorrect: false,
    title: 'Selecione uma opção',
    message: 'Escolha qual dos três sons será emitido na 10ª posição da sequência.'
  };
}
if (state.selectedOption === 'opt-a') {
  return {
    isCorrect: true,
    title: 'Dedução precisa',
    message: 'Como o ciclo tem 3 passos, três voltas inteiras cobrem até a 9ª posição (3, 6 e 9 terminam em C). Portanto, a 10ª posição inaugura uma nova volta, sendo exatamente o Som A.'
  };
}
if (state.selectedOption === 'opt-c') {
  return {
    isCorrect: false,
    title: 'Analise o fim do ciclo',
    message: 'O som C encerra os ciclos completos (posições 3, 6, 9...). Se a 9ª posição é o Som C, qual som vem imediatamente depois?'
  };
}
if (state.selectedOption === 'opt-b') {
  return {
    isCorrect: false,
    title: 'Acompanhe o recomeço',
    message: 'Após completar ciclos de 3 em 3 até a 9ª posição, o próximo elemento é o primeiro do novo ciclo ou o segundo?'
  };
}
return {
  isCorrect: false,
  title: 'Agrupe de 3 em 3',
  message: 'Pense em quantas voltas completas de 3 elementos cabem em 10 posições e qual elemento sobra após essas voltas completas.'
};
}
    }
  ]
};
