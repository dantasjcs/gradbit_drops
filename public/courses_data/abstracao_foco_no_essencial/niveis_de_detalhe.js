/**
 * Módulo de Lição Interativa: Zoom Conceitual: Camadas de Abstração
 * Curso: abstracao-foco-no-essencial
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "abstracao-foco-no-essencial",
  lessonId: "niveis-de-detalhe",
  title: "Zoom Conceitual: Camadas de Abstração",
  description: "Aprenda a transitar com precisão entre visões panorâmicas de alto nível e visões analíticas detalhadas de acordo com o problema a ser resolvido.",
  steps: [
    {
      stepId: "step-1-visao-geral-viagem",
      stepType: "multiple_choice",
      title: "Planejando a rota",
      hook: "Quando você decide viajar entre duas cidades distantes, por onde sua mente começa o planejamento?",
      instruction: "Selecione a representação que permite traçar o trajeto inicial de 600 km entre duas capitais sem se perder em minúcias.",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';
svg.style.marginBottom = '16px';

const secondaryPaths = [
  'M 65 150 L 40 90 L 90 60 L 120 100',
  'M 65 150 L 95 200 L 150 185',
  'M 120 100 L 175 50 L 230 75',
  'M 190 120 L 210 185 L 265 195',
  'M 315 85 L 285 35 L 340 40',
  'M 315 85 L 345 145 L 300 175',
  'M 150 185 L 190 120 L 230 75 L 315 85'
];

secondaryPaths.forEach(d => {
  const p = document.createElementNS(svgNS, 'path');
  p.setAttribute('d', d);
  p.setAttribute('fill', 'none');
  p.setAttribute('stroke', '#cbd5e1');
  p.setAttribute('stroke-width', '2');
  p.setAttribute('stroke-dasharray', '4,4');
  svg.appendChild(p);
});

const nodesSec = [
  [40, 90], [90, 60], [120, 100], [95, 200], [150, 185],
  [175, 50], [230, 75], [210, 185], [265, 195], [285, 35],
  [340, 40], [345, 145], [300, 175], [190, 120]
];
nodesSec.forEach(pt => {
  const c = document.createElementNS(svgNS, 'circle');
  c.setAttribute('cx', pt[0]);
  c.setAttribute('cy', pt[1]);
  c.setAttribute('r', '4');
  c.setAttribute('fill', '#cbd5e1');
  svg.appendChild(c);
});

const mainRoute = document.createElementNS(svgNS, 'path');
mainRoute.setAttribute('d', 'M 65 150 C 140 150, 220 85, 315 85');
mainRoute.setAttribute('fill', 'none');
mainRoute.setAttribute('stroke', '#2563eb');
mainRoute.setAttribute('stroke-width', '5');
mainRoute.setAttribute('stroke-linecap', 'round');
svg.appendChild(mainRoute);

const badgeBg = document.createElementNS(svgNS, 'rect');
badgeBg.setAttribute('x', '145');
badgeBg.setAttribute('y', '98');
badgeBg.setAttribute('width', '90');
badgeBg.setAttribute('height', '32');
badgeBg.setAttribute('rx', '8');
badgeBg.setAttribute('fill', '#f8fafc');
badgeBg.setAttribute('stroke', '#94a3b8');
badgeBg.setAttribute('stroke-width', '2');
svg.appendChild(badgeBg);

const badgeTxt = document.createElementNS(svgNS, 'text');
badgeTxt.setAttribute('x', '190');
badgeTxt.setAttribute('y', '114');
badgeTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
badgeTxt.setAttribute('font-size', '18');
badgeTxt.setAttribute('font-weight', '700');
badgeTxt.setAttribute('fill', '#334155');
badgeTxt.setAttribute('text-anchor', 'middle');
badgeTxt.setAttribute('dominant-baseline', 'central');
badgeTxt.textContent = '600 km';
svg.appendChild(badgeTxt);

const cities = [
  { x: 65, y: 150, label: 'A' },
  { x: 315, y: 85, label: 'B' }
];

cities.forEach(city => {
  const halo = document.createElementNS(svgNS, 'circle');
  halo.setAttribute('cx', city.x);
  halo.setAttribute('cy', city.y);
  halo.setAttribute('r', '28');
  halo.setAttribute('fill', '#2563eb');
  halo.setAttribute('opacity', '0.18');
  svg.appendChild(halo);

  const circle = document.createElementNS(svgNS, 'circle');
  circle.setAttribute('cx', city.x);
  circle.setAttribute('cy', city.y);
  circle.setAttribute('r', '20');
  circle.setAttribute('fill', '#2563eb');
  circle.setAttribute('stroke', '#ffffff');
  circle.setAttribute('stroke-width', '2.5');
  svg.appendChild(circle);

  const text = document.createElementNS(svgNS, 'text');
  text.setAttribute('x', city.x);
  text.setAttribute('y', city.y);
  text.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  text.setAttribute('font-size', '20');
  text.setAttribute('font-weight', '700');
  text.setAttribute('fill', '#ffffff');
  text.setAttribute('text-anchor', 'middle');
  text.setAttribute('dominant-baseline', 'central');
  text.textContent = city.label;
  svg.appendChild(text);
});

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Mapa panorâmico das rodovias principais conectando as duas regiões.' },
  { id: 'opt-2', text: 'Levantamento fotográfico de cada semáforo e calçada existente no trajeto.' },
  { id: 'opt-3', text: 'Análise da composição química do asfalto em cada quilômetro.' }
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
    title: 'A lente adequada para o objetivo',
    message: 'Para definir uma estratégia global, enxergar a malha em escala macroeconômica e rodoviária evita o gasto desnecessário de atenção com detalhes que não alteram a direção geral da viagem.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Atenção ao objetivo da tarefa',
    message: 'Saber a localização exata de um semáforo a centenas de quilômetros de distância ajuda a escolher qual rodovia principal tomar, ou apenas sobrecarrega seu mapa mental neste momento?'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Identifique a escala correta',
    message: 'Esse detalhe físico minucioso é vital para a engenharia de materiais, mas tem relevância para quem precisa apenas escolher por quais estados navegar?'
  };
}
return {
  isCorrect: false,
  title: 'Avalie a escala de observação',
  message: 'Pense no objetivo imediato: você precisa traçar a direção mestra entre dois pontos muito distantes. Qual visão foca exatamente no que importa para essa decisão?'
};
}
    },
    {
      stepId: "step-2-ajuste-de-foco",
      stepType: "svg_interactive",
      title: "O foco correto para cada problema",
      hook: "Cada desafio técnico exige uma lente apropriada: afastar-se demais esconde o defeito, aproximar-se demais esconde o contexto.",
      instruction: "Um técnico precisa substituir uma lâmpada queimada no interior de um semáforo. Mova o seletor para a camada de abstração que exibe as partes necessárias para essa manutenção.",
      initialState: {"slider_position": 1},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

const trackX1 = 75;
const trackX2 = 305;
const trackY = 38;
const positions = { 1: 75, 2: 190, 3: 305 };

const trackLine = document.createElementNS(svgNS, 'line');
trackLine.setAttribute('x1', trackX1);
trackLine.setAttribute('y1', trackY);
trackLine.setAttribute('x2', trackX2);
trackLine.setAttribute('y2', trackY);
trackLine.setAttribute('stroke', '#cbd5e1');
trackLine.setAttribute('stroke-width', '4');
trackLine.setAttribute('stroke-linecap', 'round');
svg.appendChild(trackLine);

[1, 2, 3].forEach(lvl => {
  const cx = positions[lvl];
  const tick = document.createElementNS(svgNS, 'circle');
  tick.setAttribute('cx', cx);
  tick.setAttribute('cy', trackY);
  tick.setAttribute('r', '7');
  tick.setAttribute('fill', '#f8fafc');
  tick.setAttribute('stroke', '#94a3b8');
  tick.setAttribute('stroke-width', '2');
  svg.appendChild(tick);

  const lbl = document.createElementNS(svgNS, 'text');
  lbl.setAttribute('x', cx);
  lbl.setAttribute('y', trackY - 22);
  lbl.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  lbl.setAttribute('font-size', '18');
  lbl.setAttribute('font-weight', '700');
  lbl.setAttribute('fill', '#475569');
  lbl.setAttribute('text-anchor', 'middle');
  lbl.setAttribute('dominant-baseline', 'central');
  lbl.textContent = String(lvl);
  svg.appendChild(lbl);
});

const viewFrame = document.createElementNS(svgNS, 'rect');
viewFrame.setAttribute('x', '25');
viewFrame.setAttribute('y', '72');
viewFrame.setAttribute('width', '330');
viewFrame.setAttribute('height', '175');
viewFrame.setAttribute('rx', '10');
viewFrame.setAttribute('fill', '#f8fafc');
viewFrame.setAttribute('stroke', '#94a3b8');
viewFrame.setAttribute('stroke-width', '2');
svg.appendChild(viewFrame);

const gLayer1 = document.createElementNS(svgNS, 'g');
for (let r = 0; r < 3; r++) {
  for (let c = 0; c < 4; c++) {
    const blk = document.createElementNS(svgNS, 'rect');
    blk.setAttribute('x', String(45 + c * 74));
    blk.setAttribute('y', String(86 + r * 52));
    blk.setAttribute('width', '54');
    blk.setAttribute('height', '36');
    blk.setAttribute('rx', '6');
    blk.setAttribute('fill', '#e2e8f0');
    blk.setAttribute('stroke', '#94a3b8');
    blk.setAttribute('stroke-width', '1.5');
    gLayer1.appendChild(blk);
  }
}
svg.appendChild(gLayer1);

const gLayer2 = document.createElementNS(svgNS, 'g');
const corners = [
  [35, 82, 110, 58],
  [235, 82, 110, 58],
  [35, 180, 110, 58],
  [235, 180, 110, 58]
];
corners.forEach(cr => {
  const r = document.createElementNS(svgNS, 'rect');
  r.setAttribute('x', cr[0]);
  r.setAttribute('y', cr[1]);
  r.setAttribute('width', cr[2]);
  r.setAttribute('height', cr[3]);
  r.setAttribute('rx', '6');
  r.setAttribute('fill', '#e2e8f0');
  r.setAttribute('stroke', '#94a3b8');
  r.setAttribute('stroke-width', '2');
  gLayer2.appendChild(r);
});
const dashH = document.createElementNS(svgNS, 'line');
dashH.setAttribute('x1', '35');
dashH.setAttribute('y1', '160');
dashH.setAttribute('x2', '345');
dashH.setAttribute('y2', '160');
dashH.setAttribute('stroke', '#cbd5e1');
dashH.setAttribute('stroke-width', '2');
dashH.setAttribute('stroke-dasharray', '5,5');
gLayer2.appendChild(dashH);

const dashV = document.createElementNS(svgNS, 'line');
dashV.setAttribute('x1', '190');
dashV.setAttribute('y1', '82');
dashV.setAttribute('x2', '190');
dashV.setAttribute('y2', '238');
dashV.setAttribute('stroke', '#cbd5e1');
dashV.setAttribute('stroke-width', '2');
dashV.setAttribute('stroke-dasharray', '5,5');
gLayer2.appendChild(dashV);

const car1 = document.createElementNS(svgNS, 'rect');
car1.setAttribute('x', '95');
car1.setAttribute('y', '144');
car1.setAttribute('width', '28');
car1.setAttribute('height', '14');
car1.setAttribute('rx', '4');
car1.setAttribute('fill', '#2563eb');
gLayer2.appendChild(car1);

const car2 = document.createElementNS(svgNS, 'rect');
car2.setAttribute('x', '196');
car2.setAttribute('y', '192');
car2.setAttribute('width', '14');
car2.setAttribute('height', '28');
car2.setAttribute('rx', '4');
car2.setAttribute('fill', '#64748b');
gLayer2.appendChild(car2);

const pole = document.createElementNS(svgNS, 'circle');
pole.setAttribute('cx', '230');
pole.setAttribute('cy', '135');
pole.setAttribute('r', '6');
pole.setAttribute('fill', '#ef4444');
gLayer2.appendChild(pole);
svg.appendChild(gLayer2);

const gLayer3 = document.createElementNS(svgNS, 'g');
const cabinet = document.createElementNS(svgNS, 'rect');
cabinet.setAttribute('x', '75');
cabinet.setAttribute('y', '86');
cabinet.setAttribute('width', '230');
cabinet.setAttribute('height', '146');
cabinet.setAttribute('rx', '10');
cabinet.setAttribute('fill', '#ffffff');
cabinet.setAttribute('stroke', '#475569');
cabinet.setAttribute('stroke-width', '2.5');
gLayer3.appendChild(cabinet);

const wire1 = document.createElementNS(svgNS, 'path');
wire1.setAttribute('d', 'M 95 205 L 155 205 L 175 182');
wire1.setAttribute('fill', 'none');
wire1.setAttribute('stroke', '#2563eb');
wire1.setAttribute('stroke-width', '3');
gLayer3.appendChild(wire1);

const wire2 = document.createElementNS(svgNS, 'path');
wire2.setAttribute('d', 'M 285 205 L 225 205 L 205 182');
wire2.setAttribute('fill', 'none');
wire2.setAttribute('stroke', '#ef4444');
wire2.setAttribute('stroke-width', '3');
gLayer3.appendChild(wire2);

const socket = document.createElementNS(svgNS, 'rect');
socket.setAttribute('x', '168');
socket.setAttribute('y', '165');
socket.setAttribute('width', '44');
socket.setAttribute('height', '22');
socket.setAttribute('rx', '4');
socket.setAttribute('fill', '#cbd5e1');
socket.setAttribute('stroke', '#475569');
socket.setAttribute('stroke-width', '2');
gLayer3.appendChild(socket);

const bulb = document.createElementNS(svgNS, 'circle');
bulb.setAttribute('cx', '190');
bulb.setAttribute('cy', '132');
bulb.setAttribute('r', '28');
bulb.setAttribute('fill', '#f8fafc');
bulb.setAttribute('stroke', '#2563eb');
bulb.setAttribute('stroke-width', '2.5');
gLayer3.appendChild(bulb);

const filament = document.createElementNS(svgNS, 'path');
filament.setAttribute('d', 'M 178 145 L 184 126 L 190 134 L 196 126 L 202 145');
filament.setAttribute('fill', 'none');
filament.setAttribute('stroke', '#ef4444');
filament.setAttribute('stroke-width', '2.5');
filament.setAttribute('stroke-dasharray', '3,3');
gLayer3.appendChild(filament);
svg.appendChild(gLayer3);

const handleGroup = document.createElementNS(svgNS, 'g');
handleGroup.style.cursor = 'grab';
handleGroup.style.transition = 'transform 0.18s ease';

const halo = document.createElementNS(svgNS, 'circle');
halo.setAttribute('cx', '0');
halo.setAttribute('cy', '0');
halo.setAttribute('r', '26');
halo.setAttribute('fill', '#2563eb');
halo.setAttribute('opacity', '0.18');
handleGroup.appendChild(halo);

const knob = document.createElementNS(svgNS, 'circle');
knob.setAttribute('cx', '0');
knob.setAttribute('cy', '0');
knob.setAttribute('r', '18');
knob.setAttribute('fill', '#2563eb');
knob.setAttribute('stroke', '#ffffff');
knob.setAttribute('stroke-width', '2.5');
handleGroup.appendChild(knob);

const touchTarget = document.createElementNS(svgNS, 'circle');
touchTarget.setAttribute('cx', '0');
touchTarget.setAttribute('cy', '0');
touchTarget.setAttribute('r', '28');
touchTarget.setAttribute('fill', 'transparent');
handleGroup.appendChild(touchTarget);

svg.appendChild(handleGroup);
containerEl.appendChild(svg);

const captionBox = document.createElement('div');
captionBox.className = 'statement-quote';
captionBox.style.marginTop = '12px';
captionBox.style.textAlign = 'center';
captionBox.style.fontWeight = '600';
containerEl.appendChild(captionBox);

const descriptions = {
  1: 'Camada 1: Malha Viária da Metrópole (Visão Panorâmica)',
  2: 'Camada 2: Cruzamento do Bairro (Esquinas e Tráfego Local)',
  3: 'Camada 3: Componentes Internos do Semáforo (Soquete, Fiação e Lâmpada)'
};

function updateView(pos) {
  const x = positions[pos] || positions[1];
  handleGroup.setAttribute('transform', 'translate(' + x + ', ' + trackY + ')');
  gLayer1.style.display = pos === 1 ? 'block' : 'none';
  gLayer2.style.display = pos === 2 ? 'block' : 'none';
  gLayer3.style.display = pos === 3 ? 'block' : 'none';
  captionBox.textContent = descriptions[pos];
}

let currentPos = state.slider_position || 1;
updateView(currentPos);

let isDragging = false;

function getClientX(e) {
  if (e.touches && e.touches.length > 0) return e.touches[0].clientX;
  if (e.changedTouches && e.changedTouches.length > 0) return e.changedTouches[0].clientX;
  return e.clientX;
}

function handleMove(clientX) {
  const rect = svg.getBoundingClientRect();
  const svgX = (clientX - rect.left) * (380 / rect.width);
  let nearest = 1;
  let minDist = Infinity;
  [1, 2, 3].forEach(lvl => {
    const d = Math.abs(svgX - positions[lvl]);
    if (d < minDist) {
      minDist = d;
      nearest = lvl;
    }
  });
  if (nearest !== currentPos) {
    currentPos = nearest;
    helpers.playSound('snap');
    state.slider_position = currentPos;
    updateView(currentPos);
    onInteract(Object.assign({}, state, { slider_position: currentPos }));
  }
}

svg.addEventListener('pointerdown', (e) => {
  isDragging = true;
  handleGroup.style.cursor = 'grabbing';
  helpers.playSound('grab');
  handleMove(getClientX(e));
});

window.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  handleMove(getClientX(e));
});

window.addEventListener('pointerup', () => {
  if (!isDragging) return;
  isDragging = false;
  handleGroup.style.cursor = 'grab';
  helpers.playSound('release');
});
},
      validate: function(state) {
if (state.slider_position === 3) {
  return {
    isCorrect: true,
    title: 'Conexão direta com a ação',
    message: 'Para trocar uma lâmpada com segurança, você precisa interagir com terminais, fiações e soquetes. Estar no nível do cruzamento ou da metrópole ocultaria justamente os elementos físicos que precisam ser manuseados.'
  };
}
if (state.slider_position === 1) {
  return {
    isCorrect: false,
    title: 'Perspectiva ampla demais',
    message: 'Observar o fluxo de tráfego de toda a cidade permite a você alcançar a fiação e a rosca de uma lâmpada específica?'
  };
}
if (state.slider_position === 2) {
  return {
    isCorrect: false,
    title: 'Quase lá, mas ainda distante',
    message: 'A visão das faixas de pedestres e das esquinas mostra onde o semáforo está fincado, mas revela as peças mecânicas internas que precisam ser trocadas?'
  };
}
return {
  isCorrect: false,
  title: 'Reflita sobre o nível de intervenção',
  message: 'Qual camada de zoom coloca você diante dos componentes específicos envolvidos na manutenção da lâmpada?'
};
}
    },
    {
      stepId: "step-3-o-custo-do-excesso",
      stepType: "multiple_choice",
      title: "O custo do excesso",
      hook: "Se o nível analítico revela todos os detalhes da realidade, por que não o usamos para resolver todos os problemas?",
      instruction: "Considere um computador que precise simular o fluxo de veículos em uma metrópole. Se ele modelasse o giro exato de cada parafuso das rodas de todos os 500.000 carros, qual seria a consequência?",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';
svg.style.marginBottom = '16px';

const gridLinesY = [50, 95, 140];
gridLinesY.forEach(gy => {
  const gl = document.createElementNS(svgNS, 'line');
  gl.setAttribute('x1', '65');
  gl.setAttribute('y1', gy);
  gl.setAttribute('x2', '340');
  gl.setAttribute('y2', gy);
  gl.setAttribute('stroke', '#cbd5e1');
  gl.setAttribute('stroke-width', '1.5');
  gl.setAttribute('stroke-dasharray', '4,4');
  svg.appendChild(gl);
});

const axisY = document.createElementNS(svgNS, 'line');
axisY.setAttribute('x1', '65');
axisY.setAttribute('y1', '190');
axisY.setAttribute('x2', '65');
axisY.setAttribute('y2', '25');
axisY.setAttribute('stroke', '#94a3b8');
axisY.setAttribute('stroke-width', '2.5');
axisY.setAttribute('stroke-linecap', 'round');
svg.appendChild(axisY);

const axisX = document.createElementNS(svgNS, 'line');
axisX.setAttribute('x1', '65');
axisX.setAttribute('y1', '190');
axisX.setAttribute('x2', '345');
axisX.setAttribute('y2', '190');
axisX.setAttribute('stroke', '#94a3b8');
axisX.setAttribute('stroke-width', '2.5');
axisX.setAttribute('stroke-linecap', 'round');
svg.appendChild(axisX);

const curve = document.createElementNS(svgNS, 'path');
curve.setAttribute('d', 'M 75 182 C 185 180, 260 155, 315 32');
curve.setAttribute('fill', 'none');
curve.setAttribute('stroke', '#2563eb');
curve.setAttribute('stroke-width', '4');
curve.setAttribute('stroke-linecap', 'round');
svg.appendChild(curve);

const ptLow = document.createElementNS(svgNS, 'circle');
ptLow.setAttribute('cx', '110');
ptLow.setAttribute('cy', '180');
ptLow.setAttribute('r', '7');
ptLow.setAttribute('fill', '#2563eb');
ptLow.setAttribute('stroke', '#ffffff');
ptLow.setAttribute('stroke-width', '2');
svg.appendChild(ptLow);

const ptHighHalo = document.createElementNS(svgNS, 'circle');
ptHighHalo.setAttribute('cx', '315');
ptHighHalo.setAttribute('cy', '32');
ptHighHalo.setAttribute('r', '18');
ptHighHalo.setAttribute('fill', '#ef4444');
ptHighHalo.setAttribute('opacity', '0.18');
svg.appendChild(ptHighHalo);

const ptHigh = document.createElementNS(svgNS, 'circle');
ptHigh.setAttribute('cx', '315');
ptHigh.setAttribute('cy', '32');
ptHigh.setAttribute('r', '9');
ptHigh.setAttribute('fill', '#ef4444');
ptHigh.setAttribute('stroke', '#ffffff');
ptHigh.setAttribute('stroke-width', '2');
svg.appendChild(ptHigh);

const labelX = document.createElementNS(svgNS, 'text');
labelX.setAttribute('x', '205');
labelX.setAttribute('y', '218');
labelX.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
labelX.setAttribute('font-size', '18');
labelX.setAttribute('font-weight', '700');
labelX.setAttribute('fill', '#334155');
labelX.setAttribute('text-anchor', 'middle');
labelX.setAttribute('dominant-baseline', 'central');
labelX.textContent = 'Detalhe';
svg.appendChild(labelX);

const labelY = document.createElementNS(svgNS, 'text');
labelY.setAttribute('x', '32');
labelY.setAttribute('y', '108');
labelY.setAttribute('transform', 'rotate(-90 32 108)');
labelY.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
labelY.setAttribute('font-size', '18');
labelY.setAttribute('font-weight', '700');
labelY.setAttribute('fill', '#334155');
labelY.setAttribute('text-anchor', 'middle');
labelY.setAttribute('dominant-baseline', 'central');
labelY.textContent = 'Esforço';
svg.appendChild(labelY);

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'O sistema ficaria sobrecarregado de dados irrelevantes, tornando a análise lenta ou até inviável.' },
  { id: 'opt-2', text: 'O tráfego de carros nas ruas reais fluiria muito mais rapidamente.' },
  { id: 'opt-3', text: 'A simulação gastaria muito menos memória computacional por ser perfeita.' }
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
    title: 'Economia de recursos cognitivos e computacionais',
    message: 'Carregar detalhes que não influenciam a questão em estudo gera ruído e sobrecarga. Em computação e no raciocínio lógico, cada nível de abstração existe para descartar aquilo que é inútil para a escala em que se opera.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Distinção entre modelo e realidade',
    message: 'Mudar os cálculos dentro de uma simulação computacional tem o poder de alterar magicamente a velocidade dos carros físicos nas ruas?'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Pense no volume de dados',
    message: 'Acompanhar a posição de quatro parafusos por roda em milhares de carros exige armazenar mais variáveis ou menos variáveis do que considerar cada carro como um único ponto em movimento?'
  };
}
return {
  isCorrect: false,
  title: 'Avalie o custo da informação',
  message: 'Pense no volume de dados gerado quando adicionamos microdetalhes a um problema que envolve milhares de elementos. Isso simplifica ou dificulta o processamento?'
};
}
    },
    {
      stepId: "step-4-sintese-camadas-de-abstracao",
      stepType: "conceptual_screen",
      title: "O elevador conceitual",
      hook: "Abstração não é fingir que os detalhes não existem; é ter o controle de quando observá-los e quando ignorá-los.",
      instruction: "Analise como as três camadas se conectam e compreenda o princípio do zoom conceitual antes de prosseguir.",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';
svg.style.marginBottom = '16px';

const defs = document.createElementNS(svgNS, 'defs');

const markerDown = document.createElementNS(svgNS, 'marker');
markerDown.setAttribute('id', 'arrow-end');
markerDown.setAttribute('viewBox', '0 0 10 10');
markerDown.setAttribute('refX', '6');
markerDown.setAttribute('refY', '5');
markerDown.setAttribute('markerWidth', '6');
markerDown.setAttribute('markerHeight', '6');
markerDown.setAttribute('orient', 'auto');
const pathDown = document.createElementNS(svgNS, 'path');
pathDown.setAttribute('d', 'M 0 1 L 10 5 L 0 9 z');
pathDown.setAttribute('fill', '#2563eb');
markerDown.appendChild(pathDown);
defs.appendChild(markerDown);

const markerUp = document.createElementNS(svgNS, 'marker');
markerUp.setAttribute('id', 'arrow-start');
markerUp.setAttribute('viewBox', '0 0 10 10');
markerUp.setAttribute('refX', '4');
markerUp.setAttribute('refY', '5');
markerUp.setAttribute('markerWidth', '6');
markerUp.setAttribute('markerHeight', '6');
markerUp.setAttribute('orient', 'auto');
const pathUp = document.createElementNS(svgNS, 'path');
pathUp.setAttribute('d', 'M 10 1 L 0 5 L 10 9 z');
pathUp.setAttribute('fill', '#2563eb');
markerUp.appendChild(pathUp);
defs.appendChild(markerUp);
svg.appendChild(defs);

const zoomLine = document.createElementNS(svgNS, 'line');
zoomLine.setAttribute('x1', '42');
zoomLine.setAttribute('y1', '45');
zoomLine.setAttribute('x2', '42');
zoomLine.setAttribute('y2', '215');
zoomLine.setAttribute('stroke', '#2563eb');
zoomLine.setAttribute('stroke-width', '3');
zoomLine.setAttribute('marker-start', 'url(#arrow-start)');
zoomLine.setAttribute('marker-end', 'url(#arrow-end)');
svg.appendChild(zoomLine);

const layers = [
  { y: 18, num: '1', label: 'Alto', points: '125,18 355,18 320,66 90,66' },
  { y: 98, num: '2', label: 'Médio', points: '125,98 355,98 320,146 90,146' },
  { y: 178, num: '3', label: 'Baixo', points: '125,178 355,178 320,226 90,226' }
];

[[210, 66, 210, 98], [210, 146, 210, 178]].forEach(conn => {
  const l = document.createElementNS(svgNS, 'line');
  l.setAttribute('x1', conn[0]);
  l.setAttribute('y1', conn[1]);
  l.setAttribute('x2', conn[2]);
  l.setAttribute('y2', conn[3]);
  l.setAttribute('stroke', '#cbd5e1');
  l.setAttribute('stroke-width', '2');
  l.setAttribute('stroke-dasharray', '4,4');
  svg.appendChild(l);
});

layers.forEach((ly, idx) => {
  const poly = document.createElementNS(svgNS, 'polygon');
  poly.setAttribute('points', ly.points);
  poly.setAttribute('fill', '#f8fafc');
  poly.setAttribute('stroke', '#94a3b8');
  poly.setAttribute('stroke-width', '2');
  svg.appendChild(poly);

  const text = document.createElementNS(svgNS, 'text');
  text.setAttribute('x', '145');
  text.setAttribute('y', String(ly.y + 24));
  text.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  text.setAttribute('font-size', '18');
  text.setAttribute('font-weight', '700');
  text.setAttribute('fill', '#334155');
  text.setAttribute('text-anchor', 'middle');
  text.setAttribute('dominant-baseline', 'central');
  text.textContent = ly.label;
  svg.appendChild(text);

  if (idx === 0) {
    const nLine = document.createElementNS(svgNS, 'line');
    nLine.setAttribute('x1', '225');
    nLine.setAttribute('y1', '42');
    nLine.setAttribute('x2', '295');
    nLine.setAttribute('y2', '42');
    nLine.setAttribute('stroke', '#2563eb');
    nLine.setAttribute('stroke-width', '3');
    svg.appendChild(nLine);

    [225, 295].forEach(cx => {
      const c = document.createElementNS(svgNS, 'circle');
      c.setAttribute('cx', cx);
      c.setAttribute('cy', '42');
      c.setAttribute('r', '9');
      c.setAttribute('fill', '#2563eb');
      svg.appendChild(c);
    });
  } else if (idx === 1) {
    [215, 260, 305].forEach(bx => {
      const b = document.createElementNS(svgNS, 'rect');
      b.setAttribute('x', bx);
      b.setAttribute('y', '112');
      b.setAttribute('width', '28');
      b.setAttribute('height', '20');
      b.setAttribute('rx', '4');
      b.setAttribute('fill', '#e2e8f0');
      b.setAttribute('stroke', '#475569');
      b.setAttribute('stroke-width', '2');
      svg.appendChild(b);
    });
  } else {
    const p = document.createElementNS(svgNS, 'path');
    p.setAttribute('d', 'M 215 202 L 245 202 L 255 192 L 270 212 L 280 202 L 315 202');
    p.setAttribute('fill', 'none');
    p.setAttribute('stroke', '#ef4444');
    p.setAttribute('stroke-width', '2.5');
    svg.appendChild(p);
  }
});

containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.innerHTML = '<strong>Alto Nível:</strong> Propósito e relações globais.<br><strong>Nível Médio:</strong> Subsistemas e módulos conectados.<br><strong>Baixo Nível:</strong> Componentes físicos e implementação detalhada.';
containerEl.appendChild(quote);
},
      validate: function(state) {
return {
  isCorrect: true,
  title: 'Princípio compreendido',
  message: 'Dominar o pensamento computacional significa transitar livremente por essa pilha: projetar a visão geral no topo e descer à base apenas quando for indispensável ajustar um mecanismo.'
};
}
    },
    {
      stepId: "step-5-estrategia-de-resolucao",
      stepType: "multiple_choice",
      title: "Navegando entre as camadas",
      hook: "O verdadeiro poder da abstração se manifesta quando encontramos uma falha inesperada em um sistema complexo.",
      instruction: "Em um aplicativo de entregas, o pedido é registrado normalmente, mas o valor do frete aparece zerado na tela final. Qual é a estratégia metodológica mais eficiente usando camadas de abstração?",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';
svg.style.marginBottom = '16px';

const defs = document.createElementNS(svgNS, 'defs');
const marker = document.createElementNS(svgNS, 'marker');
marker.setAttribute('id', 'flow-arrow');
marker.setAttribute('viewBox', '0 0 10 10');
marker.setAttribute('refX', '7');
marker.setAttribute('refY', '5');
marker.setAttribute('markerWidth', '6');
marker.setAttribute('markerHeight', '6');
marker.setAttribute('orient', 'auto');
const mPath = document.createElementNS(svgNS, 'path');
mPath.setAttribute('d', 'M 0 1 L 10 5 L 0 9 z');
mPath.setAttribute('fill', '#2563eb');
marker.appendChild(mPath);
defs.appendChild(marker);
svg.appendChild(defs);

const arrows = [
  [112, 120, 134, 120],
  [246, 120, 268, 120]
];
arrows.forEach(ar => {
  const l = document.createElementNS(svgNS, 'line');
  l.setAttribute('x1', ar[0]);
  l.setAttribute('y1', ar[1]);
  l.setAttribute('x2', ar[2]);
  l.setAttribute('y2', ar[3]);
  l.setAttribute('stroke', '#2563eb');
  l.setAttribute('stroke-width', '3');
  l.setAttribute('marker-end', 'url(#flow-arrow)');
  svg.appendChild(l);
});

const outerFocus = document.createElementNS(svgNS, 'rect');
outerFocus.setAttribute('x', '134');
outerFocus.setAttribute('y', '69');
outerFocus.setAttribute('width', '112');
outerFocus.setAttribute('height', '102');
outerFocus.setAttribute('rx', '12');
outerFocus.setAttribute('fill', 'none');
outerFocus.setAttribute('stroke', '#334155');
outerFocus.setAttribute('stroke-width', '2');
outerFocus.setAttribute('stroke-dasharray', '4,4');
svg.appendChild(outerFocus);

const modules = [
  { x: 14, y: 76, w: 98, h: 88, label: 'Pedido', sub: 'OK', highlight: false },
  { x: 141, y: 76, w: 98, h: 88, label: 'Frete', sub: 'R$ 0', highlight: true },
  { x: 268, y: 76, w: 98, h: 88, label: 'Fim', sub: 'Tela', highlight: false }
];

modules.forEach(mod => {
  const rect = document.createElementNS(svgNS, 'rect');
  rect.setAttribute('x', mod.x);
  rect.setAttribute('y', mod.y);
  rect.setAttribute('width', mod.w);
  rect.setAttribute('height', mod.h);
  rect.setAttribute('rx', '8');
  rect.setAttribute('fill', '#f8fafc');
  rect.setAttribute('stroke', mod.highlight ? '#334155' : '#94a3b8');
  rect.setAttribute('stroke-width', mod.highlight ? '3' : '2');
  svg.appendChild(rect);

  const t1 = document.createElementNS(svgNS, 'text');
  t1.setAttribute('x', String(mod.x + mod.w / 2));
  t1.setAttribute('y', String(mod.y + 30));
  t1.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  t1.setAttribute('font-size', '18');
  t1.setAttribute('font-weight', '700');
  t1.setAttribute('fill', '#334155');
  t1.setAttribute('text-anchor', 'middle');
  t1.setAttribute('dominant-baseline', 'central');
  t1.textContent = mod.label;
  svg.appendChild(t1);

  const t2 = document.createElementNS(svgNS, 'text');
  t2.setAttribute('x', String(mod.x + mod.w / 2));
  t2.setAttribute('y', String(mod.y + 62));
  t2.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  t2.setAttribute('font-size', '18');
  t2.setAttribute('font-weight', '700');
  t2.setAttribute('fill', mod.highlight ? '#ef4444' : '#64748b');
  t2.setAttribute('text-anchor', 'middle');
  t2.setAttribute('dominant-baseline', 'central');
  t2.textContent = mod.sub;
  svg.appendChild(t2);
});

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Localizar no nível de blocos qual módulo cuida do valor e descer aos detalhes internos apenas desse componente.' },
  { id: 'opt-2', text: 'Revisar cada linha de código de todos os módulos do aplicativo, desde a tela de login até as animações visuais.' },
  { id: 'opt-3', text: 'Alterar a cor do botão de finalização para verificar se o valor volta a ser calculado.' }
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
    title: 'Precisão analítica',
    message: 'Primeiro, você utiliza a visão de alto nível para identificar qual subsistema específico é responsável pelo cálculo incorreto. Em seguida, desce ao nível de detalhe unicamente dentro desse módulo, poupando tempo e evitando criar novos erros no restante do sistema.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Desperdício de foco',
    message: 'Se a tela de login e o cadastro do usuário estão funcionando perfeitamente, faz sentido inspecionar os detalhes internos deles para resolver um erro específico de cálculo de frete?'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Confusão de camadas',
    message: 'A cor visual de um botão pertence à camada de apresentação gráfica. Ela tem relação com a lógica matemática que calcula distâncias e taxas de entrega?'
  };
}
return {
  isCorrect: false,
  title: 'Aplique a alternância de camadas',
  message: 'Como podemos usar a visão geral para encontrar o ponto exato da falha antes de gastar esforço examinando detalhes microscópicos?'
};
}
    }
  ]
};
