/**
 * Módulo de Lição Interativa: O Ritmo das Coisas: Pistas Escondidas
 * Curso: reconhecimento-de-padroes
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "reconhecimento-de-padroes",
  lessonId: "ritmos-cotidianos",
  title: "O Ritmo das Coisas: Pistas Escondidas",
  description: "Explorar regularidades no cotidiano, como sinais de trânsito e músicas, para perceber que a repetição gera previsibilidade.",
  steps: [
    {
      stepId: "step-1-o-sinal-da-esquina",
      stepType: "multiple_choice",
      title: "O sinal na esquina",
      hook: "Você já reparou como sabemos exatamente qual luz de trânsito vai acender mesmo antes que ela brilhe?",
      instruction: "Observe o histórico recente das cores acionadas neste cruzamento e selecione qual cor deve se acender a seguir para manter a ordem esperada.",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.style.width = '100%';
svg.style.height = 'auto';

const line = document.createElementNS(svgNS, 'line');
line.setAttribute('x1', '35');
line.setAttribute('y1', '120');
line.setAttribute('x2', '345');
line.setAttribute('y2', '120');
line.setAttribute('stroke', '#cbd5e1');
line.setAttribute('stroke-width', '2');
line.setAttribute('stroke-dasharray', '5,5');
svg.appendChild(line);

const boxes = [
  { x: 25, label: '1', active: 0 },
  { x: 112, label: '2', active: 1 },
  { x: 199, label: '3', active: 2 },
  { x: 286, label: '4', active: -1 }
];

const colors = ['#22c55e', '#eab308', '#ef4444'];

boxes.forEach((b) => {
  const g = document.createElementNS(svgNS, 'g');
  
  const num = document.createElementNS(svgNS, 'text');
  num.setAttribute('x', String(b.x + 34));
  num.setAttribute('y', '24');
  num.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  num.setAttribute('font-size', '18');
  num.setAttribute('font-weight', '700');
  num.setAttribute('fill', '#64748b');
  num.setAttribute('text-anchor', 'middle');
  num.setAttribute('dominant-baseline', 'central');
  num.textContent = b.label;
  g.appendChild(num);

  const rect = document.createElementNS(svgNS, 'rect');
  rect.setAttribute('x', String(b.x));
  rect.setAttribute('y', '42');
  rect.setAttribute('width', '68');
  rect.setAttribute('height', '166');
  rect.setAttribute('rx', '12');
  rect.setAttribute('fill', '#f8fafc');
  rect.setAttribute('stroke', '#94a3b8');
  rect.setAttribute('stroke-width', '2');
  g.appendChild(rect);

  const cyList = [74, 125, 176];
  cyList.forEach((cy, idx) => {
    const c = document.createElementNS(svgNS, 'circle');
    c.setAttribute('cx', String(b.x + 34));
    c.setAttribute('cy', String(cy));
    c.setAttribute('r', '18');
    if (b.active === idx) {
      c.setAttribute('fill', colors[idx]);
      c.setAttribute('stroke', '#ffffff');
      c.setAttribute('stroke-width', '2');
    } else if (b.active === -1 && idx === 0) {
      c.setAttribute('fill', '#22c55e');
      c.setAttribute('stroke', '#94a3b8');
      c.setAttribute('stroke-width', '1.5');
      c.setAttribute('opacity', '0.35');
    } else if (b.active === -1 && idx === 1) {
      c.setAttribute('fill', '#f1f5f9');
      c.setAttribute('stroke', '#2563eb');
      c.setAttribute('stroke-width', '2.5');
      c.setAttribute('stroke-dasharray', '4,3');
    } else {
      c.setAttribute('fill', '#e2e8f0');
      c.setAttribute('stroke', '#cbd5e1');
      c.setAttribute('stroke-width', '1.5');
    }
    g.appendChild(c);

    if (b.active === -1 && idx === 1) {
      const q = document.createElementNS(svgNS, 'text');
      q.setAttribute('x', String(b.x + 34));
      q.setAttribute('y', String(cy));
      q.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
      q.setAttribute('font-size', '22');
      q.setAttribute('font-weight', '700');
      q.setAttribute('fill', '#2563eb');
      q.setAttribute('text-anchor', 'middle');
      q.setAttribute('dominant-baseline', 'central');
      q.textContent = '?';
      g.appendChild(q);
    }
  });

  svg.appendChild(g);
});

containerEl.appendChild(svg);

const options = [
  { id: 'opt-amarelo', text: 'Amarelo' },
  { id: 'opt-vermelho', text: 'Vermelho' },
  { id: 'opt-verde', text: 'Verde novamente' }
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
if (!state || !state.selectedOption) {
  return {
    isCorrect: false,
    title: 'Selecione uma opção',
    message: 'Escolha qual cor deve acender na sequência do semáforo.'
  };
}
if (state.selectedOption === 'opt-amarelo') {
  return {
    isCorrect: true,
    title: 'Percepção aguçada',
    message: 'Você identificou a transição natural que sempre conecta a passagem livre à parada obrigatória. A previsibilidade nasce da ordem constante dos acontecimentos.'
  };
}
if (state.selectedOption === 'opt-vermelho') {
  return {
    isCorrect: false,
    title: 'Pense nas etapas intermediárias',
    message: 'O semáforo pode mudar diretamente do sinal aberto para a parada total sem um aviso intermediário de desaceleração? Relembre a ordem que apareceu nas rodadas anteriores.'
  };
}
if (state.selectedOption === 'opt-verde') {
  return {
    isCorrect: false,
    title: 'Observe a alternância',
    message: 'Se a mesma luz apenas continuasse acesa, como os motoristas saberiam que o fluxo da via precisa ser alterado? Repare no que sempre sucede a luz verde.'
  };
}
return {
  isCorrect: false,
  title: 'Revise o ciclo',
  message: 'Olhe novamente para o conjunto anterior de luzes. Que cor sempre acompanha imediatamente a luz verde quando o ciclo avança?'
};
}
    },
    {
      stepId: "step-2-ritmo-musical",
      stepType: "svg_interactive",
      title: "O compasso da batida",
      hook: "Em uma boa música, ninguém precisa tentar adivinhar a próxima batida: nosso corpo antecipa o instante exato do som.",
      instruction: "Uma faixa rítmica toca pulsos a cada 2 segundos. Arraste o marcador cinza pela linha do tempo e posicione-o no instante exato em que a quarta batida deve soar.",
      initialState: {"marker_position": 1},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

const startX = 30;
const stepX = 40;
const axisY = 135;

const defs = document.createElementNS(svgNS, 'defs');
const marker = document.createElementNS(svgNS, 'marker');
marker.setAttribute('id', 'arrow-blue');
marker.setAttribute('viewBox', '0 0 10 10');
marker.setAttribute('refX', '6');
marker.setAttribute('refY', '5');
marker.setAttribute('markerWidth', '5');
marker.setAttribute('markerHeight', '5');
marker.setAttribute('orient', 'auto-start-reverse');
const path = document.createElementNS(svgNS, 'path');
path.setAttribute('d', 'M 0 1 L 10 5 L 0 9 z');
path.setAttribute('fill', '#2563eb');
marker.appendChild(path);
defs.appendChild(marker);
svg.appendChild(defs);

[0, 2].forEach(tStart => {
  const x1 = startX + tStart * stepX + 6;
  const x2 = startX + (tStart + 2) * stepX - 6;
  const arc = document.createElementNS(svgNS, 'path');
  const midX = (x1 + x2) / 2;
  arc.setAttribute('d', 'M ' + x1 + ' ' + (axisY - 24) + ' Q ' + midX + ' ' + (axisY - 65) + ' ' + x2 + ' ' + (axisY - 24));
  arc.setAttribute('fill', 'none');
  arc.setAttribute('stroke', '#2563eb');
  arc.setAttribute('stroke-width', '2.5');
  arc.setAttribute('stroke-dasharray', '4,4');
  arc.setAttribute('marker-end', 'url(#arrow-blue)');
  svg.appendChild(arc);

  const lbl = document.createElementNS(svgNS, 'text');
  lbl.setAttribute('x', String(midX));
  lbl.setAttribute('y', String(axisY - 56));
  lbl.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  lbl.setAttribute('font-size', '18');
  lbl.setAttribute('font-weight', '700');
  lbl.setAttribute('fill', '#2563eb');
  lbl.setAttribute('text-anchor', 'middle');
  lbl.setAttribute('dominant-baseline', 'central');
  lbl.textContent = '+2s';
  svg.appendChild(lbl);
});

const track = document.createElementNS(svgNS, 'line');
track.setAttribute('x1', String(startX));
track.setAttribute('y1', String(axisY));
track.setAttribute('x2', String(startX + 8 * stepX));
track.setAttribute('y2', String(axisY));
track.setAttribute('stroke', '#cbd5e1');
track.setAttribute('stroke-width', '3');
svg.appendChild(track);

for (let i = 0; i <= 8; i++) {
  const x = startX + i * stepX;
  const tick = document.createElementNS(svgNS, 'line');
  tick.setAttribute('x1', String(x));
  tick.setAttribute('y1', String(axisY - 8));
  tick.setAttribute('x2', String(x));
  tick.setAttribute('y2', String(axisY + 8));
  tick.setAttribute('stroke', '#94a3b8');
  tick.setAttribute('stroke-width', '2');
  svg.appendChild(tick);

  const num = document.createElementNS(svgNS, 'text');
  num.setAttribute('x', String(x));
  num.setAttribute('y', String(axisY + 34));
  num.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  num.setAttribute('font-size', '20');
  num.setAttribute('font-weight', '700');
  num.setAttribute('fill', '#475569');
  num.setAttribute('text-anchor', 'middle');
  num.setAttribute('dominant-baseline', 'central');
  num.textContent = String(i) + 's';
  svg.appendChild(num);
}

[0, 2, 4].forEach(t => {
  const cx = startX + t * stepX;
  const pulse = document.createElementNS(svgNS, 'circle');
  pulse.setAttribute('cx', String(cx));
  pulse.setAttribute('cy', String(axisY));
  pulse.setAttribute('r', '11');
  pulse.setAttribute('fill', '#3b82f6');
  pulse.setAttribute('stroke', '#ffffff');
  pulse.setAttribute('stroke-width', '2.5');
  svg.appendChild(pulse);
});

const curPos = typeof state.marker_position === 'number' ? state.marker_position : 1;
const handleG = document.createElementNS(svgNS, 'g');
handleG.style.cursor = 'grab';
handleG.style.transition = 'transform 0.08s ease-out';

const updateHandleTransform = (val) => {
  const x = startX + val * stepX;
  handleG.setAttribute('transform', 'translate(' + x + ', ' + axisY + ')');
};
updateHandleTransform(curPos);

const halo = document.createElementNS(svgNS, 'circle');
halo.setAttribute('cx', '0');
halo.setAttribute('cy', '0');
halo.setAttribute('r', '26');
halo.setAttribute('fill', '#2563eb');
halo.setAttribute('opacity', '0.18');
handleG.appendChild(halo);

const diamond = document.createElementNS(svgNS, 'polygon');
diamond.setAttribute('points', '0,-18 18,0 0,18 -18,0');
diamond.setAttribute('fill', '#2563eb');
diamond.setAttribute('stroke', '#ffffff');
diamond.setAttribute('stroke-width', '2.5');
handleG.appendChild(diamond);

const hitTarget = document.createElementNS(svgNS, 'circle');
hitTarget.setAttribute('cx', '0');
hitTarget.setAttribute('cy', '0');
hitTarget.setAttribute('r', '28');
hitTarget.setAttribute('fill', 'transparent');
handleG.appendChild(hitTarget);

svg.appendChild(handleG);
containerEl.appendChild(svg);

let isDragging = false;
let lastTickVal = Math.round(curPos * 2) / 2;

const getValFromEvent = (e) => {
  const pt = svg.createSVGPoint();
  const clientX = e.touches && e.touches.length ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches && e.touches.length ? e.touches[0].clientY : e.clientY;
  pt.x = clientX;
  pt.y = clientY;
  const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
  let raw = (svgP.x - startX) / stepX;
  if (raw < 0) raw = 0;
  if (raw > 8) raw = 8;
  return raw;
};

const onDown = (e) => {
  isDragging = true;
  handleG.style.cursor = 'grabbing';
  handleG.style.transition = 'none';
  helpers.playSound('grab');
  if (e.cancelable) e.preventDefault();
};

const onMove = (e) => {
  if (!isDragging) return;
  const raw = getValFromEvent(e);
  const nearestInt = Math.round(raw);
  let finalVal = raw;
  if (Math.abs(raw - nearestInt) < 0.22) {
    finalVal = nearestInt;
  } else {
    finalVal = Math.round(raw * 10) / 10;
  }
  if (Math.round(finalVal * 2) / 2 !== lastTickVal) {
    lastTickVal = Math.round(finalVal * 2) / 2;
    if (finalVal === nearestInt) {
      helpers.playSound('snap');
    } else {
      helpers.playSound('tick');
    }
  }
  updateHandleTransform(finalVal);
  state.marker_position = finalVal;
  onInteract(Object.assign({}, state, { marker_position: finalVal }));
};

const onUp = () => {
  if (!isDragging) return;
  isDragging = false;
  handleG.style.cursor = 'grab';
  handleG.style.transition = 'transform 0.15s ease-out';
  const snapped = Math.round(state.marker_position * 2) / 2;
  state.marker_position = snapped;
  updateHandleTransform(snapped);
  helpers.playSound('release');
  onInteract(Object.assign({}, state, { marker_position: snapped }));
};

handleG.addEventListener('pointerdown', onDown);
window.addEventListener('pointermove', onMove);
window.addEventListener('pointerup', onUp);
},
      validate: function(state) {
const pos = state && typeof state.marker_position === 'number' ? state.marker_position : 1;
if (pos >= 5.7 && pos <= 6.3) {
  return {
    isCorrect: true,
    title: 'Compasso perfeito',
    message: 'Como a distância temporal entre cada pulso foi sempre de 2 segundos, adicionar mais 2 segundos ao terceiro pulso levou você com precisão cirúrgica ao instante 6.'
  };
}
if (Math.abs(pos - 5) <= 0.4 || Math.abs(pos - 7) <= 0.4) {
  return {
    isCorrect: false,
    title: 'Analise o espaçamento',
    message: 'Compare o espaço entre o primeiro e o segundo pulso, e depois entre o segundo e o terceiro. O intervalo aumentou, diminuiu ou permaneceu rigorosamente constante?'
  };
}
if (Math.abs(pos - 8) <= 0.4) {
  return {
    isCorrect: false,
    title: 'Atenção ao pulso imediato',
    message: 'Essa posição corresponderia a saltar dois tempos rítmicos de uma vez. Onde deveria acontecer a batida que vem imediatamente após o instante 4?'
  };
}
return {
  isCorrect: false,
  title: 'Meça os passos temporais',
  message: 'Calcule a diferença de tempo de um pulso anterior para o seguinte. Aplique exatamente essa mesma distância a partir do instante 4.'
};
}
    },
    {
      stepId: "step-3-o-poder-da-previsao",
      stepType: "conceptual_screen",
      title: "O segredo da regularidade",
      hook: "Quando algo se repete sob a mesma regra, o futuro deixa de ser uma aposta incerta e passa a ser uma consequência lógica.",
      instruction: "Observe o esquema que resume como nosso pensamento reconhece padrões e clique em Continuar para consolidar essa ideia.",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.style.width = '100%';
svg.style.height = 'auto';

const defs = document.createElementNS(svgNS, 'defs');
const marker = document.createElementNS(svgNS, 'marker');
marker.setAttribute('id', 'arrow-step3');
marker.setAttribute('viewBox', '0 0 10 10');
marker.setAttribute('refX', '7');
marker.setAttribute('refY', '5');
marker.setAttribute('markerWidth', '5');
marker.setAttribute('markerHeight', '5');
marker.setAttribute('orient', 'auto-start-reverse');
const p = document.createElementNS(svgNS, 'path');
p.setAttribute('d', 'M 0 1 L 10 5 L 0 9 z');
p.setAttribute('fill', '#2563eb');
marker.appendChild(p);
defs.appendChild(marker);
svg.appendChild(defs);

const cards = [
  { x: 10, title: '1', type: 'eye' },
  { x: 140, title: '2', type: 'gear' },
  { x: 270, title: '3', type: 'compass' }
];

[112, 242].forEach(ax => {
  const arr = document.createElementNS(svgNS, 'line');
  arr.setAttribute('x1', String(ax));
  arr.setAttribute('y1', '120');
  arr.setAttribute('x2', String(ax + 24));
  arr.setAttribute('y2', '120');
  arr.setAttribute('stroke', '#2563eb');
  arr.setAttribute('stroke-width', '3');
  arr.setAttribute('marker-end', 'url(#arrow-step3)');
  svg.appendChild(arr);
});

cards.forEach(c => {
  const g = document.createElementNS(svgNS, 'g');
  const rect = document.createElementNS(svgNS, 'rect');
  rect.setAttribute('x', String(c.x));
  rect.setAttribute('y', '45');
  rect.setAttribute('width', '100');
  rect.setAttribute('height', '150');
  rect.setAttribute('rx', '10');
  rect.setAttribute('fill', '#f8fafc');
  rect.setAttribute('stroke', '#94a3b8');
  rect.setAttribute('stroke-width', '2');
  g.appendChild(rect);

  const cx = c.x + 50;
  const cy = 105;

  if (c.type === 'eye') {
    const eyeOuter = document.createElementNS(svgNS, 'path');
    eyeOuter.setAttribute('d', 'M ' + (cx - 26) + ' ' + cy + ' Q ' + cx + ' ' + (cy - 22) + ' ' + (cx + 26) + ' ' + cy + ' Q ' + cx + ' ' + (cy + 22) + ' ' + (cx - 26) + ' ' + cy + ' Z');
    eyeOuter.setAttribute('fill', '#e0f2fe');
    eyeOuter.setAttribute('stroke', '#0284c7');
    eyeOuter.setAttribute('stroke-width', '2.5');
    g.appendChild(eyeOuter);

    const pupil = document.createElementNS(svgNS, 'circle');
    pupil.setAttribute('cx', String(cx));
    pupil.setAttribute('cy', String(cy));
    pupil.setAttribute('r', '8');
    pupil.setAttribute('fill', '#2563eb');
    g.appendChild(pupil);
  } else if (c.type === 'gear') {
    const ring = document.createElementNS(svgNS, 'circle');
    ring.setAttribute('cx', String(cx));
    ring.setAttribute('cy', String(cy));
    ring.setAttribute('r', '18');
    ring.setAttribute('fill', '#e0f2fe');
    ring.setAttribute('stroke', '#0284c7');
    ring.setAttribute('stroke-width', '3');
    ring.setAttribute('stroke-dasharray', '6,4');
    g.appendChild(ring);

    const core = document.createElementNS(svgNS, 'circle');
    core.setAttribute('cx', String(cx));
    core.setAttribute('cy', String(cy));
    core.setAttribute('r', '7');
    core.setAttribute('fill', '#2563eb');
    g.appendChild(core);
  } else if (c.type === 'compass') {
    const comp = document.createElementNS(svgNS, 'circle');
    comp.setAttribute('cx', String(cx));
    comp.setAttribute('cy', String(cy));
    comp.setAttribute('r', '20');
    comp.setAttribute('fill', '#e0f2fe');
    comp.setAttribute('stroke', '#0284c7');
    comp.setAttribute('stroke-width', '2.5');
    g.appendChild(comp);

    const needle = document.createElementNS(svgNS, 'polygon');
    needle.setAttribute('points', (cx + 12) + ',' + (cy - 12) + ' ' + (cx - 4) + ',' + (cy - 4) + ' ' + (cx - 12) + ',' + (cy + 12) + ' ' + (cx + 4) + ',' + (cy + 4));
    needle.setAttribute('fill', '#2563eb');
    g.appendChild(needle);
  }

  const badge = document.createElementNS(svgNS, 'text');
  badge.setAttribute('x', String(cx));
  badge.setAttribute('y', '165');
  badge.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  badge.setAttribute('font-size', '22');
  badge.setAttribute('font-weight', '700');
  badge.setAttribute('fill', '#334155');
  badge.setAttribute('text-anchor', 'middle');
  badge.setAttribute('dominant-baseline', 'central');
  badge.textContent = c.title;
  g.appendChild(badge);

  svg.appendChild(g);
});

containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.innerHTML = '<strong>1. Repetição</strong> observada &rarr; <strong>2. Regra Fixa</strong> identificada &rarr; <strong>3. Previsão</strong> segura do próximo passo.';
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
      stepId: "step-4-ordem-vs-caos",
      stepType: "true_false",
      title: "A garantia da previsão",
      hook: "Será que qualquer sucessão de eventos nos dá o poder de saber o que acontecerá a seguir?",
      instruction: "Examine a afirmativa abaixo levando em conta a diferença entre acontecimentos que seguem regras fixas e acontecimentos totalmente imprevisíveis.",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.style.width = '100%';
svg.style.height = 'auto';

const createDrop = (cx, cy, color) => {
  const p = document.createElementNS(svgNS, 'path');
  p.setAttribute('d', 'M ' + cx + ' ' + (cy - 14) + ' C ' + (cx + 10) + ' ' + (cy - 2) + ', ' + (cx + 10) + ' ' + (cy + 10) + ', ' + cx + ' ' + (cy + 10) + ' C ' + (cx - 10) + ' ' + (cy + 10) + ', ' + (cx - 10) + ' ' + (cy - 2) + ', ' + cx + ' ' + (cy - 14) + ' Z');
  p.setAttribute('fill', color);
  p.setAttribute('stroke', '#ffffff');
  p.setAttribute('stroke-width', '1.5');
  return p;
};

const labelA = document.createElementNS(svgNS, 'text');
labelA.setAttribute('x', '28');
labelA.setAttribute('y', '68');
labelA.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
labelA.setAttribute('font-size', '22');
labelA.setAttribute('font-weight', '700');
labelA.setAttribute('fill', '#2563eb');
labelA.setAttribute('text-anchor', 'middle');
labelA.setAttribute('dominant-baseline', 'central');
labelA.textContent = 'A';
svg.appendChild(labelA);

const lineA = document.createElementNS(svgNS, 'line');
lineA.setAttribute('x1', '55');
lineA.setAttribute('y1', '68');
lineA.setAttribute('x2', '355');
lineA.setAttribute('y2', '68');
lineA.setAttribute('stroke', '#cbd5e1');
lineA.setAttribute('stroke-width', '2');
lineA.setAttribute('stroke-dasharray', '4,4');
svg.appendChild(lineA);

[75, 135, 195, 255, 315].forEach(x => {
  svg.appendChild(createDrop(x, 68, '#2563eb'));
});

const labelB = document.createElementNS(svgNS, 'text');
labelB.setAttribute('x', '28');
labelB.setAttribute('y', '168');
labelB.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
labelB.setAttribute('font-size', '22');
labelB.setAttribute('font-weight', '700');
labelB.setAttribute('fill', '#ef4444');
labelB.setAttribute('text-anchor', 'middle');
labelB.setAttribute('dominant-baseline', 'central');
labelB.textContent = 'B';
svg.appendChild(labelB);

const lineB = document.createElementNS(svgNS, 'line');
lineB.setAttribute('x1', '55');
lineB.setAttribute('y1', '168');
lineB.setAttribute('x2', '355');
lineB.setAttribute('y2', '168');
lineB.setAttribute('stroke', '#cbd5e1');
lineB.setAttribute('stroke-width', '2');
lineB.setAttribute('stroke-dasharray', '4,4');
svg.appendChild(lineB);

[68, 92, 185, 212, 338].forEach(x => {
  svg.appendChild(createDrop(x, 168, '#ef4444'));
});

containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.textContent = 'Somente quando existe uma regra constante (Ritmo A) conseguimos prever com exatidão quando a próxima gota cairá; sem regra fixa (Ritmo B), a previsão exata torna-se impossível.';
containerEl.appendChild(quoteEl);

const rowEl = document.createElement('div');
rowEl.className = 'tf-options-row';

const tfOptions = [
  { id: 'opt-true', label: 'Verdadeiro' },
  { id: 'opt-false', label: 'Falso' }
];

tfOptions.forEach(opt => {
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
if (!state || !state.selectedOption) {
  return {
    isCorrect: false,
    title: 'Avalie a afirmação',
    message: 'Selecione Verdadeiro ou Falso para continuar.'
  };
}
if (state.selectedOption === 'opt-true') {
  return {
    isCorrect: true,
    title: 'Distinção fundamental',
    message: 'Exatamente. Se os intervalos mudam a cada instante sem nenhum critério, não há regra para aprender, e sem regra torna-se impossível antecipar com precisão o próximo evento.'
  };
}
return {
  isCorrect: false,
  title: 'Pense no caso imprevisível',
  message: 'Se uma torneira pinga sem qualquer padrão de tempo conhecido, você conseguiria dizer os segundos exatos da décima gota antes que ela caia?'
};
}
    },
    {
      stepId: "step-5-o-bloco-fundamental",
      stepType: "fill_in_the_blank",
      title: "O bloco fundamental",
      hook: "Até as sequências mais longas da natureza ou da computação são formadas por um pequeno pedaço que se repete sem parar.",
      instruction: "Observe a fita decorativa abaixo. Digite quantos símbolos compõem o menor grupo que se repete do começo ao fim.",
      initialState: {"user_input": ""},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.style.width = '100%';
svg.style.height = 'auto';

const startX = 14;
const cellW = 36;
const gap = 4;
const cellY = 75;
const cellH = 66;

for (let i = 0; i < 9; i++) {
  const x = startX + i * (cellW + gap);
  const g = document.createElementNS(svgNS, 'g');

  const rect = document.createElementNS(svgNS, 'rect');
  rect.setAttribute('x', String(x));
  rect.setAttribute('y', String(cellY));
  rect.setAttribute('width', String(cellW));
  rect.setAttribute('height', String(cellH));
  rect.setAttribute('rx', '6');
  rect.setAttribute('fill', '#f8fafc');
  rect.setAttribute('stroke', '#94a3b8');
  rect.setAttribute('stroke-width', '2');
  g.appendChild(rect);

  const cx = x + cellW / 2;
  const cy = cellY + cellH / 2;
  const shapeType = i % 3;

  if (shapeType === 0) {
    const c = document.createElementNS(svgNS, 'circle');
    c.setAttribute('cx', String(cx));
    c.setAttribute('cy', String(cy));
    c.setAttribute('r', '10');
    c.setAttribute('fill', '#2563eb');
    g.appendChild(c);
  } else if (shapeType === 1) {
    const sq = document.createElementNS(svgNS, 'rect');
    sq.setAttribute('x', String(cx - 9));
    sq.setAttribute('y', String(cy - 9));
    sq.setAttribute('width', '18');
    sq.setAttribute('height', '18');
    sq.setAttribute('rx', '2');
    sq.setAttribute('fill', '#1e293b');
    g.appendChild(sq);
  } else {
    const tri = document.createElementNS(svgNS, 'polygon');
    tri.setAttribute('points', cx + ',' + (cy - 10) + ' ' + (cx + 10) + ',' + (cy + 9) + ' ' + (cx - 10) + ',' + (cy + 9));
    tri.setAttribute('fill', '#8b5cf6');
    g.appendChild(tri);
  }

  const num = document.createElementNS(svgNS, 'text');
  num.setAttribute('x', String(cx));
  num.setAttribute('y', String(cellY + cellH + 24));
  num.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  num.setAttribute('font-size', '18');
  num.setAttribute('font-weight', '700');
  num.setAttribute('fill', '#64748b');
  num.setAttribute('text-anchor', 'middle');
  num.setAttribute('dominant-baseline', 'central');
  num.textContent = String(i + 1);
  g.appendChild(num);

  svg.appendChild(g);
}

containerEl.appendChild(svg);

const inputWrap = document.createElement('div');
inputWrap.style.display = 'flex';
inputWrap.style.flexDirection = 'column';
inputWrap.style.alignItems = 'center';
inputWrap.style.gap = '10px';
inputWrap.style.marginTop = '8px';

const label = document.createElement('label');
label.textContent = 'Quantidade de símbolos no bloco que se repete:';
label.style.fontWeight = '600';
label.style.fontSize = '15px';
label.style.color = '#334155';
inputWrap.appendChild(label);

const input = document.createElement('input');
input.type = 'number';
input.inputMode = 'numeric';
input.placeholder = '?';
input.value = state.user_input || '';
input.style.width = '110px';
input.style.height = '52px';
input.style.fontSize = '24px';
input.style.fontWeight = '700';
input.style.textAlign = 'center';
input.style.borderRadius = '10px';
input.style.border = '2px solid #94a3b8';
input.style.backgroundColor = '#ffffff';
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
  const val = e.target.value;
  state.user_input = val;
  onInteract(Object.assign({}, state, { user_input: val }));
});

inputWrap.appendChild(input);
containerEl.appendChild(inputWrap);
},
      validate: function(state) {
const val = state && state.user_input ? String(state.user_input).trim() : '';
if (!val) {
  return {
    isCorrect: false,
    title: 'Digite um valor',
    message: 'Preencha o campo numérico com a quantidade de símbolos do bloco que se repete.'
  };
}
if (val === '3') {
  return {
    isCorrect: true,
    title: 'Você encontrou a célula máter',
    message: 'O conjunto formado por Círculo, Quadrado e Triângulo tem exatamente 3 elementos. Depois do terceiro, a história inteira recomeça do mesmo jeito. Esse grupo mínimo é o que chamamos de ciclo fundamental.'
  };
}
if (val === '9') {
  return {
    isCorrect: false,
    title: 'Conte o bloco inicial',
    message: 'O número 9 representa o total de figuras visíveis na fita. Mas qual é a menor porção que, ao ser copiada e colada várias vezes, monta a fita inteira?'
  };
}
if (val === '1') {
  return {
    isCorrect: false,
    title: 'Observe a variedade interna',
    message: 'Se o bloco básico tivesse apenas 1 símbolo, a fita inteira conteria somente círculos. Quantas figuras diferentes aparecem antes da primeira começar a se repetir?'
  };
}
return {
  isCorrect: false,
  title: 'Acompanhe até o recomeço',
  message: 'Comece no primeiro símbolo e caminhe para a direita. Quantas formas você encontra antes de ver o primeiro símbolo reaparecer?'
};
}
    }
  ]
};
