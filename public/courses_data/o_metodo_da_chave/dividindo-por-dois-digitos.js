/**
 * Módulo de Lição Interativa: A Bússola das Estimativas
 * Curso: o-metodo-da-chave
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "o-metodo-da-chave",
  lessonId: "dividindo-por-dois-digitos",
  title: "A Bússola das Estimativas",
  description: "Aprenda a usar estimativas inteligentes e números redondos para descobrir quantas vezes divisores de dois dígitos cabem na sobra da chave sem travar nas contas.",
  steps: [
    {
      stepId: "step-1-o-desafio-do-divisor-grande",
      stepType: "svg_interactive",
      title: "Empilhando pacotes de 24",
      pedagogicalIntent: "Perceber que ninguém precisa memorizar tabuadas de dois dígitos como a do 24, pois podemos acumular grupos e buscar referências próximas.",
      hook: "Quando o divisor é um número grande como 24, ninguém espera que você saiba a tabuada dele de cabeça.",
      instruction: "Arraste o manípulo horizontal para colocar pacotes de 24 figurinhas na bancada até atingir exatamente 96 figurinhas.",
      fillBlankTarget: "",
      initialState: {"sliderValue": 1},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const currentVal = typeof state.sliderValue === 'number' ? state.sliderValue : 1;
state.sliderValue = currentVal;

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

const createEl = (tag, attrs) => {
  const el = document.createElementNS(svgNS, tag);
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  return el;
};

// Top display cards: Meta vs Acumulado
const metaBadge = createEl('rect', { x: '24', y: '10', width: '156', height: '42', rx: '10', fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': '2' });
const metaLabel = createEl('text', { x: '102', y: '31', fill: '#334155', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '18', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
metaLabel.textContent = 'Meta: 96';

const totalBadge = createEl('rect', { x: '200', y: '10', width: '156', height: '42', rx: '10', fill: '#eff6ff', stroke: '#93c5fd', 'stroke-width': '2' });
const totalLabel = createEl('text', { x: '278', y: '31', fill: '#1e40af', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '18', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });

svg.appendChild(metaBadge);
svg.appendChild(metaLabel);
svg.appendChild(totalBadge);
svg.appendChild(totalLabel);

// Workbench Area
const benchShadow = createEl('rect', { x: '24', y: '66', width: '332', height: '104', rx: '14', fill: '#e2e8f0' });
const benchSurface = createEl('rect', { x: '24', y: '62', width: '332', height: '104', rx: '14', fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': '2' });
const benchShelf = createEl('line', { x1: '36', y1: '152', x2: '344', y2: '152', stroke: '#94a3b8', 'stroke-width': '3', 'stroke-linecap': 'round' });

svg.appendChild(benchShadow);
svg.appendChild(benchSurface);
svg.appendChild(benchShelf);

const packsGroup = createEl('g', {});
svg.appendChild(packsGroup);

// Slider Track (1 to 6 packages)
const trackY = 212;
const trackX1 = 50;
const trackX2 = 330;
const stepSpan = (trackX2 - trackX1) / 5;

const trackBg = createEl('line', { x1: String(trackX1), y1: String(trackY), x2: String(trackX2), y2: String(trackY), stroke: '#cbd5e1', 'stroke-width': '6', 'stroke-linecap': 'round' });
const trackFill = createEl('line', { x1: String(trackX1), y1: String(trackY), x2: String(trackX1), y2: String(trackY), stroke: '#2563eb', 'stroke-width': '6', 'stroke-linecap': 'round' });
svg.appendChild(trackBg);
svg.appendChild(trackFill);

for (let i = 1; i <= 6; i++) {
  const tx = trackX1 + (i - 1) * stepSpan;
  const tick = createEl('circle', { cx: String(tx), cy: String(trackY), r: '5', fill: '#ffffff', stroke: '#94a3b8', 'stroke-width': '2' });
  const num = createEl('text', { x: String(tx), y: String(trackY + 28), fill: '#475569', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '16', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
  num.textContent = i + 'x';
  svg.appendChild(tick);
  svg.appendChild(num);
}

const handleGroup = createEl('g', { style: 'cursor: grab;' });
const handleTouch = createEl('circle', { cx: '0', cy: '0', r: '28', fill: 'transparent' });
const handleHalo = createEl('circle', { cx: '0', cy: '0', r: '22', fill: '#2563eb', opacity: '0.18' });
const handleVisual = createEl('circle', { cx: '0', cy: '0', r: '16', fill: '#2563eb', stroke: '#ffffff', 'stroke-width': '3' });
const handleText = createEl('text', { x: '0', y: '0', fill: '#ffffff', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '14', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });

handleGroup.appendChild(handleTouch);
handleGroup.appendChild(handleHalo);
handleGroup.appendChild(handleVisual);
handleGroup.appendChild(handleText);
svg.appendChild(handleGroup);

function updateVisuals(val) {
  const total = val * 24;
  totalLabel.textContent = 'Total: ' + total;
  
  packsGroup.innerHTML = '';
  const packWidth = 44;
  const packGap = 8;
  const startX = 40;
  for (let i = 0; i < val; i++) {
    const px = startX + i * (packWidth + packGap);
    const py = 82;
    const pShadow = createEl('rect', { x: String(px), y: String(py + 4), width: String(packWidth), height: '64', rx: '8', fill: '#1e40af' });
    const pBody = createEl('rect', { x: String(px), y: String(py), width: String(packWidth), height: '64', rx: '8', fill: '#2563eb', stroke: '#93c5fd', 'stroke-width': '1.5' });
    const pBand = createEl('rect', { x: String(px + 5), y: String(py + 18), width: String(packWidth - 10), height: '28', rx: '4', fill: '#eff6ff' });
    const pTxt = createEl('text', { x: String(px + packWidth / 2), y: String(py + 32), fill: '#1e40af', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '18', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
    pTxt.textContent = '24';
    packsGroup.appendChild(pShadow);
    packsGroup.appendChild(pBody);
    packsGroup.appendChild(pBand);
    packsGroup.appendChild(pTxt);
  }

  const hx = trackX1 + (val - 1) * stepSpan;
  handleGroup.setAttribute('transform', 'translate(' + hx + ',' + trackY + ')');
  trackFill.setAttribute('x2', String(hx));
  handleText.textContent = String(val);
}

updateVisuals(state.sliderValue);

let isDragging = false;

function getStepFromEvent(e) {
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
  const clampedX = Math.max(trackX1, Math.min(trackX2, svgP.x));
  const rawIdx = (clampedX - trackX1) / stepSpan;
  return Math.round(rawIdx) + 1;
}

svg.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  isDragging = true;
  svg.setPointerCapture(e.pointerId);
  helpers.playSound('grab');
  const newVal = getStepFromEvent(e);
  if (newVal !== state.sliderValue) {
    state.sliderValue = newVal;
    helpers.playSound('tick');
    updateVisuals(newVal);
    onInteract(Object.assign({}, state));
  }
});

svg.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  const newVal = getStepFromEvent(e);
  if (newVal !== state.sliderValue) {
    state.sliderValue = newVal;
    helpers.playSound('tick');
    updateVisuals(newVal);
    onInteract(Object.assign({}, state));
  }
});

const endDrag = (e) => {
  if (!isDragging) return;
  isDragging = false;
  helpers.playSound('release');
};

svg.addEventListener('pointerup', endDrag);
svg.addEventListener('pointercancel', endDrag);

containerEl.appendChild(svg);
},
      validate: function(state) {
const val = state && typeof state.sliderValue === 'number' ? state.sliderValue : 1;
if (val === 4) {
  return {
    isCorrect: true,
    title: 'Cálculo certeiro',
    message: 'Quatro pacotes de 24 somam exatamente 96. Cada vez que adicionamos um pacote, avançamos quase 25 unidades de uma vez, tornando a busca bem mais curta do que ir de um em um.'
  };
}
if (val === 3) {
  return {
    isCorrect: false,
    title: 'Ainda há espaço',
    message: 'Com 3 pacotes temos 72 figurinhas. Observe a distância que ainda resta até 96: será que não cabe mais um grupo inteiro de 24?'
  };
}
if (val >= 5) {
  return {
    isCorrect: false,
    title: 'Passou da meta',
    message: 'Cinco pacotes ultrapassam 96, somando 120. Na divisão, nunca podemos retirar mais do que a quantidade que realmente temos disponível.'
  };
}
return {
  isCorrect: false,
  title: 'Ajuste a quantidade',
  message: 'Experimente deslizar o manípulo observando o total acumulado até que a soma coincida exatamente com 96.'
};
}
    },
    {
      stepId: "step-2-o-truque-do-arredondamento",
      stepType: "multiple_choice",
      title: "O segredo das dezenas",
      pedagogicalIntent: "Compreender que cobrir temporariamente a unidade das dezenas transforma um divisor de dois dígitos em uma tabuada simples e familiar.",
      hook: "Para descobrir quantas vezes o 24 cabe em 96 sem chutar no escuro, existe um atalho mental poderoso.",
      instruction: "Se pensarmos no 24 como aproximadamente 2 dezenas (20) e no 96 como aproximadamente 9 dezenas (90), qual comparação nos dá o melhor palpite inicial?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 210');
svg.style.width = '100%';
svg.style.height = 'auto';

const createEl = (tag, attrs) => {
  const el = document.createElementNS(svgNS, tag);
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  return el;
};

// Arrow Marker
const defs = createEl('defs', {});
const marker = createEl('marker', { id: 'arrow-blue-s2', viewBox: '0 0 10 10', refX: '7', refY: '5', markerWidth: '6', markerHeight: '6', orient: 'auto-start-reverse' });
const arrowPath = createEl('path', { d: 'M 0 1 L 8 5 L 0 9 z', fill: '#2563eb' });
marker.appendChild(arrowPath);
defs.appendChild(marker);
svg.appendChild(defs);

// Left Card: 24
const cardLShadow = createEl('rect', { x: '26', y: '68', width: '124', height: '104', rx: '16', fill: '#0f172a' });
const cardLBody = createEl('rect', { x: '26', y: '62', width: '124', height: '104', rx: '16', fill: '#1e293b' });
const cardLInner = createEl('rect', { x: '34', y: '70', width: '108', height: '88', rx: '12', fill: '#f8fafc' });
const tens2Bg = createEl('rect', { x: '44', y: '82', width: '44', height: '64', rx: '8', fill: '#eff6ff', stroke: '#93c5fd', 'stroke-width': '2' });
const txt2 = createEl('text', { x: '66', y: '114', fill: '#1e40af', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '38', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
txt2.textContent = '2';
const txt4 = createEl('text', { x: '112', y: '114', fill: '#cbd5e1', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '38', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
txt4.textContent = '4';

// Right Card: 96
const cardRShadow = createEl('rect', { x: '230', y: '68', width: '124', height: '104', rx: '16', fill: '#0f172a' });
const cardRBody = createEl('rect', { x: '230', y: '62', width: '124', height: '104', rx: '16', fill: '#1e293b' });
const cardRInner = createEl('rect', { x: '238', y: '70', width: '108', height: '88', rx: '12', fill: '#f8fafc' });
const tens9Bg = createEl('rect', { x: '248', y: '82', width: '44', height: '64', rx: '8', fill: '#eff6ff', stroke: '#93c5fd', 'stroke-width': '2' });
const txt9 = createEl('text', { x: '270', y: '114', fill: '#1e40af', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '38', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
txt9.textContent = '9';
const txt6 = createEl('text', { x: '316', y: '114', fill: '#cbd5e1', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '38', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
txt6.textContent = '6';

// Curved Connecting Arrow from 2 to 9
const curveArrow = createEl('path', { d: 'M 72 74 C 120 18, 220 18, 266 74', fill: 'none', stroke: '#2563eb', 'stroke-width': '3', 'stroke-dasharray': '5,5', 'marker-end': 'url(#arrow-blue-s2)' });
const badgePill = createEl('rect', { x: '132', y: '14', width: '116', height: '30', rx: '15', fill: '#2563eb' });
const badgeTxt = createEl('text', { x: '190', y: '29', fill: '#ffffff', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '16', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
badgeTxt.textContent = '20 → 90';

// Bottom Labels
const subL = createEl('text', { x: '88', y: '188', fill: '#475569', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '16', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
subL.textContent = '≈ 2 dezenas';
const subR = createEl('text', { x: '292', y: '188', fill: '#475569', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '16', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
subR.textContent = '≈ 9 dezenas';

[cardLShadow, cardLBody, cardLInner, tens2Bg, txt2, txt4, cardRShadow, cardRBody, cardRInner, tens9Bg, txt9, txt6, curveArrow, badgePill, badgeTxt, subL, subR].forEach(el => svg.appendChild(el));
containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Multiplicar 24 por 10 e depois dividir por 2 para ver se aproxima.' },
  { id: 'opt-2', text: 'Testar aleatoriamente multiplicadores a partir do número 1 até encontrar a resposta.' },
  { id: 'opt-3', text: 'Verificar quantas vezes 2 cabe em 9, pois 9 dezenas divididas por 2 dezenas sugerem cerca de 4 vezes.' },
  { id: 'opt-4', text: 'Subtrair 24 de 96 uma única vez e ignorar o resto.' }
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
    title: 'Bússola encontrada',
    message: 'Como o 2 cabe 4 vezes no 9 (2 vezes 4 = 8), nosso primeiro palpite inteligente para 24 em 96 é justamente o 4. O arredondamento serve como uma bússola que aponta direto para o número certo.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Evite o caminho longo',
    message: 'Chutar do 1 em diante consome muito tempo e cansa o raciocínio. Olhar para as dezenas nos dá uma pista quase exata já na primeira tentativa.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Caminho desnecessariamente longo',
    message: 'Multiplicar por 10 gera números ainda maiores. Olhar apenas para o algarismo das dezenas resolve o palpite em poucos segundos.'
  };
}
return {
  isCorrect: false,
  title: 'Pense nas dezenas',
  message: 'Compare o algarismo da esquerda do divisor com os algarismos da esquerda do valor que você quer dividir.'
};
}
    },
    {
      stepId: "step-3-testando-o-divisor-35",
      stepType: "svg_interactive",
      title: "Estimando com 35 na sobra",
      pedagogicalIntent: "Aplicar a estimativa para o divisor 35 na sobra de 145 e verificar ativamente se o produto cabe sem estourar o limite.",
      hook: "Imagine que na sua divisão restou uma sobra de 145 e o divisor é 35.",
      instruction: "Arraste o cursor de palpites para selecionar quantas vezes 35 cabe em 145 sem que a barra ultrapasse a sobra.",
      fillBlankTarget: "",
      initialState: {"sliderValue": 2},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const currentVal = typeof state.sliderValue === 'number' ? state.sliderValue : 2;
state.sliderValue = currentVal;

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

const createEl = (tag, attrs) => {
  const el = document.createElementNS(svgNS, tag);
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  return el;
};

// Top Status Display
const cardProd = createEl('rect', { x: '20', y: '10', width: '164', height: '44', rx: '10', fill: '#eff6ff', stroke: '#93c5fd', 'stroke-width': '2' });
const txtProd = createEl('text', { x: '102', y: '32', fill: '#1e40af', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '18', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });

const cardRest = createEl('rect', { x: '196', y: '10', width: '164', height: '44', rx: '10', fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': '2' });
const txtRest = createEl('text', { x: '278', y: '32', fill: '#334155', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '18', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });

svg.appendChild(cardProd);
svg.appendChild(txtProd);
svg.appendChild(cardRest);
svg.appendChild(txtRest);

// Graduated Bar (0 to 180)
const barX = 28;
const barY = 92;
const barW = 324;
const barH = 38;
const maxScale = 180;
const limitVal = 145;
const limitX = barX + (limitVal / maxScale) * barW;

const barBg = createEl('rect', { x: String(barX), y: String(barY), width: String(barW), height: String(barH), rx: '8', fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': '2' });
const barFill = createEl('rect', { x: String(barX), y: String(barY), width: '0', height: String(barH), rx: '8', fill: '#2563eb' });
svg.appendChild(barBg);
svg.appendChild(barFill);

// Limit Marker at 145
const limitLine = createEl('line', { x1: String(limitX), y1: String(barY - 12), x2: String(limitX), y2: String(barY + barH + 12), stroke: '#0f172a', 'stroke-width': '3', 'stroke-dasharray': '4,3' });
const limitBadge = createEl('rect', { x: String(limitX - 42), y: String(barY - 34), width: '84', height: '22', rx: '6', fill: '#0f172a' });
const limitLabel = createEl('text', { x: String(limitX), y: String(barY - 23), fill: '#ffffff', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '14', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
limitLabel.textContent = 'Teto: 145';

svg.appendChild(limitLine);
svg.appendChild(limitBadge);
svg.appendChild(limitLabel);

// Scale Labels 0 and 180
const lbl0 = createEl('text', { x: String(barX), y: String(barY + barH + 18), fill: '#64748b', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '14', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
lbl0.textContent = '0';
svg.appendChild(lbl0);

// Interactive Selector Rail (2, 3, 4, 5)
const railY = 205;
const railX1 = 55;
const railX2 = 325;
const steps = [2, 3, 4, 5];
const stepGap = (railX2 - railX1) / (steps.length - 1);

const railLine = createEl('line', { x1: String(railX1), y1: String(railY), x2: String(railX2), y2: String(railY), stroke: '#cbd5e1', 'stroke-width': '6', 'stroke-linecap': 'round' });
svg.appendChild(railLine);

const tokenNodes = [];
steps.forEach((st, idx) => {
  const cx = railX1 + idx * stepGap;
  const g = createEl('g', { style: 'cursor: pointer;' });
  const touch = createEl('circle', { cx: String(cx), cy: String(railY), r: '28', fill: 'transparent' });
  const halo = createEl('circle', { cx: String(cx), cy: String(railY), r: '24', fill: '#2563eb', opacity: '0' });
  const disc = createEl('circle', { cx: String(cx), cy: String(railY), r: '19', fill: '#f8fafc', stroke: '#94a3b8', 'stroke-width': '2.5' });
  const mainTxt = createEl('text', { x: String(cx), y: String(railY), fill: '#334155', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '18', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
  mainTxt.textContent = st + 'x';
  const subTxt = createEl('text', { x: String(cx), y: String(railY + 34), fill: '#64748b', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '14', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
  subTxt.textContent = '(' + (st * 35) + ')';

  g.appendChild(touch);
  g.appendChild(halo);
  g.appendChild(disc);
  g.appendChild(mainTxt);
  g.appendChild(subTxt);
  svg.appendChild(g);
  tokenNodes.push({ val: st, cx, halo, disc, mainTxt });
});

function updateView(val) {
  const prod = val * 35;
  const diff = 145 - prod;
  txtProd.textContent = val + ' × 35 = ' + prod;
  if (diff >= 0) {
    txtRest.textContent = 'Sobra: ' + diff;
  } else {
    txtRest.textContent = 'Passou em ' + Math.abs(diff);
  }

  const fillW = Math.min(barW, (prod / maxScale) * barW);
  barFill.setAttribute('width', String(fillW));

  tokenNodes.forEach(node => {
    const active = node.val === val;
    node.halo.setAttribute('opacity', active ? '0.18' : '0');
    node.disc.setAttribute('fill', active ? '#2563eb' : '#f8fafc');
    node.disc.setAttribute('stroke', active ? '#ffffff' : '#94a3b8');
    node.mainTxt.setAttribute('fill', active ? '#ffffff' : '#334155');
  });
}

updateView(state.sliderValue);

let dragging = false;
function getNearestToken(e) {
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
  let best = steps[0];
  let minDist = Infinity;
  tokenNodes.forEach(n => {
    const d = Math.abs(svgP.x - n.cx);
    if (d < minDist) {
      minDist = d;
      best = n.val;
    }
  });
  return best;
}

svg.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  dragging = true;
  svg.setPointerCapture(e.pointerId);
  helpers.playSound('grab');
  const picked = getNearestToken(e);
  if (picked !== state.sliderValue) {
    state.sliderValue = picked;
    helpers.playSound('tick');
    updateView(picked);
    onInteract(Object.assign({}, state));
  }
});

svg.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const picked = getNearestToken(e);
  if (picked !== state.sliderValue) {
    state.sliderValue = picked;
    helpers.playSound('tick');
    updateView(picked);
    onInteract(Object.assign({}, state));
  }
});

const stopDrag = () => {
  if (!dragging) return;
  dragging = false;
  helpers.playSound('release');
};
svg.addEventListener('pointerup', stopDrag);
svg.addEventListener('pointercancel', stopDrag);

containerEl.appendChild(svg);
},
      validate: function(state) {
const val = state && typeof state.sliderValue === 'number' ? state.sliderValue : 2;
if (val === 4) {
  return {
    isCorrect: true,
    title: 'Estimativa impecável',
    message: 'Quatro vezes 35 resulta em 140. Ao retirar 140 de 145, sobram apenas 5 unidades. Como 5 é menor que 35, descobrimos a quantidade máxima exata.'
  };
}
if (val === 3) {
  return {
    isCorrect: false,
    title: 'Ainda cabe mais',
    message: 'Três vezes 35 dá 105. Se tirarmos 105 de 145, sobram 40. Como 40 ainda é maior que 35, daria para formar mais um grupo completo.'
  };
}
if (val === 5) {
  return {
    isCorrect: false,
    title: 'Passou do disponível',
    message: 'Cinco vezes 35 dá 175, mas só temos 145 na sobra. Não é possível retirar mais do que aquilo que temos.'
  };
}
return {
  isCorrect: false,
  title: 'Observe a barra',
  message: 'Procure o maior número de vezes cujo resultado fique abaixo ou igual a 145, garantindo que o resto seja menor que 35.'
};
}
    },
    {
      stepId: "step-4-a-regra-de-ouro-do-resto",
      stepType: "conceptual_screen",
      title: "A regra de ouro do resto",
      pedagogicalIntent: "Formalizar conceitualmente o teste do resto: o resto após a subtração deve ser sempre estritamente menor que o divisor.",
      hook: "Um palpite de divisão nunca está errado para sempre: a sobra revela na hora se precisamos subir ou descer um degrau.",
      instruction: "Observe o equilíbrio entre o divisor e o que sobra na chave para saber quando seu palpite foi perfeito.",
      fillBlankTarget: "",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 250');
svg.style.width = '100%';
svg.style.height = 'auto';

const createEl = (tag, attrs) => {
  const el = document.createElementNS(svgNS, tag);
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  return el;
};

// Top Badge: Golden Rule
const ruleShadow = createEl('rect', { x: '65', y: '14', width: '250', height: '42', rx: '12', fill: '#1e40af' });
const ruleCard = createEl('rect', { x: '65', y: '10', width: '250', height: '42', rx: '12', fill: '#2563eb' });
const ruleText = createEl('text', { x: '190', y: '31', fill: '#ffffff', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '19', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
ruleText.textContent = '0 ≤ Sobra < Divisor';

// Editorial Flat Scale Base and Pillar
const baseShadow = createEl('rect', { x: '130', y: '226', width: '120', height: '14', rx: '7', fill: '#0f172a' });
const baseBody = createEl('rect', { x: '130', y: '220', width: '120', height: '14', rx: '7', fill: '#1e293b' });
const pillar = createEl('rect', { x: '182', y: '110', width: '16', height: '112', rx: '4', fill: '#334155' });
const pivotOuter = createEl('circle', { cx: '190', cy: '114', r: '14', fill: '#1e293b' });
const pivotInner = createEl('circle', { cx: '190', cy: '114', r: '6', fill: '#93c5fd' });

// Tilted Beam showing Divisor heavier (greater) than Sobra
const beam = createEl('line', { x1: '68', y1: '98', x2: '312', y2: '130', stroke: '#1e293b', 'stroke-width': '7', 'stroke-linecap': 'round' });

// Left Pan (Higher = Lighter = Sobra)
const cordL1 = createEl('line', { x1: '72', y1: '98', x2: '44', y2: '144', stroke: '#94a3b8', 'stroke-width': '2' });
const cordL2 = createEl('line', { x1: '72', y1: '98', x2: '100', y2: '144', stroke: '#94a3b8', 'stroke-width': '2' });
const panL = createEl('rect', { x: '34', y: '144', width: '76', height: '8', rx: '4', fill: '#334155' });
const boxSobraShadow = createEl('rect', { x: '44', y: '104', width: '56', height: '40', rx: '8', fill: '#93c5fd' });
const boxSobra = createEl('rect', { x: '44', y: '100', width: '56', height: '40', rx: '8', fill: '#eff6ff', stroke: '#2563eb', 'stroke-width': '2' });
const txtSobra = createEl('text', { x: '72', y: '120', fill: '#1e40af', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '15', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
txtSobra.textContent = 'Sobra';

// Right Pan (Lower = Heavier = Divisor)
const cordR1 = createEl('line', { x1: '308', y1: '130', x2: '280', y2: '176', stroke: '#94a3b8', 'stroke-width': '2' });
const cordR2 = createEl('line', { x1: '308', y1: '130', x2: '336', y2: '176', stroke: '#94a3b8', 'stroke-width': '2' });
const panR = createEl('rect', { x: '270', y: '176', width: '76', height: '8', rx: '4', fill: '#334155' });
const boxDivShadow = createEl('rect', { x: '274', y: '122', width: '68', height: '54', rx: '8', fill: '#0f172a' });
const boxDiv = createEl('rect', { x: '274', y: '118', width: '68', height: '54', rx: '8', fill: '#1e293b', stroke: '#475569', 'stroke-width': '2' });
const txtDiv = createEl('text', { x: '308', y: '145', fill: '#ffffff', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '15', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
txtDiv.textContent = 'Divisor';

[ruleShadow, ruleCard, ruleText, baseShadow, baseBody, pillar, beam, pivotOuter, pivotInner, cordL1, cordL2, panL, boxSobraShadow, boxSobra, txtSobra, cordR1, cordR2, panR, boxDivShadow, boxDiv, txtDiv].forEach(el => svg.appendChild(el));
containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.textContent = 'Se a sobra for maior ou igual ao divisor, seu palpite foi baixo e cabe mais um grupo. Se a multiplicação passar do número disponível, seu palpite foi alto e basta reduzi-lo.';
containerEl.appendChild(quote);
},
      validate: function(state) {
return {
  isCorrect: true,
  title: 'Critério dominado',
  message: 'Se sobrar mais que o divisor, aumentamos o palpite. Se a multiplicação passar do número, diminuímos o palpite. Essa checagem garante segurança total em qualquer divisão.'
};
}
    },
    {
      stepId: "step-5-corrigindo-os-palpites",
      stepType: "drag_match",
      title: "Diagnosticando o palpite",
      pedagogicalIntent: "Desenvolver a habilidade de diagnosticar o resultado de uma estimativa e aplicar imediatamente a ação corretiva adequada.",
      hook: "Quando testamos uma estimativa na chave, um de três cenários sempre acontece.",
      instruction: "Arraste cada situação da conta até a decisão correta que você deve tomar.",
      fillBlankTarget: "",
      initialState: {"matches": {}, "poolItems": ["acao-diminuir", "acao-aumentar", "acao-confirmar"], "selectedItem": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
if (!state.matches) state.matches = {};

const cardsCatalog = {
  'acao-diminuir': 'Diminuir o palpite',
  'acao-aumentar': 'Aumentar o palpite',
  'acao-confirmar': 'Confirmar o palpite'
};

const targets = [
  { id: 'situacao-passou', label: 'Produto maior que o número' },
  { id: 'situacao-sobrou-muito', label: 'Sobra maior que o divisor' },
  { id: 'situacao-ideal', label: 'Sobra menor que o divisor' }
];

const board = document.createElement('div');
board.className = 'match-board';
containerEl.appendChild(board);

function rebuildUI() {
  board.innerHTML = '';
  const currentMatches = state.matches || {};
  const allocatedIds = Object.values(currentMatches).filter(Boolean);
  const availableIds = Object.keys(cardsCatalog).filter(id => !allocatedIds.includes(id));

  // Pool Tray
  const pool = document.createElement('div');
  pool.className = 'match-pool';
  availableIds.forEach(cardId => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'match-card' + (state.selectedItem === cardId ? ' selected' : '');
    card.setAttribute('data-card-id', cardId);
    card.textContent = cardsCatalog[cardId];
    card.onclick = () => {
      if (state.selectedItem === cardId) {
        state.selectedItem = null;
        helpers.playSound('release');
      } else {
        state.selectedItem = cardId;
        helpers.playSound('grab');
      }
      onInteract(Object.assign({}, state));
      rebuildUI();
    };
    pool.appendChild(card);
  });
  board.appendChild(pool);

  // Slots Grid
  const slotsGrid = document.createElement('div');
  slotsGrid.className = 'match-slots-grid';

  targets.forEach(t => {
    const row = document.createElement('div');
    row.className = 'match-pair-row';

    const label = document.createElement('div');
    label.className = 'match-target-label';
    label.textContent = t.label;

    const slot = document.createElement('button');
    slot.type = 'button';
    const matchedCardId = currentMatches[t.id];
    slot.className = 'match-slot' + (matchedCardId ? ' filled' : '');
    slot.setAttribute('data-slot-id', t.id);

    if (matchedCardId) {
      slot.textContent = cardsCatalog[matchedCardId];
    } else {
      slot.textContent = 'Toque para encaixar';
    }

    slot.onclick = () => {
      if (state.selectedItem) {
        // Remove from any previous slot if needed
        for (const k in state.matches) {
          if (state.matches[k] === state.selectedItem) {
            delete state.matches[k];
          }
        }
        state.matches[t.id] = state.selectedItem;
        state.selectedItem = null;
        helpers.playSound('snap');
        onInteract(Object.assign({}, state));
        rebuildUI();
      } else if (matchedCardId) {
        delete state.matches[t.id];
        helpers.playSound('release');
        onInteract(Object.assign({}, state));
        rebuildUI();
      }
    };

    row.appendChild(label);
    row.appendChild(slot);
    slotsGrid.appendChild(row);
  });

  board.appendChild(slotsGrid);
}

rebuildUI();
},
      validate: function(state) {
const m = (state && state.matches) ? state.matches : {};
const p1 = m['situacao-passou'];
const p2 = m['situacao-sobrou-muito'];
const p3 = m['situacao-ideal'];

if (!p1 || !p2 || !p3) {
  return {
    isCorrect: false,
    title: 'Preencha todos os pares',
    message: 'Associe cada uma das três situações à decisão correspondente antes de verificar.'
  };
}

if (p1 === 'acao-diminuir' && p2 === 'acao-aumentar' && p3 === 'acao-confirmar') {
  return {
    isCorrect: true,
    title: 'Decisões afinadas',
    message: 'Você identificou com precisão como calibrar o palpite: diminuir quando passar, aumentar quando sobrar muito e confirmar quando a sobra for menor que o divisor.'
  };
}

if (p1 === 'acao-aumentar') {
  return {
    isCorrect: false,
    title: 'Atenção ao estouro',
    message: 'Se o produto da multiplicação já ficou maior do que o número disponível, aumentar o palpite fará a conta passar ainda mais.'
  };
}

if (p2 === 'acao-diminuir') {
  return {
    isCorrect: false,
    title: 'Atenção à sobra',
    message: 'Se depois de subtrair ainda sobrou mais do que o próprio divisor, significa que cabia pelo menos mais um grupo inteiro.'
  };
}

return {
  isCorrect: false,
  title: 'Verifique os pares',
  message: 'Analise se a sobra que ficou na conta é grande demais ou se o produto da multiplicação passou do valor disponível.'
};
}
    },
    {
      stepId: "step-6-executando-a-divisao-completa",
      stepType: "svg_interactive",
      title: "Colocando à prova na chave",
      pedagogicalIntent: "Integrar a técnica de estimativa por dois dígitos dentro do algoritmo tradicional da chave em duas rodadas sucessivas (750 dividido por 24).",
      hook: "Vamos resolver 750 dividido por 24 usando estimativas na chave.",
      instruction: "Primeiro olhamos para o 75: quantas vezes o 24 cabe em 75? Use o seletor para colocar o algarismo certo no quociente.",
      fillBlankTarget: "",
      initialState: {"sliderValue": 1},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const currentVal = typeof state.sliderValue === 'number' ? state.sliderValue : 1;
state.sliderValue = currentVal;

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

const createEl = (tag, attrs) => {
  const el = document.createElementNS(svgNS, tag);
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  return el;
};

// Division Bracket Card Background
const boardBg = createEl('rect', { x: '34', y: '10', width: '312', height: '148', rx: '14', fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': '2' });
svg.appendChild(boardBg);

// Highlight arc over 75
const arc75 = createEl('path', { d: 'M 72 26 Q 94 14 116 26', fill: 'none', stroke: '#2563eb', 'stroke-width': '3', 'stroke-linecap': 'round' });
svg.appendChild(arc75);

// Dividend 750
const txt75 = createEl('text', { x: '94', y: '48', fill: '#1e40af', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '30', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
txt75.textContent = '75';
const txt0 = createEl('text', { x: '130', y: '48', fill: '#94a3b8', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '30', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
txt0.textContent = '0';
svg.appendChild(txt75);
svg.appendChild(txt0);

// Chave (L-bracket) and Divisor 24
const chaveVert = createEl('line', { x1: '165', y1: '24', x2: '165', y2: '72', stroke: '#1e293b', 'stroke-width': '3', 'stroke-linecap': 'round' });
const chaveHoriz = createEl('line', { x1: '165', y1: '72', x2: '255', y2: '72', stroke: '#1e293b', 'stroke-width': '3', 'stroke-linecap': 'round' });
const txtDiv24 = createEl('text', { x: '205', y: '48', fill: '#1e293b', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '30', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
txtDiv24.textContent = '24';

// Quotient Slot
const qBox = createEl('rect', { x: '178', y: '82', width: '44', height: '44', rx: '8', fill: '#eff6ff', stroke: '#2563eb', 'stroke-width': '2' });
const txtQuot = createEl('text', { x: '200', y: '104', fill: '#2563eb', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '28', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });

// Subtraction & Remainder on the left
const txtSub = createEl('text', { x: '88', y: '86', fill: '#475569', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '24', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
const subLine = createEl('line', { x1: '62', y1: '106', x2: '122', y2: '106', stroke: '#94a3b8', 'stroke-width': '2.5' });
const txtRem = createEl('text', { x: '94', y: '128', fill: '#0f172a', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '26', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });

[chaveVert, chaveHoriz, txtDiv24, qBox, txtQuot, txtSub, subLine, txtRem].forEach(el => svg.appendChild(el));

// Interactive Selector Rail (1 to 5)
const railY = 210;
const railX1 = 50;
const railX2 = 330;
const stepSpan = (railX2 - railX1) / 4;

const trackBg = createEl('line', { x1: String(railX1), y1: String(railY), x2: String(railX2), y2: String(railY), stroke: '#cbd5e1', 'stroke-width': '6', 'stroke-linecap': 'round' });
const trackFill = createEl('line', { x1: String(railX1), y1: String(railY), x2: String(railX1), y2: String(railY), stroke: '#2563eb', 'stroke-width': '6', 'stroke-linecap': 'round' });
svg.appendChild(trackBg);
svg.appendChild(trackFill);

for (let i = 1; i <= 5; i++) {
  const tx = railX1 + (i - 1) * stepSpan;
  const tick = createEl('circle', { cx: String(tx), cy: String(railY), r: '5', fill: '#ffffff', stroke: '#94a3b8', 'stroke-width': '2' });
  const num = createEl('text', { x: String(tx), y: String(railY + 28), fill: '#475569', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '16', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
  num.textContent = String(i);
  svg.appendChild(tick);
  svg.appendChild(num);
}

const handleGroup = createEl('g', { style: 'cursor: grab;' });
const handleTouch = createEl('circle', { cx: '0', cy: '0', r: '28', fill: 'transparent' });
const handleHalo = createEl('circle', { cx: '0', cy: '0', r: '22', fill: '#2563eb', opacity: '0.18' });
const handleVisual = createEl('circle', { cx: '0', cy: '0', r: '16', fill: '#2563eb', stroke: '#ffffff', 'stroke-width': '3' });
const handleText = createEl('text', { x: '0', y: '0', fill: '#ffffff', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '15', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });

handleGroup.appendChild(handleTouch);
handleGroup.appendChild(handleHalo);
handleGroup.appendChild(handleVisual);
handleGroup.appendChild(handleText);
svg.appendChild(handleGroup);

function updateChave(val) {
  const prod = val * 24;
  const rem = 75 - prod;
  txtQuot.textContent = String(val);
  txtSub.textContent = '− ' + prod;
  txtRem.textContent = rem >= 0 ? String(rem) : 'Passou';

  const hx = railX1 + (val - 1) * stepSpan;
  handleGroup.setAttribute('transform', 'translate(' + hx + ',' + railY + ')');
  trackFill.setAttribute('x2', String(hx));
  handleText.textContent = String(val);
}

updateChave(state.sliderValue);

let isDragging = false;
function getValFromPointer(e) {
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
  const clampedX = Math.max(railX1, Math.min(railX2, svgP.x));
  return Math.round((clampedX - railX1) / stepSpan) + 1;
}

svg.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  isDragging = true;
  svg.setPointerCapture(e.pointerId);
  helpers.playSound('grab');
  const nextVal = getValFromPointer(e);
  if (nextVal !== state.sliderValue) {
    state.sliderValue = nextVal;
    helpers.playSound('tick');
    updateChave(nextVal);
    onInteract(Object.assign({}, state));
  }
});

svg.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  const nextVal = getValFromPointer(e);
  if (nextVal !== state.sliderValue) {
    state.sliderValue = nextVal;
    helpers.playSound('tick');
    updateChave(nextVal);
    onInteract(Object.assign({}, state));
  }
});

const endDrag = () => {
  if (!isDragging) return;
  isDragging = false;
  helpers.playSound('release');
};
svg.addEventListener('pointerup', endDrag);
svg.addEventListener('pointercancel', endDrag);

containerEl.appendChild(svg);
},
      validate: function(state) {
const val = state && typeof state.sliderValue === 'number' ? state.sliderValue : 1;
if (val === 3) {
  return {
    isCorrect: true,
    title: 'Primeira rodada perfeita',
    message: 'Pensando em 20 e 70, estimamos 3 vezes. De fato, 3 vezes 24 é 72. Subtraindo 72 de 75 sobram 3. Ao descer o zero, temos 30, onde o 24 cabe exatamente 1 vez com sobra 6.'
  };
}
if (val >= 4) {
  return {
    isCorrect: false,
    title: 'Passou de 75',
    message: 'Quatro vezes 24 dá 96, o que ultrapassa 75. Lembre-se de que o produto não pode ser maior que o pedaço que estamos dividindo.'
  };
}
if (val <= 2) {
  return {
    isCorrect: false,
    title: 'Sobra ficaria grande',
    message: 'Duas vezes 24 é 48. Tirando 48 de 75 restam 27, que é maior que 24. Portanto, cabia mais uma vez.'
  };
}
return {
  isCorrect: false,
  title: 'Busque o melhor múltiplo',
  message: 'Procure quantas vezes o 24 cabe em 75 sem ultrapassar esse valor.'
};
}
    },
    {
      stepId: "step-7-arredondando-para-cima",
      stepType: "multiple_choice",
      title: "Ajustando para números vizinhos",
      pedagogicalIntent: "Perceber que quando o divisor termina em dígitos altos como 38 ou 49, arredondar para a dezena superior produz palpites muito mais certeiros.",
      hook: "E se o divisor fosse 38 em vez de 31? Pensar em 30 dezenas ou em 40 dezenas faz toda a diferença.",
      instruction: "Para estimar quantas vezes 38 cabe em 195, qual aproximação mental nos dá o palpite mais certeiro e seguro?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 210');
svg.style.width = '100%';
svg.style.height = 'auto';

const createEl = (tag, attrs) => {
  const el = document.createElementNS(svgNS, tag);
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  return el;
};

// Markers
const defs = createEl('defs', {});
const mBlue = createEl('marker', { id: 'arrow-blue-s7', viewBox: '0 0 10 10', refX: '7', refY: '5', markerWidth: '6', markerHeight: '6', orient: 'auto-start-reverse' });
mBlue.appendChild(createEl('path', { d: 'M 0 1 L 8 5 L 0 9 z', fill: '#2563eb' }));
const mGray = createEl('marker', { id: 'arrow-gray-s7', viewBox: '0 0 10 10', refX: '7', refY: '5', markerWidth: '6', markerHeight: '6', orient: 'auto-start-reverse' });
mGray.appendChild(createEl('path', { d: 'M 0 1 L 8 5 L 0 9 z', fill: '#94a3b8' }));
defs.appendChild(mBlue);
defs.appendChild(mGray);
svg.appendChild(defs);

// Top Question Pill
const qShadow = createEl('rect', { x: '65', y: '16', width: '250', height: '42', rx: '12', fill: '#0f172a' });
const qBox = createEl('rect', { x: '65', y: '12', width: '250', height: '42', rx: '12', fill: '#1e293b' });
const qText = createEl('text', { x: '190', y: '33', fill: '#ffffff', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '19', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
qText.textContent = '195 ÷ 38 = ?';

// Number Line from 30 to 40
const lineY = 142;
const x30 = 56;
const x40 = 324;
const x38 = x30 + 0.8 * (x40 - x30);

const mainAxis = createEl('line', { x1: String(x30), y1: String(lineY), x2: String(x40), y2: String(lineY), stroke: '#cbd5e1', 'stroke-width': '6', 'stroke-linecap': 'round' });
const nearSegment = createEl('line', { x1: String(x38), y1: String(lineY), x2: String(x40), y2: String(lineY), stroke: '#2563eb', 'stroke-width': '6', 'stroke-linecap': 'round' });

// Node 30
const node30 = createEl('circle', { cx: String(x30), cy: String(lineY), r: '8', fill: '#f8fafc', stroke: '#94a3b8', 'stroke-width': '3' });
const lbl30 = createEl('text', { x: String(x30), y: String(lineY + 30), fill: '#64748b', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '20', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
lbl30.textContent = '30';

// Node 40
const node40 = createEl('circle', { cx: String(x40), cy: String(lineY), r: '10', fill: '#eff6ff', stroke: '#2563eb', 'stroke-width': '3' });
const lbl40 = createEl('text', { x: String(x40), y: String(lineY + 30), fill: '#1e40af', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '22', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
lbl40.textContent = '40';

// Highlight Node 38
const halo38 = createEl('circle', { cx: String(x38), cy: String(lineY), r: '22', fill: '#2563eb', opacity: '0.16' });
const node38 = createEl('circle', { cx: String(x38), cy: String(lineY), r: '15', fill: '#2563eb', stroke: '#ffffff', 'stroke-width': '3' });
const lbl38 = createEl('text', { x: String(x38), y: String(lineY), fill: '#ffffff', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '14', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
lbl38.textContent = '38';

// Curved Arrows comparing distance
const arcLong = createEl('path', { d: 'M ' + (x38 - 12) + ' ' + (lineY - 18) + ' Q ' + ((x30 + x38) / 2) + ' 76 ' + (x30 + 6) + ' ' + (lineY - 14), fill: 'none', stroke: '#94a3b8', 'stroke-width': '2.5', 'stroke-dasharray': '4,4', 'marker-end': 'url(#arrow-gray-s7)' });
const txtDist8 = createEl('text', { x: String((x30 + x38) / 2), y: '86', fill: '#64748b', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '15', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
txtDist8.textContent = '−8';

const arcShort = createEl('path', { d: 'M ' + (x38 + 8) + ' ' + (lineY - 18) + ' Q ' + ((x38 + x40) / 2) + ' 92 ' + (x40 - 4) + ' ' + (lineY - 14), fill: 'none', stroke: '#2563eb', 'stroke-width': '3', 'marker-end': 'url(#arrow-blue-s7)' });
const txtDist2 = createEl('text', { x: String((x38 + x40) / 2 + 4), y: '92', fill: '#1e40af', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '16', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
txtDist2.textContent = '+2';

[qShadow, qBox, qText, mainAxis, nearSegment, node30, lbl30, node40, lbl40, halo38, node38, lbl38, arcLong, txtDist8, arcShort, txtDist2].forEach(el => svg.appendChild(el));
containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Arredondar 38 para 30, testando 19 dividido por 3, o que sugere 6 vezes.' },
  { id: 'opt-2', text: 'Arredondar 38 para 40 e pensar em 200 dividido por 40, sugerindo diretamente cerca de 5 vezes.' },
  { id: 'opt-3', text: 'Ignorar o 38 e tentar dividir apenas pelo algarismo 8.' },
  { id: 'opt-4', text: 'Somar 38 com 195 antes de começar qualquer estimativa.' }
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
    title: 'Mestre das aproximações',
    message: 'Como 38 está colado no 40, usá-lo como referência é muito mais realista. Como 40 cabe 5 vezes em 200, testamos o 5: 5 vezes 38 dá exatamente 190, deixando uma sobra perfeita de 5 unidades.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Estimativa vai passar',
    message: 'Arredondar 38 para 30 ignora quase 8 unidades por grupo. Testar 6 vezes geraria 6 × 38 = 228, passando bastante de 195.'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Não separe as casas',
    message: 'O número 38 é uma quantidade inteira formada por 3 dezenas e 8 unidades; não podemos dividir apenas pelas unidades isoladas.'
  };
}
return {
  isCorrect: false,
  title: 'Observe a proximidade',
  message: 'Pense em qual dezena cheia está mais perto de 38 para fazer sua aproximação mental.'
};
}
    }
  ]
};
