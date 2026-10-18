/**
 * Módulo de Lição Interativa: Fatiando a Fatia: Multiplicação
 * Curso: multiplicacao-e-divisao-de-fracoes
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "multiplicacao-e-divisao-de-fracoes",
  lessonId: "fatiando-a-fatia-o-modelo-de-area",
  title: "Fatiando a Fatia: Multiplicação",
  description: "Descubra o que acontece quando pegamos metade de um terço de uma barra de chocolate e compreenda por que multiplicar frações significa fatiar pedaços.",
  steps: [
    {
      stepId: "step-1-barra-em-tercos",
      stepType: "hotspot_click",
      title: "A primeira fatia",
      pedagogicalIntent: "Reconhecer visualmente a fração unitária 1/3 em uma barra contínua de chocolate antes de qualquer subdivisão posterior.",
      hook: "Imagine que você tem uma barra de chocolate inteira e quer dividi-la igualmente entre três amigos.",
      instruction: "Toque na primeira coluna para destacar exatamente um terço da barra.",
      fillBlankTarget: "",
      initialState: {"selectedHotspot": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto';

// Sombra base da barra
const shadow = document.createElementNS(svgNS, 'rect');
shadow.setAttribute('x', '40');
shadow.setAttribute('y', '48');
shadow.setAttribute('width', '300');
shadow.setAttribute('height', '160');
shadow.setAttribute('rx', '14');
shadow.setAttribute('fill', '#451a03');
svg.appendChild(shadow);

// Moldura da barra
const baseBar = document.createElementNS(svgNS, 'rect');
baseBar.setAttribute('x', '40');
baseBar.setAttribute('y', '40');
baseBar.setAttribute('width', '300');
baseBar.setAttribute('height', '160');
baseBar.setAttribute('rx', '14');
baseBar.setAttribute('fill', '#78350f');
baseBar.setAttribute('stroke', '#451a03');
baseBar.setAttribute('stroke-width', '4');
svg.appendChild(baseBar);

const cols = [
  { id: 'col-1', x: 40, label: '1/3' },
  { id: 'col-2', x: 140, label: '1/3' },
  { id: 'col-3', x: 240, label: '1/3' }
];

cols.forEach((col, idx) => {
  const g = document.createElementNS(svgNS, 'g');
  g.setAttribute('class', 'hotspot-zone' + (state.selectedHotspot === col.id ? ' selected' : ''));
  g.setAttribute('data-hotspot-id', col.id);
  g.style.cursor = 'pointer';
  g.style.transition = 'filter 0.18s ease';

  const isSelected = state.selectedHotspot === col.id;

  const rect = document.createElementNS(svgNS, 'rect');
  rect.setAttribute('x', String(col.x + 4));
  rect.setAttribute('y', '44');
  rect.setAttribute('width', '92');
  rect.setAttribute('height', '152');
  rect.setAttribute('rx', '10');
  rect.setAttribute('fill', isSelected ? '#2563eb' : '#92400e');
  rect.setAttribute('stroke', isSelected ? '#ffffff' : '#78350f');
  rect.setAttribute('stroke-width', isSelected ? '3' : '2');
  g.appendChild(rect);

  // Relevos internos de tablete de chocolate
  const innerBevel = document.createElementNS(svgNS, 'rect');
  innerBevel.setAttribute('x', String(col.x + 14));
  innerBevel.setAttribute('y', '56');
  innerBevel.setAttribute('width', '72');
  innerBevel.setAttribute('height', '128');
  innerBevel.setAttribute('rx', '6');
  innerBevel.setAttribute('fill', isSelected ? '#1d4ed8' : '#78350f');
  innerBevel.setAttribute('opacity', '0.65');
  g.appendChild(innerBevel);

  // Indicador circular de toque
  const badge = document.createElementNS(svgNS, 'circle');
  badge.setAttribute('cx', String(col.x + 50));
  badge.setAttribute('cy', '120');
  badge.setAttribute('r', '22');
  badge.setAttribute('fill', isSelected ? '#ffffff' : '#451a03');
  badge.setAttribute('opacity', isSelected ? '0.95' : '0.45');
  g.appendChild(badge);

  const txt = document.createElementNS(svgNS, 'text');
  txt.setAttribute('x', String(col.x + 50));
  txt.setAttribute('y', '120');
  txt.setAttribute('text-anchor', 'middle');
  txt.setAttribute('dominant-baseline', 'central');
  txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  txt.setAttribute('font-size', '18');
  txt.setAttribute('font-weight', '700');
  txt.setAttribute('fill', isSelected ? '#1e40af' : '#fef3c7');
  txt.textContent = col.label;
  g.appendChild(txt);

  // Área de toque generosa
  const hit = document.createElementNS(svgNS, 'rect');
  hit.setAttribute('x', String(col.x));
  hit.setAttribute('y', '40');
  hit.setAttribute('width', '100');
  hit.setAttribute('height', '160');
  hit.setAttribute('fill', 'transparent');
  g.appendChild(hit);

  g.addEventListener('click', () => {
    helpers.playSound('click');
    state.selectedHotspot = col.id;
    onInteract(Object.assign({}, state, { selectedHotspot: col.id }));
    svg.querySelectorAll('.hotspot-zone').forEach(el => {
      const id = el.getAttribute('data-hotspot-id');
      const sel = id === col.id;
      el.classList.toggle('selected', sel);
      const r = el.querySelectorAll('rect')[0];
      const ib = el.querySelectorAll('rect')[1];
      const c = el.querySelector('circle');
      const t = el.querySelector('text');
      r.setAttribute('fill', sel ? '#2563eb' : '#92400e');
      r.setAttribute('stroke', sel ? '#ffffff' : '#78350f');
      r.setAttribute('stroke-width', sel ? '3' : '2');
      ib.setAttribute('fill', sel ? '#1d4ed8' : '#78350f');
      c.setAttribute('fill', sel ? '#ffffff' : '#451a03');
      c.setAttribute('opacity', sel ? '0.95' : '0.45');
      t.setAttribute('fill', sel ? '#1e40af' : '#fef3c7');
    });
  });

  svg.appendChild(g);
});

// Linhas divisórias verticais
[140, 240].forEach(lx => {
  const line = document.createElementNS(svgNS, 'line');
  line.setAttribute('x1', String(lx));
  line.setAttribute('y1', '40');
  line.setAttribute('x2', String(lx));
  line.setAttribute('y2', '200');
  line.setAttribute('stroke', '#451a03');
  line.setAttribute('stroke-width', '4');
  line.style.pointerEvents = 'none';
  svg.appendChild(line);
});

containerEl.appendChild(svg);
},
      validate: function(state) {
if (!state || !state.selectedHotspot) {
  return {
    isCorrect: false,
    title: 'Atenção ao toque',
    message: 'Toque na primeira seção da barra de chocolate para selecionar a fatia correspondente.'
  };
}
if (state.selectedHotspot === 'col-1') {
  return {
    isCorrect: true,
    title: 'Pedaço identificado',
    message: 'Você isolou uma das três colunas iguais da barra inteira. Esse pedaço representa exatamente 1/3 do total.'
  };
}
return {
  isCorrect: false,
  title: 'Observe a posição pedida',
  message: 'Cada coluna realmente vale um terço, mas localize a primeira coluna à esquerda da barra.'
};
}
    },
    {
      stepId: "step-2-fatiando-ao-meio",
      stepType: "svg_interactive",
      title: "Cortando a fatia ao meio",
      pedagogicalIntent: "Vivenciar fisicamente o ato de repartir uma fatia pré-existente ao meio por meio de um corte horizontal.",
      hook: "Você guardou a sua coluna de 1/3 da barra, mas agora decidiu comer apenas a metade desse pedaço.",
      instruction: "Arraste a lâmina de corte pela barra de chocolate até dividi-la exatamente ao meio na horizontal.",
      fillBlankTarget: "",
      initialState: {"cutterY": 44},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
if (typeof state.cutterY !== 'number') state.cutterY = 44;

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

// Referências laterais discretas nas bordas
const refLeft = document.createElementNS(svgNS, 'line');
refLeft.setAttribute('x1', '22');
refLeft.setAttribute('y1', '120');
refLeft.setAttribute('x2', '34');
refLeft.setAttribute('y2', '120');
refLeft.setAttribute('stroke', '#cbd5e1');
refLeft.setAttribute('stroke-width', '2');
svg.appendChild(refLeft);

// Sombra da barra
const shadow = document.createElementNS(svgNS, 'rect');
shadow.setAttribute('x', '36');
shadow.setAttribute('y', '48');
shadow.setAttribute('width', '270');
shadow.setAttribute('height', '160');
shadow.setAttribute('rx', '14');
shadow.setAttribute('fill', '#451a03');
svg.appendChild(shadow);

// Corpo da barra
const baseBar = document.createElementNS(svgNS, 'rect');
baseBar.setAttribute('x', '36');
baseBar.setAttribute('y', '40');
baseBar.setAttribute('width', '270');
baseBar.setAttribute('height', '160');
baseBar.setAttribute('rx', '14');
baseBar.setAttribute('fill', '#78350f');
baseBar.setAttribute('stroke', '#451a03');
baseBar.setAttribute('stroke-width', '4');
svg.appendChild(baseBar);

// Colunas 2 e 3 em marrom cacau
[126, 216].forEach(cx => {
  const r = document.createElementNS(svgNS, 'rect');
  r.setAttribute('x', String(cx + 3));
  r.setAttribute('y', '44');
  r.setAttribute('width', '84');
  r.setAttribute('height', '152');
  r.setAttribute('rx', '8');
  r.setAttribute('fill', '#92400e');
  svg.appendChild(r);
});

// Primeira coluna destacada em dourado/caramelo
const col1 = document.createElementNS(svgNS, 'rect');
col1.setAttribute('x', '40');
col1.setAttribute('y', '44');
col1.setAttribute('width', '84');
col1.setAttribute('height', '152');
col1.setAttribute('rx', '9');
col1.setAttribute('fill', '#d97706');
svg.appendChild(col1);

const col1Inner = document.createElementNS(svgNS, 'rect');
col1Inner.setAttribute('x', '48');
col1Inner.setAttribute('y', '52');
col1Inner.setAttribute('width', '68');
col1Inner.setAttribute('height', '136');
col1Inner.setAttribute('rx', '6');
col1Inner.setAttribute('fill', '#f59e0b');
col1Inner.setAttribute('opacity', '0.45');
svg.appendChild(col1Inner);

const label1 = document.createElementNS(svgNS, 'text');
label1.setAttribute('x', '82');
label1.setAttribute('y', '68');
label1.setAttribute('text-anchor', 'middle');
label1.setAttribute('dominant-baseline', 'central');
label1.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
label1.setAttribute('font-size', '18');
label1.setAttribute('font-weight', '700');
label1.setAttribute('fill', '#fffbeb');
label1.textContent = '1/3';
svg.appendChild(label1);

// Divisórias verticais da barra
[126, 216].forEach(lx => {
  const line = document.createElementNS(svgNS, 'line');
  line.setAttribute('x1', String(lx));
  line.setAttribute('y1', '40');
  line.setAttribute('x2', String(lx));
  line.setAttribute('y2', '200');
  line.setAttribute('stroke', '#451a03');
  line.setAttribute('stroke-width', '4');
  svg.appendChild(line);
});

// Trilho vertical para o puxador à direita
const rail = document.createElementNS(svgNS, 'line');
rail.setAttribute('x1', '336');
rail.setAttribute('y1', '40');
rail.setAttribute('x2', '336');
rail.setAttribute('y2', '200');
rail.setAttribute('stroke', '#cbd5e1');
rail.setAttribute('stroke-width', '3');
rail.setAttribute('stroke-dasharray', '4,4');
svg.appendChild(rail);

// Grupo da lâmina de corte horizontal
const cutterGroup = document.createElementNS(svgNS, 'g');
cutterGroup.style.cursor = 'ns-resize';

const cutShadow = document.createElementNS(svgNS, 'line');
cutShadow.setAttribute('x1', '28');
cutShadow.setAttribute('x2', '336');
cutShadow.setAttribute('stroke', '#0f172a');
cutShadow.setAttribute('stroke-width', '5');
cutShadow.setAttribute('opacity', '0.25');
cutterGroup.appendChild(cutShadow);

const cutLine = document.createElementNS(svgNS, 'line');
cutLine.setAttribute('x1', '28');
cutLine.setAttribute('x2', '336');
cutLine.setAttribute('stroke', '#2563eb');
cutLine.setAttribute('stroke-width', '3.5');
cutLine.setAttribute('stroke-dasharray', '7,5');
cutterGroup.appendChild(cutLine);

const halo = document.createElementNS(svgNS, 'circle');
halo.setAttribute('cx', '336');
halo.setAttribute('r', '26');
halo.setAttribute('fill', '#2563eb');
halo.setAttribute('opacity', '0.18');
cutterGroup.appendChild(halo);

const knob = document.createElementNS(svgNS, 'circle');
knob.setAttribute('cx', '336');
knob.setAttribute('r', '18');
knob.setAttribute('fill', '#2563eb');
knob.setAttribute('stroke', '#ffffff');
knob.setAttribute('stroke-width', '2.5');
cutterGroup.appendChild(knob);

// Ícone de setas verticais dentro do puxador
const knobIcon = document.createElementNS(svgNS, 'path');
knobIcon.setAttribute('fill', 'none');
knobIcon.setAttribute('stroke', '#ffffff');
knobIcon.setAttribute('stroke-width', '2');
knobIcon.setAttribute('stroke-linecap', 'round');
knobIcon.setAttribute('stroke-linejoin', 'round');
cutterGroup.appendChild(knobIcon);

const touchArea = document.createElementNS(svgNS, 'rect');
touchArea.setAttribute('x', '28');
touchArea.setAttribute('width', '340');
touchArea.setAttribute('height', '56');
touchArea.setAttribute('fill', 'transparent');
cutterGroup.appendChild(touchArea);

svg.appendChild(cutterGroup);

// Converte entre cutterY da especificação (60..260, centro 160) e visualY no SVG (40..200, centro 120)
function specToVisualY(specY) {
  const clamped = Math.max(60, Math.min(260, specY));
  return 40 + ((clamped - 60) / 200) * 160;
}

function visualToSpecY(visY) {
  const clamped = Math.max(40, Math.min(200, visY));
  return Math.round(60 + ((clamped - 40) / 160) * 200);
}

function updateCutterVisual(specY) {
  const vy = specToVisualY(specY);
  cutShadow.setAttribute('y1', String(vy + 2));
  cutShadow.setAttribute('y2', String(vy + 2));
  cutLine.setAttribute('y1', String(vy));
  cutLine.setAttribute('y2', String(vy));
  halo.setAttribute('cy', String(vy));
  knob.setAttribute('cy', String(vy));
  knobIcon.setAttribute('d', `M 332 ${vy - 4} L 336 ${vy - 8} L 340 ${vy - 4} M 332 ${vy + 4} L 336 ${vy + 8} L 340 ${vy + 4}`);
  touchArea.setAttribute('y', String(vy - 28));
}

if (state.cutterY < 60) state.cutterY = 60;
updateCutterVisual(state.cutterY);

let isDragging = false;
let lastTickY = state.cutterY;

function getSvgY(evt) {
  const pt = svg.createSVGPoint();
  pt.x = evt.clientX;
  pt.y = evt.clientY;
  const transformed = pt.matrixTransform(svg.getScreenCTM().inverse());
  return transformed.y;
}

cutterGroup.addEventListener('pointerdown', (e) => {
  isDragging = true;
  cutterGroup.setPointerCapture(e.pointerId);
  helpers.playSound('grab');
});

cutterGroup.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  const rawVisY = getSvgY(e);
  let specY = visualToSpecY(rawVisY);

  // Snap magnético suave próximo ao centro (y=160 na escala da especificação)
  if (Math.abs(specY - 160) <= 7) {
    if (Math.abs(lastTickY - 160) > 7) {
      helpers.playSound('snap');
    }
    specY = 160;
  } else if (Math.abs(specY - lastTickY) >= 15) {
    helpers.playSound('tick');
    lastTickY = specY;
  }

  state.cutterY = specY;
  updateCutterVisual(specY);
  onInteract(Object.assign({}, state, { cutterY: specY }));
});

function endDrag(e) {
  if (!isDragging) return;
  isDragging = false;
  try {
    cutterGroup.releasePointerCapture(e.pointerId);
  } catch (err) {}
  helpers.playSound('release');
  onInteract(Object.assign({}, state, { cutterY: state.cutterY }));
}

cutterGroup.addEventListener('pointerup', endDrag);
cutterGroup.addEventListener('pointercancel', endDrag);

containerEl.appendChild(svg);
},
      validate: function(state) {
const y = (state && typeof state.cutterY === 'number') ? state.cutterY : 60;
if (y >= 146 && y <= 174) {
  return {
    isCorrect: true,
    title: 'Fatia repartida',
    message: 'Ao passar o corte pelo meio da barra, o seu pedaço de 1/3 foi dividido em duas metades perfeitamente iguais.'
  };
}
if (y < 146) {
  return {
    isCorrect: false,
    title: 'Corte muito alto',
    message: 'A lâmina parou antes do ponto central. Onde fica a linha exata que divide a altura da barra em duas metades?'
  };
}
return {
  isCorrect: false,
  title: 'Corte muito baixo',
  message: 'A lâmina ultrapassou o centro. Ajuste o corte para que a parte superior e a inferior tenham o mesmo tamanho.'
};
}
    },
    {
      stepId: "step-3-contando-o-todo",
      stepType: "fill_in_the_blank",
      title: "Quantos pedacinhos no total?",
      pedagogicalIntent: "Perceber indutivamente que o novo pedaço obtido (1/2 de 1/3) corresponde a 1 de 6 partes iguais da barra inteira, deduzindo a relação 2 × 3 = 6.",
      hook: "O corte horizontal atravessou a barra inteira para que todos os pedaços continuassem do mesmo tamanho.",
      instruction: "Observe a nova grade da barra e digite em quantas partes iguais o chocolate inteiro ficou dividido.",
      fillBlankTarget: "6",
      initialState: {"input_value": "", "error_count": 0},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 14px auto';

// Sombra da barra
const shadow = document.createElementNS(svgNS, 'rect');
shadow.setAttribute('x', '40');
shadow.setAttribute('y', '36');
shadow.setAttribute('width', '300');
shadow.setAttribute('height', '156');
shadow.setAttribute('rx', '14');
shadow.setAttribute('fill', '#451a03');
svg.appendChild(shadow);

// Base da barra
const baseBar = document.createElementNS(svgNS, 'rect');
baseBar.setAttribute('x', '40');
baseBar.setAttribute('y', '28');
baseBar.setAttribute('width', '300');
baseBar.setAttribute('height', '156');
baseBar.setAttribute('rx', '14');
baseBar.setAttribute('fill', '#78350f');
baseBar.setAttribute('stroke', '#451a03');
baseBar.setAttribute('stroke-width', '4');
svg.appendChild(baseBar);

// 6 células (3 colunas x 2 linhas)
const colX = [40, 140, 240];
const rowY = [28, 106];

for (let r = 0; r < 2; r++) {
  for (let c = 0; c < 3; c++) {
    const isTopLeft = (r === 0 && c === 0);
    const cell = document.createElementNS(svgNS, 'rect');
    cell.setAttribute('x', String(colX[c] + 5));
    cell.setAttribute('y', String(rowY[r] + 5));
    cell.setAttribute('width', '90');
    cell.setAttribute('height', '68');
    cell.setAttribute('rx', '8');
    cell.setAttribute('fill', isTopLeft ? '#f59e0b' : '#92400e');
    cell.setAttribute('stroke', isTopLeft ? '#fef3c7' : '#78350f');
    cell.setAttribute('stroke-width', isTopLeft ? '2.5' : '1.5');
    svg.appendChild(cell);

    const bevel = document.createElementNS(svgNS, 'rect');
    bevel.setAttribute('x', String(colX[c] + 15));
    bevel.setAttribute('y', String(rowY[r] + 14));
    bevel.setAttribute('width', '70');
    bevel.setAttribute('height', '50');
    bevel.setAttribute('rx', '5');
    bevel.setAttribute('fill', isTopLeft ? '#d97706' : '#78350f');
    bevel.setAttribute('opacity', '0.55');
    svg.appendChild(bevel);
  }
}

// Linhas de corte verticais e horizontal
[140, 240].forEach(lx => {
  const line = document.createElementNS(svgNS, 'line');
  line.setAttribute('x1', String(lx));
  line.setAttribute('y1', '28');
  line.setAttribute('x2', String(lx));
  line.setAttribute('y2', '184');
  line.setAttribute('stroke', '#451a03');
  line.setAttribute('stroke-width', '4');
  svg.appendChild(line);
});

const hLine = document.createElementNS(svgNS, 'line');
hLine.setAttribute('x1', '40');
hLine.setAttribute('y1', '106');
hLine.setAttribute('x2', '340');
hLine.setAttribute('y2', '106');
hLine.setAttribute('stroke', '#451a03');
hLine.setAttribute('stroke-width', '4');
svg.appendChild(hLine);

containerEl.appendChild(svg);

// Caixa de citação com o input integrado
const quoteBox = document.createElement('div');
quoteBox.className = 'statement-quote';
quoteBox.style.display = 'flex';
quoteBox.style.flexDirection = 'column';
quoteBox.style.alignItems = 'center';
quoteBox.style.gap = '12px';
quoteBox.style.textAlign = 'center';

const labelEl = document.createElement('label');
labelEl.style.fontWeight = '600';
labelEl.style.fontSize = '1.05rem';
labelEl.style.color = '#0f172a';
labelEl.textContent = 'Total de partes iguais na barra inteira:';

const input = document.createElement('input');
input.type = 'text';
input.inputMode = 'numeric';
input.placeholder = 'Digite o número';
input.value = state.input_value || '';
input.style.width = '180px';
input.style.minHeight = '48px';
input.style.padding = '8px 14px';
input.style.fontSize = '20px';
input.style.fontWeight = '700';
input.style.textAlign = 'center';
input.style.border = '2px solid #cbd5e1';
input.style.borderRadius = '10px';
input.style.outline = 'none';
input.style.color = '#0f172a';
input.style.backgroundColor = '#ffffff';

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
    document.getElementById('btnCheckAnswer')?.click();
  }
});

quoteBox.appendChild(labelEl);
quoteBox.appendChild(input);
containerEl.appendChild(quoteBox);
},
      validate: function(state) {
const rawVal = (state && (state.input_value || state.input || '')).trim().toLowerCase();
const normalizedVal = rawVal.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

if (!normalizedVal) {
  return {
    isCorrect: false,
    title: 'Digite um valor',
    message: 'Informe no campo acima em quantos pedacinhos iguais a barra inteira foi dividida.'
  };
}

if (normalizedVal === '6' || normalizedVal === 'seis') {
  return {
    isCorrect: true,
    title: 'Padrão descoberto',
    message: 'Teníamos 3 colunas e fizemos 2 linhas horizontais: 2 vezes 3 resultou em 6 pedacinhos idênticos. Aquele pedaço que você vai comer é exatamente 1 de 6 partes da barra inteira: 1/6.'
  };
}

state.error_count = (state.error_count || 0) + 1;

if (state.error_count >= 3) {
  return {
    isCorrect: false,
    advance: true,
    title: 'Resposta Correta',
    message: 'A resposta correta é: 6. Teníamos 3 colunas e fizemos 2 linhas horizontais: 2 vezes 3 resultou em 6 pedacinhos idênticos (1/6 da barra inteira).'
  };
}

if (normalizedVal === '5' || normalizedVal === 'cinco') {
  return {
    isCorrect: false,
    title: 'Conte com atenção',
    message: 'Não deixe de contar o pedacinho destacado junto com os outros. Quantos quadradinhos existem na barra completa?'
  };
}

if (normalizedVal === '3' || normalizedVal === 'tres') {
  return {
    isCorrect: false,
    title: 'Observe o novo corte',
    message: 'Antes do corte horizontal eram 3 pedaços grandes. Agora que cada um foi cortado ao meio, quantas partes temos no total?'
  };
}

return {
  isCorrect: false,
  title: 'Verifique a grade',
  message: 'Multiplique o número de colunas pelo número de linhas para descobrir o total de quadradinhos formados.'
};
}
    },
    {
      stepId: "step-4-sintese-modelo-area",
      stepType: "conceptual_screen",
      title: "Fatiar a fatia é multiplicar",
      pedagogicalIntent: "Formalizar conceitualmente que 'de' significa multiplicação em matemática e que multiplicar frações corresponde à sobreposição de fatias no modelo retangular.",
      hook: "Quando você calcula metade de um terço, está encontrando uma fração de outra fração.",
      instruction: "Acompanhe como a sobreposição das duas divisões revela naturalmente o resultado da multiplicação.",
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

// Sombra da prancheta editorial flat
const boardShadow = document.createElementNS(svgNS, 'rect');
boardShadow.setAttribute('x', '24');
boardShadow.setAttribute('y', '20');
boardShadow.setAttribute('width', '332');
boardShadow.setAttribute('height', '224');
boardShadow.setAttribute('rx', '20');
boardShadow.setAttribute('fill', '#0f172a');
svg.appendChild(boardShadow);

// Chassi da prancheta
const boardBody = document.createElementNS(svgNS, 'rect');
boardBody.setAttribute('x', '24');
boardBody.setAttribute('y', '12');
boardBody.setAttribute('width', '332');
boardBody.setAttribute('height', '224');
boardBody.setAttribute('rx', '20');
boardBody.setAttribute('fill', '#1e293b');
svg.appendChild(boardBody);

// Painel interno claro
const innerPanel = document.createElementNS(svgNS, 'rect');
innerPanel.setAttribute('x', '38');
innerPanel.setAttribute('y', '26');
innerPanel.setAttribute('width', '304');
innerPanel.setAttribute('height', '196');
innerPanel.setAttribute('rx', '14');
innerPanel.setAttribute('fill', '#334155');
svg.appendChild(innerPanel);

// Base do modelo de área (x=88, y=68, w=228, h=132)
const areaBase = document.createElementNS(svgNS, 'rect');
areaBase.setAttribute('x', '88');
areaBase.setAttribute('y', '68');
areaBase.setAttribute('width', '228');
areaBase.setAttribute('height', '132');
areaBase.setAttribute('rx', '10');
areaBase.setAttribute('fill', '#0f172a');
areaBase.setAttribute('stroke', '#94a3b8');
areaBase.setAttribute('stroke-width', '2');
svg.appendChild(areaBase);

// Faixa vertical de 1/3 (azul translúcido)
const colStrip = document.createElementNS(svgNS, 'rect');
colStrip.setAttribute('x', '88');
colStrip.setAttribute('y', '68');
colStrip.setAttribute('width', '76');
colStrip.setAttribute('height', '132');
colStrip.setAttribute('rx', '8');
colStrip.setAttribute('fill', '#38bdf8');
colStrip.setAttribute('opacity', '0.45');
svg.appendChild(colStrip);

// Faixa horizontal de 1/2 (âmbar translúcido)
const rowStrip = document.createElementNS(svgNS, 'rect');
rowStrip.setAttribute('x', '88');
rowStrip.setAttribute('y', '68');
rowStrip.setAttribute('width', '228');
rowStrip.setAttribute('height', '66');
rowStrip.setAttribute('rx', '8');
rowStrip.setAttribute('fill', '#fbbf24');
rowStrip.setAttribute('opacity', '0.45');
svg.appendChild(rowStrip);

// Interseção superior esquerda em verde esmeralda
const interRect = document.createElementNS(svgNS, 'rect');
interRect.setAttribute('x', '90');
interRect.setAttribute('y', '70');
interRect.setAttribute('width', '72');
interRect.setAttribute('height', '62');
interRect.setAttribute('rx', '7');
interRect.setAttribute('fill', '#10b981');
interRect.setAttribute('stroke', '#ffffff');
interRect.setAttribute('stroke-width', '2.5');
svg.appendChild(interRect);

const interText = document.createElementNS(svgNS, 'text');
interText.setAttribute('x', '126');
interText.setAttribute('y', '101');
interText.setAttribute('text-anchor', 'middle');
interText.setAttribute('dominant-baseline', 'central');
interText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
interText.setAttribute('font-size', '22');
interText.setAttribute('font-weight', '700');
interText.setAttribute('fill', '#ffffff');
interText.textContent = '1/6';
svg.appendChild(interText);

// Linhas da grade
[164, 240].forEach(lx => {
  const vl = document.createElementNS(svgNS, 'line');
  vl.setAttribute('x1', String(lx));
  vl.setAttribute('y1', '68');
  vl.setAttribute('x2', String(lx));
  vl.setAttribute('y2', '200');
  vl.setAttribute('stroke', '#cbd5e1');
  vl.setAttribute('stroke-width', '2');
  vl.setAttribute('stroke-dasharray', '4,4');
  svg.appendChild(vl);
});

const hl = document.createElementNS(svgNS, 'line');
hl.setAttribute('x1', '88');
hl.setAttribute('y1', '134');
hl.setAttribute('x2', '316');
hl.setAttribute('y2', '134');
hl.setAttribute('stroke', '#cbd5e1');
hl.setAttribute('stroke-width', '2');
hl.setAttribute('stroke-dasharray', '4,4');
svg.appendChild(hl);

// Rótulos curtos de dimensão
const topBadge = document.createElementNS(svgNS, 'rect');
topBadge.setAttribute('x', '96');
topBadge.setAttribute('y', '36');
topBadge.setAttribute('width', '60');
topBadge.setAttribute('height', '24');
topBadge.setAttribute('rx', '6');
topBadge.setAttribute('fill', '#0284c7');
svg.appendChild(topBadge);

const topLabel = document.createElementNS(svgNS, 'text');
topLabel.setAttribute('x', '126');
topLabel.setAttribute('y', '48');
topLabel.setAttribute('text-anchor', 'middle');
topLabel.setAttribute('dominant-baseline', 'central');
topLabel.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
topLabel.setAttribute('font-size', '16');
topLabel.setAttribute('font-weight', '700');
topLabel.setAttribute('fill', '#ffffff');
topLabel.textContent = '1/3';
svg.appendChild(topLabel);

const sideBadge = document.createElementNS(svgNS, 'rect');
sideBadge.setAttribute('x', '44');
sideBadge.setAttribute('y', '89');
sideBadge.setAttribute('width', '38');
sideBadge.setAttribute('height', '24');
sideBadge.setAttribute('rx', '6');
sideBadge.setAttribute('fill', '#d97706');
svg.appendChild(sideBadge);

const sideLabel = document.createElementNS(svgNS, 'text');
sideLabel.setAttribute('x', '63');
sideLabel.setAttribute('y', '101');
sideLabel.setAttribute('text-anchor', 'middle');
sideLabel.setAttribute('dominant-baseline', 'central');
sideLabel.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
sideLabel.setAttribute('font-size', '16');
sideLabel.setAttribute('font-weight', '700');
sideLabel.setAttribute('fill', '#ffffff');
sideLabel.textContent = '1/2';
svg.appendChild(sideLabel);

containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.innerHTML = 'Na linguagem matemática, calcular <strong>1/2 de 1/3</strong> corresponde à multiplicação <strong>1/2 × 1/3 = 1/6</strong>: a área onde a faixa de 1/2 cruza a coluna de 1/3.';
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
      stepId: "step-5-o-paradoxo-do-tamanho",
      stepType: "multiple_choice",
      title: "O resultado cresceu ou diminuiu?",
      pedagogicalIntent: "Desconstruir o erro conceitual clássico de que 'multiplicar sempre faz o número aumentar', demonstrando que multiplicar por uma fração própria reduz o valor.",
      hook: "Com números inteiros, multiplicar costuma aumentar o resultado (como 2 × 3 = 6). Mas olhe o que aconteceu com o seu chocolate.",
      instruction: "Ao pegar 1/2 de 1/3 da barra, o pedaço final que você comeu (1/6) ficou maior ou menor do que o 1/3 inicial?",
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
svg.style.margin = '0 auto 14px auto';

// Base de comparação tipo balança/pedestal
const beam = document.createElementNS(svgNS, 'line');
beam.setAttribute('x1', '70');
beam.setAttribute('y1', '188');
beam.setAttribute('x2', '310');
beam.setAttribute('y2', '188');
beam.setAttribute('stroke', '#94a3b8');
beam.setAttribute('stroke-width', '4');
beam.setAttribute('stroke-linecap', 'round');
svg.appendChild(beam);

const fulcrum = document.createElementNS(svgNS, 'polygon');
fulcrum.setAttribute('points', '190,188 178,208 202,208');
fulcrum.setAttribute('fill', '#64748b');
svg.appendChild(fulcrum);

// Fatia esquerda: 1/3 original (altura 136)
const leftShadow = document.createElementNS(svgNS, 'rect');
leftShadow.setAttribute('x', '78');
leftShadow.setAttribute('y', '46');
leftShadow.setAttribute('width', '84');
leftShadow.setAttribute('height', '136');
leftShadow.setAttribute('rx', '10');
leftShadow.setAttribute('fill', '#451a03');
svg.appendChild(leftShadow);

const leftPiece = document.createElementNS(svgNS, 'rect');
leftPiece.setAttribute('x', '78');
leftPiece.setAttribute('y', '40');
leftPiece.setAttribute('width', '84');
leftPiece.setAttribute('height', '136');
leftPiece.setAttribute('rx', '10');
leftPiece.setAttribute('fill', '#92400e');
leftPiece.setAttribute('stroke', '#451a03');
leftPiece.setAttribute('stroke-width', '3');
svg.appendChild(leftPiece);

const leftText = document.createElementNS(svgNS, 'text');
leftText.setAttribute('x', '120');
leftText.setAttribute('y', '108');
leftText.setAttribute('text-anchor', 'middle');
leftText.setAttribute('dominant-baseline', 'central');
leftText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
leftText.setAttribute('font-size', '22');
leftText.setAttribute('font-weight', '700');
leftText.setAttribute('fill', '#fef3c7');
leftText.textContent = '1/3';
svg.appendChild(leftText);

// Fatia direita: 1/6 final (altura 68 = metade de 136)
const ghostOutline = document.createElementNS(svgNS, 'rect');
ghostOutline.setAttribute('x', '218');
ghostOutline.setAttribute('y', '40');
ghostOutline.setAttribute('width', '84');
ghostOutline.setAttribute('height', '136');
ghostOutline.setAttribute('rx', '10');
ghostOutline.setAttribute('fill', 'none');
ghostOutline.setAttribute('stroke', '#cbd5e1');
ghostOutline.setAttribute('stroke-width', '2');
ghostOutline.setAttribute('stroke-dasharray', '5,5');
svg.appendChild(ghostOutline);

const rightShadow = document.createElementNS(svgNS, 'rect');
rightShadow.setAttribute('x', '218');
rightShadow.setAttribute('y', '114');
rightShadow.setAttribute('width', '84');
rightShadow.setAttribute('height', '68');
rightShadow.setAttribute('rx', '10');
rightShadow.setAttribute('fill', '#78350f');
svg.appendChild(rightShadow);

const rightPiece = document.createElementNS(svgNS, 'rect');
rightPiece.setAttribute('x', '218');
rightPiece.setAttribute('y', '108');
rightPiece.setAttribute('width', '84');
rightPiece.setAttribute('height', '68');
rightPiece.setAttribute('rx', '10');
rightPiece.setAttribute('fill', '#f59e0b');
rightPiece.setAttribute('stroke', '#b45309');
rightPiece.setAttribute('stroke-width', '3');
svg.appendChild(rightPiece);

const rightText = document.createElementNS(svgNS, 'text');
rightText.setAttribute('x', '260');
rightText.setAttribute('y', '142');
rightText.setAttribute('text-anchor', 'middle');
rightText.setAttribute('dominant-baseline', 'central');
rightText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
rightText.setAttribute('font-size', '22');
rightText.setAttribute('font-weight', '700');
rightText.setAttribute('fill', '#451a03');
rightText.textContent = '1/6';
svg.appendChild(rightText);

containerEl.appendChild(svg);

const options = [
  {
    id: 'opt-1',
    text: 'Ficou menor, pois tiramos apenas uma fração de um pedaço que já era pequeno.'
  },
  {
    id: 'opt-2',
    text: 'Ficou maior, porque multiplicar sempre gera uma quantidade maior que o início.'
  },
  {
    id: 'opt-3',
    text: 'Permaneceu do mesmo tamanho, apenas mudou o formato visual do corte.'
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
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: true,
    title: 'Quebra de paradigma',
    message: 'Exatamente. Quando você multiplica por um número menor que 1 (como 1/2), você está pegando uma parte do número, logo o resultado final fica menor do que a fatia de onde você partiu.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Lembre-se do chocolate',
    message: 'Pense no pedaço que você colocou na boca: comer metade de uma fatia dá mais chocolate ou menos chocolate do que a fatia inteira?'
  };
}
return {
  isCorrect: false,
  title: 'Compare as áreas',
  message: 'Observe as duas fatias no desenho: a primeira tem o dobro da altura da segunda. O tamanho real não pode ser igual.'
};
}
    },
    {
      stepId: "step-6-construindo-a-regra",
      stepType: "formula_builder",
      title: "Montando a conta da fatia",
      pedagogicalIntent: "Sintetizar a fórmula da multiplicação de frações encaixando os termos deduzidos a partir do corte do chocolate nos slots correspondentes.",
      hook: "Tudo o que fizemos com a barra de chocolate pode ser expresso em uma única igualdade matemática.",
      instruction: "Encaixe as fichas numéricas nos espaços para representar que metade de um terço resulta em um sexto.",
      fillBlankTarget: "",
      initialState: {"slots": {"slot-numerador": null, "slot-denominador": null}, "selectedToken": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
if (!state.slots) {
  state.slots = { 'slot-numerador': null, 'slot-denominador': null };
}

const allTokens = ['1', '6', '5', '2'];

const board = document.createElement('div');
board.className = 'formula-board';
board.style.maxWidth = '580px';
board.style.margin = '0 auto';
board.style.display = 'flex';
board.style.flexDirection = 'column';
board.style.gap = '18px';

const eqWrapper = document.createElement('div');
eqWrapper.className = 'formula-equation-wrapper';
eqWrapper.style.background = '#ffffff';
eqWrapper.style.border = '2px solid #e2e8f0';
eqWrapper.style.borderRadius = '14px';
eqWrapper.style.padding = '20px';
eqWrapper.style.display = 'flex';
eqWrapper.style.alignItems = 'center';
eqWrapper.style.justifyContent = 'center';
eqWrapper.style.gap = '16px';
eqWrapper.style.flexWrap = 'wrap';

function createStaticFraction(num, den) {
  const frac = document.createElement('div');
  frac.style.display = 'inline-flex';
  frac.style.flexDirection = 'column';
  frac.style.alignItems = 'center';
  frac.style.fontWeight = '700';
  frac.style.fontSize = '1.35rem';
  frac.style.color = '#0f172a';

  const nEl = document.createElement('span');
  nEl.style.padding = '2px 10px';
  nEl.textContent = num;

  const bar = document.createElement('div');
  bar.style.width = '100%';
  bar.style.height = '3px';
  bar.style.background = '#0f172a';
  bar.style.borderRadius = '2px';

  const dEl = document.createElement('span');
  dEl.style.padding = '2px 10px';
  dEl.textContent = den;

  frac.appendChild(nEl);
  frac.appendChild(bar);
  frac.appendChild(dEl);
  return frac;
}

function createSymbol(sym) {
  const s = document.createElement('span');
  s.className = 'formula-symbol';
  s.style.fontSize = '1.5rem';
  s.style.fontWeight = '700';
  s.style.color = '#334155';
  s.textContent = sym;
  return s;
}

const targetFrac = document.createElement('div');
targetFrac.style.display = 'inline-flex';
targetFrac.style.flexDirection = 'column';
targetFrac.style.alignItems = 'center';
targetFrac.style.gap = '6px';

function createSlot(slotId, labelHint) {
  const slot = document.createElement('button');
  slot.type = 'button';
  slot.className = 'formula-slot';
  slot.setAttribute('data-slot-id', slotId);
  slot.style.minWidth = '64px';
  slot.style.minHeight = '48px';
  slot.style.padding = '6px 14px';
  slot.style.borderRadius = '10px';
  slot.style.fontSize = '1.25rem';
  slot.style.fontWeight = '700';
  slot.style.cursor = 'pointer';
  slot.style.transition = 'all 0.16s ease';

  const val = state.slots[slotId];
  if (val) {
    slot.textContent = val;
    slot.style.background = '#eff6ff';
    slot.style.border = '2px solid #2563eb';
    slot.style.color = '#1e40af';
  } else {
    slot.textContent = labelHint;
    slot.style.background = '#f8fafc';
    slot.style.border = '2px dashed #cbd5e1';
    slot.style.color = '#94a3b8';
  }

  slot.addEventListener('click', () => {
    if (state.selectedToken) {
      // Remove token se já estava no outro slot
      Object.keys(state.slots).forEach(k => {
        if (state.slots[k] === state.selectedToken) {
          state.slots[k] = null;
        }
      });
      state.slots[slotId] = state.selectedToken;
      state.selectedToken = null;
      helpers.playSound('snap');
      onInteract(Object.assign({}, state));
      renderAll();
    } else if (state.slots[slotId]) {
      state.slots[slotId] = null;
      helpers.playSound('release');
      onInteract(Object.assign({}, state));
      renderAll();
    }
  });

  return slot;
}

const poolTitle = document.createElement('div');
poolTitle.style.fontSize = '0.92rem';
poolTitle.style.fontWeight = '600';
poolTitle.style.color = '#64748b';
poolTitle.style.textAlign = 'center';
poolTitle.textContent = 'Toque em uma ficha abaixo e depois no espaço da fração:';

const pool = document.createElement('div');
pool.className = 'formula-tokens-pool';
pool.style.display = 'flex';
pool.style.justifyContent = 'center';
pool.style.gap = '12px';
pool.style.flexWrap = 'wrap';
pool.style.padding = '14px';
pool.style.background = '#f8fafc';
pool.style.border = '2px dashed #cbd5e1';
pool.style.borderRadius = '12px';

function renderAll() {
  eqWrapper.innerHTML = '';
  eqWrapper.appendChild(createStaticFraction('1', '2'));
  eqWrapper.appendChild(createSymbol('×'));
  eqWrapper.appendChild(createStaticFraction('1', '3'));
  eqWrapper.appendChild(createSymbol('='));

  targetFrac.innerHTML = '';
  const numSlot = createSlot('slot-numerador', '?');
  const fracBar = document.createElement('div');
  fracBar.style.width = '68px';
  fracBar.style.height = '3px';
  fracBar.style.background = '#0f172a';
  fracBar.style.borderRadius = '2px';
  const denSlot = createSlot('slot-denominador', '?');

  targetFrac.appendChild(numSlot);
  targetFrac.appendChild(fracBar);
  targetFrac.appendChild(denSlot);
  eqWrapper.appendChild(targetFrac);

  pool.innerHTML = '';
  const usedTokens = Object.values(state.slots).filter(Boolean);

  allTokens.forEach(tok => {
    const isUsed = usedTokens.includes(tok);
    const isSelected = state.selectedToken === tok;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'formula-token' + (isSelected ? ' selected' : '');
    btn.setAttribute('data-token-id', tok);
    btn.textContent = tok;
    btn.style.minWidth = '56px';
    btn.style.minHeight = '48px';
    btn.style.padding = '8px 16px';
    btn.style.borderRadius = '10px';
    btn.style.fontSize = '1.2rem';
    btn.style.fontWeight = '700';
    btn.style.cursor = isUsed ? 'default' : 'pointer';
    btn.style.opacity = isUsed ? '0.35' : '1';
    btn.style.background = isSelected ? '#2563eb' : '#ffffff';
    btn.style.border = isSelected ? '2px solid #1d4ed8' : '2px solid #cbd5e1';
    btn.style.color = isSelected ? '#ffffff' : '#0f172a';

    btn.addEventListener('click', () => {
      if (isUsed) return;
      if (state.selectedToken === tok) {
        state.selectedToken = null;
        helpers.playSound('release');
      } else {
        state.selectedToken = tok;
        helpers.playSound('grab');
      }
      onInteract(Object.assign({}, state));
      renderAll();
    });

    pool.appendChild(btn);
  });
}

renderAll();
board.appendChild(eqWrapper);
board.appendChild(poolTitle);
board.appendChild(pool);
containerEl.appendChild(board);
},
      validate: function(state) {
const slots = (state && state.slots) ? state.slots : {};
const num = slots['slot-numerador'];
const den = slots['slot-denominador'];

if (!num || !den) {
  return {
    isCorrect: false,
    title: 'Fórmula incompleta',
    message: 'Preencha tanto o numerador (em cima) quanto o denominador (embaixo) antes de verificar.'
  };
}

if (num === '1' && den === '6') {
  return {
    isCorrect: true,
    title: 'Equação perfeita',
    message: 'No alto: 1 × 1 = 1 (você pegou 1 pedacinho). Embaixo: 2 × 3 = 6 (a barra inteira foi repartida em 6 pedacinhos). A fórmula simplesmente conta as fatias da grade.'
  };
}

if (den === '5') {
  return {
    isCorrect: false,
    title: 'Cuidado com a soma',
    message: 'Você somou 2 + 3 em vez de multiplicar. Lembre-se da grade: 2 linhas de 3 colunas resultam em quantos pedaços ao todo?'
  };
}

if (num === '2') {
  return {
    isCorrect: false,
    title: 'Verifique o numerador',
    message: 'Quantos daqueles 6 quadradinhos ficaram coloridos para você comer?'
  };
}

return {
  isCorrect: false,
  title: 'Analise a grade',
  message: 'Lembre-se de que o numerador indica os pedaços escolhidos e o denominador indica o total de divisões da barra.'
};
}
    },
    {
      stepId: "step-7-novo-desafio-proporcional",
      stepType: "drag_match",
      title: "Conectando novas fatias",
      pedagogicalIntent: "Transferir o modelo mental de fatiar a fatia para uma nova situação fracionária (1/2 de 1/4) comprovando a autonomia do raciocínio.",
      hook: "Agora que você desvendou o segredo da grade, imagine que a barra foi cortada em quatro colunas e você pegou metade de uma delas.",
      instruction: "Arraste cada descrição para o cartão com o seu resultado correspondente.",
      fillBlankTarget: "",
      initialState: {"matches": {}, "selectedCard": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
if (!state.matches) state.matches = {};

const targets = [
  'Metade de um terço (1/2 × 1/3)',
  'Metade de um quarto (1/2 × 1/4)',
  'Metade de metade (1/2 × 1/2)'
];

const cards = [
  '1/4 da barra',
  '1/8 da barra',
  '1/6 da barra'
];

const board = document.createElement('div');
board.className = 'match-board';
board.style.display = 'flex';
board.style.flexDirection = 'column';
board.style.gap = '16px';
board.style.maxWidth = '580px';
board.style.margin = '0 auto';

const pool = document.createElement('div');
pool.className = 'match-pool';
pool.style.display = 'flex';
pool.style.flexWrap = 'wrap';
pool.style.gap = '10px';
pool.style.justifyContent = 'center';
pool.style.padding = '14px';
pool.style.background = '#f8fafc';
pool.style.border = '2px dashed #cbd5e1';
pool.style.borderRadius = '12px';

const slotsGrid = document.createElement('div');
slotsGrid.className = 'match-slots-grid';
slotsGrid.style.display = 'flex';
slotsGrid.style.flexDirection = 'column';
slotsGrid.style.gap = '12px';

function renderMatchBoard() {
  pool.innerHTML = '';
  slotsGrid.innerHTML = '';

  const usedCards = Object.values(state.matches).filter(Boolean);

  cards.forEach(cardText => {
    const isPlaced = usedCards.includes(cardText);
    const isSelected = state.selectedCard === cardText;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'match-card' + (isSelected ? ' selected' : '');
    btn.textContent = cardText;
    btn.style.minHeight = '48px';
    btn.style.padding = '10px 16px';
    btn.style.borderRadius = '10px';
    btn.style.fontWeight = '700';
    btn.style.fontSize = '0.98rem';
    btn.style.cursor = isPlaced ? 'default' : 'pointer';
    btn.style.opacity = isPlaced ? '0.35' : '1';
    btn.style.background = isSelected ? '#eff6ff' : '#ffffff';
    btn.style.border = isSelected ? '2px solid #2563eb' : '2px solid #cbd5e1';
    btn.style.color = isSelected ? '#1e40af' : '#0f172a';

    btn.addEventListener('click', () => {
      if (isPlaced) return;
      if (state.selectedCard === cardText) {
        state.selectedCard = null;
        helpers.playSound('release');
      } else {
        state.selectedCard = cardText;
        helpers.playSound('grab');
      }
      onInteract(Object.assign({}, state));
      renderMatchBoard();
    });

    pool.appendChild(btn);
  });

  targets.forEach(targetKey => {
    const row = document.createElement('div');
    row.className = 'match-pair-row';
    row.style.display = 'flex';
    row.style.alignItems = 'center';
    row.style.justifyContent = 'space-between';
    row.style.gap = '12px';
    row.style.padding = '12px 14px';
    row.style.background = '#ffffff';
    row.style.border = '2px solid #e2e8f0';
    row.style.borderRadius = '12px';

    const label = document.createElement('div');
    label.className = 'match-target-label';
    label.style.fontWeight = '600';
    label.style.fontSize = '0.98rem';
    label.style.color = '#0f172a';
    label.style.flex = '1';
    label.textContent = targetKey;

    const matchedVal = state.matches[targetKey];
    const slotBtn = document.createElement('button');
    slotBtn.type = 'button';
    slotBtn.className = 'match-slot';
    slotBtn.style.minWidth = '136px';
    slotBtn.style.minHeight = '48px';
    slotBtn.style.padding = '8px 12px';
    slotBtn.style.borderRadius = '10px';
    slotBtn.style.fontWeight = '700';
    slotBtn.style.fontSize = '0.95rem';
    slotBtn.style.cursor = 'pointer';

    if (matchedVal) {
      slotBtn.textContent = matchedVal;
      slotBtn.style.background = '#eff6ff';
      slotBtn.style.border = '2px solid #2563eb';
      slotBtn.style.color = '#1e40af';
    } else {
      slotBtn.textContent = 'Encaixar aqui';
      slotBtn.style.background = '#f8fafc';
      slotBtn.style.border = '2px dashed #cbd5e1';
      slotBtn.style.color = '#94a3b8';
    }

    slotBtn.addEventListener('click', () => {
      if (state.selectedCard) {
        Object.keys(state.matches).forEach(k => {
          if (state.matches[k] === state.selectedCard) {
            delete state.matches[k];
          }
        });
        state.matches[targetKey] = state.selectedCard;
        state.selectedCard = null;
        helpers.playSound('snap');
        onInteract(Object.assign({}, state));
        renderMatchBoard();
      } else if (state.matches[targetKey]) {
        delete state.matches[targetKey];
        helpers.playSound('release');
        onInteract(Object.assign({}, state));
        renderMatchBoard();
      }
    });

    row.appendChild(label);
    row.appendChild(slotBtn);
    slotsGrid.appendChild(row);
  });
}

renderMatchBoard();
board.appendChild(pool);
board.appendChild(slotsGrid);
containerEl.appendChild(board);
},
      validate: function(state) {
const m = (state && state.matches) ? state.matches : {};
const t1 = 'Metade de um terço (1/2 × 1/3)';
const t2 = 'Metade de um quarto (1/2 × 1/4)';
const t3 = 'Metade de metade (1/2 × 1/2)';

if (!m[t1] || !m[t2] || !m[t3]) {
  return {
    isCorrect: false,
    title: 'Pareamento incompleto',
    message: 'Associe todos os três cartões às suas descrições correspondentes antes de verificar.'
  };
}

if (m[t1] === '1/6 da barra' && m[t2] === '1/8 da barra' && m[t3] === '1/4 da barra') {
  return {
    isCorrect: true,
    title: 'Domínio absoluto',
    message: 'Você percebeu o princípio geral: fatiar em 4 e depois cortar ao meio cria 8 partes iguais (1/8). Multiplicar frações nada mais é do que descobrir o tamanho do pedaço quando fatiamos uma fatia existente.'
  };
}

if (m[t2] === '1/6 da barra') {
  return {
    isCorrect: false,
    title: 'Pense nas novas colunas',
    message: 'Se a barra já tinha 4 colunas iguais e cada uma foi partida em 2, quantas fatias teremos no chocolate inteiro?'
  };
}

if (m[t3] === '1/8 da barra') {
  return {
    isCorrect: false,
    title: 'Conte as divisões de 2 em 2',
    message: 'Dividir em 2 colunas e depois em 2 linhas cria quantas partes na barra inteira?'
  };
}

return {
  isCorrect: false,
  title: 'Multiplique os denominadores',
  message: 'Lembre-se de calcular o número total de quadradinhos multiplicando a quantidade de colunas pela quantidade de linhas de cada caso.'
};
}
    }
  ]
};
