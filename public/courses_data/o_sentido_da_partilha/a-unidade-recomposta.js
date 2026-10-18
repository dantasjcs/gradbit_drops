/**
 * Módulo de Lição Interativa: A Unidade Recomposta
 * Curso: o-sentido-da-partilha
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "o-sentido-da-partilha",
  lessonId: "a-unidade-recomposta",
  title: "A Unidade Recomposta",
  description: "Descubra o que acontece ao reunir todas as fatias de uma partilha justa e compreenda como as partes reconstroem exatamente um inteiro completo.",
  steps: [
    {
      stepId: "step-1-reunindo-os-quartos",
      stepType: "svg_interactive",
      title: "Juntando os pedaços",
      pedagogicalIntent: "Compreender intuitivamente que ao reunir todos os pedaços previamente divididos o espaço vazio desaparece e o objeto inicial reaparece integralmente sem sobras nem faltas.",
      hook: "Uma torta acabou de ser fatiada em 4 partes rigorosamente iguais, mas alguns pedaços foram afastados da assadeira.",
      instruction: "Toque nas fatias que estão fora da assadeira para trazê-las de volta até cobrir toda a forma.",
      fillBlankTarget: "",
      initialState: {"slicesInPan": [true, false, false, false], "totalSlicesInPan": 1},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const stateObj = Object.assign({ slicesInPan: [true, false, false, false], totalSlicesInPan: 1 }, state);

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto';
svg.style.touchAction = 'manipulation';

const style = document.createElementNS(svgNS, 'style');
style.textContent = `
  .interactive-piece { cursor: pointer; transition: filter 0.18s ease, opacity 0.2s ease; }
  .interactive-piece:hover { filter: brightness(1.04); }
`;
svg.appendChild(style);

function renderScene() {
  while (svg.childNodes.length > 1) {
    svg.removeChild(svg.lastChild);
  }

  const panCx = 115;
  const panCy = 135;
  const r = 78;

  // Sombra da assadeira
  const panShadow = document.createElementNS(svgNS, 'circle');
  panShadow.setAttribute('cx', panCx);
  panShadow.setAttribute('cy', panCy + 6);
  panShadow.setAttribute('r', r + 10);
  panShadow.setAttribute('fill', '#0f172a');
  panShadow.setAttribute('opacity', '0.15');
  svg.appendChild(panShadow);

  // Borda externa da assadeira
  const panRim = document.createElementNS(svgNS, 'circle');
  panRim.setAttribute('cx', panCx);
  panRim.setAttribute('cy', panCy);
  panRim.setAttribute('r', r + 8);
  panRim.setAttribute('fill', '#334155');
  svg.appendChild(panRim);

  // Fundo interno da assadeira
  const panInner = document.createElementNS(svgNS, 'circle');
  panInner.setAttribute('cx', panCx);
  panInner.setAttribute('cy', panCy);
  panInner.setAttribute('r', r);
  panInner.setAttribute('fill', '#f8fafc');
  svg.appendChild(panInner);

  // Linhas tracejadas dos 4 quadrantes na assadeira
  const lineH = document.createElementNS(svgNS, 'line');
  lineH.setAttribute('x1', panCx - r);
  lineH.setAttribute('y1', panCy);
  lineH.setAttribute('x2', panCx + r);
  lineH.setAttribute('y2', panCy);
  lineH.setAttribute('stroke', '#cbd5e1');
  lineH.setAttribute('stroke-width', '2');
  lineH.setAttribute('stroke-dasharray', '4,4');
  svg.appendChild(lineH);

  const lineV = document.createElementNS(svgNS, 'line');
  lineV.setAttribute('x1', panCx);
  lineV.setAttribute('y1', panCy - r);
  lineV.setAttribute('x2', panCx);
  lineV.setAttribute('y2', panCy + r);
  lineV.setAttribute('stroke', '#cbd5e1');
  lineV.setAttribute('stroke-width', '2');
  lineV.setAttribute('stroke-dasharray', '4,4');
  svg.appendChild(lineV);

  // Definicoes de quadrantes na assadeira:
  // 0: superior esquerdo (180 a 270 graus)
  // 1: superior direito (270 a 360 graus)
  // 2: inferior direito (0 a 90 graus)
  // 3: inferior esquerdo (90 a 180 graus)
  const quadrantPaths = [
    `M ${panCx} ${panCy} L ${panCx - r} ${panCy} A ${r} ${r} 0 0 1 ${panCx} ${panCy - r} Z`,
    `M ${panCx} ${panCy} L ${panCx} ${panCy - r} A ${r} ${r} 0 0 1 ${panCx + r} ${panCy} Z`,
    `M ${panCx} ${panCy} L ${panCx + r} ${panCy} A ${r} ${r} 0 0 1 ${panCx} ${panCy + r} Z`,
    `M ${panCx} ${panCy} L ${panCx} ${panCy + r} A ${r} ${r} 0 0 1 ${panCx - r} ${panCy} Z`
  ];

  stateObj.slicesInPan.forEach((inPan, idx) => {
    if (inPan) {
      const g = document.createElementNS(svgNS, 'g');
      if (idx !== 0) {
        g.setAttribute('class', 'interactive-piece');
        g.addEventListener('click', () => {
          helpers.playSound('release');
          stateObj.slicesInPan[idx] = false;
          stateObj.totalSlicesInPan = stateObj.slicesInPan.filter(Boolean).length;
          onInteract(Object.assign({}, stateObj));
          renderScene();
        });
      }
      const slice = document.createElementNS(svgNS, 'path');
      slice.setAttribute('d', quadrantPaths[idx]);
      slice.setAttribute('fill', '#f59e0b');
      slice.setAttribute('stroke', '#ffffff');
      slice.setAttribute('stroke-width', '2.5');
      g.appendChild(slice);
      svg.appendChild(g);
    }
  });

  // Contador acima da assadeira
  const counterBadge = document.createElementNS(svgNS, 'rect');
  counterBadge.setAttribute('x', panCx - 36);
  counterBadge.setAttribute('y', 12);
  counterBadge.setAttribute('width', '72');
  counterBadge.setAttribute('height', '30');
  counterBadge.setAttribute('rx', '8');
  counterBadge.setAttribute('fill', '#eff6ff');
  counterBadge.setAttribute('stroke', '#bfdbfe');
  counterBadge.setAttribute('stroke-width', '1.5');
  svg.appendChild(counterBadge);

  const counterText = document.createElementNS(svgNS, 'text');
  counterText.setAttribute('x', panCx);
  counterText.setAttribute('y', 27);
  counterText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  counterText.setAttribute('font-size', '18');
  counterText.setAttribute('font-weight', '700');
  counterText.setAttribute('fill', '#2563eb');
  counterText.setAttribute('text-anchor', 'middle');
  counterText.setAttribute('dominant-baseline', 'central');
  counterText.textContent = stateObj.totalSlicesInPan + '/4';
  svg.appendChild(counterText);

  // Bancada lateral para as 3 fatias soltas
  const boardBg = document.createElementNS(svgNS, 'rect');
  boardBg.setAttribute('x', '225');
  boardBg.setAttribute('y', '22');
  boardBg.setAttribute('width', '142');
  boardBg.setAttribute('height', '220');
  boardBg.setAttribute('rx', '16');
  boardBg.setAttribute('fill', '#f8fafc');
  boardBg.setAttribute('stroke', '#cbd5e1');
  boardBg.setAttribute('stroke-width', '2');
  boardBg.setAttribute('stroke-dasharray', '5,5');
  svg.appendChild(boardBg);

  // Posicoes na bancada para as fatias 1, 2 e 3
  const loosePositions = [
    { idx: 1, x: 255, y: 80, path: (cx, cy, sr) => `M ${cx} ${cy} L ${cx} ${cy - sr} A ${sr} ${sr} 0 0 1 ${cx + sr} ${cy} Z`, hitX: 280, hitY: 55 },
    { idx: 2, x: 255, y: 105, path: (cx, cy, sr) => `M ${cx} ${cy} L ${cx + sr} ${cy} A ${sr} ${sr} 0 0 1 ${cx} ${cy + sr} Z`, hitX: 280, hitY: 130 },
    { idx: 3, x: 315, y: 170, path: (cx, cy, sr) => `M ${cx} ${cy} L ${cx} ${cy + sr} A ${sr} ${sr} 0 0 1 ${cx - sr} ${cy} Z`, hitX: 290, hitY: 195 }
  ];

  const sr = 54;
  loosePositions.forEach(pos => {
    const isPlaced = stateObj.slicesInPan[pos.idx];
    const g = document.createElementNS(svgNS, 'g');
    if (!isPlaced) {
      g.setAttribute('class', 'interactive-piece');
      // Sombra sutil da fatia solta
      const sh = document.createElementNS(svgNS, 'path');
      sh.setAttribute('d', pos.path(pos.x, pos.y + 4, sr));
      sh.setAttribute('fill', '#0f172a');
      sh.setAttribute('opacity', '0.12');
      g.appendChild(sh);

      const slice = document.createElementNS(svgNS, 'path');
      slice.setAttribute('d', pos.path(pos.x, pos.y, sr));
      slice.setAttribute('fill', '#f59e0b');
      slice.setAttribute('stroke', '#ffffff');
      slice.setAttribute('stroke-width', '2');
      g.appendChild(slice);

      // Circulo transparente para garantir area de toque >= 56px
      const hit = document.createElementNS(svgNS, 'circle');
      hit.setAttribute('cx', pos.hitX);
      hit.setAttribute('cy', pos.hitY);
      hit.setAttribute('r', '32');
      hit.setAttribute('fill', 'transparent');
      g.appendChild(hit);

      g.addEventListener('click', () => {
        helpers.playSound('snap');
        stateObj.slicesInPan[pos.idx] = true;
        stateObj.totalSlicesInPan = stateObj.slicesInPan.filter(Boolean).length;
        onInteract(Object.assign({}, stateObj));
        renderScene();
      });
    } else {
      // Silhueta pontilhada de onde a fatia saiu
      const ghost = document.createElementNS(svgNS, 'path');
      ghost.setAttribute('d', pos.path(pos.x, pos.y, sr));
      ghost.setAttribute('fill', 'none');
      ghost.setAttribute('stroke', '#cbd5e1');
      ghost.setAttribute('stroke-width', '1.5');
      ghost.setAttribute('stroke-dasharray', '3,3');
      g.appendChild(ghost);
    }
    svg.appendChild(g);
  });
}

renderScene();
containerEl.appendChild(svg);
},
      validate: function(state) {
const total = state && typeof state.totalSlicesInPan === 'number' ? state.totalSlicesInPan : 1;
if (total === 4) {
  return {
    isCorrect: true,
    title: 'A assadeira está completa',
    message: 'Ao reunir os 4 quartos na mesma forma, todo o espaço vazio foi preenchido. As partes somadas voltaram a ser a mesma torta inteira do início.'
  };
}
if (total > 1 && total < 4) {
  return {
    isCorrect: false,
    title: 'Ainda restam lacunas',
    message: 'Observe as áreas vazias na assadeira. O que ainda falta para que a forma volte a conter a unidade completa?'
  };
}
return {
  isCorrect: false,
  title: 'Observe a superfície',
  message: 'Continue encaixando as fatias até que nenhuma área da assadeira fique desocupada.'
};
}
    },
    {
      stepId: "step-2-o-contador-de-partes",
      stepType: "fill_in_the_blank",
      title: "Contando para completar",
      pedagogicalIntent: "Relacionar a quantidade numérica de partes necessárias para preencher o inteiro com o valor do denominador.",
      hook: "Agora a nossa torta foi cortada em 6 fatias iguais. Cada fatia individual representa um sexto da torta.",
      instruction: "Digite quantas dessas fatias são necessárias para recompor a torta inteira sem deixar nenhuma fatia de fora.",
      fillBlankTarget: "6",
      initialState: {"input_value": "", "error_count": 0},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 230');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 12px auto';

const cx = 190;
const cy = 115;
const rPan = 54;

// Sombra da assadeira central
const panShadow = document.createElementNS(svgNS, 'circle');
panShadow.setAttribute('cx', cx);
panShadow.setAttribute('cy', cy + 5);
panShadow.setAttribute('r', rPan + 7);
panShadow.setAttribute('fill', '#0f172a');
panShadow.setAttribute('opacity', '0.14');
svg.appendChild(panShadow);

// Borda da assadeira
const panRim = document.createElementNS(svgNS, 'circle');
panRim.setAttribute('cx', cx);
panRim.setAttribute('cy', cy);
panRim.setAttribute('r', rPan + 6);
panRim.setAttribute('fill', '#334155');
svg.appendChild(panRim);

// Fundo vazio da assadeira
const panInner = document.createElementNS(svgNS, 'circle');
panInner.setAttribute('cx', cx);
panInner.setAttribute('cy', cy);
panInner.setAttribute('r', rPan);
panInner.setAttribute('fill', '#f8fafc');
svg.appendChild(panInner);

// 6 divisoes radiais na assadeira e 6 fatias ao redor
const rSlice = 46;
const offsetDist = 26;

for (let i = 0; i < 6; i++) {
  const degStart = i * 60;
  const degEnd = (i + 1) * 60;
  const radStart = (degStart * Math.PI) / 180;
  const radEnd = (degEnd * Math.PI) / 180;
  const radMid = ((degStart + 30) * Math.PI) / 180;

  // Linha divisoria na assadeira
  const line = document.createElementNS(svgNS, 'line');
  line.setAttribute('x1', cx);
  line.setAttribute('y1', cy);
  line.setAttribute('x2', cx + rPan * Math.cos(radStart));
  line.setAttribute('y2', cy + rPan * Math.sin(radStart));
  line.setAttribute('stroke', '#cbd5e1');
  line.setAttribute('stroke-width', '2');
  line.setAttribute('stroke-dasharray', '4,4');
  svg.appendChild(line);

  // Fatia deslocada radialmente para fora
  const sx = cx + offsetDist * Math.cos(radMid);
  const sy = cy + offsetDist * Math.sin(radMid);
  const x1 = sx + rSlice * Math.cos(radStart);
  const y1 = sy + rSlice * Math.sin(radStart);
  const x2 = sx + rSlice * Math.cos(radEnd);
  const y2 = sy + rSlice * Math.sin(radEnd);

  const sliceShadow = document.createElementNS(svgNS, 'path');
  sliceShadow.setAttribute('d', `M ${sx} ${sy + 3} L ${x1} ${y1 + 3} A ${rSlice} ${rSlice} 0 0 1 ${x2} ${y2 + 3} Z`);
  sliceShadow.setAttribute('fill', '#0f172a');
  sliceShadow.setAttribute('opacity', '0.12');
  svg.appendChild(sliceShadow);

  const slicePath = document.createElementNS(svgNS, 'path');
  slicePath.setAttribute('d', `M ${sx} ${sy} L ${x1} ${y1} A ${rSlice} ${rSlice} 0 0 1 ${x2} ${y2} Z`);
  slicePath.setAttribute('fill', '#f59e0b');
  slicePath.setAttribute('stroke', '#ffffff');
  slicePath.setAttribute('stroke-width', '2');
  svg.appendChild(slicePath);

  // Rotulo 1/6 sobre ou proximo a cada fatia
  const tx = cx + (offsetDist + rSlice * 0.62) * Math.cos(radMid);
  const ty = cy + (offsetDist + rSlice * 0.62) * Math.sin(radMid);
  const lbl = document.createElementNS(svgNS, 'text');
  lbl.setAttribute('x', tx);
  lbl.setAttribute('y', ty);
  lbl.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  lbl.setAttribute('font-size', '13');
  lbl.setAttribute('font-weight', '700');
  lbl.setAttribute('fill', '#0f172a');
  lbl.setAttribute('text-anchor', 'middle');
  lbl.setAttribute('dominant-baseline', 'central');
  lbl.textContent = '1/6';
  svg.appendChild(lbl);
}

containerEl.appendChild(svg);

// Caixa de digitacao limpa sem botoes redundantes
const inputBox = document.createElement('div');
inputBox.className = 'statement-quote';
inputBox.style.display = 'flex';
inputBox.style.alignItems = 'center';
inputBox.style.justifyContent = 'center';
inputBox.style.gap = '12px';
inputBox.style.flexWrap = 'wrap';
inputBox.style.padding = '16px';

const labelPre = document.createElement('span');
labelPre.style.fontWeight = '600';
labelPre.style.fontSize = '17px';
labelPre.style.color = '#0f172a';
labelPre.textContent = 'Quantidade necessária:';

const input = document.createElement('input');
input.type = 'text';
input.inputMode = 'numeric';
input.autocomplete = 'off';
input.value = state.input_value || '';
input.style.width = '92px';
input.style.height = '48px';
input.style.border = '2px solid #cbd5e1';
input.style.borderRadius = '10px';
input.style.fontSize = '20px';
input.style.fontWeight = '700';
input.style.textAlign = 'center';
input.style.color = '#0f172a';
input.style.backgroundColor = '#ffffff';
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

const labelPost = document.createElement('span');
labelPost.style.fontWeight = '600';
labelPost.style.fontSize = '17px';
labelPost.style.color = '#0f172a';
labelPost.textContent = 'fatias de 1/6';

inputBox.appendChild(labelPre);
inputBox.appendChild(input);
inputBox.appendChild(labelPost);
containerEl.appendChild(inputBox);
},
      validate: function(state) {
const rawVal = (state && (state.input_value || state.input) || '').trim().toLowerCase();
const normalizedVal = rawVal.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

if (!normalizedVal) {
  return {
    isCorrect: false,
    title: 'Digite um valor',
    message: 'Informe no campo acima quantas fatias de um sexto são necessárias para preencher toda a forma.'
  };
}

if (normalizedVal === '6' || normalizedVal === 'seis') {
  return {
    isCorrect: true,
    title: 'Contagem exata',
    message: 'Se o denominador indica que o todo foi repartido em 6 partes iguais, precisamos reunir exatamente essas 6 partes para termos a unidade de volta.'
  };
}

state.error_count = (state.error_count || 0) + 1;

if (state.error_count >= 3) {
  return {
    isCorrect: false,
    advance: true,
    title: 'Resposta Correta',
    message: 'A resposta correta é: 6. Como a torta foi dividida em 6 fatias iguais de um sexto cada, precisamos reunir todas as 6 fatias para recompor a torta inteira.'
  };
}

if (normalizedVal === '1' || normalizedVal === 'um' || normalizedVal === 'uma') {
  return {
    isCorrect: false,
    title: 'Pense nas fatias individuais',
    message: 'O resultado final é de fato 1 torta, mas quantas fatias menores de um sexto precisamos contar e juntar para alcançar esse inteiro?'
  };
}

const numVal = parseInt(normalizedVal, 10);
if (!isNaN(numVal) && numVal > 1 && numVal < 6) {
  return {
    isCorrect: false,
    title: 'Ficaria faltando um pedaço',
    message: 'Se juntarmos apenas ' + numVal + ' fatias de uma torta que foi dividida em 6, a assadeira ficará totalmente cheia ou restará uma lacuna?'
  };
}

return {
  isCorrect: false,
  title: 'Analise a partilha',
  message: 'Lembre-se de que a torta foi repartida em 6 porções equivalentes. Quantas dessas porções você precisa pegar para ter tudo de volta?'
};
}
    },
    {
      stepId: "step-3-o-padrao-invariante",
      stepType: "drag_match",
      title: "O mesmo inteiro em cortes diferentes",
      pedagogicalIntent: "Perceber indutivamente que qualquer fração cujo numerador é igual ao denominador representa rigorosamente a mesma quantidade total: uma unidade completa.",
      hook: "Não importa se cortamos a torta em 3, 5 ou 8 pedaços: pegar todos os pedaços sempre produz o mesmo resultado.",
      instruction: "Arraste cada representação fracionária até a quantidade correspondente de inteiros que ela forma ao reunir todas as suas partes.",
      fillBlankTarget: "",
      initialState: {"matches": {}, "poolItems": ["3/3", "5/5", "8/8"], "selectedItem": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const stateObj = Object.assign({ matches: {}, poolItems: ['3/3', '5/5', '8/8'], selectedItem: null }, state);
stateObj.matches = Object.assign({}, stateObj.matches);

// SVG superior com as 3 tortas em cortes diferentes (3/3, 5/5, 8/8)
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 120');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 12px auto';

const pies = [
  { cx: 70, cy: 52, cuts: 3, label: '3/3' },
  { cx: 190, cy: 52, cuts: 5, label: '5/5' },
  { cx: 310, cy: 52, cuts: 8, label: '8/8' }
];

pies.forEach(pie => {
  const r = 36;
  const sh = document.createElementNS(svgNS, 'circle');
  sh.setAttribute('cx', pie.cx);
  sh.setAttribute('cy', pie.cy + 4);
  sh.setAttribute('r', r + 4);
  sh.setAttribute('fill', '#0f172a');
  sh.setAttribute('opacity', '0.14');
  svg.appendChild(sh);

  const rim = document.createElementNS(svgNS, 'circle');
  rim.setAttribute('cx', pie.cx);
  rim.setAttribute('cy', pie.cy);
  rim.setAttribute('r', r + 4);
  rim.setAttribute('fill', '#334155');
  svg.appendChild(rim);

  const fillCircle = document.createElementNS(svgNS, 'circle');
  fillCircle.setAttribute('cx', pie.cx);
  fillCircle.setAttribute('cy', pie.cy);
  fillCircle.setAttribute('r', r);
  fillCircle.setAttribute('fill', '#f59e0b');
  svg.appendChild(fillCircle);

  for (let i = 0; i < pie.cuts; i++) {
    const rad = ((i * (360 / pie.cuts) - 90) * Math.PI) / 180;
    const cutLine = document.createElementNS(svgNS, 'line');
    cutLine.setAttribute('x1', pie.cx);
    cutLine.setAttribute('y1', pie.cy);
    cutLine.setAttribute('x2', pie.cx + r * Math.cos(rad));
    cutLine.setAttribute('y2', pie.cy + r * Math.sin(rad));
    cutLine.setAttribute('stroke', '#ffffff');
    cutLine.setAttribute('stroke-width', '2');
    svg.appendChild(cutLine);
  }

  const txt = document.createElementNS(svgNS, 'text');
  txt.setAttribute('x', pie.cx);
  txt.setAttribute('y', 105);
  txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  txt.setAttribute('font-size', '18');
  txt.setAttribute('font-weight', '700');
  txt.setAttribute('fill', '#1e293b');
  txt.setAttribute('text-anchor', 'middle');
  txt.setAttribute('dominant-baseline', 'central');
  txt.textContent = pie.label;
  svg.appendChild(txt);
});

containerEl.appendChild(svg);

// Board de pareamento tatil Dual-Mode
const board = document.createElement('div');
board.className = 'match-board';

const targets = [
  { id: 'inteiro-1', label: '1 inteiro completo (em 3 terços)', expected: '3/3' },
  { id: 'inteiro-2', label: '1 inteiro completo (em 5 quintos)', expected: '5/5' },
  { id: 'inteiro-3', label: '1 inteiro completo (em 8 oitavos)', expected: '8/8' }
];

function getUsedItems() {
  return Object.values(stateObj.matches).filter(Boolean);
}

function syncNormalizedMatches(rawMatches) {
  // Preserva tantos os mapeamentos por slot quanto o formato esperado na especificacao
  const nextMatches = Object.assign({}, rawMatches);
  delete nextMatches['3/3'];
  delete nextMatches['5/5'];
  delete nextMatches['8/8'];

  // Atribui as chaves '3/3', '5/5' e '8/8' aos slots correspondentes
  targets.forEach(t => {
    const cardId = nextMatches[t.id];
    if (cardId === '3/3') nextMatches['3/3'] = 'inteiro-1';
    if (cardId === '5/5') nextMatches['5/5'] = 'inteiro-2';
    if (cardId === '8/8') nextMatches['8/8'] = 'inteiro-3';
  });
  return nextMatches;
}

function renderBoard() {
  board.innerHTML = '';
  const used = getUsedItems();
  const available = ['3/3', '5/5', '8/8'].filter(item => !used.includes(item));

  const pool = document.createElement('div');
  pool.className = 'match-pool';

  available.forEach(itemId => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'match-card' + (stateObj.selectedItem === itemId ? ' selected' : '');
    card.textContent = itemId;
    card.style.touchAction = 'none';

    card.addEventListener('click', () => {
      if (stateObj.selectedItem === itemId) {
        stateObj.selectedItem = null;
        helpers.playSound('release');
      } else {
        stateObj.selectedItem = itemId;
        helpers.playSound('grab');
      }
      onInteract(Object.assign({}, stateObj));
      renderBoard();
    });

    pool.appendChild(card);
  });

  board.appendChild(pool);

  const slotsGrid = document.createElement('div');
  slotsGrid.className = 'match-slots-grid';

  targets.forEach(target => {
    const row = document.createElement('div');
    row.className = 'match-pair-row';

    const labelEl = document.createElement('div');
    labelEl.className = 'match-target-label';
    labelEl.textContent = target.label;

    const slotEl = document.createElement('div');
    slotEl.className = 'match-slot';
    slotEl.setAttribute('data-slot-id', target.id);

    const matchedCard = stateObj.matches[target.id];
    if (matchedCard) {
      const placedBtn = document.createElement('button');
      placedBtn.type = 'button';
      placedBtn.className = 'match-card';
      placedBtn.textContent = matchedCard;
      placedBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        helpers.playSound('release');
        delete stateObj.matches[target.id];
        stateObj.matches = syncNormalizedMatches(stateObj.matches);
        onInteract(Object.assign({}, stateObj));
        renderBoard();
      });
      slotEl.appendChild(placedBtn);
    } else {
      slotEl.textContent = stateObj.selectedItem ? 'Toque para encaixar' : 'Espaço vazio';
    }

    slotEl.addEventListener('click', () => {
      if (stateObj.selectedItem) {
        helpers.playSound('snap');
        stateObj.matches[target.id] = stateObj.selectedItem;
        stateObj.selectedItem = null;
        stateObj.matches = syncNormalizedMatches(stateObj.matches);
        onInteract(Object.assign({}, stateObj));
        renderBoard();
      }
    });

    row.appendChild(labelEl);
    row.appendChild(slotEl);
    slotsGrid.appendChild(row);
  });

  board.appendChild(slotsGrid);
}

renderBoard();
containerEl.appendChild(board);
},
      validate: function(state) {
const m = (state && state.matches) || {};
const slot1 = m['inteiro-1'];
const slot2 = m['inteiro-2'];
const slot3 = m['inteiro-3'];

const filledCount = [slot1, slot2, slot3].filter(Boolean).length;
if (filledCount < 3) {
  const has88 = [slot1, slot2, slot3].includes('8/8');
  if (filledCount > 0 && !has88) {
    return {
      isCorrect: false,
      title: 'Reflita sobre o tamanho dos pedaços',
      message: 'Em 8 fatias, cada fatia individual é menor, mas ao recolher todas as 8 fatias juntas, quanta torta você obtém no total?'
    };
  }
  return {
    isCorrect: false,
    title: 'Verifique as correspondências',
    message: 'Considere o que acontece quando o numerador indica que pegamos todas as partes apontadas pelo denominador.'
  };
}

if (slot1 === '3/3' && slot2 === '5/5' && slot3 === '8/8') {
  return {
    isCorrect: true,
    title: 'Padrão reconhecido com clareza',
    message: 'Três terços, cinco quintos ou oito oitavos preenchem exatamente a mesma assadeira. Ter todas as partes cortadas é ter a unidade por inteiro.'
  };
}

return {
  isCorrect: false,
  title: 'Observe a divisão de cada inteiro',
  message: 'Todas essas frações formam 1 inteiro completo, mas observe em quantas partes cada recipiente foi dividido para associar cada cartão ao seu respectivo par.'
};
}
    },
    {
      stepId: "step-4-formalizacao-da-unidade",
      stepType: "conceptual_screen",
      title: "A equivalência ao número 1",
      pedagogicalIntent: "Sintetizar o princípio fundamental de equivalência: quando o numerador se iguala ao denominador, a fração é equivalente ao número 1.",
      hook: "Quando a quantidade de partes escolhidas atinge o total de partes em que o objeto foi dividido, a fração se transforma novamente no número 1.",
      instruction: "Observe a ilustração e compreenda a relação fundamental antes de prosseguir.",
      fillBlankTarget: "",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 14px auto';

svg.innerHTML = `
  <!-- Sombra de base da balanca -->
  <rect x="125" y="232" width="130" height="16" rx="8" fill="#0f172a" opacity="0.18" />
  <!-- Base solida em ardosia -->
  <rect x="130" y="222" width="120" height="18" rx="9" fill="#0f172a" />
  <rect x="152" y="212" width="76" height="12" rx="6" fill="#1e293b" />

  <!-- Coluna central em aco escovado -->
  <rect x="184" y="92" width="12" height="122" rx="4" fill="#64748b" />
  <rect x="188" y="92" width="4" height="122" fill="#94a3b8" />

  <!-- Travessao horizontal equilibrado -->
  <rect x="62" y="96" width="256" height="10" rx="5" fill="#334155" />
  <circle cx="190" cy="101" r="11" fill="#1e293b" stroke="#f8fafc" stroke-width="2.5" />

  <!-- Hastes de sustentacao dos pratos -->
  <rect x="86" y="101" width="4" height="42" fill="#64748b" />
  <rect x="290" y="101" width="4" height="42" fill="#64748b" />

  <!-- Prato esquerdo (ceramica branca com sombra) -->
  <rect x="36" y="142" width="104" height="12" rx="6" fill="#94a3b8" />
  <rect x="36" y="138" width="104" height="10" rx="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />

  <!-- Prato direito (ceramica branca com sombra) -->
  <rect x="240" y="142" width="104" height="12" rx="6" fill="#94a3b8" />
  <rect x="240" y="138" width="104" height="10" rx="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />

  <!-- Torta inteira no prato esquerdo -->
  <circle cx="88" cy="84" r="42" fill="#0f172a" opacity="0.12" />
  <circle cx="88" cy="80" r="42" fill="#f59e0b" stroke="#ffffff" stroke-width="2.5" />
  <circle cx="88" cy="80" r="32" fill="none" stroke="#fbbf24" stroke-width="2" />

  <!-- 4 fatias de 1/4 no prato direito (levemente separadas) -->
  <g transform="translate(292, 80)">
    <path d="M -2 -2 L -42 -2 A 40 40 0 0 1 -2 -42 Z" fill="#f59e0b" stroke="#ffffff" stroke-width="2" />
    <path d="M 2 -2 L 2 -42 A 40 40 0 0 1 42 -2 Z" fill="#f59e0b" stroke="#ffffff" stroke-width="2" />
    <path d="M 2 2 L 42 2 A 40 40 0 0 1 2 42 Z" fill="#f59e0b" stroke="#ffffff" stroke-width="2" />
    <path d="M -2 2 L -2 42 A 40 40 0 0 1 -42 2 Z" fill="#f59e0b" stroke="#ffffff" stroke-width="2" />
  </g>

  <!-- Simbolo de igualdade ao centro -->
  <rect x="172" y="52" width="36" height="36" rx="10" fill="#eff6ff" stroke="#bfdbfe" stroke-width="2" />
  <rect x="180" y="63" width="20" height="4" rx="2" fill="#2563eb" />
  <rect x="180" y="73" width="20" height="4" rx="2" fill="#2563eb" />

  <!-- Rotulos legiveis abaixo de cada prato -->
  <rect x="48" y="164" width="80" height="30" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
  <text x="88" y="179" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">1</text>

  <rect x="252" y="164" width="80" height="30" rx="8" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.5" />
  <text x="292" y="179" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">4/4</text>
`;

containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.textContent = 'Sempre que o numerador é igual ao denominador, reunimos a totalidade das partes cortadas — o que equivale exatamente a 1 inteiro completo.';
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
      stepId: "step-5-desconstruindo-o-mito-do-tamanho",
      stepType: "multiple_choice",
      title: "Comparando porções totais",
      pedagogicalIntent: "Desconstruir a concepção erronea comum de que uma fração com números maiores como 10/10 representa mais comida ou maior quantidade do que 2/2.",
      hook: "Duas pessoas compraram tortas exatamente do mesmo tamanho. A primeira cortou a sua em 2 partes e comeu 2/2. A segunda cortou a sua em 10 partes e comeu 10/10.",
      instruction: "Com base no que aprendemos sobre a recomposição da unidade, quem consumiu a maior quantidade total de torta?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 210');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 12px auto';

const r = 52;
const leftCx = 105;
const rightCx = 275;
const cy = 74;

// Torta esquerda (2/2)
const sh1 = document.createElementNS(svgNS, 'circle');
sh1.setAttribute('cx', leftCx);
sh1.setAttribute('cy', cy + 5);
sh1.setAttribute('r', r + 5);
sh1.setAttribute('fill', '#0f172a');
sh1.setAttribute('opacity', '0.14');
svg.appendChild(sh1);

const rim1 = document.createElementNS(svgNS, 'circle');
rim1.setAttribute('cx', leftCx);
rim1.setAttribute('cy', cy);
rim1.setAttribute('r', r + 5);
rim1.setAttribute('fill', '#334155');
svg.appendChild(rim1);

const c1 = document.createElementNS(svgNS, 'circle');
c1.setAttribute('cx', leftCx);
c1.setAttribute('cy', cy);
c1.setAttribute('r', r);
c1.setAttribute('fill', '#f59e0b');
svg.appendChild(c1);

const cut1 = document.createElementNS(svgNS, 'line');
cut1.setAttribute('x1', leftCx);
cut1.setAttribute('y1', cy - r);
cut1.setAttribute('x2', leftCx);
cut1.setAttribute('y2', cy + r);
cut1.setAttribute('stroke', '#ffffff');
cut1.setAttribute('stroke-width', '2.5');
svg.appendChild(cut1);

// Regua de proporcao esquerda
const ruler1 = document.createElementNS(svgNS, 'line');
ruler1.setAttribute('x1', leftCx - r);
ruler1.setAttribute('y1', 144);
ruler1.setAttribute('x2', leftCx + r);
ruler1.setAttribute('y2', 144);
ruler1.setAttribute('stroke', '#94a3b8');
ruler1.setAttribute('stroke-width', '2');
svg.appendChild(ruler1);

const tick1L = document.createElementNS(svgNS, 'line');
tick1L.setAttribute('x1', leftCx - r);
tick1L.setAttribute('y1', 139);
tick1L.setAttribute('x2', leftCx - r);
tick1L.setAttribute('y2', 149);
tick1L.setAttribute('stroke', '#94a3b8');
tick1L.setAttribute('stroke-width', '2');
svg.appendChild(tick1L);

const tick1R = document.createElementNS(svgNS, 'line');
tick1R.setAttribute('x1', leftCx + r);
tick1R.setAttribute('y1', 139);
tick1R.setAttribute('x2', leftCx + r);
tick1R.setAttribute('y2', 149);
tick1R.setAttribute('stroke', '#94a3b8');
tick1R.setAttribute('stroke-width', '2');
svg.appendChild(tick1R);

const lbl1 = document.createElementNS(svgNS, 'text');
lbl1.setAttribute('x', leftCx);
lbl1.setAttribute('y', 175);
lbl1.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
lbl1.setAttribute('font-size', '22');
lbl1.setAttribute('font-weight', '700');
lbl1.setAttribute('fill', '#0f172a');
lbl1.setAttribute('text-anchor', 'middle');
lbl1.setAttribute('dominant-baseline', 'central');
lbl1.textContent = '2/2';
svg.appendChild(lbl1);

// Torta direita (10/10)
const sh2 = document.createElementNS(svgNS, 'circle');
sh2.setAttribute('cx', rightCx);
sh2.setAttribute('cy', cy + 5);
sh2.setAttribute('r', r + 5);
sh2.setAttribute('fill', '#0f172a');
sh2.setAttribute('opacity', '0.14');
svg.appendChild(sh2);

const rim2 = document.createElementNS(svgNS, 'circle');
rim2.setAttribute('cx', rightCx);
rim2.setAttribute('cy', cy);
rim2.setAttribute('r', r + 5);
rim2.setAttribute('fill', '#334155');
svg.appendChild(rim2);

const c2 = document.createElementNS(svgNS, 'circle');
c2.setAttribute('cx', rightCx);
c2.setAttribute('cy', cy);
c2.setAttribute('r', r);
c2.setAttribute('fill', '#f59e0b');
svg.appendChild(c2);

for (let i = 0; i < 10; i++) {
  const rad = ((i * 36 - 90) * Math.PI) / 180;
  const cut = document.createElementNS(svgNS, 'line');
  cut.setAttribute('x1', rightCx);
  cut.setAttribute('y1', cy);
  cut.setAttribute('x2', rightCx + r * Math.cos(rad));
  cut.setAttribute('y2', cy + r * Math.sin(rad));
  cut.setAttribute('stroke', '#ffffff');
  cut.setAttribute('stroke-width', '1.8');
  svg.appendChild(cut);
}

// Regua de proporcao direita
const ruler2 = document.createElementNS(svgNS, 'line');
ruler2.setAttribute('x1', rightCx - r);
ruler2.setAttribute('y1', 144);
ruler2.setAttribute('x2', rightCx + r);
ruler2.setAttribute('y2', 144);
ruler2.setAttribute('stroke', '#94a3b8');
ruler2.setAttribute('stroke-width', '2');
svg.appendChild(ruler2);

const tick2L = document.createElementNS(svgNS, 'line');
tick2L.setAttribute('x1', rightCx - r);
tick2L.setAttribute('y1', 139);
tick2L.setAttribute('x2', rightCx - r);
tick2L.setAttribute('y2', 149);
tick2L.setAttribute('stroke', '#94a3b8');
tick2L.setAttribute('stroke-width', '2');
svg.appendChild(tick2L);

const tick2R = document.createElementNS(svgNS, 'line');
tick2R.setAttribute('x1', rightCx + r);
tick2R.setAttribute('y1', 139);
tick2R.setAttribute('x2', rightCx + r);
tick2R.setAttribute('y2', 149);
tick2R.setAttribute('stroke', '#94a3b8');
tick2R.setAttribute('stroke-width', '2');
svg.appendChild(tick2R);

const lbl2 = document.createElementNS(svgNS, 'text');
lbl2.setAttribute('x', rightCx);
lbl2.setAttribute('y', 175);
lbl2.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
lbl2.setAttribute('font-size', '22');
lbl2.setAttribute('font-weight', '700');
lbl2.setAttribute('fill', '#0f172a');
lbl2.setAttribute('text-anchor', 'middle');
lbl2.setAttribute('dominant-baseline', 'central');
lbl2.textContent = '10/10';
svg.appendChild(lbl2);

containerEl.appendChild(svg);

const options = [
  {
    id: 'opt-1',
    text: 'A segunda pessoa, porque o número 10 é cinco vezes maior do que 2.'
  },
  {
    id: 'opt-2',
    text: 'Ambas consumiram exatamente a mesma quantidade, pois cada uma comeu 1 torta inteira.'
  },
  {
    id: 'opt-3',
    text: 'A primeira pessoa, porque cada pedaço cortado era visivelmente mais largo.'
  }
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
    title: 'Domínio conceitual perfeito',
    message: 'Embora a segunda pessoa tenha feito mais cortes, cada uma de suas fatias era proporcionalmente menor. Ao comer todas as fatias, ambas comeram exatamente a unidade inteira.'
  };
}

if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Atenção à quantidade total',
    message: 'Ter mais fatias significa que cada uma delas ficou menor. Se juntamos todas as fatias cortadas, alguma torta sobrou ou faltou em relação à torta original?'
  };
}

if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Considere o conjunto completo',
    message: 'A primeira pessoa tinha pedaços maiores, mas possuía apenas 2 deles. A segunda tinha pedaços menores, mas possuía 10. Juntando todas as partes de cada uma, o que acontece com a assadeira inteira?'
  };
}

return {
  isCorrect: false,
  title: 'Pense na recomposição',
  message: 'Lembre-se de que tanto 2/2 quanto 10/10 significam que todas as partes cortadas foram reunidas de volta.'
};
}
    }
  ]
};
