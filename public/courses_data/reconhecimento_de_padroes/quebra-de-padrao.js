/**
 * Módulo de Lição Interativa: A Exceção que Confirma a Regra
 * Curso: reconhecimento-de-padroes
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "reconhecimento-de-padroes",
  lessonId: "quebra-de-padrao",
  title: "A Exceção que Confirma a Regra",
  description: "Aprenda a detectar desvios e anomalias quando um elemento não segue a lógica esperada de um conjunto.",
  steps: [
    {
      stepId: "step-1-ritmo-interrompido",
      stepType: "svg_interactive",
      title: "O Ritmo Interrompido",
      hook: "Quando nossos olhos se acostumam com uma repetição, qualquer alteração salta à vista quase de forma instantânea.",
      instruction: "Observe a fileira de sinalizadores e selecione o elemento que rompe a direção contínua do fluxo.",
      initialState: {"selectedIndex": -1},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';

const track = document.createElementNS(svgNS, 'line');
track.setAttribute('x1', '20');
track.setAttribute('y1', '120');
track.setAttribute('x2', '360');
track.setAttribute('y2', '120');
track.setAttribute('stroke', '#cbd5e1');
track.setAttribute('stroke-width', '2');
track.setAttribute('stroke-dasharray', '5,5');
svg.appendChild(track);

const directions = ['right', 'right', 'right', 'left', 'right'];
const centers = [46, 118, 190, 262, 334];

centers.forEach((cx, idx) => {
  const isSelected = state.selectedIndex === idx;
  const g = document.createElementNS(svgNS, 'g');
  g.style.cursor = 'pointer';
  g.style.transition = 'transform 0.2s ease';
  g.setAttribute('class', 'interactive-piece');

  const box = document.createElementNS(svgNS, 'rect');
  box.setAttribute('x', String(cx - 28));
  box.setAttribute('y', '84');
  box.setAttribute('width', '56');
  box.setAttribute('height', '72');
  box.setAttribute('rx', '10');
  box.setAttribute('fill', isSelected ? '#eff6ff' : '#f8fafc');
  box.setAttribute('stroke', isSelected ? '#2563eb' : '#94a3b8');
  box.setAttribute('stroke-width', isSelected ? '3' : '2');
  g.appendChild(box);

  const arrow = document.createElementNS(svgNS, 'path');
  const dir = directions[idx];
  if (dir === 'right') {
    arrow.setAttribute('d', `M ${cx - 14} 115 L ${cx + 2} 115 L ${cx + 2} 106 L ${cx + 16} 120 L ${cx + 2} 134 L ${cx + 2} 125 L ${cx - 14} 125 Z`);
  } else {
    arrow.setAttribute('d', `M ${cx + 14} 115 L ${cx - 2} 115 L ${cx - 2} 106 L ${cx - 16} 120 L ${cx - 2} 134 L ${cx - 2} 125 L ${cx + 14} 125 Z`);
  }
  arrow.setAttribute('fill', isSelected ? '#2563eb' : '#475569');
  g.appendChild(arrow);

  const num = document.createElementNS(svgNS, 'text');
  num.setAttribute('x', String(cx));
  num.setAttribute('y', '182');
  num.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  num.setAttribute('font-size', '18');
  num.setAttribute('font-weight', '700');
  num.setAttribute('fill', isSelected ? '#2563eb' : '#64748b');
  num.setAttribute('text-anchor', 'middle');
  num.setAttribute('dominant-baseline', 'central');
  num.textContent = String(idx + 1);
  g.appendChild(num);

  const hit = document.createElementNS(svgNS, 'rect');
  hit.setAttribute('x', String(cx - 32));
  hit.setAttribute('y', '76');
  hit.setAttribute('width', '64');
  hit.setAttribute('height', '115');
  hit.setAttribute('fill', 'transparent');
  g.appendChild(hit);

  function updateStep1Visual(selIdx) {
    svg.querySelectorAll('.interactive-piece').forEach((groupEl, i) => {
      const isSel = (i === selIdx);
      const b = groupEl.querySelector('rect');
      const a = groupEl.querySelector('path');
      const n = groupEl.querySelector('text');
      if (b) {
        b.setAttribute('fill', isSel ? '#eff6ff' : '#f8fafc');
        b.setAttribute('stroke', isSel ? '#2563eb' : '#94a3b8');
        b.setAttribute('stroke-width', isSel ? '3' : '2');
      }
      if (a) {
        a.setAttribute('fill', isSel ? '#2563eb' : '#475569');
      }
      if (n) {
        n.setAttribute('fill', isSel ? '#2563eb' : '#64748b');
      }
    });
  }

  g.addEventListener('click', () => {
    helpers.playSound('click');
    state.selectedIndex = idx;
    updateStep1Visual(idx);
    onInteract(Object.assign({}, state, { selectedIndex: idx }));
  });

  svg.appendChild(g);
});

containerEl.appendChild(svg);
},
      validate: function(state) {
if (state.selectedIndex === 3) {
  return {
    isCorrect: true,
    title: 'Fluxo restabelecido na observação',
    message: 'Você identificou exatamente o ponto em que o comportamento repetitivo foi quebrado, mostrando que o cérebro prevê o próximo passo com base nos anteriores.'
  };
}
if (state.selectedIndex === 0 || state.selectedIndex === 4) {
  return {
    isCorrect: false,
    title: 'Verifique a orientação de cada peça',
    message: 'Compare o sentido de deslocamento indicado por cada seta com o sentido da maioria das outras peças vizinhas.'
  };
}
return {
  isCorrect: false,
  title: 'Observe a repetição',
  message: 'Qual direção se repete na quase totalidade dos elementos? Procure aquele que diverge dessa orientação predominante.'
};
}
    },
    {
      stepId: "step-2-identificando-criterio",
      stepType: "multiple_choice",
      title: "Identificando o Critério Quebrado",
      hook: "Para afirmar que algo está fora do padrão, primeiro precisamos entender qual é o padrão.",
      instruction: "Analise a sequência de figuras: Triângulo (3 lados), Quadrado (4 lados), Pentágono (5 lados), Círculo (sem vértices) e Heptágono (7 lados). Qual critério lógico foi interrompido?",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';

const line = document.createElementNS(svgNS, 'line');
line.setAttribute('x1', '25');
line.setAttribute('y1', '110');
line.setAttribute('x2', '355');
line.setAttribute('y2', '110');
line.setAttribute('stroke', '#cbd5e1');
line.setAttribute('stroke-width', '2');
line.setAttribute('stroke-dasharray', '4,4');
svg.appendChild(line);

function getPolygonPoints(cx, cy, r, sides) {
  const pts = [];
  for (let i = 0; i < sides; i++) {
    const angle = (i * 2 * Math.PI) / sides - Math.PI / 2;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

const centers = [46, 118, 190, 262, 334];
const sidesList = [3, 4, 5, 0, 7];
const labels = ['3', '4', '5', '0', '7'];

centers.forEach((cx, idx) => {
  const cy = 110;
  const sides = sidesList[idx];

  const card = document.createElementNS(svgNS, 'rect');
  card.setAttribute('x', String(cx - 30));
  card.setAttribute('y', '65');
  card.setAttribute('width', '60');
  card.setAttribute('height', '90');
  card.setAttribute('rx', '8');
  card.setAttribute('fill', '#f8fafc');
  card.setAttribute('stroke', '#94a3b8');
  card.setAttribute('stroke-width', '2');
  svg.appendChild(card);

  if (sides > 0) {
    const poly = document.createElementNS(svgNS, 'polygon');
    poly.setAttribute('points', getPolygonPoints(cx, cy, 22, sides));
    poly.setAttribute('fill', '#eff6ff');
    poly.setAttribute('stroke', '#2563eb');
    poly.setAttribute('stroke-width', '2.5');
    poly.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(poly);
  } else {
    const circ = document.createElementNS(svgNS, 'circle');
    circ.setAttribute('cx', String(cx));
    circ.setAttribute('cy', String(cy));
    circ.setAttribute('r', '21');
    circ.setAttribute('fill', '#eff6ff');
    circ.setAttribute('stroke', '#2563eb');
    circ.setAttribute('stroke-width', '2.5');
    svg.appendChild(circ);
  }

  const text = document.createElementNS(svgNS, 'text');
  text.setAttribute('x', String(cx));
  text.setAttribute('y', '182');
  text.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  text.setAttribute('font-size', '20');
  text.setAttribute('font-weight', '700');
  text.setAttribute('fill', '#334155');
  text.setAttribute('text-anchor', 'middle');
  text.setAttribute('dominant-baseline', 'central');
  text.textContent = labels[idx];
  svg.appendChild(text);
});

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'A progressão crescente de número de lados poligonais a cada passo' },
  { id: 'opt-2', text: 'A alternância de cores de preenchimento das formas' },
  { id: 'opt-3', text: 'A mudança contínua no tamanho e na escala dos desenhos' }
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
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: true,
    title: 'Critério reconhecido com clareza',
    message: 'Cada polígono anterior adicionava exatamente um lado à figura anterior. O círculo não possui lados retos nem vértices, rompendo a contagem que deveria ter chegado a seis lados.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Olhe para a estrutura das formas',
    message: 'Todas as figuras possuem a mesma cor de contorno. Qual propriedade numérica geométrica varia de uma figura para a seguinte?'
  };
}
return {
  isCorrect: false,
  title: 'Conte os elementos estruturais',
  message: 'Tente contar quantos vértices ou lados retos existem nas primeiras três figuras e observe o que ocorre logo em seguida.'
};
}
    },
    {
      stepId: "step-3-anatomia-da-anomalia",
      stepType: "conceptual_screen",
      title: "A Definição de Anomalia",
      hook: "No pensamento computacional, um elemento divergente não é apenas um detalhe curioso: ele recebe o nome de anomalia.",
      instruction: "Analise o diagrama e compreenda como os dados esperados se distinguem de um ponto fora da curva antes de prosseguir.",
      initialState: {"viewed": true},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';

const axisX = document.createElementNS(svgNS, 'line');
axisX.setAttribute('x1', '45');
axisX.setAttribute('y1', '195');
axisX.setAttribute('x2', '350');
axisX.setAttribute('y2', '195');
axisX.setAttribute('stroke', '#cbd5e1');
axisX.setAttribute('stroke-width', '2');
svg.appendChild(axisX);

const axisY = document.createElementNS(svgNS, 'line');
axisY.setAttribute('x1', '45');
axisY.setAttribute('y1', '30');
axisY.setAttribute('x2', '45');
axisY.setAttribute('y2', '195');
axisY.setAttribute('stroke', '#cbd5e1');
axisY.setAttribute('stroke-width', '2');
svg.appendChild(axisY);

const baseLine = document.createElementNS(svgNS, 'line');
baseLine.setAttribute('x1', '55');
baseLine.setAttribute('y1', '150');
baseLine.setAttribute('x2', '340');
baseLine.setAttribute('y2', '150');
baseLine.setAttribute('stroke', '#94a3b8');
baseLine.setAttribute('stroke-width', '2');
baseLine.setAttribute('stroke-dasharray', '5,5');
svg.appendChild(baseLine);

const signalPath = document.createElementNS(svgNS, 'polyline');
signalPath.setAttribute('points', '75,150 125,150 175,150 225,58 275,150 325,150');
signalPath.setAttribute('fill', 'none');
signalPath.setAttribute('stroke', '#2563eb');
signalPath.setAttribute('stroke-width', '3');
signalPath.setAttribute('stroke-linejoin', 'round');
svg.appendChild(signalPath);

const points = [
  { x: 75, y: 150, anomaly: false },
  { x: 125, y: 150, anomaly: false },
  { x: 175, y: 150, anomaly: false },
  { x: 225, y: 58, anomaly: true },
  { x: 275, y: 150, anomaly: false },
  { x: 325, y: 150, anomaly: false }
];

points.forEach(pt => {
  if (pt.anomaly) {
    const halo = document.createElementNS(svgNS, 'circle');
    halo.setAttribute('cx', String(pt.x));
    halo.setAttribute('cy', String(pt.y));
    halo.setAttribute('r', '22');
    halo.setAttribute('fill', '#ef4444');
    halo.setAttribute('opacity', '0.18');
    svg.appendChild(halo);

    const ring = document.createElementNS(svgNS, 'circle');
    ring.setAttribute('cx', String(pt.x));
    ring.setAttribute('cy', String(pt.y));
    ring.setAttribute('r', '11');
    ring.setAttribute('fill', '#ef4444');
    ring.setAttribute('stroke', '#ffffff');
    ring.setAttribute('stroke-width', '2.5');
    svg.appendChild(ring);
  } else {
    const dot = document.createElementNS(svgNS, 'circle');
    dot.setAttribute('cx', String(pt.x));
    dot.setAttribute('cy', String(pt.y));
    dot.setAttribute('r', '7');
    dot.setAttribute('fill', '#2563eb');
    dot.setAttribute('stroke', '#ffffff');
    dot.setAttribute('stroke-width', '2');
    svg.appendChild(dot);
  }
});

const labelAnomaly = document.createElementNS(svgNS, 'text');
labelAnomaly.setAttribute('x', '225');
labelAnomaly.setAttribute('y', '24');
labelAnomaly.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
labelAnomaly.setAttribute('font-size', '18');
labelAnomaly.setAttribute('font-weight', '700');
labelAnomaly.setAttribute('fill', '#ef4444');
labelAnomaly.setAttribute('text-anchor', 'middle');
labelAnomaly.setAttribute('dominant-baseline', 'central');
labelAnomaly.textContent = 'Anomalia';
svg.appendChild(labelAnomaly);

const labelNormal = document.createElementNS(svgNS, 'text');
labelNormal.setAttribute('x', '125');
labelNormal.setAttribute('y', '175');
labelNormal.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
labelNormal.setAttribute('font-size', '18');
labelNormal.setAttribute('font-weight', '700');
labelNormal.setAttribute('fill', '#475569');
labelNormal.setAttribute('text-anchor', 'middle');
labelNormal.setAttribute('dominant-baseline', 'central');
labelNormal.textContent = 'Padrão';
svg.appendChild(labelNormal);

containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.textContent = 'Comportamento Previsto versus Desvio Observado: uma anomalia destaca-se por romper a regularidade esperada dos dados ao longo do tempo.';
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
      stepId: "step-4-desvio-na-regra-operacional",
      stepType: "svg_interactive",
      title: "Relações entre Vizinhos",
      hook: "Às vezes, a regra de um conjunto depende de uma transformação matemática constante entre cada elemento e o próximo.",
      instruction: "Uma esteira transporta caixas com marcações numéricas: 2, 4, 8, 14 e 32. Clique sobre a caixa cujo valor não segue a regra de transformação do conjunto.",
      initialState: {"selectedValue": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';

const belt = document.createElementNS(svgNS, 'rect');
belt.setAttribute('x', '16');
belt.setAttribute('y', '156');
belt.setAttribute('width', '348');
belt.setAttribute('height', '20');
belt.setAttribute('rx', '10');
belt.setAttribute('fill', '#f1f5f9');
belt.setAttribute('stroke', '#cbd5e1');
belt.setAttribute('stroke-width', '2');
svg.appendChild(belt);

const rollers = [36, 113, 190, 267, 344];
rollers.forEach(rx => {
  const c = document.createElementNS(svgNS, 'circle');
  c.setAttribute('cx', String(rx));
  c.setAttribute('cy', '166');
  c.setAttribute('r', '5');
  c.setAttribute('fill', '#94a3b8');
  svg.appendChild(c);
});

const values = [2, 4, 8, 14, 32];
const centers = [46, 118, 190, 262, 334];

centers.forEach((cx, idx) => {
  const val = values[idx];
  const isSelected = state.selectedValue === val;
  const g = document.createElementNS(svgNS, 'g');
  g.style.cursor = 'pointer';
  g.style.transition = 'transform 0.2s ease';
  g.setAttribute('class', 'interactive-piece');

  const box = document.createElementNS(svgNS, 'rect');
  box.setAttribute('x', String(cx - 28));
  box.setAttribute('y', '92');
  box.setAttribute('width', '56');
  box.setAttribute('height', '58');
  box.setAttribute('rx', '8');
  box.setAttribute('fill', isSelected ? '#eff6ff' : '#f8fafc');
  box.setAttribute('stroke', isSelected ? '#2563eb' : '#94a3b8');
  box.setAttribute('stroke-width', isSelected ? '3' : '2');
  g.appendChild(box);

  const label = document.createElementNS(svgNS, 'text');
  label.setAttribute('x', String(cx));
  label.setAttribute('y', '121');
  label.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  label.setAttribute('font-size', '24');
  label.setAttribute('font-weight', '700');
  label.setAttribute('fill', isSelected ? '#2563eb' : '#1e293b');
  label.setAttribute('text-anchor', 'middle');
  label.setAttribute('dominant-baseline', 'central');
  label.textContent = String(val);
  g.appendChild(label);

  const hit = document.createElementNS(svgNS, 'rect');
  hit.setAttribute('x', String(cx - 32));
  hit.setAttribute('y', '80');
  hit.setAttribute('width', '64');
  hit.setAttribute('height', '80');
  hit.setAttribute('fill', 'transparent');
  g.appendChild(hit);

  function updateStep4Visual(selVal) {
    svg.querySelectorAll('.interactive-piece').forEach((groupEl, i) => {
      const v = values[i];
      const isSel = (v === selVal);
      const b = groupEl.querySelector('rect');
      const l = groupEl.querySelector('text');
      if (b) {
        b.setAttribute('fill', isSel ? '#eff6ff' : '#f8fafc');
        b.setAttribute('stroke', isSel ? '#2563eb' : '#94a3b8');
        b.setAttribute('stroke-width', isSel ? '3' : '2');
      }
      if (l) {
        l.setAttribute('fill', isSel ? '#2563eb' : '#1e293b');
      }
    });
  }

  g.addEventListener('click', () => {
    helpers.playSound('click');
    state.selectedValue = val;
    updateStep4Visual(val);
    onInteract(Object.assign({}, state, { selectedValue: val }));
  });

  svg.appendChild(g);
});

containerEl.appendChild(svg);
},
      validate: function(state) {
if (state.selectedValue === 14) {
  return {
    isCorrect: true,
    title: 'Transformação identificada com precisão',
    message: 'A regra que governava os primeiros passos era multiplicar o valor anterior por 2. Como 8 multiplicado por 2 resulta em 16, o valor 14 quebrou o modelo construído.'
  };
}
if (state.selectedValue === 32) {
  return {
    isCorrect: false,
    title: 'Calcule a relação anterior',
    message: 'Se a regra anterior fosse mantida com o valor correto, que número deveria gerar o 32 na posição final?'
  };
}
if (state.selectedValue === 2) {
  return {
    isCorrect: false,
    title: 'Verifique o ponto de partida',
    message: 'O primeiro número serve como semente da sequência. Observe como o 2 se transforma em 4 e como o 4 se transforma em 8.'
  };
}
return {
  isCorrect: false,
  title: 'Investigue a operação contínua',
  message: 'Que operação transforma 2 em 4 e 4 em 8? Aplique essa mesma operação ao número 8 para encontrar a discrepância.'
};
}
    },
    {
      stepId: "step-5-valor-do-desvio",
      stepType: "true_false",
      title: "A Utilidade da Quebra",
      hook: "Em muitos sistemas computacionais, encontrar uma quebra de padrão é justamente o objetivo principal da busca.",
      instruction: "Avalie a afirmação a seguir com base no papel das anomalias no tratamento de dados.",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';

const gridLine = document.createElementNS(svgNS, 'line');
gridLine.setAttribute('x1', '20');
gridLine.setAttribute('y1', '130');
gridLine.setAttribute('x2', '360');
gridLine.setAttribute('y2', '130');
gridLine.setAttribute('stroke', '#cbd5e1');
gridLine.setAttribute('stroke-width', '2');
gridLine.setAttribute('stroke-dasharray', '4,4');
svg.appendChild(gridLine);

const pulse = document.createElementNS(svgNS, 'polyline');
pulse.setAttribute('points', '25,130 65,130 80,105 95,150 110,130 155,130 170,105 185,150 200,130 225,130 242,45 258,185 275,130 315,130 330,105 345,150 355,130');
pulse.setAttribute('fill', 'none');
pulse.setAttribute('stroke', '#2563eb');
pulse.setAttribute('stroke-width', '3');
pulse.setAttribute('stroke-linejoin', 'round');
pulse.setAttribute('stroke-linecap', 'round');
svg.appendChild(pulse);

const lensHalo = document.createElementNS(svgNS, 'circle');
lensHalo.setAttribute('cx', '248');
lensHalo.setAttribute('cy', '108');
lensHalo.setAttribute('r', '52');
lensHalo.setAttribute('fill', '#2563eb');
lensHalo.setAttribute('opacity', '0.08');
svg.appendChild(lensHalo);

const lens = document.createElementNS(svgNS, 'circle');
lens.setAttribute('cx', '248');
lens.setAttribute('cy', '108');
lens.setAttribute('r', '52');
lens.setAttribute('fill', 'none');
lens.setAttribute('stroke', '#334155');
lens.setAttribute('stroke-width', '4');
svg.appendChild(lens);

const handle = document.createElementNS(svgNS, 'line');
handle.setAttribute('x1', '285');
handle.setAttribute('y1', '145');
handle.setAttribute('x2', '325');
handle.setAttribute('y2', '185');
handle.setAttribute('stroke', '#334155');
handle.setAttribute('stroke-width', '8');
handle.setAttribute('stroke-linecap', 'round');
svg.appendChild(handle);

const peakDot = document.createElementNS(svgNS, 'circle');
peakDot.setAttribute('cx', '242');
peakDot.setAttribute('cy', '45');
peakDot.setAttribute('r', '7');
peakDot.setAttribute('fill', '#ef4444');
peakDot.setAttribute('stroke', '#ffffff');
peakDot.setAttribute('stroke-width', '2');
svg.appendChild(peakDot);

containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.textContent = '"Uma quebra de padrão é sempre um erro inútil que deve ser apagado sem investigação prévia."';
containerEl.appendChild(quoteEl);

const rowEl = document.createElement('div');
rowEl.className = 'tf-options-row';

const options = [
  { id: 'opt-true', label: 'Verdadeiro' },
  { id: 'opt-false', label: 'Falso' }
];

options.forEach(opt => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'tf-card option-card' + (state.selectedOption === opt.id ? ' selected' : '');
  btn.innerHTML = '<span class="option-indicator"></span><span class="option-text">' + opt.label + '</span>';
  btn.addEventListener('click', () => {
    helpers.playSound('click');
    state.selectedOption = opt.id;
    onInteract(Object.assign({}, state, { selectedOption: opt.id }));
    rowEl.querySelectorAll('.tf-card').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
  });
  rowEl.appendChild(btn);
});

containerEl.appendChild(rowEl);
},
      validate: function(state) {
if (state.selectedOption === 'opt-false') {
  return {
    isCorrect: true,
    title: 'Compreensão do valor das anomalias',
    message: 'Desvios em padrões costumam sinalizar descobertas científicas, falhas mecânicas iminentes ou movimentações suspeitas em contas bancárias. Detectá-los é crucial.'
  };
}
if (state.selectedOption === 'opt-true') {
  return {
    isCorrect: false,
    title: 'Pense no propósito do alerta',
    message: 'Se um sensor de temperatura de uma usina acusar um valor totalmente fora do normal, descartar esse dado sem checagem seria seguro?'
  };
}
return {
  isCorrect: false,
  title: 'Reflita sobre a informação contida no desvio',
  message: 'Uma anomalia traz informação sobre o estado do sistema. Pense se ela deve ser ignorada ou investigada a fundo.'
};
}
    },
    {
      stepId: "step-6-restaurando-a-ordem",
      stepType: "fill_in_the_blank",
      title: "Restaurando a Regularidade",
      hook: "Uma vez detectada a regra violada, somos capazes de corrigir a anomalia e restabelecer a coerência do sistema.",
      instruction: "Observe o conjunto de passos: 10, 15, 20, 23, 30. Que número deveria estar no lugar do 23 para que o padrão de acréscimo constante seja respeitado?",
      initialState: {"answer": ""},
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
marker.setAttribute('id', 'arrow-step6');
marker.setAttribute('viewBox', '0 0 10 10');
marker.setAttribute('refX', '6');
marker.setAttribute('refY', '5');
marker.setAttribute('markerWidth', '6');
marker.setAttribute('markerHeight', '6');
marker.setAttribute('orient', 'auto-start-reverse');
const mPath = document.createElementNS(svgNS, 'path');
mPath.setAttribute('d', 'M 0 1 L 10 5 L 0 9 z');
mPath.setAttribute('fill', '#2563eb');
marker.appendChild(mPath);
defs.appendChild(marker);
svg.appendChild(defs);

const centers = [46, 118, 190, 262, 334];

for (let i = 0; i < 4; i++) {
  const x1 = centers[i] + 8;
  const x2 = centers[i + 1] - 8;
  const midX = (x1 + x2) / 2;
  const arc = document.createElementNS(svgNS, 'path');
  arc.setAttribute('d', `M ${x1} 92 Q ${midX} 56 ${x2} 92`);
  arc.setAttribute('fill', 'none');
  arc.setAttribute('stroke', '#2563eb');
  arc.setAttribute('stroke-width', '2.5');
  arc.setAttribute('marker-end', 'url(#arrow-step6)');
  svg.appendChild(arc);

  if (i < 2) {
    const stepText = document.createElementNS(svgNS, 'text');
    stepText.setAttribute('x', String(midX));
    stepText.setAttribute('y', '58');
    stepText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    stepText.setAttribute('font-size', '18');
    stepText.setAttribute('font-weight', '700');
    stepText.setAttribute('fill', '#2563eb');
    stepText.setAttribute('text-anchor', 'middle');
    stepText.setAttribute('dominant-baseline', 'central');
    stepText.textContent = '+5';
    svg.appendChild(stepText);
  }
}

const baseValues = ['10', '15', '20', '?', '30'];
let dynamicLabelEl = null;

centers.forEach((cx, idx) => {
  const isTarget = idx === 3;
  const box = document.createElementNS(svgNS, 'rect');
  box.setAttribute('x', String(cx - 28));
  box.setAttribute('y', '102');
  box.setAttribute('width', '56');
  box.setAttribute('height', '64');
  box.setAttribute('rx', '8');
  box.setAttribute('fill', isTarget ? '#eff6ff' : '#f8fafc');
  box.setAttribute('stroke', isTarget ? '#2563eb' : '#94a3b8');
  box.setAttribute('stroke-width', isTarget ? '2.5' : '2');
  if (isTarget) {
    box.setAttribute('stroke-dasharray', '5,4');
  }
  svg.appendChild(box);

  const txt = document.createElementNS(svgNS, 'text');
  txt.setAttribute('x', String(cx));
  txt.setAttribute('y', '134');
  txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  txt.setAttribute('font-size', '24');
  txt.setAttribute('font-weight', '700');
  txt.setAttribute('fill', isTarget ? '#2563eb' : '#1e293b');
  txt.setAttribute('text-anchor', 'middle');
  txt.setAttribute('dominant-baseline', 'central');
  txt.textContent = isTarget ? (state.answer && state.answer.trim() !== '' ? state.answer.trim() : '?') : baseValues[idx];
  svg.appendChild(txt);

  if (isTarget) {
    dynamicLabelEl = txt;
    const oldVal = document.createElementNS(svgNS, 'text');
    oldVal.setAttribute('x', String(cx));
    oldVal.setAttribute('y', '188');
    oldVal.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    oldVal.setAttribute('font-size', '18');
    oldVal.setAttribute('font-weight', '700');
    oldVal.setAttribute('fill', '#ef4444');
    oldVal.setAttribute('text-anchor', 'middle');
    oldVal.setAttribute('dominant-baseline', 'central');
    oldVal.setAttribute('text-decoration', 'line-through');
    oldVal.textContent = '23';
    svg.appendChild(oldVal);
  }
});

containerEl.appendChild(svg);

const inputWrap = document.createElement('div');
inputWrap.style.display = 'flex';
inputWrap.style.flexDirection = 'column';
inputWrap.style.alignItems = 'center';
inputWrap.style.gap = '10px';
inputWrap.style.marginTop = '8px';

const inputEl = document.createElement('input');
inputEl.type = 'text';
inputEl.inputMode = 'numeric';
inputEl.placeholder = 'Digite o valor correto';
inputEl.value = state.answer || '';
inputEl.style.width = '220px';
inputEl.style.height = '52px';
inputEl.style.fontSize = '22px';
inputEl.style.fontWeight = '700';
inputEl.style.textAlign = 'center';
inputEl.style.borderRadius = '10px';
inputEl.style.border = '2px solid #2563eb';
inputEl.style.backgroundColor = '#ffffff';
inputEl.style.color = '#1e293b';
inputEl.style.outline = 'none';

inputEl.addEventListener('input', (e) => {
  const val = e.target.value.replace(/[^0-9-]/g, '');
  e.target.value = val;
  helpers.playSound('tick');
  state.answer = val;
  if (dynamicLabelEl) {
    dynamicLabelEl.textContent = val !== '' ? val : '?';
  }
  onInteract(Object.assign({}, state, { answer: val }));
});

inputWrap.appendChild(inputEl);
containerEl.appendChild(inputWrap);
},
      validate: function(state) {
const cleaned = String(state.answer || '').trim();
if (cleaned === '25') {
  return {
    isCorrect: true,
    title: 'Padrão completamente restaurado',
    message: 'Identificando o intervalo de 5 unidades entre os termos consecutivos, você calculou com precisão o elemento que torna o conjunto totalmente previsível.'
  };
}
if (cleaned === '24' || cleaned === '28') {
  return {
    isCorrect: false,
    title: 'Observe a distância entre os primeiros números',
    message: 'De 10 para 15 aumentam quantas unidades? E de 15 para 20? Some essa mesma quantidade ao número 20.'
  };
}
return {
  isCorrect: false,
  title: 'Encontre o intervalo constante',
  message: 'Subtraia um número do seu antecessor para descobrir quanto a sequência cresce a cada etapa.'
};
}
    }
  ]
};
