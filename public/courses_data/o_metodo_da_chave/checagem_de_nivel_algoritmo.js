/**
 * Módulo de Lição Interativa: Checagem de Nível: O Sentido de Cada Número na Chave
 * Curso: o-metodo-da-chave
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "o-metodo-da-chave",
  lessonId: "checagem-de-nivel-algoritmo",
  title: "Checagem de Nível: O Sentido de Cada Número na Chave",
  description: "Comprove seu domínio completo sobre a divisão resolvendo etapas reais e revelando o significado concreto de cada registro feito na chave.",
  steps: [
    {
      stepId: "step-1-partilha-das-centenas",
      stepType: "svg_interactive",
      title: "Repartindo as maiores fatias",
      pedagogicalIntent: "Reconhecer de forma prática que o primeiro algarismo colocado no quociente representa a entrega inicial das peças de maior valor para cada grupo.",
      hook: "Temos 7 notas de 100 reais para dividir igualmente entre 3 equipes. Quanto cada uma recebe nesta primeira rodada?",
      instruction: "Arraste as notas de 100 reais para as caixas das 3 equipes de modo que todas fiquem com a mesma quantidade máxima possível.",
      fillBlankTarget: "",
      initialState: {"caixaA":0,"caixaB":0,"caixaC":0,"sobraBancada":7,"noteLocations":["bench","bench","bench","bench","bench","bench","bench"],"selectedNote":null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';
containerEl.appendChild(svg);

if (!Array.isArray(state.noteLocations) || state.noteLocations.length !== 7) {
  state.noteLocations = ['bench', 'bench', 'bench', 'bench', 'bench', 'bench', 'bench'];
}

function syncCounts() {
  const locs = state.noteLocations;
  state.caixaA = locs.filter(l => l === 'A').length;
  state.caixaB = locs.filter(l => l === 'B').length;
  state.caixaC = locs.filter(l => l === 'C').length;
  state.sobraBancada = locs.filter(l => l === 'bench').length;
}
syncCounts();

const benchPositions = [
  { x: 12, y: 36 },
  { x: 64, y: 36 },
  { x: 116, y: 36 },
  { x: 168, y: 36 },
  { x: 220, y: 36 },
  { x: 272, y: 36 },
  { x: 324, y: 36 }
];

const boxDefs = [
  { id: 'A', label: 'Equipe A', x: 12, y: 125, w: 110, h: 120 },
  { id: 'B', label: 'Equipe B', x: 135, y: 125, w: 110, h: 120 },
  { id: 'C', label: 'Equipe C', x: 258, y: 125, w: 110, h: 120 }
];

function getNoteTargetXY(idx, loc, orderInBox) {
  if (loc === 'bench') {
    return benchPositions[idx];
  }
  const box = boxDefs.find(b => b.id === loc);
  const col = orderInBox % 2;
  const row = Math.floor(orderInBox / 2);
  return {
    x: box.x + 8 + col * 48,
    y: box.y + 34 + row * 28
  };
}

let draggingIdx = null;
let dragOffset = { x: 0, y: 0 };
let dragPos = { x: 0, y: 0 };
let hasMoved = false;

function rebuildSVG() {
  while (svg.firstChild) svg.removeChild(svg.firstChild);

  // Bancada superior
  const benchBg = document.createElementNS(svgNS, 'rect');
  benchBg.setAttribute('x', '6');
  benchBg.setAttribute('y', '8');
  benchBg.setAttribute('width', '368');
  benchBg.setAttribute('height', '76');
  benchBg.setAttribute('rx', '12');
  benchBg.setAttribute('fill', '#f8fafc');
  benchBg.setAttribute('stroke', '#cbd5e1');
  benchBg.setAttribute('stroke-width', '2');
  benchBg.setAttribute('stroke-dasharray', '5,5');
  svg.appendChild(benchBg);

  const benchTitle = document.createElementNS(svgNS, 'text');
  benchTitle.setAttribute('x', '190');
  benchTitle.setAttribute('y', '22');
  benchTitle.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  benchTitle.setAttribute('font-size', '13');
  benchTitle.setAttribute('font-weight', '700');
  benchTitle.setAttribute('fill', '#475569');
  benchTitle.setAttribute('text-anchor', 'middle');
  benchTitle.textContent = 'Mesa: ' + state.sobraBancada + (state.sobraBancada === 1 ? ' nota restante' : ' notas restantes');
  svg.appendChild(benchTitle);

  benchBg.addEventListener('pointerdown', (e) => {
    if (state.selectedNote !== null) {
      state.noteLocations[state.selectedNote] = 'bench';
      state.selectedNote = null;
      syncCounts();
      helpers.playSound('release');
      onInteract(Object.assign({}, state));
      rebuildSVG();
    }
  });

  // Caixas das equipes
  boxDefs.forEach(box => {
    const gBox = document.createElementNS(svgNS, 'g');
    gBox.style.cursor = 'pointer';

    const shadow = document.createElementNS(svgNS, 'rect');
    shadow.setAttribute('x', box.x);
    shadow.setAttribute('y', box.y + 4);
    shadow.setAttribute('width', box.w);
    shadow.setAttribute('height', box.h);
    shadow.setAttribute('rx', '12');
    shadow.setAttribute('fill', '#cbd5e1');
    gBox.appendChild(shadow);

    const rect = document.createElementNS(svgNS, 'rect');
    rect.setAttribute('x', box.x);
    rect.setAttribute('y', box.y);
    rect.setAttribute('width', box.w);
    rect.setAttribute('height', box.h);
    rect.setAttribute('rx', '12');
    rect.setAttribute('fill', '#f8fafc');
    rect.setAttribute('stroke', state.selectedNote !== null ? '#2563eb' : '#94a3b8');
    rect.setAttribute('stroke-width', state.selectedNote !== null ? '2.5' : '2');
    gBox.appendChild(rect);

    const header = document.createElementNS(svgNS, 'rect');
    header.setAttribute('x', box.x);
    header.setAttribute('y', box.y);
    header.setAttribute('width', box.w);
    header.setAttribute('height', '26');
    header.setAttribute('rx', '12');
    header.setAttribute('fill', '#e2e8f0');
    gBox.appendChild(header);

    const label = document.createElementNS(svgNS, 'text');
    label.setAttribute('x', box.x + box.w / 2);
    label.setAttribute('y', box.y + 14);
    label.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    label.setAttribute('font-size', '13');
    label.setAttribute('font-weight', '700');
    label.setAttribute('fill', '#1e293b');
    label.setAttribute('text-anchor', 'middle');
    label.setAttribute('dominant-baseline', 'central');
    label.textContent = box.label;
    gBox.appendChild(label);

    const countVal = box.id === 'A' ? state.caixaA : (box.id === 'B' ? state.caixaB : state.caixaC);
    const footer = document.createElementNS(svgNS, 'text');
    footer.setAttribute('x', box.x + box.w / 2);
    footer.setAttribute('y', box.y + box.h - 12);
    footer.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    footer.setAttribute('font-size', '13');
    footer.setAttribute('font-weight', '700');
    footer.setAttribute('fill', '#2563eb');
    footer.setAttribute('text-anchor', 'middle');
    footer.textContent = countVal * 100 + ' reais';
    gBox.appendChild(footer);

    gBox.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      if (state.selectedNote !== null) {
        state.noteLocations[state.selectedNote] = box.id;
        state.selectedNote = null;
        syncCounts();
        helpers.playSound('snap');
        onInteract(Object.assign({}, state));
        rebuildSVG();
      }
    });

    svg.appendChild(gBox);
  });

  // Contadores de ordem dentro de cada caixa
  const boxOrders = { A: 0, B: 0, C: 0 };

  // Renderizar notas de 100
  for (let i = 0; i < 7; i++) {
    const loc = state.noteLocations[i];
    const order = loc !== 'bench' ? boxOrders[loc]++ : 0;
    const pos = (draggingIdx === i) ? dragPos : getNoteTargetXY(i, loc, order);
    const isSelected = state.selectedNote === i;

    const gNote = document.createElementNS(svgNS, 'g');
    gNote.setAttribute('class', 'interactive-piece');
    gNote.style.cursor = 'grab';
    gNote.style.touchAction = 'none';

    // Touch target generoso
    const touchArea = document.createElementNS(svgNS, 'rect');
    touchArea.setAttribute('x', pos.x - 4);
    touchArea.setAttribute('y', pos.y - 8);
    touchArea.setAttribute('width', '52');
    touchArea.setAttribute('height', '44');
    touchArea.setAttribute('fill', 'transparent');
    gNote.appendChild(touchArea);

    const noteShadow = document.createElementNS(svgNS, 'rect');
    noteShadow.setAttribute('x', pos.x);
    noteShadow.setAttribute('y', pos.y + 3);
    noteShadow.setAttribute('width', '44');
    noteShadow.setAttribute('height', '26');
    noteShadow.setAttribute('rx', '5');
    noteShadow.setAttribute('fill', '#0f172a');
    noteShadow.setAttribute('opacity', '0.18');
    gNote.appendChild(noteShadow);

    const noteRect = document.createElementNS(svgNS, 'rect');
    noteRect.setAttribute('x', pos.x);
    noteRect.setAttribute('y', pos.y);
    noteRect.setAttribute('width', '44');
    noteRect.setAttribute('height', '26');
    noteRect.setAttribute('rx', '5');
    noteRect.setAttribute('fill', isSelected ? '#bfdbfe' : '#dcfce7');
    noteRect.setAttribute('stroke', isSelected ? '#2563eb' : '#166534');
    noteRect.setAttribute('stroke-width', isSelected ? '2.5' : '2');
    gNote.appendChild(noteRect);

    const noteText = document.createElementNS(svgNS, 'text');
    noteText.setAttribute('x', pos.x + 22);
    noteText.setAttribute('y', pos.y + 13);
    noteText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    noteText.setAttribute('font-size', '14');
    noteText.setAttribute('font-weight', '700');
    noteText.setAttribute('fill', isSelected ? '#1e40af' : '#166534');
    noteText.setAttribute('text-anchor', 'middle');
    noteText.setAttribute('dominant-baseline', 'central');
    noteText.textContent = '100';
    gNote.appendChild(noteText);

    gNote.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      gNote.setPointerCapture(e.pointerId);
      const pt = svg.createSVGPoint();
      pt.x = e.clientX;
      pt.y = e.clientY;
      const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
      draggingIdx = i;
      hasMoved = false;
      dragOffset.x = svgP.x - pos.x;
      dragOffset.y = svgP.y - pos.y;
      dragPos = { x: pos.x, y: pos.y };
      helpers.playSound('grab');
    });

    gNote.addEventListener('pointermove', (e) => {
      if (draggingIdx !== i) return;
      const pt = svg.createSVGPoint();
      pt.x = e.clientX;
      pt.y = e.clientY;
      const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
      const nx = Math.max(4, Math.min(332, svgP.x - dragOffset.x));
      const ny = Math.max(4, Math.min(228, svgP.y - dragOffset.y));
      if (Math.hypot(nx - dragPos.x, ny - dragPos.y) > 4) {
        hasMoved = true;
      }
      dragPos = { x: nx, y: ny };
      noteShadow.setAttribute('x', nx);
      noteShadow.setAttribute('y', ny + 3);
      noteRect.setAttribute('x', nx);
      noteRect.setAttribute('y', ny);
      noteText.setAttribute('x', nx + 22);
      noteText.setAttribute('y', ny + 13);
    });

    function finishNoteDrag(e) {
      if (draggingIdx !== i) return;
      try { gNote.releasePointerCapture(e.pointerId); } catch (err) {}
      const center = { x: dragPos.x + 22, y: dragPos.y + 13 };
      draggingIdx = null;

      if (!hasMoved) {
        // Tap-to-move ou seleção
        if (state.noteLocations[i] !== 'bench' && state.selectedNote === null) {
          state.noteLocations[i] = 'bench';
          syncCounts();
          helpers.playSound('release');
          onInteract(Object.assign({}, state));
          rebuildSVG();
          return;
        }
        state.selectedNote = (state.selectedNote === i) ? null : i;
        helpers.playSound('click');
        onInteract(Object.assign({}, state));
        rebuildSVG();
        return;
      }

      // Verificar drop em alguma caixa
      let targetLoc = 'bench';
      for (const box of boxDefs) {
        if (center.x >= box.x && center.x <= box.x + box.w && center.y >= box.y - 10 && center.y <= box.y + box.h + 10) {
          targetLoc = box.id;
          break;
        }
      }
      state.noteLocations[i] = targetLoc;
      state.selectedNote = null;
      syncCounts();
      helpers.playSound(targetLoc === 'bench' ? 'release' : 'snap');
      onInteract(Object.assign({}, state));
      rebuildSVG();
    }

    gNote.addEventListener('pointerup', finishNoteDrag);
    gNote.addEventListener('pointercancel', finishNoteDrag);

    svg.appendChild(gNote);
  }
}

rebuildSVG();
},
      validate: function(state) {
const a = state.caixaA || 0;
const b = state.caixaB || 0;
const c = state.caixaC || 0;
const sobra = state.sobraBancada !== undefined ? state.sobraBancada : 7;

if (a === 2 && b === 2 && c === 2 && sobra === 1) {
  return {
    isCorrect: true,
    title: 'Partilha justa realizada',
    message: 'Cada equipe recebeu exatamente 2 centenas inteiras. A cédula que sobrou na mesa não pode ser rasgada, o que exige a próxima jogada inteligente da conta.'
  };
}

if (a !== b || b !== c) {
  return {
    isCorrect: false,
    title: 'Equilíbrio entre os grupos',
    message: 'Na divisão justa, todas as equipes precisam terminar a rodada com exatamente a mesma quantia. Se uma receber mais centenas, as outras conseguiriam receber o mesmo?'
  };
}

if (a === 1 && b === 1 && c === 1 && sobra === 4) {
  return {
    isCorrect: false,
    title: 'Distribuição máxima',
    message: 'Ainda restam cédulas suficientes na mesa para entregar mais uma rodada completa de 100 reais para cada um. Tente distribuir o máximo possível antes de encerrar.'
  };
}

return {
  isCorrect: false,
  title: 'Distribua igualmente',
  message: 'Certifique-se de que cada uma das 3 equipes receba o mesmo número de notas e que a sobra na mesa seja menor do que o número de equipes.'
};
}
    },
    {
      stepId: "step-2-o-sentido-da-subtracao",
      stepType: "hotspot_click",
      title: "O que a conta de menos conta",
      pedagogicalIntent: "Compreender que o número subtraído na chave não é um truque, mas o total exato de itens que acabou de sair das mãos de quem distribui.",
      hook: "Na etapa anterior, você entregou 2 notas para cada uma das 3 equipes e viu uma sobra na mesa. Onde essa entrega fica registrada?",
      instruction: "Toque no número dentro da estrutura da chave que representa o total de notas que saiu da sua mão durante a entrega.",
      fillBlankTarget: "",
      initialState: {"selectedHotspot":null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
containerEl.appendChild(svg);

// Estrutura visual da chave de divisão
const chaveVert = document.createElementNS(svgNS, 'line');
chaveVert.setAttribute('x1', '205');
chaveVert.setAttribute('y1', '35');
chaveVert.setAttribute('x2', '205');
chaveVert.setAttribute('y2', '105');
chaveVert.setAttribute('stroke', '#1e293b');
chaveVert.setAttribute('stroke-width', '3.5');
chaveVert.setAttribute('stroke-linecap', 'round');
svg.appendChild(chaveVert);

const chaveHoriz = document.createElementNS(svgNS, 'line');
chaveHoriz.setAttribute('x1', '205');
chaveHoriz.setAttribute('y1', '105');
chaveHoriz.setAttribute('x2', '290');
chaveHoriz.setAttribute('y2', '105');
chaveHoriz.setAttribute('stroke', '#1e293b');
chaveHoriz.setAttribute('stroke-width', '3.5');
chaveHoriz.setAttribute('stroke-linecap', 'round');
svg.appendChild(chaveHoriz);

// Sinal de menos e barra da subtração
const minusSign = document.createElementNS(svgNS, 'text');
minusSign.setAttribute('x', '105');
minusSign.setAttribute('y', '142');
minusSign.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
minusSign.setAttribute('font-size', '26');
minusSign.setAttribute('font-weight', '700');
minusSign.setAttribute('fill', '#64748b');
minusSign.setAttribute('text-anchor', 'middle');
minusSign.setAttribute('dominant-baseline', 'central');
minusSign.textContent = '−';
svg.appendChild(minusSign);

const subLine = document.createElementNS(svgNS, 'line');
subLine.setAttribute('x1', '115');
subLine.setAttribute('y1', '178');
subLine.setAttribute('x2', '185');
subLine.setAttribute('y2', '178');
subLine.setAttribute('stroke', '#1e293b');
subLine.setAttribute('stroke-width', '3');
subLine.setAttribute('stroke-linecap', 'round');
svg.appendChild(subLine);

// Resto 1 fixo na base
const restoText = document.createElementNS(svgNS, 'text');
restoText.setAttribute('x', '150');
restoText.setAttribute('y', '215');
restoText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
restoText.setAttribute('font-size', '26');
restoText.setAttribute('font-weight', '700');
restoText.setAttribute('fill', '#64748b');
restoText.setAttribute('text-anchor', 'middle');
restoText.setAttribute('dominant-baseline', 'central');
restoText.textContent = '1';
svg.appendChild(restoText);

const hotspots = [
  { id: 'spot-numero-7', label: '7', cx: 150, cy: 70 },
  { id: 'spot-numero-3', label: '3', cx: 248, cy: 70 },
  { id: 'spot-numero-2', label: '2', cx: 248, cy: 142 },
  { id: 'spot-numero-6', label: '6', cx: 150, cy: 142 }
];

const groups = [];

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
  halo.setAttribute('r', '24');
  halo.setAttribute('fill', '#2563eb');
  halo.setAttribute('opacity', state.selectedHotspot === spot.id ? '0.22' : '0.12');
  g.appendChild(halo);

  const visual = document.createElementNS(svgNS, 'circle');
  visual.setAttribute('class', 'hotspot-visual');
  visual.setAttribute('cx', spot.cx);
  visual.setAttribute('cy', spot.cy);
  visual.setAttribute('r', '18');
  const isSel = state.selectedHotspot === spot.id;
  visual.setAttribute('fill', isSel ? '#2563eb' : '#f8fafc');
  visual.setAttribute('stroke', isSel ? '#ffffff' : '#475569');
  visual.setAttribute('stroke-width', '2.5');
  g.appendChild(visual);

  const txt = document.createElementNS(svgNS, 'text');
  txt.setAttribute('x', spot.cx);
  txt.setAttribute('y', spot.cy);
  txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  txt.setAttribute('font-size', '22');
  txt.setAttribute('font-weight', '700');
  txt.setAttribute('fill', isSel ? '#ffffff' : '#0f172a');
  txt.setAttribute('text-anchor', 'middle');
  txt.setAttribute('dominant-baseline', 'central');
  txt.textContent = spot.label;
  g.appendChild(txt);

  g.addEventListener('click', () => {
    state.selectedHotspot = spot.id;
    helpers.playSound('click');
    onInteract(Object.assign({}, state));
    groups.forEach(item => {
      const active = item.id === state.selectedHotspot;
      item.g.classList.toggle('selected', active);
      item.visual.setAttribute('fill', active ? '#2563eb' : '#f8fafc');
      item.visual.setAttribute('stroke', active ? '#ffffff' : '#475569');
      item.halo.setAttribute('opacity', active ? '0.22' : '0.12');
      item.txt.setAttribute('fill', active ? '#ffffff' : '#0f172a');
    });
  });

  groups.push({ id: spot.id, g, visual, halo, txt });
  svg.appendChild(g);
});
},
      validate: function(state) {
if (!state || !state.selectedHotspot) {
  return {
    isCorrect: false,
    title: 'Selecione um número',
    message: 'Toque em um dos números destacados na chave para verificar seu raciocínio.'
  };
}

if (state.selectedHotspot === 'spot-numero-6') {
  return {
    isCorrect: true,
    title: 'Registro preciso da saída',
    message: 'O 6 registra exatamente as 6 notas entregues (3 equipes vezes 2 notas cada). Subtraímos 6 de 7 justamente para calcular que ainda restou 1 nota na mesa.'
  };
}

if (state.selectedHotspot === 'spot-numero-2') {
  return {
    isCorrect: false,
    title: 'Parte de cada um',
    message: 'O número 2 indica quanto cada equipe individualmente recebeu, e não o total de notas que saíram da sua mão somando todas as equipes.'
  };
}

if (state.selectedHotspot === 'spot-numero-7') {
  return {
    isCorrect: false,
    title: 'Total inicial',
    message: 'O número 7 mostra a quantia que você tinha antes de começar a partilha, e não a quantia que foi entregue nesta rodada.'
  };
}

return {
  isCorrect: false,
  title: 'Pense no total entregue',
  message: 'Procure o número que resulta da multiplicação entre as equipes atendidas e o que cada uma ganhou.'
};
}
    },
    {
      stepId: "step-3-desmanchando-a-centena",
      stepType: "before_after_slider",
      title: "Trocando na casa vizinha",
      pedagogicalIntent: "Visualizar que descer o próximo algarismo na chave equivale fisicamente a trocar a sobra de maior valor por unidades menores e reuni-las com as peças já existentes.",
      hook: "Restou 1 nota de 100 reais e ainda temos 3 notas de 10 reais na carteira. O que acontece quando transformamos essa centena em dezenas?",
      instruction: "Deslize o comparador para ver a nota de 100 reais sendo trocada e integrada às 3 dezenas que aguardavam a vez.",
      fillBlankTarget: "",
      initialState: {"sliderPosition":0.5},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const compContainer = document.createElement('div');
compContainer.className = 'comparison-container';
compContainer.style.position = 'relative';
compContainer.style.width = '100%';
compContainer.style.maxWidth = '420px';
compContainer.style.margin = '0 auto';
compContainer.style.borderRadius = '16px';
compContainer.style.overflow = 'hidden';
compContainer.style.border = '2px solid #cbd5e1';
compContainer.style.touchAction = 'none';
compContainer.style.userSelect = 'none';
containerEl.appendChild(compContainer);

// Camada DEPOIS (base: 13 dezenas agrupadas)
const afterLayer = document.createElement('div');
afterLayer.style.width = '100%';
afterLayer.style.display = 'block';
let tenNotesHtml = '';
for (let i = 0; i < 13; i++) {
  const col = i % 5;
  const row = Math.floor(i / 5);
  const x = 35 + col * 64;
  const y = 62 + row * 48;
  const isFromHundred = i < 10;
  const fillCol = isFromHundred ? '#dbeafe' : '#fef3c7';
  const strokeCol = isFromHundred ? '#2563eb' : '#d97706';
  const textCol = isFromHundred ? '#1e40af' : '#b45309';
  tenNotesHtml += `<g><rect x="${x}" y="${y + 3}" width="52" height="32" rx="6" fill="#0f172a" opacity="0.12"/><rect x="${x}" y="${y}" width="52" height="32" rx="6" fill="${fillCol}" stroke="${strokeCol}" stroke-width="2"/><text x="${x + 26}" y="${y + 16}" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="${textCol}" text-anchor="middle" dominant-baseline="central">10</text></g>`;
}
afterLayer.innerHTML = `<svg viewBox="0 0 380 240" style="width:100%;height:auto;display:block;background:#eff6ff;">
  <text x="190" y="30" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#1e40af" text-anchor="middle">DEPOIS: 13 notas de 10 reais juntas</text>
  ${tenNotesHtml}
  <text x="190" y="218" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#1e3a8a" text-anchor="middle">10 dezenas da troca + 3 dezenas = 13 dezenas</text>
</svg>`;
compContainer.appendChild(afterLayer);

// Camada ANTES (sobreposta com clip-path: 1 centena + 3 dezenas)
const beforeLayer = document.createElement('div');
beforeLayer.style.position = 'absolute';
beforeLayer.style.top = '0';
beforeLayer.style.left = '0';
beforeLayer.style.width = '100%';
beforeLayer.style.height = '100%';
beforeLayer.innerHTML = `<svg viewBox="0 0 380 240" style="width:100%;height:auto;display:block;background:#f1f5f9;">
  <text x="190" y="30" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#334155" text-anchor="middle">ANTES: 1 centena sobrando e 3 dezenas</text>
  <rect x="36" y="79" width="130" height="78" rx="10" fill="#0f172a" opacity="0.15"/>
  <rect x="36" y="75" width="130" height="78" rx="10" fill="#dcfce7" stroke="#166534" stroke-width="2.5"/>
  <text x="101" y="114" font-family="system-ui, sans-serif" font-size="28" font-weight="700" fill="#166534" text-anchor="middle" dominant-baseline="central">100</text>
  <rect x="210" y="62" width="134" height="110" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,4"/>
  <g>
    <rect x="226" y="74" width="46" height="28" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <text x="249" y="88" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#b45309" text-anchor="middle" dominant-baseline="central">10</text>
    <rect x="282" y="74" width="46" height="28" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <text x="305" y="88" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#b45309" text-anchor="middle" dominant-baseline="central">10</text>
    <rect x="254" y="114" width="46" height="28" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <text x="277" y="128" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#b45309" text-anchor="middle" dominant-baseline="central">10</text>
  </g>
  <text x="190" y="218" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#475569" text-anchor="middle">1 nota de 100 isolada + 3 notas de 10</text>
</svg>`;
compContainer.appendChild(beforeLayer);

// Barra divisória e alça tátil
const divider = document.createElement('div');
divider.className = 'comparison-divider';
divider.style.position = 'absolute';
divider.style.top = '0';
divider.style.bottom = '0';
divider.style.width = '4px';
divider.style.background = '#2563eb';
divider.style.transform = 'translateX(-50%)';
divider.style.pointerEvents = 'none';
compContainer.appendChild(divider);

const handle = document.createElement('div');
handle.className = 'comparison-handle';
handle.style.position = 'absolute';
handle.style.top = '50%';
handle.style.width = '48px';
handle.style.height = '48px';
handle.style.borderRadius = '50%';
handle.style.background = '#2563eb';
handle.style.border = '3px solid #ffffff';
handle.style.boxShadow = '0 4px 12px rgba(15, 23, 42, 0.3)';
handle.style.transform = 'translate(-50%, -50%)';
handle.style.display = 'flex';
handle.style.alignItems = 'center';
handle.style.justifyContent = 'center';
handle.style.color = '#ffffff';
handle.style.fontWeight = '700';
handle.style.fontSize = '18px';
handle.style.cursor = 'ew-resize';
handle.textContent = '↔';
compContainer.appendChild(handle);

let pos = typeof state.sliderPosition === 'number' ? state.sliderPosition : 0.5;
if (pos > 1) pos = pos / 100;

function updateSliderUI(val) {
  const pct = Math.max(0, Math.min(1, val)) * 100;
  beforeLayer.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
  divider.style.left = pct + '%';
  handle.style.left = pct + '%';
}

updateSliderUI(pos);

let isDragging = false;
let lastTickPct = Math.round(pos * 10);

compContainer.addEventListener('pointerdown', (e) => {
  isDragging = true;
  compContainer.setPointerCapture(e.pointerId);
  helpers.playSound('grab');
  moveAt(e.clientX);
});

compContainer.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  moveAt(e.clientX);
});

compContainer.addEventListener('pointerup', (e) => {
  if (!isDragging) return;
  isDragging = false;
  compContainer.releasePointerCapture(e.pointerId);
  helpers.playSound('release');
});

function moveAt(clientX) {
  const rect = compContainer.getBoundingClientRect();
  let ratio = (clientX - rect.left) / rect.width;
  ratio = Math.max(0, Math.min(1, ratio));
  state.sliderPosition = Number(ratio.toFixed(2));
  updateSliderUI(state.sliderPosition);
  const currentDec = Math.round(state.sliderPosition * 10);
  if (currentDec !== lastTickPct) {
    lastTickPct = currentDec;
    helpers.playSound('tick');
  }
  onInteract(Object.assign({}, state));
}
},
      validate: function(state) {
const p = typeof state.sliderPosition === 'number' ? state.sliderPosition : 0.5;
const normP = p > 1 ? p / 100 : p;

if (normP >= 0.85 || normP <= 0.15) {
  return {
    isCorrect: true,
    title: 'Transformação revelada',
    message: 'A centena que sobrou virou 10 dezenas. Ao juntar com as 3 dezenas que já existiam, passamos a ter 13 dezenas para continuar a partilha. É por isso que o 3 desce ao lado do 1 na chave.'
  };
}

return {
  isCorrect: false,
  title: 'Explore a troca',
  message: 'Mova a alça completamente para um dos lados para observar a conversão das notas.'
};
}
    },
    {
      stepId: "step-4-o-zero-no-quociente",
      stepType: "multiple_choice",
      title: "Quando ninguém ganha peça inteira",
      pedagogicalIntent: "Desmistificar o surgimento do algarismo zero no quociente quando o montante da rodada não é suficiente para entregar ao menos uma unidade inteira para cada grupo.",
      hook: "Imagine que em uma nova conta precisamos dividir 14 moedas de 1 real entre 5 amigos, mas sobram apenas 4 moedas na mesa.",
      instruction: "Se temos 4 moedas inteiras para repartir entre 5 pessoas sem quebrá-las, o que devemos registrar na resposta desta rodada?",
      fillBlankTarget: "",
      initialState: {"selectedOption":null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.style.width = '100%';
svg.style.height = 'auto';
containerEl.appendChild(svg);

// Mesa redonda no estilo Editorial Flat
const tableShadow = document.createElementNS(svgNS, 'ellipse');
tableShadow.setAttribute('cx', '190');
tableShadow.setAttribute('cy', '118');
tableShadow.setAttribute('rx', '128');
tableShadow.setAttribute('ry', '88');
tableShadow.setAttribute('fill', '#0f172a');
tableShadow.setAttribute('opacity', '0.15');
svg.appendChild(tableShadow);

const tableBody = document.createElementNS(svgNS, 'ellipse');
tableBody.setAttribute('cx', '190');
tableBody.setAttribute('cy', '110');
tableBody.setAttribute('rx', '128');
tableBody.setAttribute('ry', '88');
tableBody.setAttribute('fill', '#1e293b');
tableBody.setAttribute('stroke', '#334155');
tableBody.setAttribute('stroke-width', '3');
svg.appendChild(tableBody);

// 5 pratos vazios ao redor
const plateCoords = [
  { cx: 190, cy: 46 },
  { cx: 278, cy: 84 },
  { cx: 248, cy: 162 },
  { cx: 132, cy: 162 },
  { cx: 102, cy: 84 }
];

plateCoords.forEach(p => {
  const outer = document.createElementNS(svgNS, 'circle');
  outer.setAttribute('cx', p.cx);
  outer.setAttribute('cy', p.cy);
  outer.setAttribute('r', '22');
  outer.setAttribute('fill', '#f8fafc');
  outer.setAttribute('stroke', '#cbd5e1');
  outer.setAttribute('stroke-width', '2.5');
  svg.appendChild(outer);

  const inner = document.createElementNS(svgNS, 'circle');
  inner.setAttribute('cx', p.cx);
  inner.setAttribute('cy', p.cy);
  inner.setAttribute('r', '14');
  inner.setAttribute('fill', '#f1f5f9');
  inner.setAttribute('stroke', '#cbd5e1');
  inner.setAttribute('stroke-width', '1.5');
  inner.setAttribute('stroke-dasharray', '3,3');
  svg.appendChild(inner);
});

// 4 moedas douradas no centro
const coinCoords = [
  { cx: 174, cy: 98 },
  { cx: 206, cy: 98 },
  { cx: 174, cy: 124 },
  { cx: 206, cy: 124 }
];

coinCoords.forEach(c => {
  const cShadow = document.createElementNS(svgNS, 'circle');
  cShadow.setAttribute('cx', c.cx);
  cShadow.setAttribute('cy', c.cy + 3);
  cShadow.setAttribute('r', '12');
  cShadow.setAttribute('fill', '#78350f');
  svg.appendChild(cShadow);

  const coin = document.createElementNS(svgNS, 'circle');
  coin.setAttribute('cx', c.cx);
  coin.setAttribute('cy', c.cy);
  coin.setAttribute('r', '12');
  coin.setAttribute('fill', '#f59e0b');
  coin.setAttribute('stroke', '#fef3c7');
  coin.setAttribute('stroke-width', '2');
  svg.appendChild(coin);

  const val = document.createElementNS(svgNS, 'text');
  val.setAttribute('x', c.cx);
  val.setAttribute('y', c.cy);
  val.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  val.setAttribute('font-size', '12');
  val.setAttribute('font-weight', '700');
  val.setAttribute('fill', '#ffffff');
  val.setAttribute('text-anchor', 'middle');
  val.setAttribute('dominant-baseline', 'central');
  val.textContent = '1';
  svg.appendChild(val);
});

const options = [
  { id: 'opt-1', text: 'Ignoramos a rodada e pulamos direto para o fim sem anotar nada' },
  { id: 'opt-2', text: 'Entregamos as 4 moedas para o primeiro amigo da fila' },
  { id: 'opt-3', text: 'Registramos zero no quociente, pois cada amigo recebe zero moedas inteiras' },
  { id: 'opt-4', text: 'Somamos 1 em cada prato para arredondar a conta' }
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
    title: 'Sentido exato do zero',
    message: 'O zero no quociente não é um enfeite. Ele afirma uma verdade matemática clara: nesta rodada, cada grupo recebeu exatamente zero unidades inteiras.'
  };
}

if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'A posição do número importa',
    message: 'Se não registrarmos o zero na casa correspondente, o valor de todo o número final mudará de ordem de grandeza, alterando o resultado real da partilha.'
  };
}

if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Regra de partilha igual',
    message: 'Na divisão por igual, ninguém pode receber mais do que os outros. Se não dá para todos ganharem uma moeda inteira, ninguém recebe moeda inteira nesta etapa.'
  };
}

return {
  isCorrect: false,
  title: 'Analise a igualdade',
  message: 'Pense no que cada pessoa de fato recebe quando o total de itens disponíveis é menor do que a quantidade de participantes.'
};
}
    },
    {
      stepId: "step-5-estimativa-com-divisor-duplo",
      stepType: "svg_interactive",
      title: "A bússola das estimativas",
      pedagogicalIntent: "Aplicar o princípio das estimativas por números redondos para descobrir com segurança quantas vezes um divisor de dois dígitos cabe no dividendo sem fazer tentativas cegas.",
      hook: "Temos 95 caixas para carregar em 23 viagens iguais de van. Quantas caixas podemos planejar para cada viagem?",
      instruction: "Ajuste o manípulo numérico para testar quantas vezes o número 23 cabe dentro de 95 sem ultrapassar o total disponível.",
      fillBlankTarget: "",
      initialState: {"estimativaSelecionada":1},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';
containerEl.appendChild(svg);

if (typeof state.estimativaSelecionada !== 'number') {
  state.estimativaSelecionada = 1;
}

// Barra de progresso superior (x: 24 a 344, largura total 320px para até 140 caixas)
const barX = 24;
const barY = 36;
const barW = 320;
const barH = 34;
const maxCapacity = 140;
const targetX = barX + (95 / maxCapacity) * barW;

const trackBg = document.createElementNS(svgNS, 'rect');
trackBg.setAttribute('x', barX);
trackBg.setAttribute('y', barY);
trackBg.setAttribute('width', barW);
trackBg.setAttribute('height', barH);
trackBg.setAttribute('rx', '8');
trackBg.setAttribute('fill', '#f1f5f9');
trackBg.setAttribute('stroke', '#cbd5e1');
trackBg.setAttribute('stroke-width', '2');
svg.appendChild(trackBg);

const fillBar = document.createElementNS(svgNS, 'rect');
fillBar.setAttribute('x', barX);
fillBar.setAttribute('y', barY);
fillBar.setAttribute('height', barH);
fillBar.setAttribute('rx', '8');
fillBar.setAttribute('fill', '#2563eb');
svg.appendChild(fillBar);

// Marca vertical de Alvo: 95
const targetLine = document.createElementNS(svgNS, 'line');
targetLine.setAttribute('x1', targetX);
targetLine.setAttribute('y1', barY - 8);
targetLine.setAttribute('x2', targetX);
targetLine.setAttribute('y2', barY + barH + 8);
targetLine.setAttribute('stroke', '#0f172a');
targetLine.setAttribute('stroke-width', '3');
targetLine.setAttribute('stroke-dasharray', '4,3');
svg.appendChild(targetLine);

const targetLabel = document.createElementNS(svgNS, 'text');
targetLabel.setAttribute('x', targetX);
targetLabel.setAttribute('y', barY - 16);
targetLabel.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
targetLabel.setAttribute('font-size', '14');
targetLabel.setAttribute('font-weight', '700');
targetLabel.setAttribute('fill', '#0f172a');
targetLabel.setAttribute('text-anchor', 'middle');
targetLabel.textContent = 'Alvo: 95';
svg.appendChild(targetLabel);

// Painel central de equação em tempo real
const panelShadow = document.createElementNS(svgNS, 'rect');
panelShadow.setAttribute('x', '45');
panelShadow.setAttribute('y', '99');
panelShadow.setAttribute('width', '290');
panelShadow.setAttribute('height', '64');
panelShadow.setAttribute('rx', '14');
panelShadow.setAttribute('fill', '#0f172a');
panelShadow.setAttribute('opacity', '0.12');
svg.appendChild(panelShadow);

const panelBg = document.createElementNS(svgNS, 'rect');
panelBg.setAttribute('x', '45');
panelBg.setAttribute('y', '95');
panelBg.setAttribute('width', '290');
panelBg.setAttribute('height', '64');
panelBg.setAttribute('rx', '14');
panelBg.setAttribute('fill', '#f8fafc');
panelBg.setAttribute('stroke', '#94a3b8');
panelBg.setAttribute('stroke-width', '2');
svg.appendChild(panelBg);

const eqText = document.createElementNS(svgNS, 'text');
eqText.setAttribute('x', '190');
eqText.setAttribute('y', '127');
eqText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
eqText.setAttribute('font-size', '26');
eqText.setAttribute('font-weight', '700');
eqText.setAttribute('fill', '#1e293b');
eqText.setAttribute('text-anchor', 'middle');
eqText.setAttribute('dominant-baseline', 'central');
svg.appendChild(eqText);

// Trilho graduado inferior (passos 1 a 6)
const sliderX1 = 45;
const sliderX2 = 335;
const sliderY = 212;
const stepDist = (sliderX2 - sliderX1) / 5;

const rail = document.createElementNS(svgNS, 'line');
rail.setAttribute('x1', sliderX1);
rail.setAttribute('y1', sliderY);
rail.setAttribute('x2', sliderX2);
rail.setAttribute('y2', sliderY);
rail.setAttribute('stroke', '#cbd5e1');
rail.setAttribute('stroke-width', '6');
rail.setAttribute('stroke-linecap', 'round');
svg.appendChild(rail);

for (let s = 1; s <= 6; s++) {
  const sx = sliderX1 + (s - 1) * stepDist;
  const tick = document.createElementNS(svgNS, 'circle');
  tick.setAttribute('cx', sx);
  tick.setAttribute('cy', sliderY);
  tick.setAttribute('r', '5');
  tick.setAttribute('fill', '#94a3b8');
  svg.appendChild(tick);

  const num = document.createElementNS(svgNS, 'text');
  num.setAttribute('x', sx);
  num.setAttribute('y', sliderY + 30);
  num.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  num.setAttribute('font-size', '16');
  num.setAttribute('font-weight', '700');
  num.setAttribute('fill', '#475569');
  num.setAttribute('text-anchor', 'middle');
  num.textContent = String(s);
  svg.appendChild(num);
}

// Manípulo interativo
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

const handleVisual = document.createElementNS(svgNS, 'circle');
handleVisual.setAttribute('r', '18');
handleVisual.setAttribute('fill', '#2563eb');
handleVisual.setAttribute('stroke', '#ffffff');
handleVisual.setAttribute('stroke-width', '2.5');
handleGroup.appendChild(handleVisual);

const handleLabel = document.createElementNS(svgNS, 'text');
handleLabel.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
handleLabel.setAttribute('font-size', '16');
handleLabel.setAttribute('font-weight', '700');
handleLabel.setAttribute('fill', '#ffffff');
handleLabel.setAttribute('text-anchor', 'middle');
handleLabel.setAttribute('dominant-baseline', 'central');
handleGroup.appendChild(handleLabel);

svg.appendChild(handleGroup);

function updateVisuals() {
  const est = state.estimativaSelecionada;
  const prod = est * 23;
  const w = Math.min(barW, (prod / maxCapacity) * barW);
  fillBar.setAttribute('width', w);
  eqText.textContent = est + ' × 23 = ' + prod;

  const hx = sliderX1 + (est - 1) * stepDist;
  handleTouch.setAttribute('cx', hx);
  handleTouch.setAttribute('cy', sliderY);
  handleHalo.setAttribute('cx', hx);
  handleHalo.setAttribute('cy', sliderY);
  handleVisual.setAttribute('cx', hx);
  handleVisual.setAttribute('cy', sliderY);
  handleLabel.setAttribute('x', hx);
  handleLabel.setAttribute('y', sliderY);
  handleLabel.textContent = String(est);
}

updateVisuals();

let dragging = false;

function handlePointer(clientX) {
  const pt = svg.createSVGPoint();
  pt.x = clientX;
  pt.y = 0;
  const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
  const rawStep = 1 + Math.round((svgP.x - sliderX1) / stepDist);
  const clamped = Math.max(1, Math.min(6, rawStep));
  if (clamped !== state.estimativaSelecionada) {
    state.estimativaSelecionada = clamped;
    helpers.playSound('tick');
    updateVisuals();
    onInteract(Object.assign({}, state));
  }
}

svg.addEventListener('pointerdown', (e) => {
  dragging = true;
  svg.setPointerCapture(e.pointerId);
  helpers.playSound('grab');
  handlePointer(e.clientX);
});

svg.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  handlePointer(e.clientX);
});

svg.addEventListener('pointerup', (e) => {
  if (!dragging) return;
  dragging = false;
  svg.releasePointerCapture(e.pointerId);
  helpers.playSound('release');
});
},
      validate: function(state) {
const est = state.estimativaSelecionada;

if (est === 4) {
  return {
    isCorrect: true,
    title: 'Estimativa certeira',
    message: 'Com 4 viagens de 23 caixas, transportamos 92 caixas. Restam apenas 3 caixas, o que confirma que 4 é a quantidade máxima possível, pois 5 viagens exigiriam 115 caixas.'
  };
}

if (est >= 5) {
  return {
    isCorrect: false,
    title: 'Passou do limite',
    message: 'Cinco grupos de 23 resultam em 115 caixas. Como só temos 95 caixas no total, essa quantidade estourou o que temos disponível.'
  };
}

if (est === 3) {
  return {
    isCorrect: false,
    title: 'Ainda cabe mais uma rodada',
    message: 'Três grupos de 23 usam apenas 69 caixas, deixando 26 sobrando na bancada. Como 26 é maior que 23, ainda dá para fazer mais uma rodada inteira.'
  };
}

return {
  isCorrect: false,
  title: 'Encontre o ponto ótimo',
  message: 'Procure a maior quantidade inteira que chegue o mais próximo possível de 95 sem ultrapassar esse valor.'
};
}
    },
    {
      stepId: "step-6-o-mapa-do-algoritmo",
      stepType: "drag_match",
      title: "O papel de cada elemento",
      pedagogicalIntent: "Consolidar a correspondência biunívoca entre os quatro termos da chave e seus papéis concretos no mundo real.",
      hook: "Cada número na chave conta uma parte da história da partilha. Você sabe quem é quem nessa narrativa?",
      instruction: "Arraste cada termo da divisão até o seu papel correspondente na situação concreta.",
      fillBlankTarget: "",
      initialState: {"matches":{},"poolItems":["Quociente","Número subtraído","Resto final"],"selectedItem":null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
if (!state.matches) state.matches = {};

const allCards = ['Quociente', 'Número subtraído', 'Resto final'];
const targets = [
  { id: 'O que cada grupo recebe', label: 'O que cada grupo recebe' },
  { id: 'O total que já saiu das mãos', label: 'O total que já saiu das mãos' },
  { id: 'O que sobrou sem poder repartir', label: 'O que sobrou sem poder repartir' }
];

const board = document.createElement('div');
board.className = 'match-board';
containerEl.appendChild(board);

function rebuildUI() {
  board.innerHTML = '';

  const usedCards = Object.values(state.matches);
  const availableCards = allCards.filter(c => !usedCards.includes(c));
  state.poolItems = availableCards;

  const pool = document.createElement('div');
  pool.className = 'match-pool';
  if (availableCards.length === 0) {
    const emptyMsg = document.createElement('span');
    emptyMsg.style.color = '#64748b';
    emptyMsg.style.fontSize = '14px';
    emptyMsg.textContent = 'Todos os termos foram posicionados. Toque em um termo abaixo se quiser reposicioná-lo.';
    pool.appendChild(emptyMsg);
  } else {
    availableCards.forEach(cardId => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'match-card' + (state.selectedItem === cardId ? ' selected' : '');
      btn.textContent = cardId;
      btn.addEventListener('click', () => {
        if (state.selectedItem === cardId) {
          state.selectedItem = null;
          helpers.playSound('release');
        } else {
          state.selectedItem = cardId;
          helpers.playSound('grab');
        }
        onInteract(Object.assign({}, state));
        rebuildUI();
      });
      pool.appendChild(btn);
    });
  }
  board.appendChild(pool);

  const slotsGrid = document.createElement('div');
  slotsGrid.className = 'match-slots-grid';

  targets.forEach(t => {
    const row = document.createElement('div');
    row.className = 'match-pair-row';

    const labelEl = document.createElement('div');
    labelEl.className = 'match-target-label';
    labelEl.textContent = t.label;
    row.appendChild(labelEl);

    const slotEl = document.createElement('div');
    slotEl.className = 'match-slot';

    // Encontrar qual card está emparelhado com esta descrição
    const matchedTerm = Object.keys(state.matches).find(k => state.matches[k] === t.id) || null;

    if (matchedTerm) {
      const placedBtn = document.createElement('button');
      placedBtn.type = 'button';
      placedBtn.className = 'match-card';
      placedBtn.textContent = matchedTerm;
      placedBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (state.selectedItem) {
          delete state.matches[matchedTerm];
          state.matches[state.selectedItem] = t.id;
          state.selectedItem = null;
          helpers.playSound('snap');
        } else {
          delete state.matches[matchedTerm];
          helpers.playSound('release');
        }
        onInteract(Object.assign({}, state));
        rebuildUI();
      });
      slotEl.appendChild(placedBtn);
    } else {
      slotEl.textContent = state.selectedItem ? 'Toque para encaixar aqui' : 'Espaço disponível';
      slotEl.style.color = state.selectedItem ? '#2563eb' : '#94a3b8';
      slotEl.style.fontSize = '14px';
      slotEl.style.fontWeight = '600';
      slotEl.style.cursor = state.selectedItem ? 'pointer' : 'default';
      slotEl.addEventListener('click', () => {
        if (state.selectedItem) {
          state.matches[state.selectedItem] = t.id;
          state.selectedItem = null;
          helpers.playSound('snap');
          onInteract(Object.assign({}, state));
          rebuildUI();
        }
      });
    }

    row.appendChild(slotEl);
    slotsGrid.appendChild(row);
  });

  board.appendChild(slotsGrid);
}

rebuildUI();
},
      validate: function(state) {
const m = (state && state.matches) ? state.matches : {};

if (Object.keys(m).length < 3) {
  return {
    isCorrect: false,
    title: 'Complete as conexões',
    message: 'Associe todos os três termos da chave às suas funções antes de verificar.'
  };
}

if (
  m['Quociente'] === 'O que cada grupo recebe' &&
  m['Número subtraído'] === 'O total que já saiu das mãos' &&
  m['Resto final'] === 'O que sobrou sem poder repartir'
) {
  return {
    isCorrect: true,
    title: 'Correspondência impecável',
    message: 'Você identificou perfeitamente o significado de cada registro. O quociente mostra o ganho individual, a subtração mede o que foi gasto no total e o resto guarda o que não pôde ser dividido igualmente.'
  };
}

if (
  m['Quociente'] === 'O total que já saiu das mãos' ||
  m['Número subtraído'] === 'O que cada grupo recebe'
) {
  return {
    isCorrect: false,
    title: 'Individual versus coletivo',
    message: 'Pense na diferença entre o que vai para a mão de um único amigo e o total de peças que você entregou somando todos os amigos juntos.'
  };
}

return {
  isCorrect: false,
  title: 'Revise as funções',
  message: 'Conecte cada termo matemático à pergunta prática que ele responde durante uma partilha real.'
};
}
    },
    {
      stepId: "step-7-a-sequencia-do-raciocinio",
      stepType: "drag_order",
      title: "O ciclo da partilha",
      pedagogicalIntent: "Organizar mentalmente a sequência lógica inevitável executada em cada rodada da divisão por chave.",
      hook: "Toda divisão longa é apenas a repetição organizada de quatro passos simples. Qual é a ordem natural desses passos?",
      instruction: "Ordene as ações de uma rodada da chave do início ao fim, arrastando os cartões para a sequência correta.",
      fillBlankTarget: "",
      initialState: {"order":["passo-multiplicar","passo-estimar","passo-descer","passo-subtrair"]},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const stepLabels = {
  'passo-estimar': 'Estimar quantas vezes o divisor cabe',
  'passo-multiplicar': 'Multiplicar para ver o total entregue',
  'passo-subtrair': 'Subtrair para conferir o que sobrou',
  'passo-descer': 'Descer o próximo algarismo para juntar com a sobra'
};

if (!Array.isArray(state.order) || state.order.length !== 4) {
  state.order = ['passo-multiplicar', 'passo-estimar', 'passo-descer', 'passo-subtrair'];
}

const listEl = document.createElement('div');
listEl.className = 'order-list';
containerEl.appendChild(listEl);

function rebuildList() {
  listEl.innerHTML = '';
  const currentOrder = state.order.slice();

  currentOrder.forEach((stepId, idx) => {
    const item = document.createElement('div');
    item.className = 'order-item';

    const left = document.createElement('div');
    left.className = 'order-item-left';

    const badge = document.createElement('span');
    badge.className = 'order-badge-idx';
    badge.textContent = String(idx + 1);
    left.appendChild(badge);

    const text = document.createElement('span');
    text.className = 'order-item-text';
    text.textContent = stepLabels[stepId] || stepId;
    left.appendChild(text);

    item.appendChild(left);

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
        const tmp = arr[idx - 1];
        arr[idx - 1] = arr[idx];
        arr[idx] = tmp;
        state.order = arr;
        helpers.playSound('tick');
        onInteract(Object.assign({}, state));
        rebuildList();
      }
    });
    controls.appendChild(btnUp);

    const btnDown = document.createElement('button');
    btnDown.type = 'button';
    btnDown.className = 'btn-order-move';
    btnDown.textContent = '▼';
    btnDown.disabled = idx === currentOrder.length - 1;
    btnDown.addEventListener('click', () => {
      if (idx < currentOrder.length - 1) {
        const arr = state.order.slice();
        const tmp = arr[idx + 1];
        arr[idx + 1] = arr[idx];
        arr[idx] = tmp;
        state.order = arr;
        helpers.playSound('tick');
        onInteract(Object.assign({}, state));
        rebuildList();
      }
    });
    controls.appendChild(btnDown);

    item.appendChild(controls);
    listEl.appendChild(item);
  });
}

rebuildList();
},
      validate: function(state) {
const ord = (state && Array.isArray(state.order)) ? state.order : [];
const expected = ['passo-estimar', 'passo-multiplicar', 'passo-subtrair', 'passo-descer'];

const isCorrect = ord.length === 4 && ord.every((val, idx) => val === expected[idx]);

if (isCorrect) {
  return {
    isCorrect: true,
    title: 'Ciclo lógico dominado',
    message: 'Primeiro calculamos quanto cabe, multiplicamos para registrar o que saiu, subtraímos para checar a sobra e reunimos com a ordem seguinte para recomeçar o ciclo.'
  };
}

const idxMult = ord.indexOf('passo-multiplicar');
const idxSub = ord.indexOf('passo-subtrair');
const idxDesc = ord.indexOf('passo-descer');

if (idxSub !== -1 && idxMult !== -1 && idxSub < idxMult) {
  return {
    isCorrect: false,
    title: 'Causa e efeito',
    message: 'Como podemos saber quanto subtrair do total se ainda não calculamos quantas peças foram entregues no conjunto de todas as equipes?'
  };
}

if (idxDesc !== -1 && idxSub !== -1 && idxDesc < idxSub) {
  return {
    isCorrect: false,
    title: 'Fechando a rodada',
    message: 'Antes de abrir a próxima casa e juntar novos valores, precisamos descobrir com clareza quanto restou da rodada atual.'
  };
}

return {
  isCorrect: false,
  title: 'Siga o fluxo da partilha',
  message: 'Pense no caminho que seus olhos e seu lápis fazem no papel desde a pergunta inicial até a preparação da próxima etapa.'
};
}
    },
    {
      stepId: "step-8-a-chave-como-diario-de-bordo",
      stepType: "conceptual_screen",
      title: "O diário de bordo da partilha",
      pedagogicalIntent: "Formalizar e celebrar a compreensão definitiva de que o algoritmo da chave é simplesmente o registro organizado de uma partilha consciente da realidade.",
      hook: "A chave da divisão não é um ritual misterioso de regras mágicas. Ela é apenas a memória organizada de quem sabe exatamente o que está repartindo.",
      instruction: "Compreenda como cada linha escrita no papel mantém o controle perfeito de qualquer partilha, do início ao fim.",
      fillBlankTarget: "",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
containerEl.appendChild(svg);

// Sombra da prancheta
const boardShadow = document.createElementNS(svgNS, 'rect');
boardShadow.setAttribute('x', '52');
boardShadow.setAttribute('y', '20');
boardShadow.setAttribute('width', '236');
boardShadow.setAttribute('height', '228');
boardShadow.setAttribute('rx', '20');
boardShadow.setAttribute('fill', '#0f172a');
boardShadow.setAttribute('opacity', '0.16');
svg.appendChild(boardShadow);

// Corpo da prancheta de madeira
const boardBody = document.createElementNS(svgNS, 'rect');
boardBody.setAttribute('x', '52');
boardBody.setAttribute('y', '12');
boardBody.setAttribute('width', '236');
boardBody.setAttribute('height', '228');
boardBody.setAttribute('rx', '20');
boardBody.setAttribute('fill', '#b45309');
boardBody.setAttribute('stroke', '#78350f');
boardBody.setAttribute('stroke-width', '2.5');
svg.appendChild(boardBody);

// Folha de papel clara
const paper = document.createElementNS(svgNS, 'rect');
paper.setAttribute('x', '66');
paper.setAttribute('y', '30');
paper.setAttribute('width', '208');
paper.setAttribute('height', '196');
paper.setAttribute('rx', '12');
paper.setAttribute('fill', '#ffffff');
paper.setAttribute('stroke', '#cbd5e1');
paper.setAttribute('stroke-width', '2');
svg.appendChild(paper);

// Clipe metálico superior da prancheta
const clipBase = document.createElementNS(svgNS, 'rect');
clipBase.setAttribute('x', '132');
clipBase.setAttribute('y', '6');
clipBase.setAttribute('width', '76');
clipBase.setAttribute('height', '20');
clipBase.setAttribute('rx', '6');
clipBase.setAttribute('fill', '#475569');
svg.appendChild(clipBase);

const clipHighlight = document.createElementNS(svgNS, 'rect');
clipHighlight.setAttribute('x', '136');
clipHighlight.setAttribute('y', '8');
clipHighlight.setAttribute('width', '68');
clipHighlight.setAttribute('height', '12');
clipHighlight.setAttribute('rx', '4');
clipHighlight.setAttribute('fill', '#94a3b8');
svg.appendChild(clipHighlight);

// Desenho da chave no papel
const chavePath = document.createElementNS(svgNS, 'path');
chavePath.setAttribute('d', 'M 172 52 L 172 92 L 242 92');
chavePath.setAttribute('fill', 'none');
chavePath.setAttribute('stroke', '#1e293b');
chavePath.setAttribute('stroke-width', '3');
chavePath.setAttribute('stroke-linecap', 'round');
svg.appendChild(chavePath);

const subLine = document.createElementNS(svgNS, 'line');
subLine.setAttribute('x1', '98');
subLine.setAttribute('y1', '134');
subLine.setAttribute('x2', '156');
subLine.setAttribute('y2', '134');
subLine.setAttribute('stroke', '#1e293b');
subLine.setAttribute('stroke-width', '2.5');
svg.appendChild(subLine);

// Números e etiquetas coloridas
const items = [
  { num: '73', x: 132, y: 74, badgeX: 84, badgeY: 46, label: 'Total', color: '#1e293b' },
  { num: '3', x: 206, y: 74, badgeX: 244, badgeY: 46, label: 'Grupos', color: '#2563eb' },
  { num: '−6', x: 124, y: 114, badgeX: 84, badgeY: 162, label: 'Saída', color: '#d97706' },
  { num: '24', x: 206, y: 116, badgeX: 224, badgeY: 162, label: 'Quota', color: '#10b981' },
  { num: '1', x: 132, y: 156, badgeX: 152, badgeY: 196, label: 'Resto', color: '#64748b' }
];

items.forEach(it => {
  const t = document.createElementNS(svgNS, 'text');
  t.setAttribute('x', it.x);
  t.setAttribute('y', it.y);
  t.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  t.setAttribute('font-size', '22');
  t.setAttribute('font-weight', '700');
  t.setAttribute('fill', it.color);
  t.setAttribute('text-anchor', 'middle');
  t.setAttribute('dominant-baseline', 'central');
  t.textContent = it.num;
  svg.appendChild(t);

  const pill = document.createElementNS(svgNS, 'rect');
  pill.setAttribute('x', it.badgeX);
  pill.setAttribute('y', it.badgeY);
  pill.setAttribute('width', '46');
  pill.setAttribute('height', '18');
  pill.setAttribute('rx', '5');
  pill.setAttribute('fill', '#f1f5f9');
  pill.setAttribute('stroke', it.color);
  pill.setAttribute('stroke-width', '1.5');
  svg.appendChild(pill);

  const pt = document.createElementNS(svgNS, 'text');
  pt.setAttribute('x', it.badgeX + 23);
  pt.setAttribute('y', it.badgeY + 9);
  pt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  pt.setAttribute('font-size', '10');
  pt.setAttribute('font-weight', '700');
  pt.setAttribute('fill', it.color);
  pt.setAttribute('text-anchor', 'middle');
  pt.setAttribute('dominant-baseline', 'central');
  pt.textContent = it.label;
  svg.appendChild(pt);
});

// Régua de madeira lateral (Estilo Editorial Flat)
const rulerShadow = document.createElementNS(svgNS, 'rect');
rulerShadow.setAttribute('x', '308');
rulerShadow.setAttribute('y', '34');
rulerShadow.setAttribute('width', '28');
rulerShadow.setAttribute('height', '196');
rulerShadow.setAttribute('rx', '6');
rulerShadow.setAttribute('fill', '#0f172a');
rulerShadow.setAttribute('opacity', '0.15');
svg.appendChild(rulerShadow);

const ruler = document.createElementNS(svgNS, 'rect');
ruler.setAttribute('x', '304');
ruler.setAttribute('y', '28');
ruler.setAttribute('width', '28');
ruler.setAttribute('height', '196');
ruler.setAttribute('rx', '6');
ruler.setAttribute('fill', '#f59e0b');
ruler.setAttribute('stroke', '#78350f');
ruler.setAttribute('stroke-width', '2');
svg.appendChild(ruler);

for (let ry = 44; ry <= 208; ry += 16) {
  const mark = document.createElementNS(svgNS, 'line');
  mark.setAttribute('x1', '304');
  mark.setAttribute('y1', ry);
  mark.setAttribute('x2', ry % 32 === 12 ? '318' : '313');
  mark.setAttribute('y2', ry);
  mark.setAttribute('stroke', '#78350f');
  mark.setAttribute('stroke-width', '2');
  svg.appendChild(mark);
}

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.textContent = 'Cada algarismo anotado na chave tem nome, função e motivo claro de existir: o quociente mostra quanto cada grupo recebe, a subtração registra o total entregue e o resto guarda o que aguarda a próxima troca.';
containerEl.appendChild(quote);
},
      validate: function(state) {
return {
  isCorrect: true,
  title: 'Conceito assimilado',
  message: 'Continue explorando os próximos passos.'
};
}
    }
  ]
};
