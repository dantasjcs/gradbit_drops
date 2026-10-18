/**
 * Módulo de Lição Interativa: O Papel das Partes Iguais e o Denominador
 * Curso: o-sentido-da-partilha
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "o-sentido-da-partilha",
  lessonId: "o-papel-das-partes-iguais",
  title: "O Papel das Partes Iguais e o Denominador",
  description: "Descubra por que a igualdade das partes é indispensável para criar uma medida confiável e compreenda a função fundamental do denominador na representação de frações.",
  steps: [
    {
      stepId: "step-1-confronto-de-particoes",
      stepType: "hotspot_click",
      title: "A Procura da Medida Justa",
      pedagogicalIntent: "Perceber visualmente que a contagem simples de pedaços só tem validade matemática quando todas as divisões possuem rigorosamente a mesma área.",
      hook: "Dois amigos dividiram barras idênticas de chocolate em quatro pedaços, mas algo parece muito estranho ao comparar o resultado.",
      instruction: "Toque sobre a barra em que a afirmação 'cada pedaço é um quarto do total' expressa a realidade geométrica com exatidão.",
      fillBlankTarget: "",
      initialState: {"selectedHotspot": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto';
svg.style.overflow = 'visible';

const style = document.createElement('style');
style.textContent = `
  .hotspot-zone { cursor: pointer; transition: filter 0.18s ease; }
  .hotspot-zone:hover { filter: brightness(1.04) drop-shadow(0 4px 8px rgba(15, 23, 42, 0.1)); }
`;
svg.appendChild(style);

function createBarGroup(id, label, yPos, segments, isSelected) {
  const g = document.createElementNS(svgNS, 'g');
  g.setAttribute('class', 'hotspot-zone' + (isSelected ? ' selected' : ''));
  g.setAttribute('data-hotspot-id', id);

  const hitRect = document.createElementNS(svgNS, 'rect');
  hitRect.setAttribute('x', '10');
  hitRect.setAttribute('y', String(yPos - 10));
  hitRect.setAttribute('width', '360');
  hitRect.setAttribute('height', '84');
  hitRect.setAttribute('rx', '14');
  hitRect.setAttribute('fill', isSelected ? '#eff6ff' : 'transparent');
  hitRect.setAttribute('stroke', isSelected ? '#2563eb' : 'transparent');
  hitRect.setAttribute('stroke-width', '2.5');
  g.appendChild(hitRect);

  const labelText = document.createElementNS(svgNS, 'text');
  labelText.setAttribute('x', '38');
  labelText.setAttribute('y', String(yPos + 32));
  labelText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  labelText.setAttribute('font-size', '20');
  labelText.setAttribute('font-weight', '700');
  labelText.setAttribute('fill', isSelected ? '#2563eb' : '#1e293b');
  labelText.setAttribute('text-anchor', 'middle');
  labelText.setAttribute('dominant-baseline', 'central');
  labelText.textContent = label;
  g.appendChild(labelText);

  const shadowRect = document.createElementNS(svgNS, 'rect');
  shadowRect.setAttribute('x', '76');
  shadowRect.setAttribute('y', String(yPos + 5));
  shadowRect.setAttribute('width', '280');
  shadowRect.setAttribute('height', '64');
  shadowRect.setAttribute('rx', '10');
  shadowRect.setAttribute('fill', '#cbd5e1');
  g.appendChild(shadowRect);

  const baseRect = document.createElementNS(svgNS, 'rect');
  baseRect.setAttribute('x', '76');
  baseRect.setAttribute('y', String(yPos));
  baseRect.setAttribute('width', '280');
  baseRect.setAttribute('height', '64');
  baseRect.setAttribute('rx', '10');
  baseRect.setAttribute('fill', isSelected ? '#dbeafe' : '#f8fafc');
  baseRect.setAttribute('stroke', isSelected ? '#2563eb' : '#334155');
  baseRect.setAttribute('stroke-width', isSelected ? '3' : '2.5');
  g.appendChild(baseRect);

  let currentX = 76;
  for (let i = 0; i < segments.length - 1; i++) {
    currentX += segments[i];
    const line = document.createElementNS(svgNS, 'line');
    line.setAttribute('x1', String(currentX));
    line.setAttribute('y1', String(yPos));
    line.setAttribute('x2', String(currentX));
    line.setAttribute('y2', String(yPos + 64));
    line.setAttribute('stroke', isSelected ? '#2563eb' : '#475569');
    line.setAttribute('stroke-width', '2.5');
    line.setAttribute('stroke-dasharray', '5,4');
    g.appendChild(line);
  }

  let segStartX = 76;
  for (let i = 0; i < segments.length; i++) {
    const w = segments[i];
    if (w >= 34) {
      const innerBlock = document.createElementNS(svgNS, 'rect');
      innerBlock.setAttribute('x', String(segStartX + 6));
      innerBlock.setAttribute('y', String(yPos + 10));
      innerBlock.setAttribute('width', String(w - 12));
      innerBlock.setAttribute('height', '44');
      innerBlock.setAttribute('rx', '5');
      innerBlock.setAttribute('fill', isSelected ? '#93c5fd' : '#e2e8f0');
      innerBlock.setAttribute('opacity', '0.65');
      g.appendChild(innerBlock);
    }
    segStartX += w;
  }

  g.addEventListener('click', () => {
    helpers.playSound('click');
    state.selectedHotspot = id;
    onInteract(Object.assign({}, state, { selectedHotspot: id }));
    renderBars();
  });

  return g;
}

const barsContainer = document.createElementNS(svgNS, 'g');
svg.appendChild(barsContainer);

function renderBars() {
  barsContainer.innerHTML = '';
  const barA = createBarGroup('spot-desigual', 'A', 30, [28, 112, 42, 98], state.selectedHotspot === 'spot-desigual');
  const barB = createBarGroup('spot-igual', 'B', 150, [70, 70, 70, 70], state.selectedHotspot === 'spot-igual');
  barsContainer.appendChild(barA);
  barsContainer.appendChild(barB);
}

renderBars();
containerEl.appendChild(svg);
},
      validate: function(state) {
if (!state || !state.selectedHotspot) {
  return {
    isCorrect: false,
    title: 'Selecione uma barra',
    message: 'Toque diretamente sobre a barra A ou sobre a barra B para registrar sua análise.'
  };
}
if (state.selectedHotspot === 'spot-igual') {
  return {
    isCorrect: true,
    title: 'Critério de congruência reconhecido',
    message: 'Apenas na barra com divisões rigorosamente iguais cada fatia representa a mesma porção do todo. Quando os pedaços são de tamanhos diferentes, contar a quantidade de fatias perde o sentido matemático porque um pedaço não equivale ao outro.'
  };
}
if (state.selectedHotspot === 'spot-desigual') {
  return {
    isCorrect: false,
    title: 'Observe a extensão de cada fatia',
    message: 'A Barra A também tem quatro partes no total, mas será que todas as quatro partes cobrem a mesma quantidade de chocolate? Se alguém ficasse com o menor pedaço e outro com o maior, a partilha seria equivalente?'
  };
}
return {
  isCorrect: false,
  title: 'Compare os segmentos',
  message: 'Analise a largura interna de cada fatia em ambas as barras. Apenas uma das opções garante que qualquer pedaço escolhido contenha exatamente a mesma quantidade.'
};
}
    },
    {
      stepId: "step-2-alinhamento-do-divisor",
      stepType: "svg_interactive",
      title: "Calibrando a Metade Perfeita",
      pedagogicalIntent: "Construir a intuição tátil de congruência ao manipular uma divisória móvel até equilibrar perfeitamente duas partes de um mesmo todo.",
      hook: "Uma divisória colocada fora do lugar transforma uma partilha justa em uma ilusão.",
      instruction: "Arraste a linha divisória central da barra até que os dois compartimentos fiquem com dimensões rigorosamente idênticas.",
      fillBlankTarget: "",
      initialState: {"dividerPosition": 100},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const currentPos = typeof state.dividerPosition === 'number' ? state.dividerPosition : 100;
state.dividerPosition = currentPos;

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 250');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

const barX = 40;
const barY = 78;
const barW = 300;
const barH = 68;

const shadowTray = document.createElementNS(svgNS, 'rect');
shadowTray.setAttribute('x', String(barX));
shadowTray.setAttribute('y', String(barY + 6));
shadowTray.setAttribute('width', String(barW));
shadowTray.setAttribute('height', String(barH));
shadowTray.setAttribute('rx', '12');
shadowTray.setAttribute('fill', '#cbd5e1');
svg.appendChild(shadowTray);

const leftChamber = document.createElementNS(svgNS, 'rect');
leftChamber.setAttribute('x', String(barX));
leftChamber.setAttribute('y', String(barY));
leftChamber.setAttribute('height', String(barH));
leftChamber.setAttribute('rx', '10');
leftChamber.setAttribute('fill', '#eff6ff');
svg.appendChild(leftChamber);

const rightChamber = document.createElementNS(svgNS, 'rect');
rightChamber.setAttribute('y', String(barY));
rightChamber.setAttribute('height', String(barH));
rightChamber.setAttribute('rx', '10');
rightChamber.setAttribute('fill', '#f8fafc');
svg.appendChild(rightChamber);

const trayOutline = document.createElementNS(svgNS, 'rect');
trayOutline.setAttribute('x', String(barX));
trayOutline.setAttribute('y', String(barY));
trayOutline.setAttribute('width', String(barW));
trayOutline.setAttribute('height', String(barH));
trayOutline.setAttribute('rx', '12');
trayOutline.setAttribute('fill', 'none');
trayOutline.setAttribute('stroke', '#334155');
trayOutline.setAttribute('stroke-width', '3');
svg.appendChild(trayOutline);

for (let t = 50; t <= 250; t += 50) {
  const tick = document.createElementNS(svgNS, 'line');
  tick.setAttribute('x1', String(barX + t));
  tick.setAttribute('y1', String(barY + barH));
  tick.setAttribute('x2', String(barX + t));
  tick.setAttribute('y2', String(barY + barH + 8));
  tick.setAttribute('stroke', '#94a3b8');
  tick.setAttribute('stroke-width', '2');
  svg.appendChild(tick);
}

function createDisplayBox(x, y) {
  const g = document.createElementNS(svgNS, 'g');
  const bg = document.createElementNS(svgNS, 'rect');
  bg.setAttribute('x', String(x));
  bg.setAttribute('y', String(y));
  bg.setAttribute('width', '128');
  bg.setAttribute('height', '52');
  bg.setAttribute('rx', '10');
  bg.setAttribute('fill', '#ffffff');
  bg.setAttribute('stroke', '#cbd5e1');
  bg.setAttribute('stroke-width', '2');
  g.appendChild(bg);

  const valText = document.createElementNS(svgNS, 'text');
  valText.setAttribute('x', String(x + 64));
  valText.setAttribute('y', String(y + 26));
  valText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  valText.setAttribute('font-size', '26');
  valText.setAttribute('font-weight', '700');
  valText.setAttribute('fill', '#0f172a');
  valText.setAttribute('text-anchor', 'middle');
  valText.setAttribute('dominant-baseline', 'central');
  g.appendChild(valText);
  return { g, valText };
}

const leftDisp = createDisplayBox(46, 174);
const rightDisp = createDisplayBox(206, 174);
svg.appendChild(leftDisp.g);
svg.appendChild(rightDisp.g);

const trackHitArea = document.createElementNS(svgNS, 'rect');
trackHitArea.setAttribute('x', String(barX));
trackHitArea.setAttribute('y', String(barY - 26));
trackHitArea.setAttribute('width', String(barW));
trackHitArea.setAttribute('height', String(barH + 34));
trackHitArea.setAttribute('rx', '12');
trackHitArea.setAttribute('fill', 'transparent');
trackHitArea.setAttribute('pointer-events', 'all');
trackHitArea.style.cursor = 'pointer';
svg.appendChild(trackHitArea);

const bladeGroup = document.createElementNS(svgNS, 'g');
bladeGroup.style.cursor = 'grab';

const bladeLine = document.createElementNS(svgNS, 'rect');
bladeLine.setAttribute('y', String(barY - 18));
bladeLine.setAttribute('width', '6');
bladeLine.setAttribute('height', String(barH + 26));
bladeLine.setAttribute('rx', '3');
bladeLine.setAttribute('fill', '#1e293b');
bladeGroup.appendChild(bladeLine);

const handleHalo = document.createElementNS(svgNS, 'circle');
handleHalo.setAttribute('cy', String(barY - 22));
handleHalo.setAttribute('r', '26');
handleHalo.setAttribute('fill', '#2563eb');
handleHalo.setAttribute('opacity', '0.18');
bladeGroup.appendChild(handleHalo);

const handleCircle = document.createElementNS(svgNS, 'circle');
handleCircle.setAttribute('cy', String(barY - 22));
handleCircle.setAttribute('r', '18');
handleCircle.setAttribute('fill', '#2563eb');
handleCircle.setAttribute('stroke', '#ffffff');
handleCircle.setAttribute('stroke-width', '2.5');
bladeGroup.appendChild(handleCircle);

const gripLine1 = document.createElementNS(svgNS, 'line');
gripLine1.setAttribute('y1', String(barY - 27));
gripLine1.setAttribute('y2', String(barY - 17));
gripLine1.setAttribute('stroke', '#ffffff');
gripLine1.setAttribute('stroke-width', '2');
gripLine1.setAttribute('stroke-linecap', 'round');
bladeGroup.appendChild(gripLine1);

const gripLine2 = document.createElementNS(svgNS, 'line');
gripLine2.setAttribute('y1', String(barY - 27));
gripLine2.setAttribute('y2', String(barY - 17));
gripLine2.setAttribute('stroke', '#ffffff');
gripLine2.setAttribute('stroke-width', '2');
gripLine2.setAttribute('stroke-linecap', 'round');
bladeGroup.appendChild(gripLine2);

const touchCircle = document.createElementNS(svgNS, 'circle');
touchCircle.setAttribute('cy', String(barY - 10));
touchCircle.setAttribute('r', '34');
touchCircle.setAttribute('fill', 'transparent');
touchCircle.setAttribute('pointer-events', 'all');
bladeGroup.appendChild(touchCircle);

svg.appendChild(bladeGroup);

function updateVisuals(pos) {
  const clamped = Math.max(50, Math.min(250, Math.round(pos)));
  const xCoord = barX + clamped;
  bladeLine.setAttribute('x', String(xCoord - 3));
  handleHalo.setAttribute('cx', String(xCoord));
  handleCircle.setAttribute('cx', String(xCoord));
  gripLine1.setAttribute('x1', String(xCoord - 3));
  gripLine1.setAttribute('x2', String(xCoord - 3));
  gripLine2.setAttribute('x1', String(xCoord + 3));
  gripLine2.setAttribute('x2', String(xCoord + 3));
  touchCircle.setAttribute('cx', String(xCoord));

  leftChamber.setAttribute('width', String(clamped));
  rightChamber.setAttribute('x', String(xCoord));
  rightChamber.setAttribute('width', String(barW - clamped));

  leftDisp.valText.textContent = String(clamped);
  rightDisp.valText.textContent = String(barW - clamped);
}

updateVisuals(currentPos);

let lastTickVal = currentPos;
function handlePosChange(newPos, isSnapCheck) {
  let finalPos = Math.max(50, Math.min(250, Math.round(newPos)));
  if (isSnapCheck && Math.abs(finalPos - 150) <= 5) {
    if (lastTickVal !== 150) helpers.playSound('snap');
    finalPos = 150;
    lastTickVal = 150;
  } else if (Math.abs(finalPos - lastTickVal) >= 10) {
    helpers.playSound('tick');
    lastTickVal = finalPos;
  }
  state.dividerPosition = finalPos;
  updateVisuals(finalPos);
  onInteract(Object.assign({}, state, { dividerPosition: finalPos }));
}

function getSvgPos(e) {
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
  return svgP.x - barX;
}

let isDragging = false;

function startDrag(e) {
  isDragging = true;
  bladeGroup.style.cursor = 'grabbing';
  try {
    bladeGroup.setPointerCapture(e.pointerId);
  } catch (_) {}
  helpers.playSound('grab');
}

function stopDrag(e) {
  if (!isDragging) return;
  isDragging = false;
  bladeGroup.style.cursor = 'grab';
  try {
    bladeGroup.releasePointerCapture(e.pointerId);
  } catch (_) {}
  helpers.playSound('release');
}

trackHitArea.addEventListener('pointerdown', (e) => {
  handlePosChange(getSvgPos(e), true);
  startDrag(e);
});

bladeGroup.addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  startDrag(e);
});

bladeGroup.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  handlePosChange(getSvgPos(e), true);
});

bladeGroup.addEventListener('pointerup', stopDrag);
bladeGroup.addEventListener('pointercancel', stopDrag);

containerEl.appendChild(svg);
},
      validate: function(state) {
const pos = state && typeof state.dividerPosition === 'number' ? state.dividerPosition : 100;
if (pos >= 145 && pos <= 155) {
  return {
    isCorrect: true,
    title: 'Equilíbrio de áreas alcançado',
    message: 'Ao posicionar a divisória exatamente no ponto médio, você garantiu que cada parte seja uma réplica fiel da outra em tamanho. Essa equivalência rigorosa é a única condição que autoriza chamar cada lado de uma metade.'
  };
}
if (pos < 145) {
  return {
    isCorrect: false,
    title: 'Desequilíbrio à esquerda',
    message: 'Observe os valores dimensionais nos mostradores sob a barra. O compartimento da esquerda ainda ocupa menos espaço do que o da direita. Desloque a divisória para o centro.'
  };
}
return {
  isCorrect: false,
  title: 'Desequilíbrio à direita',
  message: 'A divisória avançou além do ponto de equilíbrio. Para que ambas as fatias sejam rigorosamente justas, as duas metades precisam ter a mesma medida.'
};
}
    },
    {
      stepId: "step-3-o-colapso-da-linguagem",
      stepType: "multiple_choice",
      title: "O Dilema da Linguagem",
      pedagogicalIntent: "Desconstruir o equívoco de contar fatias arbitrariamente e compreender que a unidade de medida fracionária perde todo o significado se as partes forem dissimilares.",
      hook: "Dizer 'eu comi 3 fatias de uma torta' informa a quantidade real que você consumiu?",
      instruction: "Avalie a afirmação acima e selecione a análise que explica por que a igualdade das partes é indispensável na matemática.",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 185');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 12px';

function drawPie(cx, cy, r, anglesDeg, label) {
  const g = document.createElementNS(svgNS, 'g');
  const shadow = document.createElementNS(svgNS, 'circle');
  shadow.setAttribute('cx', String(cx));
  shadow.setAttribute('cy', String(cy + 6));
  shadow.setAttribute('r', String(r));
  shadow.setAttribute('fill', '#cbd5e1');
  g.appendChild(shadow);

  const rim = document.createElementNS(svgNS, 'circle');
  rim.setAttribute('cx', String(cx));
  rim.setAttribute('cy', String(cy));
  rim.setAttribute('r', String(r));
  rim.setAttribute('fill', '#f8fafc');
  rim.setAttribute('stroke', '#0f172a');
  rim.setAttribute('stroke-width', '2.5');
  g.appendChild(rim);

  const inner = document.createElementNS(svgNS, 'circle');
  inner.setAttribute('cx', String(cx));
  inner.setAttribute('cy', String(cy));
  inner.setAttribute('r', String(r - 8));
  inner.setAttribute('fill', '#eff6ff');
  inner.setAttribute('stroke', '#93c5fd');
  inner.setAttribute('stroke-width', '1.5');
  g.appendChild(inner);

  let currentAngle = -90;
  anglesDeg.forEach((deg) => {
    const rad = (currentAngle * Math.PI) / 180;
    const x2 = cx + r * Math.cos(rad);
    const y2 = cy + r * Math.sin(rad);
    const line = document.createElementNS(svgNS, 'line');
    line.setAttribute('x1', String(cx));
    line.setAttribute('y1', String(cy));
    line.setAttribute('x2', String(x2));
    line.setAttribute('y2', String(y2));
    line.setAttribute('stroke', '#0f172a');
    line.setAttribute('stroke-width', '2.5');
    g.appendChild(line);
    currentAngle += deg;
  });

  const txt = document.createElementNS(svgNS, 'text');
  txt.setAttribute('x', String(cx));
  txt.setAttribute('y', String(cy + r + 26));
  txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  txt.setAttribute('font-size', '18');
  txt.setAttribute('font-weight', '700');
  txt.setAttribute('fill', '#334155');
  txt.setAttribute('text-anchor', 'middle');
  txt.textContent = label;
  g.appendChild(txt);

  return g;
}

svg.appendChild(drawPie(105, 78, 56, [30, 150, 80, 100], 'Torta 1'));
svg.appendChild(drawPie(275, 78, 56, [90, 90, 90, 90], 'Torta 2'));
containerEl.appendChild(svg);

const options = [
  {
    id: 'opt-1',
    text: 'Sim, pois saber o número de pedaços sempre basta para determinar o total consumido, qualquer que seja o corte.'
  },
  {
    id: 'opt-2',
    text: 'Não, pois se as fatias tiverem tamanhos desiguais, contar pedaços não serve como medida confiável do total.'
  },
  {
    id: 'opt-3',
    text: 'Sim, contanto que o objeto original tenha formato redondo e simétrico.'
  }
];

const grid = document.createElement('div');
grid.className = 'options-grid';
options.forEach((opt) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.setAttribute('data-opt-id', opt.id);
  btn.className = 'option-card' + (state.selectedOption === opt.id ? ' selected' : '');
  btn.innerHTML = '<span class="option-text">' + opt.text + '</span>';
  btn.addEventListener('click', () => {
    helpers.playSound('click');
    state.selectedOption = opt.id;
    onInteract(Object.assign({}, state, { selectedOption: opt.id }));
    grid.querySelectorAll('.option-card').forEach((b) => b.classList.remove('selected'));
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
    title: 'Unidade de contagem consistente',
    message: 'Exatamente. Em matemática, só podemos somar ou contar unidades que possuem o mesmo padrão de referência. Se cada pedaço tem um volume diferente, contar 1, 2, 3 mistura medidas distintas e destrói a precisão da informação.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Pense no tamanho dos pedaços',
    message: 'Se uma pessoa comer 3 fatias minúsculas e outra comer 3 fatias gigantescas da mesma torta, as duas comeram a mesma quantidade? Apenas contar a quantidade de pedaços é suficiente quando os tamanhos mudam?'
  };
}
return {
  isCorrect: false,
  title: 'A forma física define a justiça?',
  message: 'Mesmo em uma torta perfeitamente redonda, é possível cortar pedaços de larguras completamente desiguais. O que determina a validade da fração é o tamanho de cada fatia entre si, não o formato externo do objeto.'
};
}
    },
    {
      stepId: "step-4-o-batismo-do-denominador",
      stepType: "conceptual_screen",
      title: "Quem Nomeia a Partilha: O Denominador",
      pedagogicalIntent: "Formalizar o papel epistemológico do denominador como o 'denominador de padrão' que informa a quantidade total de partes iguais em que a unidade de referência foi repartida.",
      hook: "A palavra denominador vem do latim e significa 'aquele que dá o nome'. Mas que nome ele dá à fração?",
      instruction: "Leia a síntese conceitual e examine como o número inferior estabelece a régua da partilha antes de avançar.",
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
svg.style.margin = '0 auto 14px';

const defs = document.createElementNS(svgNS, 'defs');
const marker = document.createElementNS(svgNS, 'marker');
marker.setAttribute('id', 'arrow-blue');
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

const barShadow = document.createElementNS(svgNS, 'rect');
barShadow.setAttribute('x', '44');
barShadow.setAttribute('y', '31');
barShadow.setAttribute('width', '128');
barShadow.setAttribute('height', '190');
barShadow.setAttribute('rx', '12');
barShadow.setAttribute('fill', '#0f172a');
svg.appendChild(barShadow);

const barOuter = document.createElementNS(svgNS, 'rect');
barOuter.setAttribute('x', '40');
barOuter.setAttribute('y', '25');
barOuter.setAttribute('width', '128');
barOuter.setAttribute('height', '190');
barOuter.setAttribute('rx', '12');
barOuter.setAttribute('fill', '#1e293b');
svg.appendChild(barOuter);

for (let i = 0; i < 5; i++) {
  const block = document.createElementNS(svgNS, 'rect');
  block.setAttribute('x', '46');
  block.setAttribute('y', String(31 + i * 36));
  block.setAttribute('width', '116');
  block.setAttribute('height', '32');
  block.setAttribute('rx', '6');
  block.setAttribute('fill', i % 2 === 0 ? '#eff6ff' : '#dbeafe');
  block.setAttribute('stroke', '#2563eb');
  block.setAttribute('stroke-width', '1.8');
  svg.appendChild(block);

  const num = document.createElementNS(svgNS, 'text');
  num.setAttribute('x', '104');
  num.setAttribute('y', String(47 + i * 36));
  num.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  num.setAttribute('font-size', '18');
  num.setAttribute('font-weight', '700');
  num.setAttribute('fill', '#1e40af');
  num.setAttribute('text-anchor', 'middle');
  num.setAttribute('dominant-baseline', 'central');
  num.textContent = String(i + 1);
  svg.appendChild(num);
}

const cardShadow = document.createElementNS(svgNS, 'rect');
cardShadow.setAttribute('x', '224');
cardShadow.setAttribute('y', '41');
cardShadow.setAttribute('width', '120');
cardShadow.setAttribute('height', '170');
cardShadow.setAttribute('rx', '18');
cardShadow.setAttribute('fill', '#cbd5e1');
svg.appendChild(cardShadow);

const cardBody = document.createElementNS(svgNS, 'rect');
cardBody.setAttribute('x', '220');
cardBody.setAttribute('y', '35');
cardBody.setAttribute('width', '120');
cardBody.setAttribute('height', '170');
cardBody.setAttribute('rx', '18');
cardBody.setAttribute('fill', '#f8fafc');
cardBody.setAttribute('stroke', '#1e293b');
cardBody.setAttribute('stroke-width', '2.5');
svg.appendChild(cardBody);

const topPlaceholder = document.createElementNS(svgNS, 'rect');
topPlaceholder.setAttribute('x', '260');
topPlaceholder.setAttribute('y', '55');
topPlaceholder.setAttribute('width', '40');
topPlaceholder.setAttribute('height', '40');
topPlaceholder.setAttribute('rx', '8');
topPlaceholder.setAttribute('fill', '#f1f5f9');
topPlaceholder.setAttribute('stroke', '#94a3b8');
topPlaceholder.setAttribute('stroke-width', '2');
topPlaceholder.setAttribute('stroke-dasharray', '4,4');
svg.appendChild(topPlaceholder);

const fracLine = document.createElementNS(svgNS, 'rect');
fracLine.setAttribute('x', '242');
fracLine.setAttribute('y', '112');
fracLine.setAttribute('width', '76');
fracLine.setAttribute('height', '5');
fracLine.setAttribute('rx', '2.5');
fracLine.setAttribute('fill', '#0f172a');
svg.appendChild(fracLine);

const denomHighlight = document.createElementNS(svgNS, 'circle');
denomHighlight.setAttribute('cx', '280');
denomHighlight.setAttribute('cy', '158');
denomHighlight.setAttribute('r', '28');
denomHighlight.setAttribute('fill', '#eff6ff');
denomHighlight.setAttribute('stroke', '#2563eb');
denomHighlight.setAttribute('stroke-width', '2.5');
svg.appendChild(denomHighlight);

const denomText = document.createElementNS(svgNS, 'text');
denomText.setAttribute('x', '280');
denomText.setAttribute('y', '159');
denomText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
denomText.setAttribute('font-size', '36');
denomText.setAttribute('font-weight', '800');
denomText.setAttribute('fill', '#2563eb');
denomText.setAttribute('text-anchor', 'middle');
denomText.setAttribute('dominant-baseline', 'central');
denomText.textContent = '5';
svg.appendChild(denomText);

const connectArrow = document.createElementNS(svgNS, 'path');
connectArrow.setAttribute('d', 'M 248 158 C 215 158, 205 120, 176 120');
connectArrow.setAttribute('fill', 'none');
connectArrow.setAttribute('stroke', '#2563eb');
connectArrow.setAttribute('stroke-width', '3');
connectArrow.setAttribute('marker-end', 'url(#arrow-blue)');
svg.appendChild(connectArrow);

containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.innerHTML = '<strong>O Denominador:</strong> posicionado abaixo do traço da fração, ele indica em quantas <strong>partes rigorosamente iguais</strong> o todo de referência foi dividido. No exemplo acima, o denominador <strong>5</strong> estabelece que a unidade inteira foi repartida em 5 blocos congruentes.';
containerEl.appendChild(quoteEl);
},
      validate: function(state) {
return {
  isCorrect: true,
  title: 'O papel do denominador compreendido',
  message: 'O número de baixo não conta quantos pedaços você pegou; ele anuncia a escala da divisão. Ele define o tamanho relativo de cada fatia ao informar em quantas partes iguais a unidade inteira foi fatiada.'
};
}
    },
    {
      stepId: "step-5-o-efeito-da-multiplicacao-de-fatias",
      stepType: "multiple_choice",
      title: "Mais Pedaços, Menor Espaço",
      pedagogicalIntent: "Superar o equívoco arraigado de que números maiores no denominador produzem pedaços maiores, deduzindo a relação inversa entre a quantidade de partes e o tamanho de cada fatia individual.",
      hook: "Se mantivermos a mesma barra inteira e aumentarmos o número de baixo de 4 para 10, o que acontece com cada fatia?",
      instruction: "Conecte o papel do denominador à experiência de repartir e selecione a conclusão correta.",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 190');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 12px';

function drawSegmentedBar(yPos, parts, badgeNum) {
  const g = document.createElementNS(svgNS, 'g');
  const xStart = 68;
  const totalW = 290;
  const barH = 44;
  const segW = totalW / parts;

  const badgeBg = document.createElementNS(svgNS, 'rect');
  badgeBg.setAttribute('x', '16');
  badgeBg.setAttribute('y', String(yPos + 2));
  badgeBg.setAttribute('width', '42');
  badgeBg.setAttribute('height', '40');
  badgeBg.setAttribute('rx', '8');
  badgeBg.setAttribute('fill', '#eff6ff');
  badgeBg.setAttribute('stroke', '#2563eb');
  badgeBg.setAttribute('stroke-width', '2');
  g.appendChild(badgeBg);

  const badgeTxt = document.createElementNS(svgNS, 'text');
  badgeTxt.setAttribute('x', '37');
  badgeTxt.setAttribute('y', String(yPos + 22));
  badgeTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  badgeTxt.setAttribute('font-size', '20');
  badgeTxt.setAttribute('font-weight', '700');
  badgeTxt.setAttribute('fill', '#2563eb');
  badgeTxt.setAttribute('text-anchor', 'middle');
  badgeTxt.setAttribute('dominant-baseline', 'central');
  badgeTxt.textContent = badgeNum;
  g.appendChild(badgeTxt);

  const shadow = document.createElementNS(svgNS, 'rect');
  shadow.setAttribute('x', String(xStart));
  shadow.setAttribute('y', String(yPos + 4));
  shadow.setAttribute('width', String(totalW));
  shadow.setAttribute('height', String(barH));
  shadow.setAttribute('rx', '8');
  shadow.setAttribute('fill', '#cbd5e1');
  g.appendChild(shadow);

  const base = document.createElementNS(svgNS, 'rect');
  base.setAttribute('x', String(xStart));
  base.setAttribute('y', String(yPos));
  base.setAttribute('width', String(totalW));
  base.setAttribute('height', String(barH));
  base.setAttribute('rx', '8');
  base.setAttribute('fill', '#f8fafc');
  g.appendChild(base);

  const firstSlice = document.createElementNS(svgNS, 'rect');
  firstSlice.setAttribute('x', String(xStart));
  firstSlice.setAttribute('y', String(yPos));
  firstSlice.setAttribute('width', String(segW));
  firstSlice.setAttribute('height', String(barH));
  firstSlice.setAttribute('rx', '6');
  firstSlice.setAttribute('fill', '#93c5fd');
  g.appendChild(firstSlice);

  for (let i = 1; i < parts; i++) {
    const lx = xStart + i * segW;
    const line = document.createElementNS(svgNS, 'line');
    line.setAttribute('x1', String(lx));
    line.setAttribute('y1', String(yPos));
    line.setAttribute('x2', String(lx));
    line.setAttribute('y2', String(yPos + barH));
    line.setAttribute('stroke', '#334155');
    line.setAttribute('stroke-width', '2');
    g.appendChild(line);
  }

  const border = document.createElementNS(svgNS, 'rect');
  border.setAttribute('x', String(xStart));
  border.setAttribute('y', String(yPos));
  border.setAttribute('width', String(totalW));
  border.setAttribute('height', String(barH));
  border.setAttribute('rx', '8');
  border.setAttribute('fill', 'none');
  border.setAttribute('stroke', '#1e293b');
  border.setAttribute('stroke-width', '2.5');
  g.appendChild(border);

  return g;
}

svg.appendChild(drawSegmentedBar(28, 4, '/4'));
svg.appendChild(drawSegmentedBar(110, 10, '/10'));
containerEl.appendChild(svg);

const options = [
  {
    id: 'opt-1',
    text: 'Cada fatia individual fica menor, porque a mesma barra teve que ser dividida entre mais partes iguais.'
  },
  {
    id: 'opt-2',
    text: 'Cada fatia individual fica maior, porque o número 10 é maior do que o número 4.'
  },
  {
    id: 'opt-3',
    text: 'O tamanho de cada fatia permanece idêntico, pois a barra de chocolate original não mudou de tamanho.'
  }
];

const grid = document.createElement('div');
grid.className = 'options-grid';
options.forEach((opt) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.setAttribute('data-opt-id', opt.id);
  btn.className = 'option-card' + (state.selectedOption === opt.id ? ' selected' : '');
  btn.innerHTML = '<span class="option-text">' + opt.text + '</span>';
  btn.addEventListener('click', () => {
    helpers.playSound('click');
    state.selectedOption = opt.id;
    onInteract(Object.assign({}, state, { selectedOption: opt.id }));
    grid.querySelectorAll('.option-card').forEach((b) => b.classList.remove('selected'));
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
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: true,
    title: 'Relação inversa consolidada',
    message: 'Brilhante dedução. Como o tamanho da barra inteira é fixo, quanto maior for o número de partes iguais exigidas pelo denominador, menor precisará ser o tamanho de cada uma dessas partes para que todas caibam no mesmo espaço inteiro.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Cuidado com o reflexo dos números inteiros',
    message: 'Com números naturais, 10 chocolates é mais do que 4 chocolates. Mas na posição de denominador, o 10 representa o número de fatias que disputam o mesmo chocolate inteiro. Repartir entre 10 pessoas deixa cada pedaço maior ou menor do que repartir entre 4?'
  };
}
return {
  isCorrect: false,
  title: 'Compare as fatias destacadas',
  message: 'A barra inteira manteve seu tamanho total, mas observe a largura de uma única fatia individual na barra com 4 divisões comparada com uma fatia da barra com 10 divisões. Elas têm a mesma extensão?'
};
}
    }
  ]
};
