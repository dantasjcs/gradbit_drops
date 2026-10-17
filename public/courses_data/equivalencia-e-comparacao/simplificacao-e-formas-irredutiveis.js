/**
 * Módulo de Lição Interativa: Juntando Pedaços: A Arte de Simplificar
 * Curso: equivalencia-e-comparacao
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "equivalencia-e-comparacao",
  lessonId: "simplificacao-e-formas-irredutiveis",
  title: "Juntando Pedaços: A Arte de Simplificar",
  description: "Descubra o caminho de volta: como juntar pedacinhos pequenos em fatias maiores para encontrar a fração mais simples e elegante.",
  steps: [
    {
      stepId: "step-1-fundir-pedacos",
      stepType: "svg_interactive",
      title: "Reunindo os pedaços",
      pedagogicalIntent: "Perceber visual e intuitivamente que juntar pedaços adjacentes de mesmo tamanho reduz a quantidade de fatias sem alterar a porção total de comida.",
      hook: "Na lição anterior, você viu que fatiar mais pedaços aumenta os números da fração. Mas e se percorrermos o caminho inverso?",
      instruction: "Arraste a barra deslizante para agrupar os 4 pedaços menores destacados em fatias maiores de 2 em 2.",
      fillBlankTarget: "",
      initialState: {"groupSize": 1, "sliderProgress": 0},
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

const groupSize = state.groupSize || 1;
const progress = typeof state.sliderProgress === 'number' ? state.sliderProgress : (groupSize === 2 ? 1 : 0);

// Rótulo superior com a fração atual
const fracText = document.createElementNS(svgNS, 'text');
fracText.setAttribute('x', '190');
fracText.setAttribute('y', '34');
fracText.setAttribute('text-anchor', 'middle');
fracText.setAttribute('dominant-baseline', 'central');
fracText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
fracText.setAttribute('font-size', '28');
fracText.setAttribute('font-weight', '700');
fracText.setAttribute('fill', '#0f172a');
fracText.textContent = groupSize === 2 ? '2/4' : '4/8';
svg.appendChild(fracText);

// Sombra da barra principal (Estilo Editorial Flat)
const barShadow = document.createElementNS(svgNS, 'rect');
barShadow.setAttribute('x', '30');
barShadow.setAttribute('y', '74');
barShadow.setAttribute('width', '320');
barShadow.setAttribute('height', '68');
barShadow.setAttribute('rx', '12');
barShadow.setAttribute('fill', '#0f172a');
svg.appendChild(barShadow);

// Definição de clipPath para manter os cantos arredondados perfeitos
const defs = document.createElementNS(svgNS, 'defs');
const clipPath = document.createElementNS(svgNS, 'clipPath');
clipPath.setAttribute('id', 'bar-clip-step1');
const clipRect = document.createElementNS(svgNS, 'rect');
clipRect.setAttribute('x', '30');
clipRect.setAttribute('y', '68');
clipRect.setAttribute('width', '320');
clipRect.setAttribute('height', '68');
clipRect.setAttribute('rx', '12');
clipPath.appendChild(clipRect);
defs.appendChild(clipPath);
svg.appendChild(defs);

const barGroup = document.createElementNS(svgNS, 'g');
barGroup.setAttribute('clip-path', 'url(#bar-clip-step1)');

// Metade destacada (4 pedaços de 8 ou 2 de 4)
const highlightedPart = document.createElementNS(svgNS, 'rect');
highlightedPart.setAttribute('x', '30');
highlightedPart.setAttribute('y', '68');
highlightedPart.setAttribute('width', '160');
highlightedPart.setAttribute('height', '68');
highlightedPart.setAttribute('fill', '#f59e0b');
barGroup.appendChild(highlightedPart);

// Brilho superior sutil na parte âmbar
const highlightShine = document.createElementNS(svgNS, 'rect');
highlightShine.setAttribute('x', '30');
highlightShine.setAttribute('y', '68');
highlightShine.setAttribute('width', '160');
highlightShine.setAttribute('height', '10');
highlightShine.setAttribute('fill', '#fbbf24');
barGroup.appendChild(highlightShine);

// Metade neutra
const emptyPart = document.createElementNS(svgNS, 'rect');
emptyPart.setAttribute('x', '190');
emptyPart.setAttribute('y', '68');
emptyPart.setAttribute('width', '160');
emptyPart.setAttribute('height', '68');
emptyPart.setAttribute('fill', '#1e293b');
barGroup.appendChild(emptyPart);

// Divisórias internas (7 linhas para 8 fatias)
const oddLines = [];
for (let i = 1; i < 8; i++) {
  const xPos = 30 + i * 40;
  const line = document.createElementNS(svgNS, 'line');
  line.setAttribute('x1', String(xPos));
  line.setAttribute('y1', '68');
  line.setAttribute('x2', String(xPos));
  line.setAttribute('y2', '136');
  line.setAttribute('stroke', '#0f172a');
  line.setAttribute('stroke-width', i % 2 === 0 ? '3' : '2.5');
  if (i % 2 !== 0) {
    line.setAttribute('stroke-dasharray', '4,3');
    line.setAttribute('opacity', String(1 - progress));
    oddLines.push(line);
  }
  barGroup.appendChild(line);
}
svg.appendChild(barGroup);

// Contorno externo nítido da barra
const barBorder = document.createElementNS(svgNS, 'rect');
barBorder.setAttribute('x', '30');
barBorder.setAttribute('y', '68');
barBorder.setAttribute('width', '320');
barBorder.setAttribute('height', '68');
barBorder.setAttribute('rx', '12');
barBorder.setAttribute('fill', 'none');
barBorder.setAttribute('stroke', '#0f172a');
barBorder.setAttribute('stroke-width', '3');
svg.appendChild(barBorder);

// Trilho do controle deslizante integrado ao SVG
const trackX1 = 90;
const trackX2 = 290;
const trackY = 205;

const trackBg = document.createElementNS(svgNS, 'line');
trackBg.setAttribute('x1', String(trackX1));
trackBg.setAttribute('y1', String(trackY));
trackBg.setAttribute('x2', String(trackX2));
trackBg.setAttribute('y2', String(trackY));
trackBg.setAttribute('stroke', '#cbd5e1');
trackBg.setAttribute('stroke-width', '6');
trackBg.setAttribute('stroke-linecap', 'round');
svg.appendChild(trackBg);

const trackFill = document.createElementNS(svgNS, 'line');
trackFill.setAttribute('x1', String(trackX1));
trackFill.setAttribute('y1', String(trackY));
trackFill.setAttribute('x2', String(trackX1 + progress * (trackX2 - trackX1)));
trackFill.setAttribute('y2', String(trackY));
trackFill.setAttribute('stroke', '#2563eb');
trackFill.setAttribute('stroke-width', '6');
trackFill.setAttribute('stroke-linecap', 'round');
svg.appendChild(trackFill);

// Marcadores de extremidade (1 em 1 e 2 em 2)
[trackX1, trackX2].forEach((tx, idx) => {
  const tick = document.createElementNS(svgNS, 'circle');
  tick.setAttribute('cx', String(tx));
  tick.setAttribute('cy', String(trackY));
  tick.setAttribute('r', '6');
  tick.setAttribute('fill', '#94a3b8');
  svg.appendChild(tick);

  const lbl = document.createElementNS(svgNS, 'text');
  lbl.setAttribute('x', String(tx));
  lbl.setAttribute('y', String(trackY + 32));
  lbl.setAttribute('text-anchor', 'middle');
  lbl.setAttribute('dominant-baseline', 'central');
  lbl.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  lbl.setAttribute('font-size', '18');
  lbl.setAttribute('font-weight', '700');
  lbl.setAttribute('fill', '#334155');
  lbl.textContent = idx === 0 ? '1 em 1' : '2 em 2';
  svg.appendChild(lbl);
});

// Alça arrastável com área de toque mínima de 56px (r=28)
const handleGroup = document.createElementNS(svgNS, 'g');
handleGroup.style.cursor = 'grab';
const currentX = trackX1 + progress * (trackX2 - trackX1);

const handleHalo = document.createElementNS(svgNS, 'circle');
handleHalo.setAttribute('cx', String(currentX));
handleHalo.setAttribute('cy', String(trackY));
handleHalo.setAttribute('r', '26');
handleHalo.setAttribute('fill', '#2563eb');
handleHalo.setAttribute('opacity', '0.18');
handleGroup.appendChild(handleHalo);

const handleVis = document.createElementNS(svgNS, 'circle');
handleVis.setAttribute('cx', String(currentX));
handleVis.setAttribute('cy', String(trackY));
handleVis.setAttribute('r', '18');
handleVis.setAttribute('fill', '#2563eb');
handleVis.setAttribute('stroke', '#ffffff');
handleVis.setAttribute('stroke-width', '2.5');
handleGroup.appendChild(handleVis);

const handleTouch = document.createElementNS(svgNS, 'circle');
handleTouch.setAttribute('cx', String(currentX));
handleTouch.setAttribute('cy', String(trackY));
handleTouch.setAttribute('r', '28');
handleTouch.setAttribute('fill', 'transparent');
handleGroup.appendChild(handleTouch);
svg.appendChild(handleGroup);

let isDragging = false;
let lastGroup = groupSize;

function updateVisuals(prog, snappedGroup) {
  const cx = trackX1 + prog * (trackX2 - trackX1);
  handleHalo.setAttribute('cx', String(cx));
  handleVis.setAttribute('cx', String(cx));
  handleTouch.setAttribute('cx', String(cx));
  trackFill.setAttribute('x2', String(cx));
  oddLines.forEach(line => {
    line.setAttribute('opacity', String(Math.max(0, 1 - prog)));
  });
  fracText.textContent = snappedGroup === 2 ? '2/4' : '4/8';
}

function getProgressFromEvent(e) {
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
  return Math.max(0, Math.min(1, (svgP.x - trackX1) / (trackX2 - trackX1)));
}

svg.addEventListener('pointerdown', (e) => {
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
  if (svgP.y >= 160 && svgP.y <= 250) {
    isDragging = true;
    svg.setPointerCapture(e.pointerId);
    helpers.playSound('grab');
    const prog = getProgressFromEvent(e);
    const gSize = prog >= 0.5 ? 2 : 1;
    updateVisuals(prog, gSize);
  }
});

svg.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  const prog = getProgressFromEvent(e);
  const gSize = prog >= 0.5 ? 2 : 1;
  if (gSize !== lastGroup) {
    helpers.playSound('tick');
    lastGroup = gSize;
  }
  updateVisuals(prog, gSize);
});

function finishDrag(e) {
  if (!isDragging) return;
  isDragging = false;
  const prog = getProgressFromEvent(e);
  const finalGroup = prog >= 0.5 ? 2 : 1;
  const finalProg = finalGroup === 2 ? 1 : 0;
  helpers.playSound('snap');
  updateVisuals(finalProg, finalGroup);
  state.groupSize = finalGroup;
  state.sliderProgress = finalProg;
  onInteract(Object.assign({}, state));
}

svg.addEventListener('pointerup', finishDrag);
svg.addEventListener('pointercancel', finishDrag);

containerEl.appendChild(svg);
},
      validate: function(state) {
if (state && state.groupSize === 2) {
  return {
    isCorrect: true,
    title: 'Mesma quantidade, menos divisões',
    message: 'Você reuniu os 4 pedacinhos pequenos em 2 pedaços maiores. A barra inteira, que antes tinha 8 partes, agora se comporta como se tivesse apenas 4 grandes partes. A porção total que você pegou não mudou em nada.'
  };
}
if (state && state.groupSize === 1) {
  return {
    isCorrect: false,
    title: 'Experimente agrupar',
    message: 'Observe o que acontece com as linhas divisórias quando você junta os pedacinhos de dois em dois. A quantidade de recheio muda ou apenas o número de divisões se altera?'
  };
}
return {
  isCorrect: false,
  title: 'Ajuste o agrupamento',
  message: 'Deslize o controle para juntar os pedacinhos de dois em dois e repare em quantas fatias maiores a barra inteira passa a ser dividida.'
};
}
    },
    {
      stepId: "step-2-operacao-inversa",
      stepType: "multiple_choice",
      title: "O segredo matemático do agrupamento",
      pedagogicalIntent: "Deduzir que o agrupamento visual de pedaços corresponde a dividir o numerador e o denominador exatamente pelo mesmo número natural.",
      hook: "Quando você juntou os pedacinhos de 2 em 2, a fração 4/8 se transformou na fração 2/4.",
      instruction: "O que aconteceu simultaneamente com o número de cima e com o número de baixo da fração nessa transformação?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 12px auto';

const defs = document.createElementNS(svgNS, 'defs');

// Marcador de seta azul padronizado
const marker = document.createElementNS(svgNS, 'marker');
marker.setAttribute('id', 'arrow-step2');
marker.setAttribute('viewBox', '0 0 10 10');
marker.setAttribute('refX', '6');
marker.setAttribute('refY', '5');
marker.setAttribute('markerWidth', '6');
marker.setAttribute('markerHeight', '6');
marker.setAttribute('orient', 'auto-start-reverse');
const arrowPath = document.createElementNS(svgNS, 'path');
arrowPath.setAttribute('d', 'M 0 1 L 8 5 L 0 9 z');
arrowPath.setAttribute('fill', '#2563eb');
marker.appendChild(arrowPath);
defs.appendChild(marker);

// ClipPaths para as duas barras comparativas
['top', 'bot'].forEach((id, idx) => {
  const cp = document.createElementNS(svgNS, 'clipPath');
  cp.setAttribute('id', 'clip-s2-' + id);
  const r = document.createElementNS(svgNS, 'rect');
  r.setAttribute('x', '24');
  r.setAttribute('y', idx === 0 ? '22' : '136');
  r.setAttribute('width', '240');
  r.setAttribute('height', '48');
  r.setAttribute('rx', '10');
  cp.appendChild(r);
  defs.appendChild(cp);
});
svg.appendChild(defs);

// Função auxiliar para desenhar uma barra editorial flat
function drawComparisonBar(yPos, totalParts, clipId, labelText) {
  // Sombra editorial
  const sh = document.createElementNS(svgNS, 'rect');
  sh.setAttribute('x', '24');
  sh.setAttribute('y', String(yPos + 5));
  sh.setAttribute('width', '240');
  sh.setAttribute('height', '48');
  sh.setAttribute('rx', '10');
  sh.setAttribute('fill', '#0f172a');
  svg.appendChild(sh);

  const g = document.createElementNS(svgNS, 'g');
  g.setAttribute('clip-path', 'url(#' + clipId + ')');

  const fillLeft = document.createElementNS(svgNS, 'rect');
  fillLeft.setAttribute('x', '24');
  fillLeft.setAttribute('y', String(yPos));
  fillLeft.setAttribute('width', '120');
  fillLeft.setAttribute('height', '48');
  fillLeft.setAttribute('fill', '#f59e0b');
  g.appendChild(fillLeft);

  const fillRight = document.createElementNS(svgNS, 'rect');
  fillRight.setAttribute('x', '144');
  fillRight.setAttribute('y', String(yPos));
  fillRight.setAttribute('width', '120');
  fillRight.setAttribute('height', '48');
  fillRight.setAttribute('fill', '#1e293b');
  g.appendChild(fillRight);

  const stepW = 240 / totalParts;
  for (let i = 1; i < totalParts; i++) {
    const lx = 24 + i * stepW;
    const l = document.createElementNS(svgNS, 'line');
    l.setAttribute('x1', String(lx));
    l.setAttribute('y1', String(yPos));
    l.setAttribute('x2', String(lx));
    l.setAttribute('y2', String(yPos + 48));
    l.setAttribute('stroke', '#0f172a');
    l.setAttribute('stroke-width', '2.5');
    g.appendChild(l);
  }
  svg.appendChild(g);

  const border = document.createElementNS(svgNS, 'rect');
  border.setAttribute('x', '24');
  border.setAttribute('y', String(yPos));
  border.setAttribute('width', '240');
  border.setAttribute('height', '48');
  border.setAttribute('rx', '10');
  border.setAttribute('fill', 'none');
  border.setAttribute('stroke', '#0f172a');
  border.setAttribute('stroke-width', '2.5');
  svg.appendChild(border);

  // Badge da fração à direita
  const badge = document.createElementNS(svgNS, 'rect');
  badge.setAttribute('x', '280');
  badge.setAttribute('y', String(yPos + 4));
  badge.setAttribute('width', '76');
  badge.setAttribute('height', '40');
  badge.setAttribute('rx', '10');
  badge.setAttribute('fill', '#eff6ff');
  badge.setAttribute('stroke', '#2563eb');
  badge.setAttribute('stroke-width', '2');
  svg.appendChild(badge);

  const txt = document.createElementNS(svgNS, 'text');
  txt.setAttribute('x', '318');
  txt.setAttribute('y', String(yPos + 24));
  txt.setAttribute('text-anchor', 'middle');
  txt.setAttribute('dominant-baseline', 'central');
  txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  txt.setAttribute('font-size', '22');
  txt.setAttribute('font-weight', '700');
  txt.setAttribute('fill', '#1e40af');
  txt.textContent = labelText;
  svg.appendChild(txt);
}

drawComparisonBar(22, 8, 'clip-s2-top', '4/8');
drawComparisonBar(136, 4, 'clip-s2-bot', '2/4');

// Setas verticais indicando a transformação
const arrow1 = document.createElementNS(svgNS, 'line');
arrow1.setAttribute('x1', '144');
arrow1.setAttribute('y1', '82');
arrow1.setAttribute('x2', '144');
arrow1.setAttribute('y2', '122');
arrow1.setAttribute('stroke', '#2563eb');
arrow1.setAttribute('stroke-width', '3');
arrow1.setAttribute('marker-end', 'url(#arrow-step2)');
svg.appendChild(arrow1);

const arrow2 = document.createElementNS(svgNS, 'line');
arrow2.setAttribute('x1', '318');
arrow2.setAttribute('y1', '74');
arrow2.setAttribute('x2', '318');
arrow2.setAttribute('y2', '128');
arrow2.setAttribute('stroke', '#2563eb');
arrow2.setAttribute('stroke-width', '3');
arrow2.setAttribute('marker-end', 'url(#arrow-step2)');
svg.appendChild(arrow2);

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Ambos foram divididos por 2.' },
  { id: 'opt-2', text: 'Apenas o número de cima diminuiu 2 unidades.' },
  { id: 'opt-3', text: 'Ambos foram subtraídos por 4.' }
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
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: true,
    title: 'Raciocínio certeiro',
    message: 'Exatamente. Como juntamos os pedaços em pares de 2, passamos a ter metade da quantidade de fatias coloridas (4 dividido por 2 resulta em 2) e metade do total de fatias da barra inteira (8 dividido por 2 resulta em 4).'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Pense no agrupamento',
    message: 'Se subtrairmos 4 de ambos, 4 menos 4 viraria 0, o que não faz sentido. Estamos agrupando em lotes iguais de 2. Qual operação matemática cria grupos iguais de mesmo tamanho?'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Olhe para a barra inteira',
    message: 'Se mudássemos apenas as fatias pintadas, a referência do tamanho total da barra continuaria a mesma? Ao fazer fatias maiores, o total de partes de toda a barra também diminui.'
  };
}
return {
  isCorrect: false,
  title: 'Analise os dois números',
  message: 'Compare o que aconteceu de 4 para 2 e de 8 para 4. Que mesma conta transforma 4 em 2 e também transforma 8 em 4?'
};
}
    },
    {
      stepId: "step-3-o-limite-do-agrupamento",
      stepType: "svg_interactive",
      title: "O maior grupo possível",
      pedagogicalIntent: "Descobrir que é possível agrupar repetidas vezes até chegar a uma forma em que não há mais como criar grupos inteiros maiores sem partir pedaços.",
      hook: "Temos 6 pedaços pintados em uma pizza cortada em 12 fatias (6/12). Podemos agrupar esses pedaços em fatias ainda maiores?",
      instruction: "Teste agrupar as fatias em lotes de 2, de 3 ou de 6 e encontre a fração mais enxuta possível, com fatias inteiras sem sobrar restos.",
      fillBlankTarget: "",
      initialState: {"groupSize": 1, "stepIndex": 0},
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

const steps = [1, 2, 3, 6];
const labels = ['6/12', '3/6', '2/4', '1/2'];
let currentIdx = typeof state.stepIndex === 'number' ? state.stepIndex : steps.indexOf(state.groupSize || 1);
if (currentIdx < 0) currentIdx = 0;

const cx = 135;
const cy = 96;
const r = 74;

// Sombra de base do disco
const discShadow = document.createElementNS(svgNS, 'circle');
discShadow.setAttribute('cx', String(cx));
discShadow.setAttribute('cy', String(cy + 6));
discShadow.setAttribute('r', String(r));
discShadow.setAttribute('fill', '#0f172a');
svg.appendChild(discShadow);

// Fundo neutro do disco (metade esquerda)
const discBg = document.createElementNS(svgNS, 'circle');
discBg.setAttribute('cx', String(cx));
discBg.setAttribute('cy', String(cy));
discBg.setAttribute('r', String(r));
discBg.setAttribute('fill', '#334155');
svg.appendChild(discBg);

// Metade direita destacada em azul sólido (#2563eb)
const halfRight = document.createElementNS(svgNS, 'path');
halfRight.setAttribute('d', `M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} Z`);
halfRight.setAttribute('fill', '#2563eb');
svg.appendChild(halfRight);

// Grupo para as linhas radiais divisórias das fatias
const radialLinesGroup = document.createElementNS(svgNS, 'g');
svg.appendChild(radialLinesGroup);

// Borda externa do disco
const discBorder = document.createElementNS(svgNS, 'circle');
discBorder.setAttribute('cx', String(cx));
discBorder.setAttribute('cy', String(cy));
discBorder.setAttribute('r', String(r));
discBorder.setAttribute('fill', 'none');
discBorder.setAttribute('stroke', '#0f172a');
discBorder.setAttribute('stroke-width', '3');
svg.appendChild(discBorder);

// Centro do disco
const centerHub = document.createElementNS(svgNS, 'circle');
centerHub.setAttribute('cx', String(cx));
centerHub.setAttribute('cy', String(cy));
centerHub.setAttribute('r', '5');
centerHub.setAttribute('fill', '#0f172a');
svg.appendChild(centerHub);

// Painel mostrador da fração à direita do disco
const cardShadow = document.createElementNS(svgNS, 'rect');
cardShadow.setAttribute('x', '242');
cardShadow.setAttribute('y', '60');
cardShadow.setAttribute('width', '104');
cardShadow.setAttribute('height', '80');
cardShadow.setAttribute('rx', '16');
cardShadow.setAttribute('fill', '#0f172a');
svg.appendChild(cardShadow);

const cardBg = document.createElementNS(svgNS, 'rect');
cardBg.setAttribute('x', '242');
cardBg.setAttribute('y', '54');
cardBg.setAttribute('width', '104');
cardBg.setAttribute('height', '80');
cardBg.setAttribute('rx', '16');
cardBg.setAttribute('fill', '#f8fafc');
cardBg.setAttribute('stroke', '#cbd5e1');
cardBg.setAttribute('stroke-width', '2.5');
svg.appendChild(cardBg);

const fracDisplay = document.createElementNS(svgNS, 'text');
fracDisplay.setAttribute('x', '294');
fracDisplay.setAttribute('y', '94');
fracDisplay.setAttribute('text-anchor', 'middle');
fracDisplay.setAttribute('dominant-baseline', 'central');
fracDisplay.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
fracDisplay.setAttribute('font-size', '30');
fracDisplay.setAttribute('font-weight', '700');
fracDisplay.setAttribute('fill', '#0f172a');
svg.appendChild(fracDisplay);

// Trilho do seletor discreto (4 posições: 1, 2, 3, 6)
const trackX1 = 55;
const trackX2 = 325;
const trackY = 212;
const stepSpan = (trackX2 - trackX1) / 3;

const trackLine = document.createElementNS(svgNS, 'line');
trackLine.setAttribute('x1', String(trackX1));
trackLine.setAttribute('y1', String(trackY));
trackLine.setAttribute('x2', String(trackX2));
trackLine.setAttribute('y2', String(trackY));
trackLine.setAttribute('stroke', '#cbd5e1');
trackLine.setAttribute('stroke-width', '6');
trackLine.setAttribute('stroke-linecap', 'round');
svg.appendChild(trackLine);

const trackActive = document.createElementNS(svgNS, 'line');
trackActive.setAttribute('x1', String(trackX1));
trackActive.setAttribute('y1', String(trackY));
trackActive.setAttribute('x2', String(trackX1 + currentIdx * stepSpan));
trackActive.setAttribute('y2', String(trackY));
trackActive.setAttribute('stroke', '#2563eb');
trackActive.setAttribute('stroke-width', '6');
trackActive.setAttribute('stroke-linecap', 'round');
svg.appendChild(trackActive);

steps.forEach((val, idx) => {
  const tx = trackX1 + idx * stepSpan;
  const dot = document.createElementNS(svgNS, 'circle');
  dot.setAttribute('cx', String(tx));
  dot.setAttribute('cy', String(trackY));
  dot.setAttribute('r', '6');
  dot.setAttribute('fill', '#94a3b8');
  svg.appendChild(dot);

  const tLabel = document.createElementNS(svgNS, 'text');
  tLabel.setAttribute('x', String(tx));
  tLabel.setAttribute('y', String(trackY + 30));
  tLabel.setAttribute('text-anchor', 'middle');
  tLabel.setAttribute('dominant-baseline', 'central');
  tLabel.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  tLabel.setAttribute('font-size', '18');
  tLabel.setAttribute('font-weight', '700');
  tLabel.setAttribute('fill', '#334155');
  tLabel.textContent = val + 'x';
  svg.appendChild(tLabel);
});

const handleGroup = document.createElementNS(svgNS, 'g');
handleGroup.style.cursor = 'grab';
const initX = trackX1 + currentIdx * stepSpan;

const halo = document.createElementNS(svgNS, 'circle');
halo.setAttribute('cx', String(initX));
halo.setAttribute('cy', String(trackY));
halo.setAttribute('r', '26');
halo.setAttribute('fill', '#2563eb');
halo.setAttribute('opacity', '0.18');
handleGroup.appendChild(halo);

const knob = document.createElementNS(svgNS, 'circle');
knob.setAttribute('cx', String(initX));
knob.setAttribute('cy', String(trackY));
knob.setAttribute('r', '18');
knob.setAttribute('fill', '#2563eb');
knob.setAttribute('stroke', '#ffffff');
knob.setAttribute('stroke-width', '2.5');
handleGroup.appendChild(knob);

const touchZone = document.createElementNS(svgNS, 'circle');
touchZone.setAttribute('cx', String(initX));
touchZone.setAttribute('cy', String(trackY));
touchZone.setAttribute('r', '28');
touchZone.setAttribute('fill', 'transparent');
handleGroup.appendChild(touchZone);
svg.appendChild(handleGroup);

function renderSlices(idx) {
  radialLinesGroup.innerHTML = '';
  const gSize = steps[idx];
  const totalSlices = 12 / gSize;
  for (let i = 0; i < totalSlices; i++) {
    const angleDeg = -90 + i * (360 / totalSlices);
    const angleRad = (angleDeg * Math.PI) / 180;
    const x2 = cx + r * Math.cos(angleRad);
    const y2 = cy + r * Math.sin(angleRad);
    const line = document.createElementNS(svgNS, 'line');
    line.setAttribute('x1', String(cx));
    line.setAttribute('y1', String(cy));
    line.setAttribute('x2', String(x2));
    line.setAttribute('y2', String(y2));
    line.setAttribute('stroke', '#0f172a');
    line.setAttribute('stroke-width', '2.5');
    radialLinesGroup.appendChild(line);
  }
  fracDisplay.textContent = labels[idx];
  const hx = trackX1 + idx * stepSpan;
  halo.setAttribute('cx', String(hx));
  knob.setAttribute('cx', String(hx));
  touchZone.setAttribute('cx', String(hx));
  trackActive.setAttribute('x2', String(hx));
}

renderSlices(currentIdx);

let isDragging = false;

function getIndexFromEvent(e) {
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
  const rawIdx = (svgP.x - trackX1) / stepSpan;
  return Math.max(0, Math.min(3, Math.round(rawIdx)));
}

svg.addEventListener('pointerdown', (e) => {
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
  if (svgP.y >= 170 && svgP.y <= 255) {
    isDragging = true;
    svg.setPointerCapture(e.pointerId);
    helpers.playSound('grab');
    const newIdx = getIndexFromEvent(e);
    if (newIdx !== currentIdx) {
      currentIdx = newIdx;
      helpers.playSound('tick');
      renderSlices(currentIdx);
    }
  }
});

svg.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  const newIdx = getIndexFromEvent(e);
  if (newIdx !== currentIdx) {
    currentIdx = newIdx;
    helpers.playSound('tick');
    renderSlices(currentIdx);
  }
});

function endDrag(e) {
  if (!isDragging) return;
  isDragging = false;
  const newIdx = getIndexFromEvent(e);
  currentIdx = newIdx;
  helpers.playSound('snap');
  renderSlices(currentIdx);
  state.stepIndex = currentIdx;
  state.groupSize = steps[currentIdx];
  onInteract(Object.assign({}, state));
}

svg.addEventListener('pointerup', endDrag);
svg.addEventListener('pointercancel', endDrag);

containerEl.appendChild(svg);
},
      validate: function(state) {
if (state && state.groupSize === 6) {
  return {
    isCorrect: true,
    title: 'Simplicidade máxima encontrada',
    message: 'Ao juntar de 6 em 6, você descobriu que os 6 pedaços viraram exatamente 1 fatia gigante, e a pizza inteira passou a ter apenas 2 fatias iguais. A fração 1/2 diz exatamente a mesma coisa que 6/12, mas com a máxima clareza.'
  };
}
if (state && state.groupSize === 2) {
  return {
    isCorrect: false,
    title: 'Um bom começo, mas dá para ir além',
    message: 'Você agrupou em lotes de 2 e obteve 3/6. Olhe bem para o número 3 e para o número 6: será que ainda conseguimos juntar essas fatias em grupos maiores sem quebrar nenhuma delas?'
  };
}
if (state && state.groupSize === 3) {
  return {
    isCorrect: false,
    title: 'Quase no limite',
    message: 'Com lotes de 3 fatias você achou 2/4. Tanto o 2 quanto o 4 são números pares. Ainda podemos agrupá-los de novo?'
  };
}
return {
  isCorrect: false,
  title: 'Busque a forma mais simples',
  message: 'Procure o tamanho de grupo que junte todos os pedaços pintados em uma única fatia inteira.'
};
}
    },
    {
      stepId: "step-4-formalizacao-irredutivel",
      stepType: "conceptual_screen",
      title: "A forma irredutível",
      pedagogicalIntent: "Compreender o conceito de fração irredutível: o ponto final do agrupamento, onde o número de cima e o de baixo não compartilham mais nenhum divisor inteiro além de 1.",
      hook: "Quando não é mais possível juntar pedaços em grupos inteiros maiores, você atingiu a forma irredutível da fração.",
      instruction: "Observe como sucessivas divisões pelo mesmo número nos levam até a forma mais elegante e direta da fração.",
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

const defs = document.createElementNS(svgNS, 'defs');

// Marcador de seta azul
const marker = document.createElementNS(svgNS, 'marker');
marker.setAttribute('id', 'arrow-step4');
marker.setAttribute('viewBox', '0 0 10 10');
marker.setAttribute('refX', '6');
marker.setAttribute('refY', '5');
marker.setAttribute('markerWidth', '6');
marker.setAttribute('markerHeight', '6');
marker.setAttribute('orient', 'auto-start-reverse');
const arrowPath = document.createElementNS(svgNS, 'path');
arrowPath.setAttribute('d', 'M 0 1 L 8 5 L 0 9 z');
arrowPath.setAttribute('fill', '#2563eb');
marker.appendChild(arrowPath);
defs.appendChild(marker);

// ClipPaths para as barras de 8/12 e 2/3
const cpLeft = document.createElementNS(svgNS, 'clipPath');
cpLeft.setAttribute('id', 'clip-s4-left');
const rLeft = document.createElementNS(svgNS, 'rect');
rLeft.setAttribute('x', '22');
rLeft.setAttribute('y', '105');
rLeft.setAttribute('width', '132');
rLeft.setAttribute('height', '52');
rLeft.setAttribute('rx', '10');
cpLeft.appendChild(rLeft);
defs.appendChild(cpLeft);

const cpRight = document.createElementNS(svgNS, 'clipPath');
cpRight.setAttribute('id', 'clip-s4-right');
const rRight = document.createElementNS(svgNS, 'rect');
rRight.setAttribute('x', '226');
rRight.setAttribute('y', '105');
rRight.setAttribute('width', '132');
rRight.setAttribute('height', '52');
rRight.setAttribute('rx', '10');
cpRight.appendChild(rRight);
defs.appendChild(cpRight);
svg.appendChild(defs);

// Barra esquerda: 8/12
const shL = document.createElementNS(svgNS, 'rect');
shL.setAttribute('x', '22');
shL.setAttribute('y', '111');
shL.setAttribute('width', '132');
shL.setAttribute('height', '52');
shL.setAttribute('rx', '10');
shL.setAttribute('fill', '#0f172a');
svg.appendChild(shL);

const gL = document.createElementNS(svgNS, 'g');
gL.setAttribute('clip-path', 'url(#clip-s4-left)');

const fillL1 = document.createElementNS(svgNS, 'rect');
fillL1.setAttribute('x', '22');
fillL1.setAttribute('y', '105');
fillL1.setAttribute('width', '88');
fillL1.setAttribute('height', '52');
fillL1.setAttribute('fill', '#f59e0b');
gL.appendChild(fillL1);

const fillL2 = document.createElementNS(svgNS, 'rect');
fillL2.setAttribute('x', '110');
fillL2.setAttribute('y', '105');
fillL2.setAttribute('width', '44');
fillL2.setAttribute('height', '52');
fillL2.setAttribute('fill', '#1e293b');
gL.appendChild(fillL2);

for (let i = 1; i < 12; i++) {
  const lx = 22 + i * 11;
  const line = document.createElementNS(svgNS, 'line');
  line.setAttribute('x1', String(lx));
  line.setAttribute('y1', '105');
  line.setAttribute('x2', String(lx));
  line.setAttribute('y2', '157');
  line.setAttribute('stroke', '#0f172a');
  line.setAttribute('stroke-width', '1.8');
  gL.appendChild(line);
}
svg.appendChild(gL);

const borderL = document.createElementNS(svgNS, 'rect');
borderL.setAttribute('x', '22');
borderL.setAttribute('y', '105');
borderL.setAttribute('width', '132');
borderL.setAttribute('height', '52');
borderL.setAttribute('rx', '10');
borderL.setAttribute('fill', 'none');
borderL.setAttribute('stroke', '#0f172a');
borderL.setAttribute('stroke-width', '2.5');
svg.appendChild(borderL);

// Rótulo 8/12
const txtL = document.createElementNS(svgNS, 'text');
txtL.setAttribute('x', '88');
txtL.setAttribute('y', '192');
txtL.setAttribute('text-anchor', 'middle');
txtL.setAttribute('dominant-baseline', 'central');
txtL.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
txtL.setAttribute('font-size', '26');
txtL.setAttribute('font-weight', '700');
txtL.setAttribute('fill', '#334155');
txtL.textContent = '8/12';
svg.appendChild(txtL);

// Barra direita: 2/3
const shR = document.createElementNS(svgNS, 'rect');
shR.setAttribute('x', '226');
shR.setAttribute('y', '111');
shR.setAttribute('width', '132');
shR.setAttribute('height', '52');
shR.setAttribute('rx', '10');
shR.setAttribute('fill', '#0f172a');
svg.appendChild(shR);

const gR = document.createElementNS(svgNS, 'g');
gR.setAttribute('clip-path', 'url(#clip-s4-right)');

const fillR1 = document.createElementNS(svgNS, 'rect');
fillR1.setAttribute('x', '226');
fillR1.setAttribute('y', '105');
fillR1.setAttribute('width', '88');
fillR1.setAttribute('height', '52');
fillR1.setAttribute('fill', '#f59e0b');
gR.appendChild(fillR1);

const fillR2 = document.createElementNS(svgNS, 'rect');
fillR2.setAttribute('x', '314');
fillR2.setAttribute('y', '105');
fillR2.setAttribute('width', '44');
fillR2.setAttribute('height', '52');
fillR2.setAttribute('fill', '#1e293b');
gR.appendChild(fillR2);

for (let i = 1; i < 3; i++) {
  const lx = 226 + i * 44;
  const line = document.createElementNS(svgNS, 'line');
  line.setAttribute('x1', String(lx));
  line.setAttribute('y1', '105');
  line.setAttribute('x2', String(lx));
  line.setAttribute('y2', '157');
  line.setAttribute('stroke', '#0f172a');
  line.setAttribute('stroke-width', '2.5');
  gR.appendChild(line);
}
svg.appendChild(gR);

const borderR = document.createElementNS(svgNS, 'rect');
borderR.setAttribute('x', '226');
borderR.setAttribute('y', '105');
borderR.setAttribute('width', '132');
borderR.setAttribute('height', '52');
borderR.setAttribute('rx', '10');
borderR.setAttribute('fill', 'none');
borderR.setAttribute('stroke', '#0f172a');
borderR.setAttribute('stroke-width', '2.5');
svg.appendChild(borderR);

// Selo '2/3' em destaque azul royal
const badgeShadow = document.createElementNS(svgNS, 'rect');
badgeShadow.setAttribute('x', '252');
badgeShadow.setAttribute('y', '177');
badgeShadow.setAttribute('width', '80');
badgeShadow.setAttribute('height', '42');
badgeShadow.setAttribute('rx', '12');
badgeShadow.setAttribute('fill', '#1e40af');
svg.appendChild(badgeShadow);

const badgeR = document.createElementNS(svgNS, 'rect');
badgeR.setAttribute('x', '252');
badgeR.setAttribute('y', '173');
badgeR.setAttribute('width', '80');
badgeR.setAttribute('height', '42');
badgeR.setAttribute('rx', '12');
badgeR.setAttribute('fill', '#2563eb');
svg.appendChild(badgeR);

const txtR = document.createElementNS(svgNS, 'text');
txtR.setAttribute('x', '292');
txtR.setAttribute('y', '194');
txtR.setAttribute('text-anchor', 'middle');
txtR.setAttribute('dominant-baseline', 'central');
txtR.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
txtR.setAttribute('font-size', '26');
txtR.setAttribute('font-weight', '700');
txtR.setAttribute('fill', '#ffffff');
txtR.textContent = '2/3';
svg.appendChild(txtR);

// Seta curva superior com badge '÷ 4'
const curveArrow = document.createElementNS(svgNS, 'path');
curveArrow.setAttribute('d', 'M 95 92 Q 190 28 282 92');
curveArrow.setAttribute('fill', 'none');
curveArrow.setAttribute('stroke', '#2563eb');
curveArrow.setAttribute('stroke-width', '3');
curveArrow.setAttribute('marker-end', 'url(#arrow-step4)');
svg.appendChild(curveArrow);

const divPill = document.createElementNS(svgNS, 'rect');
divPill.setAttribute('x', '156');
divPill.setAttribute('y', '38');
divPill.setAttribute('width', '68');
divPill.setAttribute('height', '34');
divPill.setAttribute('rx', '10');
divPill.setAttribute('fill', '#eff6ff');
divPill.setAttribute('stroke', '#2563eb');
divPill.setAttribute('stroke-width', '2');
svg.appendChild(divPill);

const divText = document.createElementNS(svgNS, 'text');
divText.setAttribute('x', '190');
divText.setAttribute('y', '55');
divText.setAttribute('text-anchor', 'middle');
divText.setAttribute('dominant-baseline', 'central');
divText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
divText.setAttribute('font-size', '20');
divText.setAttribute('font-weight', '700');
divText.setAttribute('fill', '#1e40af');
divText.textContent = '÷ 4';
svg.appendChild(divText);

// Seta curva inferior
const curveArrowBot = document.createElementNS(svgNS, 'path');
curveArrowBot.setAttribute('d', 'M 122 195 Q 190 232 242 195');
curveArrowBot.setAttribute('fill', 'none');
curveArrowBot.setAttribute('stroke', '#2563eb');
curveArrowBot.setAttribute('stroke-width', '2.5');
curveArrowBot.setAttribute('stroke-dasharray', '5,4');
curveArrowBot.setAttribute('marker-end', 'url(#arrow-step4)');
svg.appendChild(curveArrowBot);

containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.textContent = 'Uma fração atinge sua forma irredutível quando o numerador e o denominador não compartilham mais nenhum divisor inteiro além de 1 — expressando a exata mesma porção com os menores números inteiros possíveis.';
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
      stepId: "step-5-desafio-integrador",
      stepType: "drag_match",
      title: "Encontrando a forma mais elegante",
      pedagogicalIntent: "Aplicar ativamente a intuição de agrupamento para parear frações com muitos pedaços pequenos com suas versões finais irredutíveis mais elegantes.",
      hook: "Cada fração cheia de fatias miúdas tem uma irmã gêmea irredutível, muito mais fácil de entender de relance.",
      instruction: "Arraste cada fração cheia de divisões até o seu respectivo par simplificado e irredutível.",
      fillBlankTarget: "",
      initialState: {"matches": {}, "poolItems": ["4/10", "9/12", "5/15"], "selectedItem": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 115');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 12px auto';

// Três ícones conceituais de apoio no topo (4/10, 9/12, 5/15)
function drawMiniIcon(x, y, w, h, totalCols, totalRows, filledCount, labelStr) {
  const sh = document.createElementNS(svgNS, 'rect');
  sh.setAttribute('x', String(x));
  sh.setAttribute('y', String(y + 4));
  sh.setAttribute('width', String(w));
  sh.setAttribute('height', String(h));
  sh.setAttribute('rx', '8');
  sh.setAttribute('fill', '#0f172a');
  svg.appendChild(sh);

  const bg = document.createElementNS(svgNS, 'rect');
  bg.setAttribute('x', String(x));
  bg.setAttribute('y', String(y));
  bg.setAttribute('width', String(w));
  bg.setAttribute('height', String(h));
  bg.setAttribute('rx', '8');
  bg.setAttribute('fill', '#1e293b');
  bg.setAttribute('stroke', '#0f172a');
  bg.setAttribute('stroke-width', '2');
  svg.appendChild(bg);

  const cellW = w / totalCols;
  const cellH = h / totalRows;
  let count = 0;
  for (let c = 0; c < totalCols; c++) {
    for (let r = 0; r < totalRows; r++) {
      count++;
      const cell = document.createElementNS(svgNS, 'rect');
      cell.setAttribute('x', String(x + c * cellW + 1.5));
      cell.setAttribute('y', String(y + r * cellH + 1.5));
      cell.setAttribute('width', String(Math.max(2, cellW - 3)));
      cell.setAttribute('height', String(Math.max(2, cellH - 3)));
      cell.setAttribute('rx', '2');
      cell.setAttribute('fill', count <= filledCount ? '#f59e0b' : '#334155');
      svg.appendChild(cell);
    }
  }

  const txt = document.createElementNS(svgNS, 'text');
  txt.setAttribute('x', String(x + w / 2));
  txt.setAttribute('y', String(y + h + 26));
  txt.setAttribute('text-anchor', 'middle');
  txt.setAttribute('dominant-baseline', 'central');
  txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  txt.setAttribute('font-size', '20');
  txt.setAttribute('font-weight', '700');
  txt.setAttribute('fill', '#0f172a');
  txt.textContent = labelStr;
  svg.appendChild(txt);
}

drawMiniIcon(18, 16, 100, 44, 5, 2, 4, '4/10');
drawMiniIcon(140, 16, 100, 44, 4, 3, 9, '9/12');
drawMiniIcon(262, 16, 100, 44, 5, 3, 5, '5/15');

containerEl.appendChild(svg);

const allCards = ['4/10', '9/12', '5/15'];
const targets = ['2/5', '3/4', '1/3'];

if (!state.matches) state.matches = {};

const board = document.createElement('div');
board.className = 'match-board';

const pool = document.createElement('div');
pool.className = 'match-pool';

const slotsGrid = document.createElement('div');
slotsGrid.className = 'match-slots-grid';

function getTargetForCard(cardId) {
  for (const t of targets) {
    if (state.matches[cardId] === t) return t;
  }
  return null;
}

function getCardForTarget(targetId) {
  for (const c of allCards) {
    if (state.matches[c] === targetId) return c;
  }
  return null;
}

function assignCardToTarget(cardId, targetId) {
  // Remove qualquer outro cartão que já esteja neste target
  const existingCard = getCardForTarget(targetId);
  if (existingCard && existingCard !== cardId) {
    delete state.matches[existingCard];
  }
  state.matches[cardId] = targetId;
  state.selectedItem = null;
  state.poolItems = allCards.filter(c => !state.matches[c]);
  helpers.playSound('snap');
  onInteract(Object.assign({}, state));
  renderMatchUI();
}

function returnCardToPool(cardId) {
  delete state.matches[cardId];
  state.selectedItem = null;
  state.poolItems = allCards.filter(c => !state.matches[c]);
  helpers.playSound('release');
  onInteract(Object.assign({}, state));
  renderMatchUI();
}

function renderMatchUI() {
  pool.innerHTML = '';
  slotsGrid.innerHTML = '';

  const unplacedCards = allCards.filter(c => !state.matches[c]);
  unplacedCards.forEach(cardId => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'match-card' + (state.selectedItem === cardId ? ' selected' : '');
    btn.setAttribute('data-card-id', cardId);
    btn.style.touchAction = 'none';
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
      renderMatchUI();
    });

    setupPointerDrag(btn, cardId);
    pool.appendChild(btn);
  });

  targets.forEach(targetId => {
    const row = document.createElement('div');
    row.className = 'match-pair-row';

    const label = document.createElement('div');
    label.className = 'match-target-label';
    label.textContent = 'Forma irredutível: ' + targetId;

    const slot = document.createElement('div');
    const placedCard = getCardForTarget(targetId);
    slot.className = 'match-slot' + (placedCard ? ' filled' : '');
    slot.setAttribute('data-target-id', targetId);

    if (placedCard) {
      const placedBtn = document.createElement('button');
      placedBtn.type = 'button';
      placedBtn.className = 'match-card';
      placedBtn.textContent = placedCard;
      placedBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (state.selectedItem && state.selectedItem !== placedCard) {
          assignCardToTarget(state.selectedItem, targetId);
        } else {
          returnCardToPool(placedCard);
        }
      });
      slot.appendChild(placedBtn);
    } else {
      slot.textContent = state.selectedItem ? 'Toque para encaixar' : 'Arraste ou toque aqui';
    }

    slot.addEventListener('click', () => {
      if (state.selectedItem) {
        assignCardToTarget(state.selectedItem, targetId);
      } else if (placedCard) {
        returnCardToPool(placedCard);
      }
    });

    row.appendChild(label);
    row.appendChild(slot);
    slotsGrid.appendChild(row);
  });
}

function setupPointerDrag(el, cardId) {
  let startX = 0;
  let startY = 0;
  let dragging = false;
  let ghost = null;

  el.addEventListener('pointerdown', (e) => {
    startX = e.clientX;
    startY = e.clientY;
    el.setPointerCapture(e.pointerId);
  });

  el.addEventListener('pointermove', (e) => {
    if (!el.hasPointerCapture(e.pointerId)) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (!dragging && Math.hypot(dx, dy) > 8) {
      dragging = true;
      helpers.playSound('grab');
      ghost = el.cloneNode(true);
      ghost.style.position = 'fixed';
      ghost.style.pointerEvents = 'none';
      ghost.style.zIndex = '9999';
      ghost.style.width = el.offsetWidth + 'px';
      ghost.style.opacity = '0.92';
      document.body.appendChild(ghost);
    }
    if (dragging && ghost) {
      ghost.style.left = (e.clientX - el.offsetWidth / 2) + 'px';
      ghost.style.top = (e.clientY - el.offsetHeight / 2) + 'px';
    }
  });

  function endPointer(e) {
    if (!dragging) return;
    dragging = false;
    if (ghost && ghost.parentNode) ghost.parentNode.removeChild(ghost);
    ghost = null;
    const dropTarget = document.elementFromPoint(e.clientX, e.clientY);
    const slotEl = dropTarget ? dropTarget.closest('.match-slot') : null;
    if (slotEl) {
      const targetId = slotEl.getAttribute('data-target-id');
      if (targetId) assignCardToTarget(cardId, targetId);
    }
  }

  el.addEventListener('pointerup', endPointer);
  el.addEventListener('pointercancel', endPointer);
}

board.appendChild(pool);
board.appendChild(slotsGrid);
containerEl.appendChild(board);
renderMatchUI();
},
      validate: function(state) {
const matches = (state && state.matches) ? state.matches : {};
const placedCount = Object.keys(matches).length;
if (placedCount < 3) {
  return {
    isCorrect: false,
    title: 'Complete todos os pares',
    message: 'Encaixe todas as três frações da bandeja nos seus respectivos pares irredutíveis antes de verificar.'
  };
}
if (matches['4/10'] === '2/5' && matches['9/12'] === '3/4' && matches['5/15'] === '1/3') {
  return {
    isCorrect: true,
    title: 'Mestre da simplificação',
    message: 'Você agrupou 4/10 dividindo por 2 (virando 2/5), 9/12 dividindo por 3 (virando 3/4) e 5/15 dividindo por 5 (virando 1/3). Todas representam as mesmíssimas porções, mas no formato mais elegante possível.'
  };
}
if (matches['9/12'] === '2/5') {
  return {
    isCorrect: false,
    title: 'Investigue os divisores comuns',
    message: 'No caso de 9/12, qual número divide tanto o 9 quanto o 12 ao mesmo tempo? Teste a tabuada do 3.'
  };
}
if (matches['5/15'] !== '1/3') {
  return {
    isCorrect: false,
    title: 'Quantos grupos de 5 cabem no 15?',
    message: 'Ao juntar pedaços de 5 em 5 na fração 5/15, quantas fatias de tamanho 5 cabem no total de 15 fatias? Lembre-se de dividir tanto o 5 quanto o 15 pelo número 5.'
  };
}
return {
  isCorrect: false,
  title: 'Pense no grupo comum',
  message: 'Para cada fração, descubra por qual número você pode dividir tanto o numerador quanto o denominador para achar fatias maiores e inteiras.'
};
}
    }
  ]
};
