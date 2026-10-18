/**
 * Módulo de Lição Interativa: Trocando na Casa Vizinha
 * Curso: o-metodo-da-chave
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "o-metodo-da-chave",
  lessonId: "trocando-na-casa-vizinha",
  title: "Trocando na Casa Vizinha",
  description: "Descubra como desmanchar as centenas que sobram em dezenas para que a partilha continue sem travar.",
  steps: [
    {
      stepId: "step-1-sobra-de-centenas",
      stepType: "svg_interactive",
      title: "A sobra no cofre",
      pedagogicalIntent: "Vivenciar o impasse natural da divisão quando sobram centenas inteiras que não podem ser distribuídas igualmente sem desmanche.",
      hook: "Temos 5 placas de 100 reais para guardar igualmente em 2 cofres.",
      instruction: "Arraste o máximo de placas de 100 que conseguir em quantidades iguais para dentro de cada cofre.",
      fillBlankTarget: "",
      initialState: {"plates": ["center", "center", "center", "center", "center"]},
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
containerEl.appendChild(svg);

if (!Array.isArray(state.plates) || state.plates.length !== 5) {
  state.plates = ['center', 'center', 'center', 'center', 'center'];
}

function getSVGPoint(e) {
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  const ctm = svg.getScreenCTM();
  return ctm ? pt.matrixTransform(ctm.inverse()) : { x: 190, y: 60 };
}

// Camadas organizadas: fundo estático e placas interativas
const bgLayer = document.createElementNS(svgNS, 'g');
svg.appendChild(bgLayer);
const platesLayer = document.createElementNS(svgNS, 'g');
svg.appendChild(platesLayer);

const centerZone = document.createElementNS(svgNS, 'rect');
centerZone.setAttribute('x', '15');
centerZone.setAttribute('y', '12');
centerZone.setAttribute('width', '350');
centerZone.setAttribute('height', '86');
centerZone.setAttribute('rx', '12');
centerZone.setAttribute('fill', '#f8fafc');
centerZone.setAttribute('stroke', '#cbd5e1');
centerZone.setAttribute('stroke-width', '2');
centerZone.setAttribute('stroke-dasharray', '5,5');
bgLayer.appendChild(centerZone);

const centerLabel = document.createElementNS(svgNS, 'text');
centerLabel.setAttribute('x', '190');
centerLabel.setAttribute('y', '26');
centerLabel.setAttribute('fill', '#64748b');
centerLabel.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
centerLabel.setAttribute('font-size', '13');
centerLabel.setAttribute('font-weight', '700');
centerLabel.setAttribute('text-anchor', 'middle');
centerLabel.style.pointerEvents = 'none';
centerLabel.textContent = 'BANCADA CENTRAL';
bgLayer.appendChild(centerLabel);

const vaults = [
  { id: 'cofreA', label: 'Cofre A', x: 15, y: 120, w: 165, h: 128 },
  { id: 'cofreB', label: 'Cofre B', x: 200, y: 120, w: 165, h: 128 }
];

const badges = {};
const vaultBoxes = {};

vaults.forEach(v => {
  const shadow = document.createElementNS(svgNS, 'rect');
  shadow.setAttribute('x', v.x);
  shadow.setAttribute('y', v.y + 5);
  shadow.setAttribute('width', v.w);
  shadow.setAttribute('height', v.h);
  shadow.setAttribute('rx', '14');
  shadow.setAttribute('fill', '#0f172a');
  bgLayer.appendChild(shadow);

  const box = document.createElementNS(svgNS, 'rect');
  box.setAttribute('x', v.x);
  box.setAttribute('y', v.y);
  box.setAttribute('width', v.w);
  box.setAttribute('height', v.h);
  box.setAttribute('rx', '14');
  box.setAttribute('fill', '#1e293b');
  box.setAttribute('stroke', '#334155');
  box.setAttribute('stroke-width', '2');
  bgLayer.appendChild(box);
  vaultBoxes[v.id] = box;

  const inner = document.createElementNS(svgNS, 'rect');
  inner.setAttribute('x', v.x + 8);
  inner.setAttribute('y', v.y + 34);
  inner.setAttribute('width', v.w - 16);
  inner.setAttribute('height', v.h - 42);
  inner.setAttribute('rx', '8');
  inner.setAttribute('fill', '#f8fafc');
  inner.style.pointerEvents = 'none';
  bgLayer.appendChild(inner);

  const title = document.createElementNS(svgNS, 'text');
  title.setAttribute('x', v.x + 14);
  title.setAttribute('y', v.y + 20);
  title.setAttribute('fill', '#f8fafc');
  title.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  title.setAttribute('font-size', '14');
  title.setAttribute('font-weight', '700');
  title.setAttribute('dominant-baseline', 'central');
  title.style.pointerEvents = 'none';
  title.textContent = v.label;
  bgLayer.appendChild(title);

  const badge = document.createElementNS(svgNS, 'text');
  badge.setAttribute('x', v.x + v.w - 14);
  badge.setAttribute('y', v.y + 20);
  badge.setAttribute('fill', '#93c5fd');
  badge.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  badge.setAttribute('font-size', '14');
  badge.setAttribute('font-weight', '700');
  badge.setAttribute('text-anchor', 'end');
  badge.setAttribute('dominant-baseline', 'central');
  badge.style.pointerEvents = 'none';
  bgLayer.appendChild(badge);
  badges[v.id] = badge;
});

function highlightDropZones(x, y) {
  if (y >= 105) {
    if (x < 190) {
      vaultBoxes.cofreA.setAttribute('stroke', '#3b82f6');
      vaultBoxes.cofreA.setAttribute('stroke-width', '3.5');
      vaultBoxes.cofreB.setAttribute('stroke', '#334155');
      vaultBoxes.cofreB.setAttribute('stroke-width', '2');
      centerZone.setAttribute('stroke', '#cbd5e1');
      centerZone.setAttribute('stroke-width', '2');
    } else {
      vaultBoxes.cofreB.setAttribute('stroke', '#3b82f6');
      vaultBoxes.cofreB.setAttribute('stroke-width', '3.5');
      vaultBoxes.cofreA.setAttribute('stroke', '#334155');
      vaultBoxes.cofreA.setAttribute('stroke-width', '2');
      centerZone.setAttribute('stroke', '#cbd5e1');
      centerZone.setAttribute('stroke-width', '2');
    }
  } else {
    centerZone.setAttribute('stroke', '#3b82f6');
    centerZone.setAttribute('stroke-width', '3');
    vaultBoxes.cofreA.setAttribute('stroke', '#334155');
    vaultBoxes.cofreA.setAttribute('stroke-width', '2');
    vaultBoxes.cofreB.setAttribute('stroke', '#334155');
    vaultBoxes.cofreB.setAttribute('stroke-width', '2');
  }
}

function clearHighlights() {
  vaultBoxes.cofreA.setAttribute('stroke', '#334155');
  vaultBoxes.cofreA.setAttribute('stroke-width', '2');
  vaultBoxes.cofreB.setAttribute('stroke', '#334155');
  vaultBoxes.cofreB.setAttribute('stroke-width', '2');
  centerZone.setAttribute('stroke', '#cbd5e1');
  centerZone.setAttribute('stroke-width', '2');
}

const centerSlots = [48, 119, 190, 261, 332];

function getSlotPos(index) {
  const loc = state.plates[index];
  if (loc === 'center') {
    return { x: centerSlots[index], y: 62 };
  }
  const inSame = [];
  state.plates.forEach((p, idx) => {
    if (p === loc) inSame.push(idx);
  });
  const pos = inSame.indexOf(index);
  const col = pos % 3;
  const row = Math.floor(pos / 3);
  if (loc === 'cofreA') {
    return { x: 52 + col * 46, y: 178 + row * 38 };
  }
  return { x: 237 + col * 46, y: 178 + row * 38 };
}

function updateBadges() {
  const cA = state.plates.filter(p => p === 'cofreA').length;
  const cB = state.plates.filter(p => p === 'cofreB').length;
  badges.cofreA.textContent = (cA * 100) + ' R$';
  badges.cofreB.textContent = (cB * 100) + ' R$';
}

const plateNodes = [];

for (let idx = 0; idx < 5; idx++) {
  const g = document.createElementNS(svgNS, 'g');
  g.style.cursor = 'grab';
  g.style.touchAction = 'none';

  const hit = document.createElementNS(svgNS, 'rect');
  hit.setAttribute('x', '-28');
  hit.setAttribute('y', '-28');
  hit.setAttribute('width', '56');
  hit.setAttribute('height', '56');
  hit.setAttribute('fill', 'transparent');
  hit.setAttribute('pointer-events', 'all');
  g.appendChild(hit);

  const shadow = document.createElementNS(svgNS, 'rect');
  shadow.setAttribute('x', '-22');
  shadow.setAttribute('y', '-19');
  shadow.setAttribute('width', '44');
  shadow.setAttribute('height', '44');
  shadow.setAttribute('rx', '8');
  shadow.setAttribute('fill', '#1e40af');
  g.appendChild(shadow);

  const rect = document.createElementNS(svgNS, 'rect');
  rect.setAttribute('x', '-22');
  rect.setAttribute('y', '-22');
  rect.setAttribute('width', '44');
  rect.setAttribute('height', '44');
  rect.setAttribute('rx', '8');
  rect.setAttribute('fill', '#2563eb');
  rect.setAttribute('stroke', '#ffffff');
  rect.setAttribute('stroke-width', '2');
  g.appendChild(rect);

  const txt = document.createElementNS(svgNS, 'text');
  txt.setAttribute('x', '0');
  txt.setAttribute('y', '0');
  txt.setAttribute('fill', '#ffffff');
  txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  txt.setAttribute('font-size', '15');
  txt.setAttribute('font-weight', '700');
  txt.setAttribute('text-anchor', 'middle');
  txt.setAttribute('dominant-baseline', 'central');
  txt.style.pointerEvents = 'none';
  txt.textContent = '100';
  g.appendChild(txt);

  let curX = 0;
  let curY = 0;
  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;
  let startPt = { x: 0, y: 0 };
  let moved = false;

  function setPos(x, y) {
    curX = x;
    curY = y;
    g.setAttribute('transform', `translate(${x}, ${y})`);
  }

  g.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    g.style.transition = 'none';
    platesLayer.appendChild(g);
    g.setPointerCapture(e.pointerId);
    isDragging = true;
    moved = false;
    g.style.cursor = 'grabbing';
    helpers.playSound('grab');

    const pt = getSVGPoint(e);
    startPt = { x: pt.x, y: pt.y };
    offsetX = pt.x - curX;
    offsetY = pt.y - curY;
  });

  g.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const pt = getSVGPoint(e);
    if (Math.hypot(pt.x - startPt.x, pt.y - startPt.y) > 6) {
      moved = true;
    }
    const nx = Math.max(20, Math.min(360, pt.x - offsetX));
    const ny = Math.max(20, Math.min(235, pt.y - offsetY));
    setPos(nx, ny);
    highlightDropZones(nx, ny);
  });

  function finishDrag(e) {
    if (!isDragging) return;
    isDragging = false;
    try { g.releasePointerCapture(e.pointerId); } catch (err) {}
    g.style.cursor = 'grab';
    clearHighlights();

    let target = 'center';
    if (!moved) {
      // Toque rápido na peça: alterna de forma inteligente
      const curLoc = state.plates[idx];
      if (curLoc === 'center') {
        const cA = state.plates.filter(p => p === 'cofreA').length;
        const cB = state.plates.filter(p => p === 'cofreB').length;
        target = cA <= cB ? 'cofreA' : 'cofreB';
      } else {
        target = 'center';
      }
    } else {
      // Arraste: baseado estritamente na coordenada onde foi solto
      if (curY >= 105) {
        if (curX < 190) {
          target = 'cofreA';
        } else {
          target = 'cofreB';
        }
      } else {
        target = 'center';
      }
    }

    state.plates[idx] = target;
    helpers.playSound('snap');
    updateBadges();

    // Encaixe magnético suave
    plateNodes.forEach(node => {
      node.g.style.transition = 'transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1)';
    });
    syncAllPositions();
    setTimeout(() => {
      plateNodes.forEach(node => {
        node.g.style.transition = 'none';
      });
    }, 200);

    onInteract(Object.assign({}, state, { plates: state.plates.slice() }));
  }

  g.addEventListener('pointerup', finishDrag);
  g.addEventListener('pointercancel', finishDrag);

  platesLayer.appendChild(g);
  plateNodes.push({ g, setPos });
}

function syncAllPositions() {
  plateNodes.forEach((node, i) => {
    const p = getSlotPos(i);
    node.setPos(p.x, p.y);
  });
}

updateBadges();
syncAllPositions();
},
      validate: function(state) {
const plates = (state && Array.isArray(state.plates)) ? state.plates : [];
const cofreA = plates.filter(p => p === 'cofreA').length;
const cofreB = plates.filter(p => p === 'cofreB').length;
const centro = plates.filter(p => p === 'center').length;

if (cofreA === 2 && cofreB === 2 && centro === 1) {
  return {
    isCorrect: true,
    title: 'Divisão inicial perfeita',
    message: 'Cada cofre recebeu 200 reais. Restou exatamente 1 placa de 100 no centro que não pode ir inteira para nenhum dos dois sem causar injustiça.'
  };
}

if ((cofreA === 3 && cofreB === 2) || (cofreA === 2 && cofreB === 3) || cofreA !== cofreB) {
  return {
    isCorrect: false,
    title: 'Quantidades desiguais',
    message: 'Um dos cofres ficou com mais dinheiro do que o outro. Como podemos manter a partilha justa com peças inteiras de 100?'
  };
}

if (cofreA === 1 && cofreB === 1 && centro === 3) {
  return {
    isCorrect: false,
    title: 'Ainda cabem placas inteiras',
    message: 'Ainda existem placas de 100 suficientes no centro para dar mais uma a cada cofre de forma igual.'
  };
}

return {
  isCorrect: false,
  title: 'Distribua igualmente',
  message: 'Coloque a mesma quantidade de placas de 100 em cada cofre até que o que sobrar no meio não dê mais para dividir por igual.'
};
}
    },
    {
      stepId: "step-2-o-dilema-da-centena",
      stepType: "multiple_choice",
      title: "O destino da sobra",
      pedagogicalIntent: "Perceber que uma centena não precisa ficar bloqueada ou ser descartada: ela pode mudar de formato para continuar sendo distribuída.",
      hook: "Uma placa de 100 ficou no meio do caminho entre os dois cofres.",
      instruction: "O que podemos fazer com essa placa de 100 para conseguir dividi-la igualmente entre os 2 cofres?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 180');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 12px auto';

svg.innerHTML = `
  <defs>
    <marker id="arrow-s2" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <!-- Cofre A -->
  <rect x="14" y="54" width="112" height="106" rx="12" fill="#0f172a" />
  <rect x="14" y="50" width="112" height="106" rx="12" fill="#1e293b" stroke="#334155" stroke-width="2" />
  <rect x="22" y="78" width="96" height="70" rx="8" fill="#f8fafc" />
  <text x="70" y="65" fill="#f8fafc" font-family="system-ui, sans-serif" font-size="13" font-weight="700" text-anchor="middle">Cofre A (200)</text>
  <rect x="28" y="93" width="38" height="38" rx="6" fill="#2563eb" stroke="#ffffff" stroke-width="1.5" />
  <text x="47" y="112" fill="#ffffff" font-family="system-ui, sans-serif" font-size="12" font-weight="700" text-anchor="middle" dominant-baseline="central">100</text>
  <rect x="74" y="93" width="38" height="38" rx="6" fill="#2563eb" stroke="#ffffff" stroke-width="1.5" />
  <text x="93" y="112" fill="#ffffff" font-family="system-ui, sans-serif" font-size="12" font-weight="700" text-anchor="middle" dominant-baseline="central">100</text>

  <!-- Cofre B -->
  <rect x="254" y="54" width="112" height="106" rx="12" fill="#0f172a" />
  <rect x="254" y="50" width="112" height="106" rx="12" fill="#1e293b" stroke="#334155" stroke-width="2" />
  <rect x="262" y="78" width="96" height="70" rx="8" fill="#f8fafc" />
  <text x="310" y="65" fill="#f8fafc" font-family="system-ui, sans-serif" font-size="13" font-weight="700" text-anchor="middle">Cofre B (200)</text>
  <rect x="268" y="93" width="38" height="38" rx="6" fill="#2563eb" stroke="#ffffff" stroke-width="1.5" />
  <text x="287" y="112" fill="#ffffff" font-family="system-ui, sans-serif" font-size="12" font-weight="700" text-anchor="middle" dominant-baseline="central">100</text>
  <rect x="314" y="93" width="38" height="38" rx="6" fill="#2563eb" stroke="#ffffff" stroke-width="1.5" />
  <text x="333" y="112" fill="#ffffff" font-family="system-ui, sans-serif" font-size="12" font-weight="700" text-anchor="middle" dominant-baseline="central">100</text>

  <!-- Placa central com foco -->
  <circle cx="190" cy="76" r="42" fill="#eff6ff" stroke="#93c5fd" stroke-width="2" stroke-dasharray="4,4" />
  <path d="M 155 95 Q 138 110 130 110" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="3,3" marker-end="url(#arrow-s2)" />
  <path d="M 225 95 Q 242 110 250 110" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="3,3" marker-end="url(#arrow-s2)" />
  <rect x="164" y="53" width="52" height="52" rx="10" fill="#1e40af" />
  <rect x="164" y="50" width="52" height="52" rx="10" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
  <text x="190" y="76" fill="#ffffff" font-family="system-ui, sans-serif" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="central">100</text>
  <circle cx="214" cy="50" r="13" fill="#f59e0b" stroke="#ffffff" stroke-width="2" />
  <text x="214" y="50" fill="#ffffff" font-family="system-ui, sans-serif" font-size="15" font-weight="700" text-anchor="middle" dominant-baseline="central">?</text>
`;
containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Ignorar a placa restante e encerrar a conta deixando 100 de lado.' },
  { id: 'opt-2', text: 'Colocar a placa inteira em qualquer um dos cofres mesmo ficando desigual.' },
  { id: 'opt-3', text: 'Trocar a placa de 100 por 10 barras de 10 reais para continuar a partilha.' },
  { id: 'opt-4', text: 'Multiplicar a placa por dois para que cada cofre receba outra centena.' }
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
    title: 'Transformação fundamental',
    message: 'Cem reais continuam sendo cem reais, mas em barras de 10 temos peças menores que podem ser distribuídas com facilidade entre os dois lados.'
  };
}

if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'O valor ainda pode ser repartido',
    message: 'Se ainda temos 100 reais inteiros e duas pessoas para receber, será que precisamos desistir antes de tentar cédulas menores?'
  };
}

if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Partilha justa',
    message: 'Na divisão exata, nenhum cofre pode receber mais do que o outro enquanto houver uma forma de repartir o valor restante.'
  };
}

return {
  isCorrect: false,
  title: 'Pense no sistema de trocas',
  message: 'Como podemos mudar a forma da nota de 100 sem alterar o seu valor total?'
};
}
    },
    {
      stepId: "step-3-desmanchando-a-centena",
      stepType: "svg_interactive",
      title: "A mesa de câmbio",
      pedagogicalIntent: "Construir a equivalência visual direta entre 1 placa de centena e 10 barras de dezena através de uma ação transformadora.",
      hook: "Hora de transformar a peça grande em peças menores.",
      instruction: "Arraste a placa de 100 para o círculo central de troca para desmanchá-la em dezenas.",
      fillBlankTarget: "",
      initialState: {"trocaRealizada": false, "plateX": 76, "plateY": 125},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';
containerEl.appendChild(svg);

function getSVGPoint(e) {
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  const ctm = svg.getScreenCTM();
  return ctm ? pt.matrixTransform(ctm.inverse()) : { x: 76, y: 125 };
}

function renderStep() {
  while (svg.firstChild) svg.removeChild(svg.firstChild);

  const baseLeft = document.createElementNS(svgNS, 'rect');
  baseLeft.setAttribute('x', '22');
  baseLeft.setAttribute('y', '65');
  baseLeft.setAttribute('width', '108');
  baseLeft.setAttribute('height', '120');
  baseLeft.setAttribute('rx', '14');
  baseLeft.setAttribute('fill', '#f8fafc');
  baseLeft.setAttribute('stroke', '#cbd5e1');
  baseLeft.setAttribute('stroke-width', '2');
  baseLeft.setAttribute('stroke-dasharray', '4,4');
  svg.appendChild(baseLeft);

  const baseLabel = document.createElementNS(svgNS, 'text');
  baseLabel.setAttribute('x', '76');
  baseLabel.setAttribute('y', '48');
  baseLabel.setAttribute('fill', '#64748b');
  baseLabel.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  baseLabel.setAttribute('font-size', '13');
  baseLabel.setAttribute('font-weight', '700');
  baseLabel.setAttribute('text-anchor', 'middle');
  baseLabel.textContent = 'CENTENA';
  svg.appendChild(baseLabel);

  const tableHalo = document.createElementNS(svgNS, 'circle');
  tableHalo.setAttribute('cx', '255');
  tableHalo.setAttribute('cy', '125');
  tableHalo.setAttribute('r', '86');
  tableHalo.setAttribute('fill', state.trocaRealizada ? '#fffbeb' : '#eff6ff');
  tableHalo.setAttribute('stroke', state.trocaRealizada ? '#f59e0b' : '#94a3b8');
  tableHalo.setAttribute('stroke-width', '2.5');
  tableHalo.setAttribute('stroke-dasharray', '6,5');
  svg.appendChild(tableHalo);

  const tableTitle = document.createElementNS(svgNS, 'text');
  tableTitle.setAttribute('x', '255');
  tableTitle.setAttribute('y', '24');
  tableTitle.setAttribute('fill', '#1e293b');
  tableTitle.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  tableTitle.setAttribute('font-size', '14');
  tableTitle.setAttribute('font-weight', '700');
  tableTitle.setAttribute('text-anchor', 'middle');
  tableTitle.textContent = state.trocaRealizada ? 'MESA DE TROCA (10 x 10 = 100)' : 'MESA DE TROCA';
  svg.appendChild(tableTitle);

  if (!state.trocaRealizada) {
    const cycleIcon = document.createElementNS(svgNS, 'path');
    cycleIcon.setAttribute('d', 'M 235 125 A 20 20 0 1 1 275 125 A 20 20 0 1 1 235 125');
    cycleIcon.setAttribute('fill', 'none');
    cycleIcon.setAttribute('stroke', '#93c5fd');
    cycleIcon.setAttribute('stroke-width', '3');
    cycleIcon.setAttribute('stroke-dasharray', '5,5');
    svg.appendChild(cycleIcon);

    const hintArrow = document.createElementNS(svgNS, 'path');
    hintArrow.setAttribute('d', 'M 138 125 L 164 125');
    hintArrow.setAttribute('stroke', '#cbd5e1');
    hintArrow.setAttribute('stroke-width', '3');
    hintArrow.setAttribute('stroke-dasharray', '4,4');
    svg.appendChild(hintArrow);

    const g = document.createElementNS(svgNS, 'g');
    g.style.cursor = 'grab';
    g.style.touchAction = 'none';

    let curX = state.plateX || 76;
    let curY = state.plateY || 125;
    g.setAttribute('transform', `translate(${curX}, ${curY})`);

    const hit = document.createElementNS(svgNS, 'rect');
    hit.setAttribute('x', '-44');
    hit.setAttribute('y', '-44');
    hit.setAttribute('width', '88');
    hit.setAttribute('height', '88');
    hit.setAttribute('fill', 'transparent');
    g.appendChild(hit);

    const shadow = document.createElementNS(svgNS, 'rect');
    shadow.setAttribute('x', '-32');
    shadow.setAttribute('y', '-27');
    shadow.setAttribute('width', '64');
    shadow.setAttribute('height', '64');
    shadow.setAttribute('rx', '12');
    shadow.setAttribute('fill', '#1e40af');
    g.appendChild(shadow);

    const plate = document.createElementNS(svgNS, 'rect');
    plate.setAttribute('x', '-32');
    plate.setAttribute('y', '-32');
    plate.setAttribute('width', '64');
    plate.setAttribute('height', '64');
    plate.setAttribute('rx', '12');
    plate.setAttribute('fill', '#2563eb');
    plate.setAttribute('stroke', '#ffffff');
    plate.setAttribute('stroke-width', '2.5');
    g.appendChild(plate);

    const txt = document.createElementNS(svgNS, 'text');
    txt.setAttribute('x', '0');
    txt.setAttribute('y', '0');
    txt.setAttribute('fill', '#ffffff');
    txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    txt.setAttribute('font-size', '22');
    txt.setAttribute('font-weight', '700');
    txt.setAttribute('text-anchor', 'middle');
    txt.setAttribute('dominant-baseline', 'central');
    txt.textContent = '100';
    g.appendChild(txt);

    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;
    let moved = false;

    function doExchange() {
      state.trocaRealizada = true;
      state.plateX = 255;
      state.plateY = 125;
      helpers.playSound('snap');
      onInteract(Object.assign({}, state, { trocaRealizada: true }));
      renderStep();
    }

    let startPt = { x: 0, y: 0 };

    g.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      g.setPointerCapture(e.pointerId);
      isDragging = true;
      moved = false;
      g.style.cursor = 'grabbing';
      helpers.playSound('grab');

      const pt = getSVGPoint(e);
      startPt = { x: pt.x, y: pt.y };
      offsetX = pt.x - curX;
      offsetY = pt.y - curY;
    });

    g.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const pt = getSVGPoint(e);
      if (Math.hypot(pt.x - startPt.x, pt.y - startPt.y) > 6) {
        moved = true;
      }
      curX = Math.max(30, Math.min(350, pt.x - offsetX));
      curY = Math.max(30, Math.min(210, pt.y - offsetY));
      g.setAttribute('transform', `translate(${curX}, ${curY})`);

      const dist = Math.hypot(curX - 255, curY - 125);
      if (dist <= 110) {
        tableHalo.setAttribute('fill', '#fef3c7');
        tableHalo.setAttribute('stroke', '#f59e0b');
        tableHalo.setAttribute('stroke-width', '3.5');
      } else {
        tableHalo.setAttribute('fill', '#eff6ff');
        tableHalo.setAttribute('stroke', '#94a3b8');
        tableHalo.setAttribute('stroke-width', '2.5');
      }
    });

    function finishDrag(e) {
      if (!isDragging) return;
      isDragging = false;
      try { g.releasePointerCapture(e.pointerId); } catch (err) {}
      g.style.cursor = 'grab';

      const dist = Math.hypot(curX - 255, curY - 125);
      if (dist <= 100 || !moved) {
        doExchange();
      } else {
        curX = 76;
        curY = 125;
        state.plateX = 76;
        state.plateY = 125;
        g.setAttribute('transform', `translate(76, 125)`);
        tableHalo.setAttribute('fill', '#eff6ff');
        tableHalo.setAttribute('stroke', '#94a3b8');
        tableHalo.setAttribute('stroke-width', '2.5');
        helpers.playSound('release');
      }
    }

    g.addEventListener('pointerup', finishDrag);
    g.addEventListener('pointercancel', finishDrag);

    tableHalo.style.cursor = 'pointer';
    tableHalo.addEventListener('click', () => {
      if (!state.trocaRealizada) doExchange();
    });

    svg.appendChild(g);
  } else {
    for (let i = 0; i < 10; i++) {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const bx = 191 + col * 26;
      const by = 68 + row * 60;

      const barShadow = document.createElementNS(svgNS, 'rect');
      barShadow.setAttribute('x', bx);
      barShadow.setAttribute('y', by + 3);
      barShadow.setAttribute('width', '20');
      barShadow.setAttribute('height', '48');
      barShadow.setAttribute('rx', '5');
      barShadow.setAttribute('fill', '#b45309');
      svg.appendChild(barShadow);

      const bar = document.createElementNS(svgNS, 'rect');
      bar.setAttribute('x', bx);
      bar.setAttribute('y', by);
      bar.setAttribute('width', '20');
      bar.setAttribute('height', '48');
      bar.setAttribute('rx', '5');
      bar.setAttribute('fill', '#f59e0b');
      bar.setAttribute('stroke', '#ffffff');
      bar.setAttribute('stroke-width', '1.5');
      svg.appendChild(bar);

      const bTxt = document.createElementNS(svgNS, 'text');
      bTxt.setAttribute('x', bx + 10);
      bTxt.setAttribute('y', by + 24);
      bTxt.setAttribute('fill', '#ffffff');
      bTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
      bTxt.setAttribute('font-size', '11');
      bTxt.setAttribute('font-weight', '700');
      bTxt.setAttribute('text-anchor', 'middle');
      bTxt.setAttribute('dominant-baseline', 'central');
      bTxt.textContent = '10';
      svg.appendChild(bTxt);
    }
  }
}

renderStep();
},
      validate: function(state) {
if (state && state.trocaRealizada === true) {
  return {
    isCorrect: true,
    title: 'Desmanche concluído',
    message: 'Uma centena se abriu em exatamente 10 dezenas. O valor total continua rigorosamente o mesmo: 10 vezes 10 é igual a 100.'
  };
}

return {
  isCorrect: false,
  title: 'Posicione na mesa',
  message: 'Leve a placa de 100 até o círculo de troca no centro da bancada para liberar as barras de dez.'
};
}
    },
    {
      stepId: "step-4-distribuindo-as-dezenas",
      stepType: "svg_interactive",
      title: "Repartindo as dezenas",
      pedagogicalIntent: "Concluir a distribuição das dezenas recém-obtidas, percebendo que a sobra da ordem maior alimenta a ordem menor.",
      hook: "As 10 barras de dez estão prontas na bancada.",
      instruction: "Distribua igualmente todas as 10 barras entre o Cofre A e o Cofre B.",
      fillBlankTarget: "",
      initialState: {"bars": ["center", "center", "center", "center", "center", "center", "center", "center", "center", "center"]},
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
containerEl.appendChild(svg);

if (!Array.isArray(state.bars) || state.bars.length !== 10) {
  state.bars = ['center', 'center', 'center', 'center', 'center', 'center', 'center', 'center', 'center', 'center'];
}

function getSVGPoint(e) {
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  const ctm = svg.getScreenCTM();
  return ctm ? pt.matrixTransform(ctm.inverse()) : { x: 190, y: 60 };
}

// Elementos estáticos do tabuleiro
const topTray = document.createElementNS(svgNS, 'rect');
topTray.setAttribute('x', '15');
topTray.setAttribute('y', '10');
topTray.setAttribute('width', '350');
topTray.setAttribute('height', '86');
topTray.setAttribute('rx', '12');
topTray.setAttribute('fill', '#f8fafc');
topTray.setAttribute('stroke', '#cbd5e1');
topTray.setAttribute('stroke-width', '2');
topTray.setAttribute('stroke-dasharray', '5,5');
svg.appendChild(topTray);

const topTitle = document.createElementNS(svgNS, 'text');
topTitle.setAttribute('x', '190');
topTitle.setAttribute('y', '24');
topTitle.setAttribute('fill', '#64748b');
topTitle.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
topTitle.setAttribute('font-size', '12');
topTitle.setAttribute('font-weight', '700');
topTitle.setAttribute('text-anchor', 'middle');
topTitle.textContent = '10 BARRAS DE DEZENA (TOQUE OU ARRASTE)';
svg.appendChild(topTitle);

const vaults = [
  { id: 'cofreA', label: 'Cofre A', x: 15, y: 112, w: 165, h: 138 },
  { id: 'cofreB', label: 'Cofre B', x: 200, y: 112, w: 165, h: 138 }
];

const badges = {};

vaults.forEach(v => {
  const shadow = document.createElementNS(svgNS, 'rect');
  shadow.setAttribute('x', v.x);
  shadow.setAttribute('y', v.y + 5);
  shadow.setAttribute('width', v.w);
  shadow.setAttribute('height', v.h);
  shadow.setAttribute('rx', '14');
  shadow.setAttribute('fill', '#0f172a');
  svg.appendChild(shadow);

  const box = document.createElementNS(svgNS, 'rect');
  box.setAttribute('x', v.x);
  box.setAttribute('y', v.y);
  box.setAttribute('width', v.w);
  box.setAttribute('height', v.h);
  box.setAttribute('rx', '14');
  box.setAttribute('fill', '#1e293b');
  box.setAttribute('stroke', '#334155');
  box.setAttribute('stroke-width', '2');
  svg.appendChild(box);

  const inner = document.createElementNS(svgNS, 'rect');
  inner.setAttribute('x', v.x + 8);
  inner.setAttribute('y', v.y + 32);
  inner.setAttribute('width', v.w - 16);
  inner.setAttribute('height', v.h - 40);
  inner.setAttribute('rx', '8');
  inner.setAttribute('fill', '#f8fafc');
  svg.appendChild(inner);

  const title = document.createElementNS(svgNS, 'text');
  title.setAttribute('x', v.x + 14);
  title.setAttribute('y', v.y + 18);
  title.setAttribute('fill', '#f8fafc');
  title.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  title.setAttribute('font-size', '13');
  title.setAttribute('font-weight', '700');
  title.setAttribute('dominant-baseline', 'central');
  title.textContent = v.label;
  svg.appendChild(title);

  const badge = document.createElementNS(svgNS, 'text');
  badge.setAttribute('x', v.x + v.w - 12);
  badge.setAttribute('y', v.y + 18);
  badge.setAttribute('fill', '#fcd34d');
  badge.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  badge.setAttribute('font-size', '13');
  badge.setAttribute('font-weight', '700');
  badge.setAttribute('text-anchor', 'end');
  badge.setAttribute('dominant-baseline', 'central');
  svg.appendChild(badge);
  badges[v.id] = badge;

  // Duas placas de 100 já guardadas
  for (let p = 0; p < 2; p++) {
    const px = v.x + 16 + p * 36;
    const py = v.y + 40;
    const pRect = document.createElementNS(svgNS, 'rect');
    pRect.setAttribute('x', px);
    pRect.setAttribute('y', py);
    pRect.setAttribute('width', '30');
    pRect.setAttribute('height', '30');
    pRect.setAttribute('rx', '5');
    pRect.setAttribute('fill', '#93c5fd');
    pRect.setAttribute('stroke', '#2563eb');
    pRect.setAttribute('stroke-width', '1.5');
    svg.appendChild(pRect);

    const pTxt = document.createElementNS(svgNS, 'text');
    pTxt.setAttribute('x', px + 15);
    pTxt.setAttribute('y', py + 15);
    pTxt.setAttribute('fill', '#1e3a8a');
    pTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    pTxt.setAttribute('font-size', '10');
    pTxt.setAttribute('font-weight', '700');
    pTxt.setAttribute('text-anchor', 'middle');
    pTxt.setAttribute('dominant-baseline', 'central');
    pTxt.textContent = '100';
    svg.appendChild(pTxt);
  }
});

function updateStep4Badges() {
  const cA = state.bars.filter(b => b === 'cofreA').length;
  const cB = state.bars.filter(b => b === 'cofreB').length;
  badges.cofreA.textContent = (200 + cA * 10) + ' R$';
  badges.cofreB.textContent = (200 + cB * 10) + ' R$';
}

function getBarSlotPos(idx) {
  const loc = state.bars[idx];
  if (loc === 'center') {
    return { x: 40 + idx * 33, y: 60 };
  }
  const inSame = [];
  state.bars.forEach((b, i) => {
    if (b === loc) inSame.push(i);
  });
  const pos = inSame.indexOf(idx);
  const col = pos % 6;
  const row = Math.floor(pos / 6);
  if (loc === 'cofreA') {
    return { x: 36 + col * 24, y: 198 + row * 32 };
  }
  return { x: 221 + col * 24, y: 198 + row * 32 };
}

const barNodes = [];

for (let idx = 0; idx < 10; idx++) {
  const g = document.createElementNS(svgNS, 'g');
  g.style.cursor = 'grab';
  g.style.touchAction = 'none';

  const hit = document.createElementNS(svgNS, 'rect');
  hit.setAttribute('x', '-16');
  hit.setAttribute('y', '-26');
  hit.setAttribute('width', '32');
  hit.setAttribute('height', '52');
  hit.setAttribute('fill', 'transparent');
  g.appendChild(hit);

  const shadow = document.createElementNS(svgNS, 'rect');
  shadow.setAttribute('x', '-10');
  shadow.setAttribute('y', '-19');
  shadow.setAttribute('width', '20');
  shadow.setAttribute('height', '44');
  shadow.setAttribute('rx', '5');
  shadow.setAttribute('fill', '#b45309');
  g.appendChild(shadow);

  const bar = document.createElementNS(svgNS, 'rect');
  bar.setAttribute('x', '-10');
  bar.setAttribute('y', '-22');
  bar.setAttribute('width', '20');
  bar.setAttribute('height', '44');
  bar.setAttribute('rx', '5');
  bar.setAttribute('fill', '#f59e0b');
  bar.setAttribute('stroke', '#ffffff');
  bar.setAttribute('stroke-width', '1.5');
  g.appendChild(bar);

  const txt = document.createElementNS(svgNS, 'text');
  txt.setAttribute('x', '0');
  txt.setAttribute('y', '0');
  txt.setAttribute('fill', '#ffffff');
  txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  txt.setAttribute('font-size', '11');
  txt.setAttribute('font-weight', '700');
  txt.setAttribute('text-anchor', 'middle');
  txt.setAttribute('dominant-baseline', 'central');
  txt.textContent = '10';
  g.appendChild(txt);

  let curX = 0;
  let curY = 0;
  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;
  let moved = false;

  function setPos(x, y) {
    curX = x;
    curY = y;
    g.setAttribute('transform', `translate(${x}, ${y})`);
  }

  let startPt = { x: 0, y: 0 };

  g.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    g.setPointerCapture(e.pointerId);
    isDragging = true;
    moved = false;
    g.style.cursor = 'grabbing';
    svg.appendChild(g);
    helpers.playSound('grab');

    const pt = getSVGPoint(e);
    startPt = { x: pt.x, y: pt.y };
    offsetX = pt.x - curX;
    offsetY = pt.y - curY;
  });

  g.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const pt = getSVGPoint(e);
    if (Math.hypot(pt.x - startPt.x, pt.y - startPt.y) > 6) {
      moved = true;
    }
    const nx = Math.max(16, Math.min(364, pt.x - offsetX));
    const ny = Math.max(16, Math.min(244, pt.y - offsetY));
    setPos(nx, ny);
  });

  function finishDrag(e) {
    if (!isDragging) return;
    isDragging = false;
    try { g.releasePointerCapture(e.pointerId); } catch (err) {}
    g.style.cursor = 'grab';

    let dest = 'center';
    if (!moved) {
      const cur = state.bars[idx];
      if (cur === 'center') {
        const cA = state.bars.filter(b => b === 'cofreA').length;
        const cB = state.bars.filter(b => b === 'cofreB').length;
        dest = cA <= cB ? 'cofreA' : 'cofreB';
      } else {
        dest = 'center';
      }
    } else {
      if (curY >= 108 && curX < 190) dest = 'cofreA';
      else if (curY >= 108 && curX >= 190) dest = 'cofreB';
      else dest = 'center';
    }

    state.bars[idx] = dest;
    helpers.playSound('snap');
    updateStep4Badges();
    syncAllBarPositions();
    onInteract(Object.assign({}, state, { bars: state.bars.slice() }));
  }

  g.addEventListener('pointerup', finishDrag);
  g.addEventListener('pointercancel', finishDrag);

  svg.appendChild(g);
  barNodes.push({ g, setPos });
}

function syncAllBarPositions() {
  barNodes.forEach((node, i) => {
    const p = getBarSlotPos(i);
    node.setPos(p.x, p.y);
  });
}

updateStep4Badges();
syncAllBarPositions();
},
      validate: function(state) {
const bars = (state && Array.isArray(state.bars)) ? state.bars : [];
const barrasCofreA = bars.filter(b => b === 'cofreA').length;
const barrasCofreB = bars.filter(b => b === 'cofreB').length;
const barrasRestantes = bars.filter(b => b === 'center').length;

if (barrasCofreA === 5 && barrasCofreB === 5) {
  return {
    isCorrect: true,
    title: 'Divisão concluída com sucesso',
    message: 'Cada cofre recebeu 5 barras de 10, ou seja, 50 reais. Somando com os 200 que já tinham, cada um ficou exatamente com 250 reais.'
  };
}

if (barrasCofreA !== barrasCofreB) {
  return {
    isCorrect: false,
    title: 'Quantidades desiguais de barras',
    message: 'Um dos cofres recebeu mais barras de dezena do que o outro. Conte quantas barras cada um tem para manter a divisão justa.'
  };
}

if (barrasRestantes > 0) {
  return {
    isCorrect: false,
    title: 'Ainda restam barras',
    message: 'Todas as 10 barras de dezena podem ser divididas igualmente entre os 2 cofres sem sobrar nada no meio.'
  };
}

return {
  isCorrect: false,
  title: 'Equilibre as barras',
  message: 'Distribua as 10 dezenas igualmente: metade para o primeiro cofre e metade para o segundo.'
};
}
    },
    {
      stepId: "step-5-o-olhar-da-chave",
      stepType: "conceptual_screen",
      title: "O segredo do número que escorrega",
      pedagogicalIntent: "Conectar a experiência prática de troca com o algoritmo formal da chave, entendendo por que o resto da centena desce ao lado do algarismo das dezenas.",
      hook: "No papel, desmanchar uma centena parece mágica, mas é pura troca.",
      instruction: "Observe como a sobra de 1 centena se junta com as dezenas vizinhas na estrutura da divisão.",
      fillBlankTarget: "",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 250');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 14px auto';

svg.innerHTML = `
  <defs>
    <marker id="arrow-s5" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#f59e0b"/>
    </marker>
    <marker id="arrow-blue-s5" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>

  <!-- Painel esquerdo: Material Dourado -->
  <rect x="10" y="14" width="168" height="222" rx="16" fill="#0f172a" />
  <rect x="10" y="10" width="168" height="222" rx="16" fill="#1e293b" stroke="#334155" stroke-width="2" />
  <rect x="18" y="38" width="152" height="186" rx="10" fill="#f8fafc" />
  <text x="94" y="25" fill="#f8fafc" font-family="system-ui, sans-serif" font-size="12" font-weight="700" text-anchor="middle" dominant-baseline="central">TROCA EM PEÇAS</text>

  <!-- Placa 100 -->
  <rect x="30" y="52" width="46" height="46" rx="8" fill="#1e40af" />
  <rect x="30" y="49" width="46" height="46" rx="8" fill="#2563eb" stroke="#ffffff" stroke-width="2" />
  <text x="53" y="72" fill="#ffffff" font-family="system-ui, sans-serif" font-size="15" font-weight="700" text-anchor="middle" dominant-baseline="central">100</text>

  <!-- Seta curva de desmanche -->
  <path d="M 82 72 Q 115 72 115 104" fill="none" stroke="#f59e0b" stroke-width="2.5" marker-end="url(#arrow-s5)" />
  <text x="122" y="65" fill="#b45309" font-family="system-ui, sans-serif" font-size="11" font-weight="700" text-anchor="middle">vira 10x10</text>

  <!-- 10 dezenas + 2 dezenas -->
  <rect x="26" y="114" width="94" height="64" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.5" />
  <text x="73" y="126" fill="#b45309" font-family="system-ui, sans-serif" font-size="10" font-weight="700" text-anchor="middle">10 dezenas</text>
  <g fill="#f59e0b">
    <rect x="32" y="134" width="6" height="34" rx="2" />
    <rect x="40" y="134" width="6" height="34" rx="2" />
    <rect x="48" y="134" width="6" height="34" rx="2" />
    <rect x="56" y="134" width="6" height="34" rx="2" />
    <rect x="64" y="134" width="6" height="34" rx="2" />
    <rect x="74" y="134" width="6" height="34" rx="2" />
    <rect x="82" y="134" width="6" height="34" rx="2" />
    <rect x="90" y="134" width="6" height="34" rx="2" />
    <rect x="98" y="134" width="6" height="34" rx="2" />
    <rect x="106" y="134" width="6" height="34" rx="2" />
  </g>

  <!-- + 2 barras vizinhas -->
  <text x="127" y="151" fill="#1e293b" font-family="system-ui, sans-serif" font-size="14" font-weight="700" text-anchor="middle">+</text>
  <rect x="136" y="134" width="9" height="34" rx="2" fill="#2563eb" />
  <rect x="148" y="134" width="9" height="34" rx="2" fill="#2563eb" />

  <text x="94" y="202" fill="#0f172a" font-family="system-ui, sans-serif" font-size="13" font-weight="700" text-anchor="middle">Total = 12 dezenas</text>

  <!-- Painel direito: Algoritmo da Chave -->
  <rect x="192" y="14" width="178" height="222" rx="16" fill="#0f172a" />
  <rect x="192" y="10" width="178" height="222" rx="16" fill="#1e293b" stroke="#334155" stroke-width="2" />
  <rect x="200" y="38" width="162" height="186" rx="10" fill="#f8fafc" />
  <text x="281" y="25" fill="#f8fafc" font-family="system-ui, sans-serif" font-size="12" font-weight="700" text-anchor="middle" dominant-baseline="central">NA CONTA ARMADA</text>

  <!-- Conta 520 : 2 -->
  <text x="222" y="70" fill="#0f172a" font-family="system-ui, sans-serif" font-size="24" font-weight="700" text-anchor="middle">5</text>
  <text x="246" y="70" fill="#2563eb" font-family="system-ui, sans-serif" font-size="24" font-weight="700" text-anchor="middle">2</text>
  <text x="270" y="70" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="24" font-weight="700" text-anchor="middle">0</text>

  <!-- Traço da chave -->
  <path d="M 288 48 L 288 82 L 346 82" fill="none" stroke="#0f172a" stroke-width="3" />
  <text x="316" y="70" fill="#0f172a" font-family="system-ui, sans-serif" font-size="22" font-weight="700" text-anchor="middle">2</text>
  <text x="316" y="110" fill="#1e293b" font-family="system-ui, sans-serif" font-size="22" font-weight="700" text-anchor="middle">2</text>

  <!-- Subtração e resto 12 -->
  <text x="210" y="102" fill="#64748b" font-family="system-ui, sans-serif" font-size="18" font-weight="700">-4</text>
  <line x1="208" y1="110" x2="234" y2="110" stroke="#cbd5e1" stroke-width="2" />

  <!-- Seta do 2 escorregando -->
  <path d="M 246 78 L 246 116" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="3,3" marker-end="url(#arrow-blue-s5)" />

  <!-- Destaque do 12 dezenas -->
  <rect x="210" y="120" width="50" height="34" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="2" />
  <text x="223" y="144" fill="#b45309" font-family="system-ui, sans-serif" font-size="24" font-weight="700" text-anchor="middle">1</text>
  <text x="246" y="144" fill="#2563eb" font-family="system-ui, sans-serif" font-size="24" font-weight="700" text-anchor="middle">2</text>

  <text x="281" y="184" fill="#b45309" font-family="system-ui, sans-serif" font-size="12" font-weight="700" text-anchor="middle">1 centena = 10 dezenas</text>
  <text x="281" y="202" fill="#1e293b" font-family="system-ui, sans-serif" font-size="12" font-weight="700" text-anchor="middle">10 + 2 = 12 dezenas</text>
`;
containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.textContent = 'Quando um algarismo desce ao lado do resto na chave, estamos somando as 10 dezenas da centena desmanchada com as dezenas que já moravam naquela casa.';
containerEl.appendChild(quote);
},
      validate: function(state) {
return {
  isCorrect: true,
  title: 'Entendimento consolidado',
  message: 'Quando um número desce na conta armada, estamos apenas pegando as dezenas que já existiam e juntando com as 10 dezenas que vieram da centena desmanchada.'
};
}
    },
    {
      stepId: "step-6-juntando-as-sobras",
      stepType: "multiple_choice",
      title: "O próximo passo do cálculo",
      pedagogicalIntent: "Consolidar a capacidade de calcular o total de dezenas prontas para partilha somando as dezenas desmanchadas com as dezenas que já existiam.",
      hook: "Imagine que você está dividindo 740 reais igualmente entre 3 pessoas.",
      instruction: "Depois de dar 2 centenas para cada pessoa, sobrou 1 placa de 100 no centro. Se você desmanchar essa placa e juntá-la com as 4 notas de 10 que já tínhamos no número 740, quantas notas de 10 você terá no total para continuar a partilha?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 175');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 12px auto';

let goldBarsSvg = '';
for (let i = 0; i < 10; i++) {
  const x = 114 + i * 14;
  goldBarsSvg += `<rect x="${x}" y="72" width="10" height="46" rx="3" fill="#f59e0b" stroke="#ffffff" stroke-width="1" />`;
}

let blueBarsSvg = '';
for (let i = 0; i < 4; i++) {
  const x = 292 + i * 16;
  blueBarsSvg += `<rect x="${x}" y="72" width="12" height="46" rx="3" fill="#2563eb" stroke="#ffffff" stroke-width="1" />`;
}

svg.innerHTML = `
  <defs>
    <marker id="arrow-s6" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#f59e0b"/>
    </marker>
  </defs>

  <rect x="10" y="16" width="360" height="145" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2" />
  <text x="190" y="36" fill="#1e293b" font-family="system-ui, sans-serif" font-size="13" font-weight="700" text-anchor="middle">10 dezenas da troca + 4 dezenas originais</text>

  <!-- Placa 100 que sobrou -->
  <rect x="22" y="67" width="54" height="54" rx="10" fill="#1e40af" />
  <rect x="22" y="64" width="54" height="54" rx="10" fill="#2563eb" stroke="#ffffff" stroke-width="2" />
  <text x="49" y="91" fill="#ffffff" font-family="system-ui, sans-serif" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="central">100</text>

  <!-- Seta de transformação -->
  <path d="M 82 91 L 106 91" fill="none" stroke="#f59e0b" stroke-width="3" marker-end="url(#arrow-s6)" />

  <!-- 10 barras douradas -->
  <rect x="108" y="62" width="150" height="66" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.5" />
  ${goldBarsSvg}
  <text x="183" y="144" fill="#b45309" font-family="system-ui, sans-serif" font-size="12" font-weight="700" text-anchor="middle">10 notas de 10</text>

  <!-- Sinal de mais -->
  <text x="272" y="95" fill="#0f172a" font-family="system-ui, sans-serif" font-size="20" font-weight="700" text-anchor="middle" dominant-baseline="central">+</text>

  <!-- 4 barras originais -->
  <rect x="286" y="62" width="72" height="66" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5" />
  ${blueBarsSvg}
  <text x="322" y="144" fill="#1e40af" font-family="system-ui, sans-serif" font-size="12" font-weight="700" text-anchor="middle">4 notas de 10</text>
`;
containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: '5 notas de 10, somando apenas a placa (1) com as notas existentes (4).' },
  { id: 'opt-2', text: '10 notas de 10, contando apenas a centena que foi desmanchada.' },
  { id: 'opt-3', text: '14 notas de 10, reunindo as 10 novas dezenas com as 4 que já existiam.' },
  { id: 'opt-4', text: '40 notas de 10, multiplicando o 4 original por 10.' }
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
    title: 'Raciocínio perfeito',
    message: 'A placa que sobrou virou 10 notas de dez. Juntando com as 4 notas que já faziam parte do número 740, ficamos com 14 notas de 10 para dividir entre as 3 pessoas.'
  };
}

if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Lembre-se do valor da centena',
    message: 'A placa que sobrou vale 100 reais, ou seja, ela se desmancha em 10 notas de dez, e não em apenas 1 nota.'
  };
}

if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Não se esqueça das notas que já existiam',
    message: 'A troca gerou 10 notas de dezena, mas o número 740 já tinha 4 notas de dez esperando na sua própria casa.'
  };
}

return {
  isCorrect: false,
  title: 'Pense no total de dezenas',
  message: 'Quantas dezenas saem de uma centena inteira? Some esse resultado com as 4 dezenas que já tínhamos no início.'
};
}
    }
  ]
};
