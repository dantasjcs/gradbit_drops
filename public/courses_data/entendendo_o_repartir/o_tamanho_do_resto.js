/**
 * Módulo de Lição Interativa: O Tamanho do Resto
 * Curso: entendendo-o-repartir
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "entendendo-o-repartir",
  lessonId: "o-tamanho-do-resto",
  title: "O Tamanho do Resto",
  description: "Descubra por que a sobra de uma partilha nunca pode ser maior nem igual ao número de caixas onde você distribui os itens.",
  steps: [
    {
      stepId: "step-1-sobra-maior-que-caixas",
      stepType: "svg_interactive",
      title: "A partilha inacabada",
      pedagogicalIntent: "Perceber visualmente e por ação direta que, se a quantidade de fichas que sobrou for maior do que o número de caixas, a distribuição ainda não terminou porque é possível entregar mais uma ficha para cada caixa.",
      hook: "Imagine que você distribuiu fichas em 4 caixas e alguém disse que a partilha acabou, deixando 5 fichas jogadas na mesa.",
      instruction: "Arraste fichas da mesa para dentro das 4 caixas até que todas recebam mais uma ficha idêntica.",
      fillBlankTarget: "",
      initialState: {"tokens": [{"id": 0, "boxIndex": null}, {"id": 1, "boxIndex": null}, {"id": 2, "boxIndex": null}, {"id": 3, "boxIndex": null}, {"id": 4, "boxIndex": null}]},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

const boxX = [16, 106, 196, 286];
const boxY = 30;
const boxW = 78;
const boxH = 95;

const trayRect = document.createElementNS(svgNS, 'rect');
trayRect.setAttribute('x', '30');
trayRect.setAttribute('y', '165');
trayRect.setAttribute('width', '320');
trayRect.setAttribute('height', '75');
trayRect.setAttribute('rx', '16');
trayRect.setAttribute('fill', '#f8fafc');
trayRect.setAttribute('stroke', '#94a3b8');
trayRect.setAttribute('stroke-width', '2');
trayRect.setAttribute('stroke-dasharray', '5,5');
svg.appendChild(trayRect);

const trayLabel = document.createElementNS(svgNS, 'text');
trayLabel.setAttribute('x', '190');
trayLabel.setAttribute('y', '152');
trayLabel.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
trayLabel.setAttribute('font-size', '15');
trayLabel.setAttribute('font-weight', '700');
trayLabel.setAttribute('fill', '#64748b');
trayLabel.setAttribute('text-anchor', 'middle');
trayLabel.textContent = 'Bandeja: 5';
svg.appendChild(trayLabel);

const boxesGroup = document.createElementNS(svgNS, 'g');
svg.appendChild(boxesGroup);

const boxCounterTexts = [];

for (let i = 0; i < 4; i++) {
  const bx = boxX[i];
  const shadow = document.createElementNS(svgNS, 'rect');
  shadow.setAttribute('x', bx);
  shadow.setAttribute('y', boxY + 5);
  shadow.setAttribute('width', boxW);
  shadow.setAttribute('height', boxH);
  shadow.setAttribute('rx', '12');
  shadow.setAttribute('fill', '#cbd5e1');
  boxesGroup.appendChild(shadow);

  const rect = document.createElementNS(svgNS, 'rect');
  rect.setAttribute('x', bx);
  rect.setAttribute('y', boxY);
  rect.setAttribute('width', boxW);
  rect.setAttribute('height', boxH);
  rect.setAttribute('rx', '12');
  rect.setAttribute('fill', '#f1f5f9');
  rect.setAttribute('stroke', '#334155');
  rect.setAttribute('stroke-width', '2.5');
  boxesGroup.appendChild(rect);

  const c1 = document.createElementNS(svgNS, 'circle');
  c1.setAttribute('cx', bx + 24);
  c1.setAttribute('cy', boxY + 34);
  c1.setAttribute('r', '11');
  c1.setAttribute('fill', '#2563eb');
  c1.setAttribute('stroke', '#ffffff');
  c1.setAttribute('stroke-width', '2');
  boxesGroup.appendChild(c1);

  const c2 = document.createElementNS(svgNS, 'circle');
  c2.setAttribute('cx', bx + 54);
  c2.setAttribute('cy', boxY + 34);
  c2.setAttribute('r', '11');
  c2.setAttribute('fill', '#2563eb');
  c2.setAttribute('stroke', '#ffffff');
  c2.setAttribute('stroke-width', '2');
  boxesGroup.appendChild(c2);

  const slotOutline = document.createElementNS(svgNS, 'circle');
  slotOutline.setAttribute('cx', bx + 39);
  slotOutline.setAttribute('cy', boxY + 68);
  slotOutline.setAttribute('r', '12');
  slotOutline.setAttribute('fill', 'none');
  slotOutline.setAttribute('stroke', '#cbd5e1');
  slotOutline.setAttribute('stroke-width', '1.5');
  slotOutline.setAttribute('stroke-dasharray', '3,3');
  boxesGroup.appendChild(slotOutline);

  const countTxt = document.createElementNS(svgNS, 'text');
  countTxt.setAttribute('x', bx + 39);
  countTxt.setAttribute('y', boxY - 10);
  countTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  countTxt.setAttribute('font-size', '16');
  countTxt.setAttribute('font-weight', '700');
  countTxt.setAttribute('fill', '#1e293b');
  countTxt.setAttribute('text-anchor', 'middle');
  countTxt.textContent = '2';
  boxesGroup.appendChild(countTxt);
  boxCounterTexts.push(countTxt);
}

const trayPositions = [
  { x: 74, y: 202 },
  { x: 132, y: 202 },
  { x: 190, y: 202 },
  { x: 248, y: 202 },
  { x: 306, y: 202 }
];

const tokensLayer = document.createElementNS(svgNS, 'g');
svg.appendChild(tokensLayer);

const tokenNodes = [];

function getTokenTargetCoords(tokenIdx) {
  const tState = state.tokens[tokenIdx];
  if (tState.boxIndex === null || tState.boxIndex === undefined) {
    return trayPositions[tokenIdx];
  }
  const bIdx = tState.boxIndex;
  const tokensInThisBox = state.tokens.filter(t => t.boxIndex === bIdx);
  const orderInBox = tokensInThisBox.findIndex(t => t.id === tokenIdx);
  const bx = boxX[bIdx];
  if (tokensInThisBox.length === 1) {
    return { x: bx + 39, y: boxY + 68 };
  }
  const offset = (orderInBox - (tokensInThisBox.length - 1) / 2) * 20;
  return { x: bx + 39 + offset, y: boxY + 68 };
}

function updateAllPositions() {
  const boxCounts = [2, 2, 2, 2];
  let trayCount = 0;
  state.tokens.forEach((t, idx) => {
    if (t.boxIndex !== null && t.boxIndex !== undefined) {
      boxCounts[t.boxIndex]++;
    } else {
      trayCount++;
    }
  });
  for (let i = 0; i < 4; i++) {
    boxCounterTexts[i].textContent = String(boxCounts[i]);
  }
  trayLabel.textContent = 'Bandeja: ' + trayCount;

  state.tokens.forEach((t, idx) => {
    const coords = getTokenTargetCoords(idx);
    const node = tokenNodes[idx];
    node.setAttribute('transform', 'translate(' + coords.x + ',' + coords.y + ')');
  });
}

for (let i = 0; i < 5; i++) {
  const g = document.createElementNS(svgNS, 'g');
  g.style.cursor = 'grab';
  g.style.touchAction = 'none';

  const touchCircle = document.createElementNS(svgNS, 'circle');
  touchCircle.setAttribute('cx', '0');
  touchCircle.setAttribute('cy', '0');
  touchCircle.setAttribute('r', '26');
  touchCircle.setAttribute('fill', 'transparent');
  g.appendChild(touchCircle);

  const halo = document.createElementNS(svgNS, 'circle');
  halo.setAttribute('cx', '0');
  halo.setAttribute('cy', '0');
  halo.setAttribute('r', '19');
  halo.setAttribute('fill', '#f59e0b');
  halo.setAttribute('opacity', '0.18');
  g.appendChild(halo);

  const visual = document.createElementNS(svgNS, 'circle');
  visual.setAttribute('cx', '0');
  visual.setAttribute('cy', '0');
  visual.setAttribute('r', '14');
  visual.setAttribute('fill', '#f59e0b');
  visual.setAttribute('stroke', '#b45309');
  visual.setAttribute('stroke-width', '2.5');
  g.appendChild(visual);

  const innerDot = document.createElementNS(svgNS, 'circle');
  innerDot.setAttribute('cx', '0');
  innerDot.setAttribute('cy', '0');
  innerDot.setAttribute('r', '5');
  innerDot.setAttribute('fill', '#fef3c7');
  g.appendChild(innerDot);

  let isDragging = false;
  let startX = 0;
  let startY = 0;

  g.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    isDragging = true;
    g.setPointerCapture(e.pointerId);
    g.style.cursor = 'grabbing';
    tokensLayer.appendChild(g);
    helpers.playSound('grab');
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    startX = svgP.x;
    startY = svgP.y;
  });

  g.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    const cx = Math.max(20, Math.min(360, svgP.x));
    const cy = Math.max(20, Math.min(240, svgP.y));
    g.setAttribute('transform', 'translate(' + cx + ',' + cy + ')');
  });

  g.addEventListener('pointerup', (e) => {
    if (!isDragging) return;
    isDragging = false;
    g.releasePointerCapture(e.pointerId);
    g.style.cursor = 'grab';
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    const distMoved = Math.hypot(svgP.x - startX, svgP.y - startY);

    let targetBox = null;
    if (distMoved < 8) {
      if (state.tokens[i].boxIndex === null) {
        const usedBoxes = state.tokens.map(t => t.boxIndex).filter(b => b !== null);
        for (let b = 0; b < 4; b++) {
          if (!usedBoxes.includes(b)) {
            targetBox = b;
            break;
          }
        }
      } else {
        targetBox = null;
      }
    } else {
      for (let b = 0; b < 4; b++) {
        const bx = boxX[b];
        if (svgP.x >= bx - 10 && svgP.x <= bx + boxW + 10 && svgP.y >= boxY - 15 && svgP.y <= boxY + boxH + 20) {
          targetBox = b;
          break;
        }
      }
    }

    state.tokens[i].boxIndex = targetBox;
    if (targetBox !== null) {
      helpers.playSound('snap');
    } else {
      helpers.playSound('release');
    }
    updateAllPositions();
    onInteract(Object.assign({}, state));
  });

  tokenNodes.push(g);
  tokensLayer.appendChild(g);
}

updateAllPositions();
containerEl.appendChild(svg);
},
      validate: function(state) {
const tokens = (state && state.tokens) ? state.tokens : [];
const boxBonusCounts = [0, 0, 0, 0];
let remainingInTray = 0;
tokens.forEach(t => {
  if (t.boxIndex !== null && t.boxIndex !== undefined && t.boxIndex >= 0 && t.boxIndex < 4) {
    boxBonusCounts[t.boxIndex]++;
  } else {
    remainingInTray++;
  }
});
const exactBoxesWithOne = boxBonusCounts.filter(c => c === 1).length;
const hasBoxWithMoreThanOne = boxBonusCounts.some(c => c > 1);

if (exactBoxesWithOne === 4 && remainingInTray === 1) {
  return {
    isCorrect: true,
    title: 'A rodada foi completada',
    message: 'Como havia 5 fichas soltas e apenas 4 caixas, deu para dar mais uma ficha para cada caixa e ainda sobrou 1. Dizer que sobravam 5 fichas era um engano: a partilha simplesmente não tinha terminado!'
  };
}
if (hasBoxWithMoreThanOne) {
  return {
    isCorrect: false,
    title: 'Mantenha a justiça da divisão',
    message: 'Lembre-se de que cada caixa precisa receber rigorosamente a mesma quantidade de fichas. O que acontece se você distribuir uma ficha em cada caixa diferente?'
  };
}
if (exactBoxesWithOne > 0 && exactBoxesWithOne < 4) {
  return {
    isCorrect: false,
    title: 'Ainda restam caixas esperando',
    message: 'Observe que ainda há caixas que não receberam a ficha da nova rodada e ainda há fichas na bandeja. Será que dá para contemplar todas?'
  };
}
return {
  isCorrect: false,
  title: 'Verifique a distribuição',
  message: 'Coloque exatamente uma ficha nova em cada uma das 4 caixas e veja quantas fichas restam na bandeja.'
};
}
    },
    {
      stepId: "step-2-sobra-igual-as-caixas",
      stepType: "svg_interactive",
      title: "E se a sobra for igual?",
      pedagogicalIntent: "Compreender que a sobra também nunca pode ser exatamente igual ao número de caixas, pois uma quantidade igual fecha com precisão mais uma rodada inteira sem sobrar nada.",
      hook: "Você tem as mesmas 4 caixas, mas agora restam exatamente 4 fichas na bandeja de sobras.",
      instruction: "Arraste as 4 fichas da bandeja para as 4 caixas, entregando uma ficha para cada caixa.",
      fillBlankTarget: "",
      initialState: {"tokens": [{"id": 0, "boxIndex": null}, {"id": 1, "boxIndex": null}, {"id": 2, "boxIndex": null}, {"id": 3, "boxIndex": null}]},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

const boxX = [16, 106, 196, 286];
const boxY = 30;
const boxW = 78;
const boxH = 95;

const trayRect = document.createElementNS(svgNS, 'rect');
trayRect.setAttribute('x', '50');
trayRect.setAttribute('y', '165');
trayRect.setAttribute('width', '280');
trayRect.setAttribute('height', '75');
trayRect.setAttribute('rx', '14');
trayRect.setAttribute('fill', '#f8fafc');
trayRect.setAttribute('stroke', '#64748b');
trayRect.setAttribute('stroke-width', '2');
svg.appendChild(trayRect);

const trayLabel = document.createElementNS(svgNS, 'text');
trayLabel.setAttribute('x', '190');
trayLabel.setAttribute('y', '152');
trayLabel.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
trayLabel.setAttribute('font-size', '15');
trayLabel.setAttribute('font-weight', '700');
trayLabel.setAttribute('fill', '#64748b');
trayLabel.setAttribute('text-anchor', 'middle');
trayLabel.textContent = 'Bandeja: 4';
svg.appendChild(trayLabel);

const boxesGroup = document.createElementNS(svgNS, 'g');
svg.appendChild(boxesGroup);

const boxCounterTexts = [];

for (let i = 0; i < 4; i++) {
  const bx = boxX[i];
  const shadow = document.createElementNS(svgNS, 'rect');
  shadow.setAttribute('x', bx);
  shadow.setAttribute('y', boxY + 5);
  shadow.setAttribute('width', boxW);
  shadow.setAttribute('height', boxH);
  shadow.setAttribute('rx', '10');
  shadow.setAttribute('fill', '#cbd5e1');
  boxesGroup.appendChild(shadow);

  const rect = document.createElementNS(svgNS, 'rect');
  rect.setAttribute('x', bx);
  rect.setAttribute('y', boxY);
  rect.setAttribute('width', boxW);
  rect.setAttribute('height', boxH);
  rect.setAttribute('rx', '10');
  rect.setAttribute('fill', '#f1f5f9');
  rect.setAttribute('stroke', '#1e293b');
  rect.setAttribute('stroke-width', '2.5');
  boxesGroup.appendChild(rect);

  const pos3 = [
    { cx: bx + 24, cy: boxY + 28 },
    { cx: bx + 54, cy: boxY + 28 },
    { cx: bx + 24, cy: boxY + 64 }
  ];
  pos3.forEach(p => {
    const c = document.createElementNS(svgNS, 'circle');
    c.setAttribute('cx', p.cx);
    c.setAttribute('cy', p.cy);
    c.setAttribute('r', '11');
    c.setAttribute('fill', '#2563eb');
    c.setAttribute('stroke', '#ffffff');
    c.setAttribute('stroke-width', '2');
    boxesGroup.appendChild(c);
  });

  const slotOutline = document.createElementNS(svgNS, 'circle');
  slotOutline.setAttribute('cx', bx + 54);
  slotOutline.setAttribute('cy', boxY + 64);
  slotOutline.setAttribute('r', '12');
  slotOutline.setAttribute('fill', 'none');
  slotOutline.setAttribute('stroke', '#cbd5e1');
  slotOutline.setAttribute('stroke-width', '1.5');
  slotOutline.setAttribute('stroke-dasharray', '3,3');
  boxesGroup.appendChild(slotOutline);

  const countTxt = document.createElementNS(svgNS, 'text');
  countTxt.setAttribute('x', bx + 39);
  countTxt.setAttribute('y', boxY - 10);
  countTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  countTxt.setAttribute('font-size', '16');
  countTxt.setAttribute('font-weight', '700');
  countTxt.setAttribute('fill', '#1e293b');
  countTxt.setAttribute('text-anchor', 'middle');
  countTxt.textContent = '3';
  boxesGroup.appendChild(countTxt);
  boxCounterTexts.push(countTxt);
}

const trayPositions = [
  { x: 96, y: 202 },
  { x: 158, y: 202 },
  { x: 222, y: 202 },
  { x: 284, y: 202 }
];

const tokensLayer = document.createElementNS(svgNS, 'g');
svg.appendChild(tokensLayer);

const tokenNodes = [];

function getTokenTargetCoords(tokenIdx) {
  const tState = state.tokens[tokenIdx];
  if (tState.boxIndex === null || tState.boxIndex === undefined) {
    return trayPositions[tokenIdx];
  }
  const bIdx = tState.boxIndex;
  const bx = boxX[bIdx];
  return { x: bx + 54, y: boxY + 64 };
}

function updateAllPositions() {
  const boxCounts = [3, 3, 3, 3];
  let trayCount = 0;
  state.tokens.forEach((t) => {
    if (t.boxIndex !== null && t.boxIndex !== undefined) {
      boxCounts[t.boxIndex]++;
    } else {
      trayCount++;
    }
  });
  for (let i = 0; i < 4; i++) {
    boxCounterTexts[i].textContent = String(boxCounts[i]);
  }
  trayLabel.textContent = 'Bandeja: ' + trayCount;

  state.tokens.forEach((t, idx) => {
    const coords = getTokenTargetCoords(idx);
    const node = tokenNodes[idx];
    node.setAttribute('transform', 'translate(' + coords.x + ',' + coords.y + ')');
  });
}

for (let i = 0; i < 4; i++) {
  const g = document.createElementNS(svgNS, 'g');
  g.style.cursor = 'grab';
  g.style.touchAction = 'none';

  const touchCircle = document.createElementNS(svgNS, 'circle');
  touchCircle.setAttribute('cx', '0');
  touchCircle.setAttribute('cy', '0');
  touchCircle.setAttribute('r', '26');
  touchCircle.setAttribute('fill', 'transparent');
  g.appendChild(touchCircle);

  const halo = document.createElementNS(svgNS, 'circle');
  halo.setAttribute('cx', '0');
  halo.setAttribute('cy', '0');
  halo.setAttribute('r', '19');
  halo.setAttribute('fill', '#f59e0b');
  halo.setAttribute('opacity', '0.18');
  g.appendChild(halo);

  const visual = document.createElementNS(svgNS, 'circle');
  visual.setAttribute('cx', '0');
  visual.setAttribute('cy', '0');
  visual.setAttribute('r', '13.5');
  visual.setAttribute('fill', '#f59e0b');
  visual.setAttribute('stroke', '#b45309');
  visual.setAttribute('stroke-width', '2.5');
  g.appendChild(visual);

  const innerDot = document.createElementNS(svgNS, 'circle');
  innerDot.setAttribute('cx', '0');
  innerDot.setAttribute('cy', '0');
  innerDot.setAttribute('r', '4.5');
  innerDot.setAttribute('fill', '#fef3c7');
  g.appendChild(innerDot);

  let isDragging = false;
  let startX = 0;
  let startY = 0;

  g.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    isDragging = true;
    g.setPointerCapture(e.pointerId);
    g.style.cursor = 'grabbing';
    tokensLayer.appendChild(g);
    helpers.playSound('grab');
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    startX = svgP.x;
    startY = svgP.y;
  });

  g.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    const cx = Math.max(20, Math.min(360, svgP.x));
    const cy = Math.max(20, Math.min(240, svgP.y));
    g.setAttribute('transform', 'translate(' + cx + ',' + cy + ')');
  });

  g.addEventListener('pointerup', (e) => {
    if (!isDragging) return;
    isDragging = false;
    g.releasePointerCapture(e.pointerId);
    g.style.cursor = 'grab';
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    const distMoved = Math.hypot(svgP.x - startX, svgP.y - startY);

    let targetBox = null;
    if (distMoved < 8) {
      if (state.tokens[i].boxIndex === null) {
        const usedBoxes = state.tokens.map(t => t.boxIndex).filter(b => b !== null);
        for (let b = 0; b < 4; b++) {
          if (!usedBoxes.includes(b)) {
            targetBox = b;
            break;
          }
        }
      } else {
        targetBox = null;
      }
    } else {
      for (let b = 0; b < 4; b++) {
        const bx = boxX[b];
        if (svgP.x >= bx - 10 && svgP.x <= bx + boxW + 10 && svgP.y >= boxY - 15 && svgP.y <= boxY + boxH + 20) {
          const occupant = state.tokens.find((t, idx) => idx !== i && t.boxIndex === b);
          if (!occupant) {
            targetBox = b;
          }
          break;
        }
      }
    }

    state.tokens[i].boxIndex = targetBox;
    if (targetBox !== null) {
      helpers.playSound('snap');
    } else {
      helpers.playSound('release');
    }
    updateAllPositions();
    onInteract(Object.assign({}, state));
  });

  tokenNodes.push(g);
  tokensLayer.appendChild(g);
}

updateAllPositions();
containerEl.appendChild(svg);
},
      validate: function(state) {
const tokens = (state && state.tokens) ? state.tokens : [];
const boxBonusCounts = [0, 0, 0, 0];
let remainingInTray = 0;
tokens.forEach(t => {
  if (t.boxIndex !== null && t.boxIndex !== undefined && t.boxIndex >= 0 && t.boxIndex < 4) {
    boxBonusCounts[t.boxIndex]++;
  } else {
    remainingInTray++;
  }
});
const countBoxesWithGoldenToken = boxBonusCounts.filter(c => c === 1).length;

if (remainingInTray === 0 && countBoxesWithGoldenToken === 4) {
  return {
    isCorrect: true,
    title: 'Sobra evaporada',
    message: 'Quando o número de fichas na mesa é igual ao número de caixas, você consegue dar mais uma para cada uma sem faltar nem sobrar nada. Por isso, a sobra nunca pode ser igual ao número de caixas: ela vira zero!'
  };
}
return {
  isCorrect: false,
  title: 'Complete a rodada',
  message: 'Você tem 4 fichas e 4 caixas. Se cada caixa ganhar uma, sobrará alguma ficha na bandeja?'
};
}
    },
    {
      stepId: "step-3-limite-da-sobra",
      stepType: "multiple_choice",
      title: "O teto da sobra",
      pedagogicalIntent: "Deduzir socrática e indutivamente qual é a maior sobra possível em uma partilha entre 4 caixas, consolidando a fronteira matemática do resto.",
      hook: "Você viu que com 5 fichas sobrou mais uma rodada, e com 4 fichas a rodada fechou perfeitamente sem sobra.",
      instruction: "Se você estiver repartindo qualquer quantidade de fichas igualmente entre 4 caixas, qual é o maior número de fichas que pode sobrar na mesa?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 175');
svg.style.width = '100%';
svg.style.height = 'auto';

const leftCardShadow = document.createElementNS(svgNS, 'rect');
leftCardShadow.setAttribute('x', '16');
leftCardShadow.setAttribute('y', '24');
leftCardShadow.setAttribute('width', '168');
leftCardShadow.setAttribute('height', '132');
leftCardShadow.setAttribute('rx', '16');
leftCardShadow.setAttribute('fill', '#cbd5e1');
svg.appendChild(leftCardShadow);

const leftCard = document.createElementNS(svgNS, 'rect');
leftCard.setAttribute('x', '16');
leftCard.setAttribute('y', '18');
leftCard.setAttribute('width', '168');
leftCard.setAttribute('height', '132');
leftCard.setAttribute('rx', '16');
leftCard.setAttribute('fill', '#1e293b');
svg.appendChild(leftCard);

const miniPositions = [
  { x: 34, y: 34 },
  { x: 104, y: 34 },
  { x: 34, y: 80 },
  { x: 104, y: 80 }
];
miniPositions.forEach((p, idx) => {
  const mb = document.createElementNS(svgNS, 'rect');
  mb.setAttribute('x', p.x);
  mb.setAttribute('y', p.y);
  mb.setAttribute('width', '62');
  mb.setAttribute('height', '36');
  mb.setAttribute('rx', '8');
  mb.setAttribute('fill', '#334155');
  mb.setAttribute('stroke', '#93c5fd');
  mb.setAttribute('stroke-width', '2');
  svg.appendChild(mb);

  const num = document.createElementNS(svgNS, 'text');
  num.setAttribute('x', p.x + 31);
  num.setAttribute('y', p.y + 18);
  num.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  num.setAttribute('font-size', '15');
  num.setAttribute('font-weight', '700');
  num.setAttribute('fill', '#f8fafc');
  num.setAttribute('text-anchor', 'middle');
  num.setAttribute('dominant-baseline', 'central');
  num.textContent = String(idx + 1);
  svg.appendChild(num);
});

const leftTitle = document.createElementNS(svgNS, 'text');
leftTitle.setAttribute('x', '100');
leftTitle.setAttribute('y', '134');
leftTitle.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
leftTitle.setAttribute('font-size', '15');
leftTitle.setAttribute('font-weight', '700');
leftTitle.setAttribute('fill', '#93c5fd');
leftTitle.setAttribute('text-anchor', 'middle');
leftTitle.textContent = '4 Caixas';
svg.appendChild(leftTitle);

const divider = document.createElementNS(svgNS, 'line');
divider.setAttribute('x1', '196');
divider.setAttribute('y1', '26');
divider.setAttribute('x2', '196');
divider.setAttribute('y2', '146');
divider.setAttribute('stroke', '#cbd5e1');
divider.setAttribute('stroke-width', '2');
divider.setAttribute('stroke-dasharray', '5,5');
svg.appendChild(divider);

const rightCard = document.createElementNS(svgNS, 'rect');
rightCard.setAttribute('x', '208');
rightCard.setAttribute('y', '18');
rightCard.setAttribute('width', '156');
rightCard.setAttribute('height', '132');
rightCard.setAttribute('rx', '16');
rightCard.setAttribute('fill', '#f8fafc');
rightCard.setAttribute('stroke', '#94a3b8');
rightCard.setAttribute('stroke-width', '2');
svg.appendChild(rightCard);

const qCircle = document.createElementNS(svgNS, 'circle');
qCircle.setAttribute('cx', '286');
qCircle.setAttribute('cy', '58');
qCircle.setAttribute('r', '22');
qCircle.setAttribute('fill', '#eff6ff');
qCircle.setAttribute('stroke', '#2563eb');
qCircle.setAttribute('stroke-width', '2.5');
svg.appendChild(qCircle);

const qMark = document.createElementNS(svgNS, 'text');
qMark.setAttribute('x', '286');
qMark.setAttribute('y', '58');
qMark.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
qMark.setAttribute('font-size', '26');
qMark.setAttribute('font-weight', '700');
qMark.setAttribute('fill', '#2563eb');
qMark.setAttribute('text-anchor', 'middle');
qMark.setAttribute('dominant-baseline', 'central');
qMark.textContent = '?';
svg.appendChild(qMark);

const tokenDots = [258, 286, 314];
tokenDots.forEach(cx => {
  const tc = document.createElementNS(svgNS, 'circle');
  tc.setAttribute('cx', cx);
  tc.setAttribute('cy', '102');
  tc.setAttribute('r', '10');
  tc.setAttribute('fill', '#f59e0b');
  tc.setAttribute('stroke', '#b45309');
  tc.setAttribute('stroke-width', '2');
  svg.appendChild(tc);
});

const rightTitle = document.createElementNS(svgNS, 'text');
rightTitle.setAttribute('x', '286');
rightTitle.setAttribute('y', '134');
rightTitle.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
rightTitle.setAttribute('font-size', '15');
rightTitle.setAttribute('font-weight', '700');
rightTitle.setAttribute('fill', '#334155');
rightTitle.setAttribute('text-anchor', 'middle');
rightTitle.textContent = 'Maior Sobra';
svg.appendChild(rightTitle);

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Podem sobrar 4 fichas, porque é o mesmo número de caixas.' },
  { id: 'opt-2', text: 'Podem sobrar até 5 fichas, desde que não dê para dar duas a cada caixa.' },
  { id: 'opt-3', text: 'O máximo que pode sobrar são 3 fichas, pois com 4 daria mais uma rodada completa.' },
  { id: 'opt-4', text: 'Não existe limite para a sobra, qualquer quantidade pode sobrar.' }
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
    title: 'Excelente dedução',
    message: 'Com 1, 2 ou 3 fichas, você não consegue dar uma a cada uma das 4 caixas, então a partilha realmente para. Mas assim que junta 4 fichas, uma nova rodada inteira acontece!'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Pense no passo anterior',
    message: 'Se sobrassem 4 fichas e você tem 4 caixas, você não conseguiria colocar mais uma ficha em cada caixa e zerar a sobra?'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Observe a mesa',
    message: 'Se sobraram 5 fichas e você tem 4 caixas, ainda dá para entregar mais uma ficha para cada caixa. A divisão estaria realmente encerrada?'
  };
}
return {
  isCorrect: false,
  title: 'Pense no momento em que a divisão empaca',
  message: 'A sobra só existe quando não há fichas suficientes para dar pelo menos uma para cada caixa. Qual é a maior quantidade que não é suficiente para 4 caixas?'
};
}
    },
    {
      stepId: "step-4-formalizacao-regra-de-ouro",
      stepType: "conceptual_screen",
      title: "A regra de ouro da sobra",
      pedagogicalIntent: "Consolidar a lei fundamental da mecânica de repartir: o resto de uma partilha justa é sempre estritamente menor do que a quantidade de grupos.",
      hook: "Sempre que repartimos igualmente, o número de caixas funciona como uma barreira intransponível para o resto.",
      instruction: "Observe o esquema da oficina e guarde esta relação fundamental antes de prosseguir.",
      fillBlankTarget: "",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 250');
svg.style.width = '100%';
svg.style.height = 'auto';

const cabShadow = document.createElementNS(svgNS, 'rect');
cabShadow.setAttribute('x', '18');
cabShadow.setAttribute('y', '28');
cabShadow.setAttribute('width', '114');
cabShadow.setAttribute('height', '166');
cabShadow.setAttribute('rx', '16');
cabShadow.setAttribute('fill', '#0f172a');
svg.appendChild(cabShadow);

const cabBody = document.createElementNS(svgNS, 'rect');
cabBody.setAttribute('x', '18');
cabBody.setAttribute('y', '20');
cabBody.setAttribute('width', '114');
cabBody.setAttribute('height', '166');
cabBody.setAttribute('rx', '16');
cabBody.setAttribute('fill', '#1e293b');
svg.appendChild(cabBody);

for (let i = 0; i < 4; i++) {
  const dy = 34 + i * 36;
  const dShadow = document.createElementNS(svgNS, 'rect');
  dShadow.setAttribute('x', '30');
  dShadow.setAttribute('y', dy + 3);
  dShadow.setAttribute('width', '90');
  dShadow.setAttribute('height', '28');
  dShadow.setAttribute('rx', '6');
  dShadow.setAttribute('fill', '#1e40af');
  svg.appendChild(dShadow);

  const drawer = document.createElementNS(svgNS, 'rect');
  drawer.setAttribute('x', '30');
  drawer.setAttribute('y', dy);
  drawer.setAttribute('width', '90');
  drawer.setAttribute('height', '28');
  drawer.setAttribute('rx', '6');
  drawer.setAttribute('fill', '#2563eb');
  svg.appendChild(drawer);

  const handle = document.createElementNS(svgNS, 'rect');
  handle.setAttribute('x', '63');
  handle.setAttribute('y', dy + 11);
  handle.setAttribute('width', '24');
  handle.setAttribute('height', '6');
  handle.setAttribute('rx', '3');
  handle.setAttribute('fill', '#93c5fd');
  svg.appendChild(handle);
}

const rulerLine = document.createElementNS(svgNS, 'line');
rulerLine.setAttribute('x1', '156');
rulerLine.setAttribute('y1', '30');
rulerLine.setAttribute('x2', '156');
rulerLine.setAttribute('y2', '180');
rulerLine.setAttribute('stroke', '#94a3b8');
rulerLine.setAttribute('stroke-width', '2');
rulerLine.setAttribute('stroke-dasharray', '4,4');
svg.appendChild(rulerLine);

const basePedestal = document.createElementNS(svgNS, 'path');
basePedestal.setAttribute('d', 'M 245 182 L 295 182 L 285 168 L 255 168 Z');
basePedestal.setAttribute('fill', '#1e293b');
svg.appendChild(basePedestal);

const pillar = document.createElementNS(svgNS, 'rect');
pillar.setAttribute('x', '266');
pillar.setAttribute('y', '72');
pillar.setAttribute('width', '8');
pillar.setAttribute('height', '98');
pillar.setAttribute('rx', '4');
pillar.setAttribute('fill', '#334155');
svg.appendChild(pillar);

const beam = document.createElementNS(svgNS, 'line');
beam.setAttribute('x1', '205');
beam.setAttribute('y1', '106');
beam.setAttribute('x2', '335');
beam.setAttribute('y2', '66');
beam.setAttribute('stroke', '#1e293b');
beam.setAttribute('stroke-width', '5');
beam.setAttribute('stroke-linecap', 'round');
svg.appendChild(beam);

const pivot = document.createElementNS(svgNS, 'circle');
pivot.setAttribute('cx', '270');
pivot.setAttribute('cy', '86');
pivot.setAttribute('r', '7');
pivot.setAttribute('fill', '#f59e0b');
pivot.setAttribute('stroke', '#1e293b');
pivot.setAttribute('stroke-width', '2.5');
svg.appendChild(pivot);

const leftCord = document.createElementNS(svgNS, 'line');
leftCord.setAttribute('x1', '208');
leftCord.setAttribute('y1', '106');
leftCord.setAttribute('x2', '208');
leftCord.setAttribute('y2', '138');
leftCord.setAttribute('stroke', '#64748b');
leftCord.setAttribute('stroke-width', '2');
svg.appendChild(leftCord);

const leftPan = document.createElementNS(svgNS, 'rect');
leftPan.setAttribute('x', '180');
leftPan.setAttribute('y', '138');
leftPan.setAttribute('width', '56');
leftPan.setAttribute('height', '10');
leftPan.setAttribute('rx', '5');
leftPan.setAttribute('fill', '#334155');
svg.appendChild(leftPan);

const tokenSobra1 = document.createElementNS(svgNS, 'circle');
tokenSobra1.setAttribute('cx', '199');
tokenSobra1.setAttribute('cy', '128');
tokenSobra1.setAttribute('r', '8');
tokenSobra1.setAttribute('fill', '#f59e0b');
tokenSobra1.setAttribute('stroke', '#b45309');
tokenSobra1.setAttribute('stroke-width', '2');
svg.appendChild(tokenSobra1);

const tokenSobra2 = document.createElementNS(svgNS, 'circle');
tokenSobra2.setAttribute('cx', '217');
tokenSobra2.setAttribute('cy', '128');
tokenSobra2.setAttribute('r', '8');
tokenSobra2.setAttribute('fill', '#f59e0b');
tokenSobra2.setAttribute('stroke', '#b45309');
tokenSobra2.setAttribute('stroke-width', '2');
svg.appendChild(tokenSobra2);

const rightCord = document.createElementNS(svgNS, 'line');
rightCord.setAttribute('x1', '332');
rightCord.setAttribute('y1', '66');
rightCord.setAttribute('x2', '332');
rightCord.setAttribute('y2', '98');
rightCord.setAttribute('stroke', '#64748b');
rightCord.setAttribute('stroke-width', '2');
svg.appendChild(rightCord);

const rightPan = document.createElementNS(svgNS, 'rect');
rightPan.setAttribute('x', '304');
rightPan.setAttribute('y', '98');
rightPan.setAttribute('width', '56');
rightPan.setAttribute('height', '10');
rightPan.setAttribute('rx', '5');
rightPan.setAttribute('fill', '#334155');
svg.appendChild(rightPan);

const boxIcon = document.createElementNS(svgNS, 'rect');
boxIcon.setAttribute('x', '316');
boxIcon.setAttribute('y', '74');
boxIcon.setAttribute('width', '32');
boxIcon.setAttribute('height', '24');
boxIcon.setAttribute('rx', '5');
boxIcon.setAttribute('fill', '#2563eb');
boxIcon.setAttribute('stroke', '#1e40af');
boxIcon.setAttribute('stroke-width', '2');
svg.appendChild(boxIcon);

const plaqueShadow = document.createElementNS(svgNS, 'rect');
plaqueShadow.setAttribute('x', '75');
plaqueShadow.setAttribute('y', '206');
plaqueShadow.setAttribute('width', '230');
plaqueShadow.setAttribute('height', '36');
plaqueShadow.setAttribute('rx', '10');
plaqueShadow.setAttribute('fill', '#b45309');
svg.appendChild(plaqueShadow);

const plaque = document.createElementNS(svgNS, 'rect');
plaque.setAttribute('x', '75');
plaque.setAttribute('y', '202');
plaque.setAttribute('width', '230');
plaque.setAttribute('height', '36');
plaque.setAttribute('rx', '10');
plaque.setAttribute('fill', '#f59e0b');
svg.appendChild(plaque);

const plaqueText = document.createElementNS(svgNS, 'text');
plaqueText.setAttribute('x', '190');
plaqueText.setAttribute('y', '220');
plaqueText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
plaqueText.setAttribute('font-size', '19');
plaqueText.setAttribute('font-weight', '700');
plaqueText.setAttribute('fill', '#0f172a');
plaqueText.setAttribute('text-anchor', 'middle');
plaqueText.setAttribute('dominant-baseline', 'central');
plaqueText.textContent = 'Sobra < Caixas';
svg.appendChild(plaqueText);

containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.textContent = 'Se você divide entre 3 caixas, a sobra só pode ser 0, 1 ou 2. Se divide entre 5 caixas, a sobra só pode ser 0, 1, 2, 3 ou 4. O resto é sempre estritamente menor que o número de caixas.';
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
      stepId: "step-5-classificar-sobras",
      stepType: "categorize_buckets",
      title: "Fiscalizando as sobras",
      pedagogicalIntent: "Discriminar ativamente, dado um número fixo de grupos (3 caixas), quais valores de resto são possíveis e quais denunciam uma partilha que foi interrompida antes da hora.",
      hook: "Um colega organizou peças em 3 caixas e anotou diferentes quantidades que ele jurou terem sobrado no final de cada partida.",
      instruction: "Separe as anotações entre sobras que são realmente possíveis e sobras impossíveis em uma partilha entre 3 caixas.",
      fillBlankTarget: "",
      initialState: {"pool": ["1 ficha", "2 fichas", "3 fichas", "4 fichas"], "buckets": {"sobra-possivel": [], "sobra-impossivel": []}, "selectedItem": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 86');
svg.style.width = '100%';
svg.style.height = 'auto';

const bannerShadow = document.createElementNS(svgNS, 'rect');
bannerShadow.setAttribute('x', '16');
bannerShadow.setAttribute('y', '12');
bannerShadow.setAttribute('width', '348');
bannerShadow.setAttribute('height', '64');
bannerShadow.setAttribute('rx', '14');
bannerShadow.setAttribute('fill', '#cbd5e1');
svg.appendChild(bannerShadow);

const banner = document.createElementNS(svgNS, 'rect');
banner.setAttribute('x', '16');
banner.setAttribute('y', '8');
banner.setAttribute('width', '348');
banner.setAttribute('height', '64');
banner.setAttribute('rx', '14');
banner.setAttribute('fill', '#f8fafc');
banner.setAttribute('stroke', '#334155');
banner.setAttribute('stroke-width', '2.5');
svg.appendChild(banner);

for (let i = 0; i < 3; i++) {
  const bx = 34 + i * 38;
  const miniBox = document.createElementNS(svgNS, 'rect');
  miniBox.setAttribute('x', bx);
  miniBox.setAttribute('y', '24');
  miniBox.setAttribute('width', '30');
  miniBox.setAttribute('height', '32');
  miniBox.setAttribute('rx', '6');
  miniBox.setAttribute('fill', '#2563eb');
  miniBox.setAttribute('stroke', '#1e40af');
  miniBox.setAttribute('stroke-width', '2');
  svg.appendChild(miniBox);

  const num = document.createElementNS(svgNS, 'text');
  num.setAttribute('x', bx + 15);
  num.setAttribute('y', '40');
  num.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  num.setAttribute('font-size', '15');
  num.setAttribute('font-weight', '700');
  num.setAttribute('fill', '#ffffff');
  num.setAttribute('text-anchor', 'middle');
  num.setAttribute('dominant-baseline', 'central');
  num.textContent = String(i + 1);
  svg.appendChild(num);
}

const labelTxt = document.createElementNS(svgNS, 'text');
labelTxt.setAttribute('x', '252');
labelTxt.setAttribute('y', '40');
labelTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
labelTxt.setAttribute('font-size', '18');
labelTxt.setAttribute('font-weight', '700');
labelTxt.setAttribute('fill', '#0f172a');
labelTxt.setAttribute('text-anchor', 'middle');
labelTxt.setAttribute('dominant-baseline', 'central');
labelTxt.textContent = 'Partilha em 3 Caixas';
svg.appendChild(labelTxt);

containerEl.appendChild(svg);

const board = document.createElement('div');
board.className = 'buckets-board';
containerEl.appendChild(board);

function rebuildUI() {
  board.innerHTML = '';

  const poolEl = document.createElement('div');
  poolEl.className = 'buckets-pool';

  const currentPool = state.pool || [];
  currentPool.forEach(itemText => {
    const itemBtn = document.createElement('button');
    itemBtn.type = 'button';
    itemBtn.className = 'bucket-item' + (state.selectedItem === itemText ? ' selected' : '');
    itemBtn.textContent = itemText;
    itemBtn.addEventListener('click', () => {
      if (state.selectedItem === itemText) {
        state.selectedItem = null;
        helpers.playSound('release');
      } else {
        state.selectedItem = itemText;
        helpers.playSound('grab');
      }
      onInteract(Object.assign({}, state));
      rebuildUI();
    });
    poolEl.appendChild(itemBtn);
  });
  board.appendChild(poolEl);

  const gridEl = document.createElement('div');
  gridEl.className = 'buckets-grid';

  const bucketDefs = [
    { id: 'sobra-possivel', title: 'Sobra Possível' },
    { id: 'sobra-impossivel', title: 'Impossível (Dá para repartir)' }
  ];

  bucketDefs.forEach(bDef => {
    const col = document.createElement('div');
    col.className = 'bucket-col';

    const header = document.createElement('div');
    header.className = 'bucket-header';
    header.textContent = bDef.title;
    col.appendChild(header);

    const zone = document.createElement('div');
    zone.className = 'bucket-zone';
    zone.setAttribute('data-bucket-id', bDef.id);

    zone.addEventListener('click', (e) => {
      if (e.target !== zone) return;
      if (state.selectedItem) {
        const item = state.selectedItem;
        state.pool = (state.pool || []).filter(x => x !== item);
        Object.keys(state.buckets).forEach(k => {
          state.buckets[k] = state.buckets[k].filter(x => x !== item);
        });
        state.buckets[bDef.id].push(item);
        state.selectedItem = null;
        helpers.playSound('snap');
        onInteract(Object.assign({}, state));
        rebuildUI();
      }
    });

    const itemsInBucket = (state.buckets && state.buckets[bDef.id]) ? state.buckets[bDef.id] : [];
    itemsInBucket.forEach(itemText => {
      const itemBtn = document.createElement('button');
      itemBtn.type = 'button';
      itemBtn.className = 'bucket-item';
      itemBtn.textContent = itemText;
      itemBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (state.selectedItem) {
          const moving = state.selectedItem;
          state.pool = (state.pool || []).filter(x => x !== moving);
          Object.keys(state.buckets).forEach(k => {
            state.buckets[k] = state.buckets[k].filter(x => x !== moving);
          });
          state.buckets[bDef.id].push(moving);
          state.selectedItem = null;
          helpers.playSound('snap');
        } else {
          state.buckets[bDef.id] = state.buckets[bDef.id].filter(x => x !== itemText);
          state.pool.push(itemText);
          helpers.playSound('release');
        }
        onInteract(Object.assign({}, state));
        rebuildUI();
      });
      zone.appendChild(itemBtn);
    });

    col.appendChild(zone);
    gridEl.appendChild(col);
  });

  board.appendChild(gridEl);
}

rebuildUI();
},
      validate: function(state) {
const buckets = (state && state.buckets) ? state.buckets : { 'sobra-possivel': [], 'sobra-impossivel': [] };
const poss = buckets['sobra-possivel'] || [];
const imposs = buckets['sobra-impossivel'] || [];
const pool = (state && state.pool) ? state.pool : [];

if (pool.length > 0) {
  return {
    isCorrect: false,
    title: 'Classifique todas as fichas',
    message: 'Coloque todos os cartões da bandeja em um dos dois recipientes antes de verificar.'
  };
}

const isCorrect = poss.length === 2 && poss.includes('1 ficha') && poss.includes('2 fichas') &&
                  imposs.length === 2 && imposs.includes('3 fichas') && imposs.includes('4 fichas');

if (isCorrect) {
  return {
    isCorrect: true,
    title: 'Classificação perfeita',
    message: 'Com 3 caixas, as únicas sobras válidas antes de zerar são 1 ou 2 fichas. Se sobrarem 3 ou 4 fichas, ainda é possível entregar pelo menos mais uma ficha para cada caixa!'
  };
}

if (poss.includes('3 fichas')) {
  return {
    isCorrect: false,
    title: 'Atenção ao número 3',
    message: 'Se sobraram exatamente 3 fichas e você possui 3 caixas, não daria para colocar mais 1 ficha em cada uma das 3 caixas?'
  };
}

if (poss.includes('4 fichas')) {
  return {
    isCorrect: false,
    title: 'Sobrou mais do que caixas',
    message: 'Lembre-se da nossa regra de ouro: se a quantidade que sobrou for maior do que o número de caixas, a partilha ainda não acabou.'
  };
}

return {
  isCorrect: false,
  title: 'Compare com as 3 caixas',
  message: 'Pergunte-se sempre: com essa quantidade de fichas, eu consigo dar mais uma para cada uma das 3 caixas? Se conseguir, a sobra é impossível.'
};
}
    },
    {
      stepId: "step-6-o-resto-verdadeiro",
      stepType: "fill_in_the_blank",
      title: "Encontrando a sobra real",
      pedagogicalIntent: "Calcular a sobra verdadeira final em uma situação em que uma sobra inválida foi deixada na mesa, subtraindo a rodada completa pendente.",
      hook: "Em uma brincadeira com 6 caixas, alguém parou antes da hora e deixou 7 fichas na mesa como se fossem o resto final.",
      instruction: "Se você der mais uma rodada completa de fichas para as caixas, quantas fichas sobrarão de verdade na mesa?",
      fillBlankTarget: "1",
      initialState: {"input_value": "", "error_count": 0},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 200');
svg.style.width = '100%';
svg.style.height = 'auto';

const defs = document.createElementNS(svgNS, 'defs');
const marker = document.createElementNS(svgNS, 'marker');
marker.setAttribute('id', 'arrow-step6');
marker.setAttribute('viewBox', '0 0 10 10');
marker.setAttribute('refX', '6');
marker.setAttribute('refY', '5');
marker.setAttribute('markerWidth', '6');
marker.setAttribute('markerHeight', '6');
marker.setAttribute('orient', 'auto-start-reverse');
const arrowPath = document.createElementNS(svgNS, 'path');
arrowPath.setAttribute('d', 'M 0 1 L 10 5 L 0 9 z');
arrowPath.setAttribute('fill', '#2563eb');
marker.appendChild(arrowPath);
defs.appendChild(marker);
svg.appendChild(defs);

for (let i = 0; i < 6; i++) {
  const bx = 14 + i * 60;
  const by = 22;
  const bw = 52;
  const bh = 54;

  const bShadow = document.createElementNS(svgNS, 'rect');
  bShadow.setAttribute('x', bx);
  bShadow.setAttribute('y', by + 4);
  bShadow.setAttribute('width', bw);
  bShadow.setAttribute('height', bh);
  bShadow.setAttribute('rx', '8');
  bShadow.setAttribute('fill', '#cbd5e1');
  svg.appendChild(bShadow);

  const box = document.createElementNS(svgNS, 'rect');
  box.setAttribute('x', bx);
  box.setAttribute('y', by);
  box.setAttribute('width', bw);
  box.setAttribute('height', bh);
  box.setAttribute('rx', '8');
  box.setAttribute('fill', '#f1f5f9');
  box.setAttribute('stroke', '#334155');
  box.setAttribute('stroke-width', '2.5');
  svg.appendChild(box);

  const label = document.createElementNS(svgNS, 'text');
  label.setAttribute('x', bx + bw / 2);
  label.setAttribute('y', by + bh / 2);
  label.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  label.setAttribute('font-size', '18');
  label.setAttribute('font-weight', '700');
  label.setAttribute('fill', '#475569');
  label.setAttribute('text-anchor', 'middle');
  label.setAttribute('dominant-baseline', 'central');
  label.textContent = String(i + 1);
  svg.appendChild(label);
}

const flowArrow = document.createElementNS(svgNS, 'path');
flowArrow.setAttribute('d', 'M 190 124 L 190 88');
flowArrow.setAttribute('stroke', '#2563eb');
flowArrow.setAttribute('stroke-width', '2.5');
flowArrow.setAttribute('stroke-dasharray', '4,4');
flowArrow.setAttribute('marker-end', 'url(#arrow-step6)');
svg.appendChild(flowArrow);

const plate = document.createElementNS(svgNS, 'rect');
plate.setAttribute('x', '55');
plate.setAttribute('y', '132');
plate.setAttribute('width', '270');
plate.setAttribute('height', '54');
plate.setAttribute('rx', '27');
plate.setAttribute('fill', '#f8fafc');
plate.setAttribute('stroke', '#94a3b8');
plate.setAttribute('stroke-width', '2');
svg.appendChild(plate);

for (let i = 0; i < 7; i++) {
  const cx = 86 + i * 34.5;
  const cy = 159;
  const tc = document.createElementNS(svgNS, 'circle');
  tc.setAttribute('cx', cx);
  tc.setAttribute('cy', cy);
  tc.setAttribute('r', '12');
  tc.setAttribute('fill', '#f59e0b');
  tc.setAttribute('stroke', '#b45309');
  tc.setAttribute('stroke-width', '2');
  svg.appendChild(tc);

  const dot = document.createElementNS(svgNS, 'circle');
  dot.setAttribute('cx', cx);
  dot.setAttribute('cy', cy);
  dot.setAttribute('r', '4');
  dot.setAttribute('fill', '#fef3c7');
  svg.appendChild(dot);
}

containerEl.appendChild(svg);

const inputWrapper = document.createElement('div');
inputWrapper.style.display = 'flex';
inputWrapper.style.justifyContent = 'center';
inputWrapper.style.marginTop = '16px';

const input = document.createElement('input');
input.type = 'number';
input.inputMode = 'numeric';
input.value = state.input_value || '';
input.placeholder = 'Digite a quantidade';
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

input.addEventListener('focus', () => {
  input.style.borderColor = '#2563eb';
});
input.addEventListener('blur', () => {
  input.style.borderColor = '#cbd5e1';
});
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

inputWrapper.appendChild(input);
containerEl.appendChild(inputWrapper);
},
      validate: function(state) {
const rawVal = String((state && (state.input_value || state.input)) || '').trim().toLowerCase();
const normalizedVal = rawVal.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

if (!normalizedVal) {
  return {
    isCorrect: false,
    title: 'Digite um valor',
    message: 'Insira o número de fichas que sobrarão na mesa para verificar sua resposta.'
  };
}

if (normalizedVal === '1' || normalizedVal === 'uma') {
  return {
    isCorrect: true,
    title: 'Raciocínio impecável',
    message: 'Como temos 6 caixas, usamos 6 das 7 fichas para entregar exatamente uma ficha nova a cada caixa. Sobra apenas 1 ficha, que agora sim é menor que 6 e representa o resto legítimo!'
  };
}

state.error_count = (state.error_count || 0) + 1;

if (state.error_count >= 3) {
  return {
    isCorrect: false,
    advance: true,
    title: 'Resposta Correta',
    message: 'A resposta correta é: 1. Como temos 6 caixas, usamos 6 das 7 fichas para entregar exatamente uma ficha nova a cada caixa, restando apenas 1 ficha na mesa.'
  };
}

if (normalizedVal === '7' || normalizedVal === 'sete') {
  return {
    isCorrect: false,
    title: 'A partilha ainda não acabou',
    message: 'Com 7 fichas na mesa e 6 caixas esperando, você ainda consegue entregar mais uma ficha para cada caixa. Quantas fichas restam depois dessa entrega?'
  };
}

if (normalizedVal === '0' || normalizedVal === 'zero') {
  return {
    isCorrect: false,
    title: 'Faça a conta das fichas',
    message: 'Você tinha 7 fichas na mesa. Se você gastar 6 fichas para dar uma a cada caixa, sobrará alguma coisa?'
  };
}

return {
  isCorrect: false,
  title: 'Complete a rodada pendente',
  message: 'Subtraia uma ficha para cada uma das 6 caixas a partir das 7 fichas que estavam na mesa e veja o que resta.'
};
}
    }
  ]
};
