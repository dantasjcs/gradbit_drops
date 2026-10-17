/**
 * Módulo de Lição Interativa: Três Roupas para a Mesma Quantidade
 * Curso: multiplicacao-e-divisao-de-fracoes
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "multiplicacao-e-divisao-de-fracoes",
  lessonId: "conexoes-com-taxas-e-porcentagens",
  title: "Três Roupas para a Mesma Quantidade",
  description: "Descubra como frações, números com vírgula e porcentagens representam exatamente a mesma quantidade em situações práticas do dia a dia.",
  steps: [
    {
      stepId: "step-1-bateria-meio-a-meio",
      stepType: "multiple_choice",
      title: "A Bateria do Celular",
      pedagogicalIntent: "Perceber visualmente que a metade de algo composto por 100 pedacinhos equivale a 50 partes de 100.",
      hook: "Quando a bateria do seu celular marca exatamente a metade da barra, quanta energia ainda resta?",
      instruction: "Pense no marcador completo como um bloco feito de 100 quadradinhos iguais de energia.",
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
svg.style.margin = '0 auto 16px auto';

// Smartphone shadow
const phoneShadow = document.createElementNS(svgNS, 'rect');
phoneShadow.setAttribute('x', '30');
phoneShadow.setAttribute('y', '28');
phoneShadow.setAttribute('width', '320');
phoneShadow.setAttribute('height', '170');
phoneShadow.setAttribute('rx', '24');
phoneShadow.setAttribute('fill', '#0f172a');
svg.appendChild(phoneShadow);

// Smartphone chassis
const phoneBody = document.createElementNS(svgNS, 'rect');
phoneBody.setAttribute('x', '30');
phoneBody.setAttribute('y', '20');
phoneBody.setAttribute('width', '320');
phoneBody.setAttribute('height', '170');
phoneBody.setAttribute('rx', '24');
phoneBody.setAttribute('fill', '#1e293b');
phoneBody.setAttribute('stroke', '#334155');
phoneBody.setAttribute('stroke-width', '2');
svg.appendChild(phoneBody);

// Screen
const screen = document.createElementNS(svgNS, 'rect');
screen.setAttribute('x', '46');
screen.setAttribute('y', '34');
screen.setAttribute('width', '288');
screen.setAttribute('height', '142');
screen.setAttribute('rx', '16');
screen.setAttribute('fill', '#0f172a');
svg.appendChild(screen);

// Speaker notch
const speaker = document.createElementNS(svgNS, 'rect');
speaker.setAttribute('x', '38');
speaker.setAttribute('y', '90');
speaker.setAttribute('width', '3');
speaker.setAttribute('height', '30');
speaker.setAttribute('rx', '1.5');
speaker.setAttribute('fill', '#475569');
svg.appendChild(speaker);

// Battery outer shell
const batShell = document.createElementNS(svgNS, 'rect');
batShell.setAttribute('x', '75');
batShell.setAttribute('y', '70');
batShell.setAttribute('width', '220');
batShell.setAttribute('height', '68');
batShell.setAttribute('rx', '10');
batShell.setAttribute('fill', '#1e293b');
batShell.setAttribute('stroke', '#94a3b8');
batShell.setAttribute('stroke-width', '3');
svg.appendChild(batShell);

// Battery terminal cap
const batCap = document.createElementNS(svgNS, 'rect');
batCap.setAttribute('x', '298');
batCap.setAttribute('y', '90');
batCap.setAttribute('width', '8');
batCap.setAttribute('height', '28');
batCap.setAttribute('rx', '3');
batCap.setAttribute('fill', '#94a3b8');
svg.appendChild(batCap);

// 100 micro-blocks inside battery (20 cols x 5 rows = 100 blocks)
const startX = 83;
const startY = 78;
const cellW = 9;
const cellH = 9;
const gap = 1.2;

for (let col = 0; col < 20; col++) {
  for (let row = 0; row < 5; row++) {
    const idx = col * 5 + row;
    const cell = document.createElementNS(svgNS, 'rect');
    cell.setAttribute('x', String(startX + col * (cellW + gap)));
    cell.setAttribute('y', String(startY + row * (cellH + gap)));
    cell.setAttribute('width', String(cellW));
    cell.setAttribute('height', String(cellH));
    cell.setAttribute('rx', '1.5');
    cell.setAttribute('fill', idx < 50 ? '#06b6d4' : '#334155');
    svg.appendChild(cell);
  }
}

// Halfway indicator line
const halfLine = document.createElementNS(svgNS, 'line');
halfLine.setAttribute('x1', String(startX + 10 * (cellW + gap) - 0.6));
halfLine.setAttribute('y1', '62');
halfLine.setAttribute('x2', String(startX + 10 * (cellW + gap) - 0.6));
halfLine.setAttribute('y2', '146');
halfLine.setAttribute('stroke', '#f8fafc');
halfLine.setAttribute('stroke-width', '2');
halfLine.setAttribute('stroke-dasharray', '4,3');
svg.appendChild(halfLine);

const labelHalf = document.createElementNS(svgNS, 'text');
labelHalf.setAttribute('x', String(startX + 10 * (cellW + gap) - 0.6));
labelHalf.setAttribute('y', '52');
labelHalf.setAttribute('fill', '#f8fafc');
labelHalf.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
labelHalf.setAttribute('font-size', '15');
labelHalf.setAttribute('font-weight', '700');
labelHalf.setAttribute('text-anchor', 'middle');
labelHalf.textContent = '1/2';
svg.appendChild(labelHalf);

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: '50 quadradinhos de um total de 100' },
  { id: 'opt-2', text: '25 quadradinhos de um total de 100' },
  { id: 'opt-3', text: '10 quadradinhos de um total de 100' }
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
  return { isCorrect: false, title: 'Selecione uma opção', message: 'Escolha uma das alternativas acima para verificar seu raciocínio.' };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: true,
    title: 'Metade exata',
    message: 'Se o total é dividido em 100 pedaços iguais, ficar com a metade significa ter exatamente 50 desses pedaços. Essa relação é a chave de tudo.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Ajuste a partilha',
    message: 'Pense em dividir 100 moedas de 1 real igualmente entre duas pessoas. Quantas moedas cada uma recebe?'
  };
}
return {
  isCorrect: false,
  title: 'Olhe para a barra',
  message: '10 pedaços de 100 representam apenas uma fatia fina do início. A barra mostrada está cheia até a metade exata.'
};
}
    },
    {
      stepId: "step-2-por-cento-ao-vivo",
      stepType: "svg_interactive",
      title: "Construindo o Por Cento",
      pedagogicalIntent: "Conectar a expressão 'por cento' diretamente com a contagem de quadradinhos em uma grade de 100 partes.",
      hook: "A palavra porcentagem significa apenas isto: quantas partes você pega para cada grupo de 100.",
      instruction: "Arraste o marcador circular da barra para preencher exatamente um quarto da placa de 100 blocos.",
      fillBlankTarget: "",
      initialState: {"currentFilledBlocks": 0},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 280');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

// Board frame shadow
const boardShadow = document.createElementNS(svgNS, 'rect');
boardShadow.setAttribute('x', '96');
boardShadow.setAttribute('y', '14');
boardShadow.setAttribute('width', '188');
boardShadow.setAttribute('height', '188');
boardShadow.setAttribute('rx', '14');
boardShadow.setAttribute('fill', '#0f172a');
svg.appendChild(boardShadow);

// Board frame
const boardBg = document.createElementNS(svgNS, 'rect');
boardBg.setAttribute('x', '96');
boardBg.setAttribute('y', '8');
boardBg.setAttribute('width', '188');
boardBg.setAttribute('height', '188');
boardBg.setAttribute('rx', '14');
boardBg.setAttribute('fill', '#1e293b');
boardBg.setAttribute('stroke', '#334155');
boardBg.setAttribute('stroke-width', '2');
svg.appendChild(boardBg);

const cells = [];
const gridStartX = 107;
const gridStartY = 19;
const cellSize = 14.5;
const cellGap = 2.2;

for (let r = 0; r < 10; r++) {
  for (let c = 0; c < 10; c++) {
    const rect = document.createElementNS(svgNS, 'rect');
    rect.setAttribute('x', String(gridStartX + c * (cellSize + cellGap)));
    rect.setAttribute('y', String(gridStartY + r * (cellSize + cellGap)));
    rect.setAttribute('width', String(cellSize));
    rect.setAttribute('height', String(cellSize));
    rect.setAttribute('rx', '2.5');
    rect.setAttribute('fill', '#334155');
    svg.appendChild(rect);
    cells.push(rect);
  }
}

// Counter label
const countText = document.createElementNS(svgNS, 'text');
countText.setAttribute('x', '190');
countText.setAttribute('y', '222');
countText.setAttribute('fill', '#0f172a');
countText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
countText.setAttribute('font-size', '20');
countText.setAttribute('font-weight', '700');
countText.setAttribute('text-anchor', 'middle');
countText.setAttribute('dominant-baseline', 'central');
svg.appendChild(countText);

// Slider track
const trackX1 = 50;
const trackX2 = 330;
const trackY = 254;
const trackLen = trackX2 - trackX1;

const trackBg = document.createElementNS(svgNS, 'line');
trackBg.setAttribute('x1', String(trackX1));
trackBg.setAttribute('y1', String(trackY));
trackBg.setAttribute('x2', String(trackX2));
trackBg.setAttribute('y2', String(trackY));
trackBg.setAttribute('stroke', '#cbd5e1');
trackBg.setAttribute('stroke-width', '8');
trackBg.setAttribute('stroke-linecap', 'round');
svg.appendChild(trackBg);

const trackFill = document.createElementNS(svgNS, 'line');
trackFill.setAttribute('x1', String(trackX1));
trackFill.setAttribute('y1', String(trackY));
trackFill.setAttribute('x2', String(trackX1));
trackFill.setAttribute('y2', String(trackY));
trackFill.setAttribute('stroke', '#2563eb');
trackFill.setAttribute('stroke-width', '8');
trackFill.setAttribute('stroke-linecap', 'round');
svg.appendChild(trackFill);

// Tick marks at 0, 25, 50, 75, 100
[0, 25, 50, 75, 100].forEach(val => {
  const tx = trackX1 + (val / 100) * trackLen;
  const tick = document.createElementNS(svgNS, 'circle');
  tick.setAttribute('cx', String(tx));
  tick.setAttribute('cy', String(trackY));
  tick.setAttribute('r', '3.5');
  tick.setAttribute('fill', '#64748b');
  svg.appendChild(tick);
});

// Handle group
const handleGroup = document.createElementNS(svgNS, 'g');
handleGroup.style.cursor = 'grab';

const handleHalo = document.createElementNS(svgNS, 'circle');
handleHalo.setAttribute('cx', '0');
handleHalo.setAttribute('cy', '0');
handleHalo.setAttribute('r', '24');
handleHalo.setAttribute('fill', '#2563eb');
handleHalo.setAttribute('opacity', '0.18');
handleGroup.appendChild(handleHalo);

const handleTouch = document.createElementNS(svgNS, 'circle');
handleTouch.setAttribute('cx', '0');
handleTouch.setAttribute('cy', '0');
handleTouch.setAttribute('r', '28');
handleTouch.setAttribute('fill', 'transparent');
handleGroup.appendChild(handleTouch);

const handleVis = document.createElementNS(svgNS, 'circle');
handleVis.setAttribute('cx', '0');
handleVis.setAttribute('cy', '0');
handleVis.setAttribute('r', '16');
handleVis.setAttribute('fill', '#2563eb');
handleVis.setAttribute('stroke', '#ffffff');
handleVis.setAttribute('stroke-width', '2.5');
handleGroup.appendChild(handleVis);

svg.appendChild(handleGroup);

function updateUI(val) {
  const clamped = Math.max(0, Math.min(100, Math.round(val)));
  cells.forEach((cell, idx) => {
    cell.setAttribute('fill', idx < clamped ? '#3b82f6' : '#334155');
  });
  const hx = trackX1 + (clamped / 100) * trackLen;
  handleGroup.setAttribute('transform', 'translate(' + hx + ',' + trackY + ')');
  trackFill.setAttribute('x2', String(hx));
  countText.textContent = clamped + ' de 100 blocos';
}

updateUI(state.currentFilledBlocks || 0);

let isDragging = false;
let lastTickVal = state.currentFilledBlocks || 0;

function getValFromPointer(e) {
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
  let raw = ((svgP.x - trackX1) / trackLen) * 100;
  raw = Math.max(0, Math.min(100, raw));
  // Magnetic snap to multiples of 5 if very close
  const nearest5 = Math.round(raw / 5) * 5;
  if (Math.abs(raw - nearest5) <= 1.8) {
    return nearest5;
  }
  return Math.round(raw);
}

svg.addEventListener('pointerdown', (e) => {
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
  if (svgP.y >= 215 || e.target === handleTouch || e.target === handleVis) {
    isDragging = true;
    handleGroup.style.cursor = 'grabbing';
    svg.setPointerCapture(e.pointerId);
    helpers.playSound('grab');
    const newVal = getValFromPointer(e);
    state.currentFilledBlocks = newVal;
    lastTickVal = newVal;
    updateUI(newVal);
    onInteract(Object.assign({}, state, { currentFilledBlocks: newVal }));
  }
});

svg.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  const newVal = getValFromPointer(e);
  if (newVal !== state.currentFilledBlocks) {
    if (Math.abs(newVal - lastTickVal) >= 5) {
      helpers.playSound('tick');
      lastTickVal = newVal;
    }
    state.currentFilledBlocks = newVal;
    updateUI(newVal);
    onInteract(Object.assign({}, state, { currentFilledBlocks: newVal }));
  }
});

svg.addEventListener('pointerup', (e) => {
  if (!isDragging) return;
  isDragging = false;
  handleGroup.style.cursor = 'grab';
  helpers.playSound('release');
});

containerEl.appendChild(svg);
},
      validate: function(state) {
const val = state && typeof state.currentFilledBlocks === 'number' ? state.currentFilledBlocks : 0;
if (val === 25) {
  return {
    isCorrect: true,
    title: 'Um quarto descoberto',
    message: 'Você dividiu 100 em 4 partes iguais de 25. Pegar 1/4 da placa é exatamente o mesmo que pegar 25 de cada 100, ou seja, 25%.'
  };
}
if (val === 50) {
  return {
    isCorrect: false,
    title: 'Metade ou um quarto?',
    message: '50 blocos representam metade da placa. O desafio pede apenas um quarto, que é a metade da metade.'
  };
}
if (val >= 10 && val <= 20) {
  return {
    isCorrect: false,
    title: 'Divida em quatro lotes',
    message: 'Se você repartir 100 quadradinhos em quatro montes exatamente iguais, quantos quadradinhos ficam em cada monte?'
  };
}
return {
  isCorrect: false,
  title: 'Verifique o número de blocos',
  message: 'Lembre-se: um quarto significa repartir o total de 100 em 4 fatias iguais e escolher uma delas.'
};
}
    },
    {
      stepId: "step-3-o-jeito-das-moedas",
      stepType: "multiple_choice",
      title: "A Linguagem do Bolso",
      pedagogicalIntent: "Compreender que números com vírgula representam frações de um inteiro, usando a intuição natural do dinheiro.",
      hook: "Você usa números decimais todos os dias quando olha o preço de um lanche ou conta moedas.",
      instruction: "Pense em uma moeda de 50 centavos comparada com uma nota inteira de 1 real.",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 200');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 16px auto';

// Coin Shadow
const coinShadow = document.createElementNS(svgNS, 'circle');
coinShadow.setAttribute('cx', '88');
coinShadow.setAttribute('cy', '106');
coinShadow.setAttribute('r', '52');
coinShadow.setAttribute('fill', '#0f172a');
svg.appendChild(coinShadow);

// Coin Outer Rim
const coinOuter = document.createElementNS(svgNS, 'circle');
coinOuter.setAttribute('cx', '88');
coinOuter.setAttribute('cy', '98');
coinOuter.setAttribute('r', '52');
coinOuter.setAttribute('fill', '#cbd5e1');
coinOuter.setAttribute('stroke', '#64748b');
coinOuter.setAttribute('stroke-width', '2.5');
svg.appendChild(coinOuter);

// Coin Inner Core
const coinInner = document.createElementNS(svgNS, 'circle');
coinInner.setAttribute('cx', '88');
coinInner.setAttribute('cy', '98');
coinInner.setAttribute('r', '40');
coinInner.setAttribute('fill', '#f1f5f9');
coinInner.setAttribute('stroke', '#94a3b8');
coinInner.setAttribute('stroke-width', '2');
svg.appendChild(coinInner);

// Coin Text '50'
const coinNum = document.createElementNS(svgNS, 'text');
coinNum.setAttribute('x', '88');
coinNum.setAttribute('y', '93');
coinNum.setAttribute('fill', '#0f172a');
coinNum.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
coinNum.setAttribute('font-size', '30');
coinNum.setAttribute('font-weight', '700');
coinNum.setAttribute('text-anchor', 'middle');
coinNum.setAttribute('dominant-baseline', 'central');
coinNum.textContent = '50';
svg.appendChild(coinNum);

const coinSub = document.createElementNS(svgNS, 'text');
coinSub.setAttribute('x', '88');
coinSub.setAttribute('y', '118');
coinSub.setAttribute('fill', '#334155');
coinSub.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
coinSub.setAttribute('font-size', '11');
coinSub.setAttribute('font-weight', '700');
coinSub.setAttribute('text-anchor', 'middle');
coinSub.textContent = 'CENTAVOS';
svg.appendChild(coinSub);

// Connector arrow / comparison
const compLine = document.createElementNS(svgNS, 'line');
compLine.setAttribute('x1', '152');
compLine.setAttribute('y1', '98');
compLine.setAttribute('x2', '186');
compLine.setAttribute('y2', '98');
compLine.setAttribute('stroke', '#94a3b8');
compLine.setAttribute('stroke-width', '2.5');
compLine.setAttribute('stroke-dasharray', '4,4');
svg.appendChild(compLine);

// Banknote Shadow
const billShadow = document.createElementNS(svgNS, 'rect');
billShadow.setAttribute('x', '198');
billShadow.setAttribute('y', '58');
billShadow.setAttribute('width', '156');
billShadow.setAttribute('height', '88');
billShadow.setAttribute('rx', '12');
billShadow.setAttribute('fill', '#0f172a');
svg.appendChild(billShadow);

// Banknote Body
const billBody = document.createElementNS(svgNS, 'rect');
billBody.setAttribute('x', '198');
billBody.setAttribute('y', '50');
billBody.setAttribute('width', '156');
billBody.setAttribute('height', '88');
billBody.setAttribute('rx', '12');
billBody.setAttribute('fill', '#10b981');
billBody.setAttribute('stroke', '#047857');
billBody.setAttribute('stroke-width', '2.5');
svg.appendChild(billBody);

// Banknote Inner Frame
const billInner = document.createElementNS(svgNS, 'rect');
billInner.setAttribute('x', '208');
billInner.setAttribute('y', '60');
billInner.setAttribute('width', '136');
billInner.setAttribute('height', '68');
billInner.setAttribute('rx', '8');
billInner.setAttribute('fill', '#ecfdf5');
svg.appendChild(billInner);

// Center medallion on banknote
const billCircle = document.createElementNS(svgNS, 'circle');
billCircle.setAttribute('cx', '276');
billCircle.setAttribute('cy', '94');
billCircle.setAttribute('r', '24');
billCircle.setAttribute('fill', '#d1fae5');
billCircle.setAttribute('stroke', '#10b981');
billCircle.setAttribute('stroke-width', '2');
svg.appendChild(billCircle);

const billNum = document.createElementNS(svgNS, 'text');
billNum.setAttribute('x', '276');
billNum.setAttribute('y', '94');
billNum.setAttribute('fill', '#065f46');
billNum.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
billNum.setAttribute('font-size', '26');
billNum.setAttribute('font-weight', '700');
billNum.setAttribute('text-anchor', 'middle');
billNum.setAttribute('dominant-baseline', 'central');
billNum.textContent = '1';
svg.appendChild(billNum);

const billLabel = document.createElementNS(svgNS, 'text');
billLabel.setAttribute('x', '276');
billLabel.setAttribute('y', '168');
billLabel.setAttribute('fill', '#334155');
billLabel.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
billLabel.setAttribute('font-size', '15');
billLabel.setAttribute('font-weight', '700');
billLabel.setAttribute('text-anchor', 'middle');
billLabel.textContent = '1 Real (100 centavos)';
svg.appendChild(billLabel);

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: '50 centavos são metade de 1 real, o que podemos escrever como 0,50 ou 1/2' },
  { id: 'opt-2', text: '50 centavos valem cinco vezes mais que 1 real inteiro' },
  { id: 'opt-3', text: '50 centavos não possuem nenhuma relação com frações' }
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
  return { isCorrect: false, title: 'Selecione uma opção', message: 'Escolha uma das alternativas acima para verificar seu raciocínio.' };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: true,
    title: 'Conexão imediata',
    message: 'Centavos vêm de cem: são 50 partes de 100 centavos que formam 1 real. Por isso, 0,50 é a mesma coisa que 50/100, que simplificado é 1/2.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Observe o tamanho da quantia',
    message: 'Precisa de duas moedas de 50 centavos para formar apenas uma nota de 1 real. Logo, a moeda é menor do que a nota inteira.'
  };
}
return {
  isCorrect: false,
  title: 'Pense na palavra centavo',
  message: 'Cem centavos formam um real inteiro. Cada centavo é a centésima parte da nota. Isso é pura fração!'
};
}
    },
    {
      stepId: "step-4-o-guarda-roupa-matematico",
      stepType: "conceptual_screen",
      title: "Três Roupas, o Mesmo Tamanho",
      pedagogicalIntent: "Formalizar conceitualmente que fração, número com vírgula e porcentagem são três representações visuais da mesma grandeza física.",
      hook: "Uma pessoa continua com a mesma altura quando troca de camisa. Com os números acontece a mesma coisa!",
      instruction: "Observe o diagrama e perceba como uma mesma porção pode ser descrita com três símbolos diferentes.",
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

// Connecting lines from top circle (190, 62) to 3 cards
const targetsX = [68, 190, 312];
targetsX.forEach(tx => {
  const line = document.createElementNS(svgNS, 'path');
  line.setAttribute('d', 'M 190 105 C 190 128, ' + tx + ' 122, ' + tx + ' 145');
  line.setAttribute('fill', 'none');
  line.setAttribute('stroke', '#94a3b8');
  line.setAttribute('stroke-width', '2.5');
  line.setAttribute('stroke-dasharray', '4,4');
  svg.appendChild(line);
});

// Disk shadow
const diskShadow = document.createElementNS(svgNS, 'circle');
diskShadow.setAttribute('cx', '190');
diskShadow.setAttribute('cy', '62');
diskShadow.setAttribute('r', '46');
diskShadow.setAttribute('fill', '#0f172a');
svg.appendChild(diskShadow);

// Disk base (3/4 dark slate)
const diskBase = document.createElementNS(svgNS, 'circle');
diskBase.setAttribute('cx', '190');
diskBase.setAttribute('cy', '56');
diskBase.setAttribute('r', '46');
diskBase.setAttribute('fill', '#334155');
diskBase.setAttribute('stroke', '#1e293b');
diskBase.setAttribute('stroke-width', '3');
svg.appendChild(diskBase);

// Highlighted 1/4 slice (top-right quadrant)
const slice = document.createElementNS(svgNS, 'path');
slice.setAttribute('d', 'M 190 56 L 190 10 A 46 46 0 0 1 236 56 Z');
slice.setAttribute('fill', '#f59e0b');
slice.setAttribute('stroke', '#ffffff');
slice.setAttribute('stroke-width', '2');
svg.appendChild(slice);

// Grid lines dividing the disk into 4 quarters
const vLine = document.createElementNS(svgNS, 'line');
vLine.setAttribute('x1', '190');
vLine.setAttribute('y1', '10');
vLine.setAttribute('x2', '190');
vLine.setAttribute('y2', '102');
vLine.setAttribute('stroke', '#f8fafc');
vLine.setAttribute('stroke-width', '2');
svg.appendChild(vLine);

const hLine = document.createElementNS(svgNS, 'line');
hLine.setAttribute('x1', '144');
hLine.setAttribute('y1', '56');
hLine.setAttribute('x2', '236');
hLine.setAttribute('y2', '56');
hLine.setAttribute('stroke', '#f8fafc');
hLine.setAttribute('stroke-width', '2');
svg.appendChild(hLine);

// Three Editorial Flat Cards
const cardsData = [
  { x: 14, tag: 'FRAÇÃO', val: '1/4', color: '#2563eb' },
  { x: 136, tag: 'DECIMAL', val: '0,25', color: '#0891b2' },
  { x: 258, tag: 'PORCENTO', val: '25%', color: '#f59e0b' }
];

cardsData.forEach(c => {
  const shadow = document.createElementNS(svgNS, 'rect');
  shadow.setAttribute('x', String(c.x));
  shadow.setAttribute('y', '151');
  shadow.setAttribute('width', '108');
  shadow.setAttribute('height', '84');
  shadow.setAttribute('rx', '14');
  shadow.setAttribute('fill', '#0f172a');
  svg.appendChild(shadow);

  const card = document.createElementNS(svgNS, 'rect');
  card.setAttribute('x', String(c.x));
  card.setAttribute('y', '145');
  card.setAttribute('width', '108');
  card.setAttribute('height', '84');
  card.setAttribute('rx', '14');
  card.setAttribute('fill', '#1e293b');
  card.setAttribute('stroke', c.color);
  card.setAttribute('stroke-width', '2.5');
  svg.appendChild(card);

  const pill = document.createElementNS(svgNS, 'rect');
  pill.setAttribute('x', String(c.x + 14));
  pill.setAttribute('y', '155');
  pill.setAttribute('width', '80');
  pill.setAttribute('height', '20');
  pill.setAttribute('rx', '6');
  pill.setAttribute('fill', c.color);
  svg.appendChild(pill);

  const tagTxt = document.createElementNS(svgNS, 'text');
  tagTxt.setAttribute('x', String(c.x + 54));
  tagTxt.setAttribute('y', '165');
  tagTxt.setAttribute('fill', '#ffffff');
  tagTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  tagTxt.setAttribute('font-size', '11');
  tagTxt.setAttribute('font-weight', '700');
  tagTxt.setAttribute('text-anchor', 'middle');
  tagTxt.setAttribute('dominant-baseline', 'central');
  tagTxt.textContent = c.tag;
  svg.appendChild(tagTxt);

  const valTxt = document.createElementNS(svgNS, 'text');
  valTxt.setAttribute('x', String(c.x + 54));
  valTxt.setAttribute('y', '202');
  valTxt.setAttribute('fill', '#f8fafc');
  valTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  valTxt.setAttribute('font-size', '26');
  valTxt.setAttribute('font-weight', '700');
  valTxt.setAttribute('text-anchor', 'middle');
  valTxt.setAttribute('dominant-baseline', 'central');
  valTxt.textContent = c.val;
  svg.appendChild(valTxt);
});

containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.textContent = 'A fração mostra a divisão em partes iguais (1 de 4). O número com vírgula usa centésimos (0,25). A porcentagem compara diretamente com 100 (25%). Os três símbolos apontam para a mesma quantidade!';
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
      stepId: "step-5-unindo-as-roupas",
      stepType: "drag_match",
      title: "Conectando os Pares",
      pedagogicalIntent: "Praticar o emparelhamento direto entre frações fundamentais e suas respectivas porcentagens através de correspondência tátil.",
      hook: "Agora que você conhece os disfarces, vamos reunir os pares que têm exatamente o mesmo valor.",
      instruction: "Arraste cada fração até a porcentagem equivalente ou toque em um card e depois no slot correspondente para emparelhar.",
      fillBlankTarget: "",
      initialState: {"matches": {}, "poolItems": ["card-1-2", "card-1-10", "card-3-4"], "selectedItem": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const itemsMap = {
  'card-1-2': '1/2',
  'card-1-10': '1/10',
  'card-3-4': '3/4'
};
const targets = [
  { id: 'slot-50', label: '50%' },
  { id: 'slot-10', label: '10%' },
  { id: 'slot-75', label: '75%' }
];

if (!state.matches) state.matches = {};
if (!state.poolItems) state.poolItems = ['card-1-2', 'card-1-10', 'card-3-4'];

const board = document.createElement('div');
board.className = 'match-board';

const pool = document.createElement('div');
pool.className = 'match-pool';

const slotsGrid = document.createElement('div');
slotsGrid.className = 'match-slots-grid';

function rebuild() {
  pool.innerHTML = '';
  slotsGrid.innerHTML = '';

  const matchedIds = Object.values(state.matches);
  const available = Object.keys(itemsMap).filter(id => !matchedIds.includes(id));

  available.forEach(cardId => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'match-card' + (state.selectedItem === cardId ? ' selected' : '');
    card.setAttribute('data-card-id', cardId);
    card.textContent = itemsMap[cardId];
    card.addEventListener('click', () => {
      if (state.selectedItem === cardId) {
        state.selectedItem = null;
        helpers.playSound('release');
      } else {
        state.selectedItem = cardId;
        helpers.playSound('grab');
      }
      onInteract(Object.assign({}, state));
      rebuild();
    });
    pool.appendChild(card);
  });

  targets.forEach(t => {
    const row = document.createElement('div');
    row.className = 'match-pair-row';

    const lbl = document.createElement('div');
    lbl.className = 'match-target-label';
    lbl.textContent = t.label;

    const slot = document.createElement('div');
    slot.className = 'match-slot';
    slot.setAttribute('data-slot-id', t.id);

    const assignedCardId = state.matches[t.id];
    if (assignedCardId) {
      const placed = document.createElement('button');
      placed.type = 'button';
      placed.className = 'match-card';
      placed.textContent = itemsMap[assignedCardId];
      placed.addEventListener('click', (e) => {
        e.stopPropagation();
        if (state.selectedItem) {
          state.matches[t.id] = state.selectedItem;
          state.selectedItem = null;
          helpers.playSound('snap');
        } else {
          delete state.matches[t.id];
          helpers.playSound('release');
        }
        onInteract(Object.assign({}, state));
        rebuild();
      });
      slot.appendChild(placed);
    } else {
      slot.textContent = state.selectedItem ? 'Toque para encaixar' : 'Espaço vazio';
    }

    slot.addEventListener('click', () => {
      if (state.selectedItem) {
        state.matches[t.id] = state.selectedItem;
        state.selectedItem = null;
        helpers.playSound('snap');
        onInteract(Object.assign({}, state));
        rebuild();
      } else if (state.matches[t.id]) {
        delete state.matches[t.id];
        helpers.playSound('release');
        onInteract(Object.assign({}, state));
        rebuild();
      }
    });

    row.appendChild(lbl);
    row.appendChild(slot);
    slotsGrid.appendChild(row);
  });
}

rebuild();
board.appendChild(pool);
board.appendChild(slotsGrid);
containerEl.appendChild(board);
},
      validate: function(state) {
const m = (state && state.matches) ? state.matches : {};
const count = Object.keys(m).length;
if (count < 3) {
  return {
    isCorrect: false,
    title: 'Complete os pares',
    message: 'Encaixe todas as três frações nos espaços correspondentes antes de verificar.'
  };
}
const is12Ok = m['slot-50'] === 'card-1-2';
const is110Ok = m['slot-10'] === 'card-1-10';
const is34Ok = m['slot-75'] === 'card-3-4';

if (is12Ok && is110Ok && is34Ok) {
  return {
    isCorrect: true,
    title: 'Pares perfeitos',
    message: '1/2 é metade (50 de 100), 1/10 é uma fatia de dez (10 de 100) e 3/4 são três quartos (75 de 100). Você dominou as equivalências mais usadas no mundo!'
  };
}
if (m['slot-50'] === 'card-1-10' || m['slot-75'] === 'card-1-10') {
  return {
    isCorrect: false,
    title: 'Pense em dividir por 10',
    message: 'Se você tem 100 figurinhas e divide em 10 pacotinhos iguais, quantas figurinhas ficam em cada pacotinho?'
  };
}
if (m['slot-10'] === 'card-3-4') {
  return {
    isCorrect: false,
    title: 'Três fatias de quatro',
    message: 'Lembre-se: um quarto é 25%. Se juntarmos três quartos (25 + 25 + 25), quanto temos no total?'
  };
}
return {
  isCorrect: false,
  title: 'Verifique as parcelas de 100',
  message: 'Pense sempre em quantas partes de 100 cada fração representa ao todo.'
};
}
    },
    {
      stepId: "step-6-o-desafio-da-barra-de-chocolate",
      stepType: "multiple_choice",
      title: "Quem Comeu Mais?",
      pedagogicalIntent: "Aplicar a equivalência entre fração, decimal e porcentagem em um problema prático de partilha.",
      hook: "Dois amigos compraram barras de chocolate idênticas. Veja a conversa deles:",
      instruction: "Lucas disse: 'Eu comi 0,5 da minha barra!'. Marina disse: 'Eu comi 50% da minha!'. Quem comeu mais chocolate?",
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
svg.style.margin = '0 auto 16px auto';

// Left Bar Label: Lucas (0,5)
const lblLucas = document.createElementNS(svgNS, 'text');
lblLucas.setAttribute('x', '100');
lblLucas.setAttribute('y', '30');
lblLucas.setAttribute('fill', '#0f172a');
lblLucas.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
lblLucas.setAttribute('font-size', '18');
lblLucas.setAttribute('font-weight', '700');
lblLucas.setAttribute('text-anchor', 'middle');
lblLucas.textContent = 'Lucas (0,5)';
svg.appendChild(lblLucas);

// Left Bar Shadow
const leftShadow = document.createElementNS(svgNS, 'rect');
leftShadow.setAttribute('x', '30');
leftShadow.setAttribute('y', '52');
leftShadow.setAttribute('width', '140');
leftShadow.setAttribute('height', '146');
leftShadow.setAttribute('rx', '12');
leftShadow.setAttribute('fill', '#0f172a');
svg.appendChild(leftShadow);

// Left Bar Base
const leftBase = document.createElementNS(svgNS, 'rect');
leftBase.setAttribute('x', '30');
leftBase.setAttribute('y', '46');
leftBase.setAttribute('width', '140');
leftBase.setAttribute('height', '146');
leftBase.setAttribute('rx', '12');
leftBase.setAttribute('fill', '#1e293b');
leftBase.setAttribute('stroke', '#334155');
leftBase.setAttribute('stroke-width', '2');
svg.appendChild(leftBase);

// 10 blocks for Lucas (2 cols x 5 rows), left column (5 blocks) highlighted in amber
for (let c = 0; c < 2; c++) {
  for (let r = 0; r < 5; r++) {
    const piece = document.createElementNS(svgNS, 'rect');
    piece.setAttribute('x', String(40 + c * 62));
    piece.setAttribute('y', String(56 + r * 26));
    piece.setAttribute('width', '58');
    piece.setAttribute('height', '22');
    piece.setAttribute('rx', '4');
    piece.setAttribute('fill', c === 0 ? '#f59e0b' : '#475569');
    svg.appendChild(piece);
  }
}

// Right Bar Label: Marina (50%)
const lblMarina = document.createElementNS(svgNS, 'text');
lblMarina.setAttribute('x', '280');
lblMarina.setAttribute('y', '30');
lblMarina.setAttribute('fill', '#0f172a');
lblMarina.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
lblMarina.setAttribute('font-size', '18');
lblMarina.setAttribute('font-weight', '700');
lblMarina.setAttribute('text-anchor', 'middle');
lblMarina.textContent = 'Marina (50%)';
svg.appendChild(lblMarina);

// Right Bar Shadow
const rightShadow = document.createElementNS(svgNS, 'rect');
rightShadow.setAttribute('x', '210');
rightShadow.setAttribute('y', '52');
rightShadow.setAttribute('width', '140');
rightShadow.setAttribute('height', '146');
rightShadow.setAttribute('rx', '12');
rightShadow.setAttribute('fill', '#0f172a');
svg.appendChild(rightShadow);

// Right Bar Base
const rightBase = document.createElementNS(svgNS, 'rect');
rightBase.setAttribute('x', '210');
rightBase.setAttribute('y', '46');
rightBase.setAttribute('width', '140');
rightBase.setAttribute('height', '146');
rightBase.setAttribute('rx', '12');
rightBase.setAttribute('fill', '#1e293b');
rightBase.setAttribute('stroke', '#334155');
rightBase.setAttribute('stroke-width', '2');
svg.appendChild(rightBase);

// 2 big halves for Marina, left half highlighted in amber
const marinaHalf1 = document.createElementNS(svgNS, 'rect');
marinaHalf1.setAttribute('x', '220');
marinaHalf1.setAttribute('y', '56');
marinaHalf1.setAttribute('width', '58');
marinaHalf1.setAttribute('height', '126');
marinaHalf1.setAttribute('rx', '6');
marinaHalf1.setAttribute('fill', '#f59e0b');
svg.appendChild(marinaHalf1);

const marinaHalf2 = document.createElementNS(svgNS, 'rect');
marinaHalf2.setAttribute('x', '282');
marinaHalf2.setAttribute('y', '56');
marinaHalf2.setAttribute('width', '58');
marinaHalf2.setAttribute('height', '126');
marinaHalf2.setAttribute('rx', '6');
marinaHalf2.setAttribute('fill', '#475569');
svg.appendChild(marinaHalf2);

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Os dois comeram exatamente a mesma quantidade' },
  { id: 'opt-2', text: 'Marina comeu mais porque 50 é maior que 0,5' },
  { id: 'opt-3', text: 'Lucas comeu mais porque decimais valem mais que porcentagens' }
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
  return { isCorrect: false, title: 'Selecione uma opção', message: 'Escolha uma das alternativas acima para verificar seu raciocínio.' };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: true,
    title: 'Mestres do disfarce',
    message: '0,5 significa 5 décimos (metade da barra). 50% significa 50 centésimos (também metade da barra). Os números parecem diferentes à primeira vista, mas o tamanho do pedaço na vida real é rigorosamente o mesmo!'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Atenção ao símbolo de porcentagem',
    message: 'O número 50 não está sozinho: ele vem acompanhado de %, que significa de cada 100. 50 pedaços de 100 é metade de tudo!'
  };
}
return {
  isCorrect: false,
  title: 'Olhe as figuras das barras',
  message: 'Observe a área dourada de cada chocolate na ilustração. Uma barra parece ter mais chocolate colorido do que a outra?'
};
}
    }
  ]
};
