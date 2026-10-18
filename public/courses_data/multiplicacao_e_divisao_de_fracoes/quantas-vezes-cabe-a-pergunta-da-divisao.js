/**
 * Módulo de Lição Interativa: Quantas Vezes Cabe? O Segredo da Divisão
 * Curso: multiplicacao-e-divisao-de-fracoes
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "multiplicacao-e-divisao-de-fracoes",
  lessonId: "quantas-vezes-cabe-a-pergunta-da-divisao",
  title: "Quantas Vezes Cabe? O Segredo da Divisão",
  description: "Descubra uma nova forma de enxergar a divisão ao investigar quantas fatias de um quarto cabem perfeitamente dentro de uma metade inteira.",
  steps: [
    {
      stepId: "step-1-o-significado-de-dividir",
      stepType: "multiple_choice",
      title: "A pergunta escondida",
      pedagogicalIntent: "Conectar a ideia cotidiana de divisão com a pergunta intuitiva sobre quantas vezes uma quantidade cabe dentro de outra.",
      hook: "Quando alguém pergunta quanto é 6 dividido por 2, o que essa conta está realmente querendo saber?",
      instruction: "Pense no que significa repartir ou medir no dia a dia e escolha a pergunta que resume essa operação.",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.margin = '0 auto 16px auto';
svg.style.display = 'block';

const shadowRect = document.createElementNS(svgNS, 'rect');
shadowRect.setAttribute('x', '24');
shadowRect.setAttribute('y', '48');
shadowRect.setAttribute('width', '332');
shadowRect.setAttribute('height', '134');
shadowRect.setAttribute('rx', '20');
shadowRect.setAttribute('fill', '#0f172a');
svg.appendChild(shadowRect);

const boardRect = document.createElementNS(svgNS, 'rect');
boardRect.setAttribute('x', '24');
boardRect.setAttribute('y', '40');
boardRect.setAttribute('width', '332');
boardRect.setAttribute('height', '134');
boardRect.setAttribute('rx', '20');
boardRect.setAttribute('fill', '#1e293b');
svg.appendChild(boardRect);

const innerPanel = document.createElementNS(svgNS, 'rect');
innerPanel.setAttribute('x', '36');
innerPanel.setAttribute('y', '52');
innerPanel.setAttribute('width', '308');
innerPanel.setAttribute('height', '110');
innerPanel.setAttribute('rx', '14');
innerPanel.setAttribute('fill', '#f8fafc');
svg.appendChild(innerPanel);

const groupCenters = [92, 190, 288];
groupCenters.forEach(cx => {
  const groupBox = document.createElementNS(svgNS, 'rect');
  groupBox.setAttribute('x', String(cx - 42));
  groupBox.setAttribute('y', '66');
  groupBox.setAttribute('width', '84');
  groupBox.setAttribute('height', '82');
  groupBox.setAttribute('rx', '12');
  groupBox.setAttribute('fill', '#eff6ff');
  groupBox.setAttribute('stroke', '#93c5fd');
  groupBox.setAttribute('stroke-width', '2');
  groupBox.setAttribute('stroke-dasharray', '4,4');
  svg.appendChild(groupBox);

  [-18, 18].forEach(offset => {
    const coinShadow = document.createElementNS(svgNS, 'circle');
    coinShadow.setAttribute('cx', String(cx + offset));
    coinShadow.setAttribute('cy', '110');
    coinShadow.setAttribute('r', '15');
    coinShadow.setAttribute('fill', '#b45309');
    svg.appendChild(coinShadow);

    const coin = document.createElementNS(svgNS, 'circle');
    coin.setAttribute('cx', String(cx + offset));
    coin.setAttribute('cy', '107');
    coin.setAttribute('r', '15');
    coin.setAttribute('fill', '#f59e0b');
    coin.setAttribute('stroke', '#fef3c7');
    coin.setAttribute('stroke-width', '2');
    svg.appendChild(coin);

    const coinInner = document.createElementNS(svgNS, 'circle');
    coinInner.setAttribute('cx', String(cx + offset));
    coinInner.setAttribute('cy', '107');
    coinInner.setAttribute('r', '9');
    coinInner.setAttribute('fill', 'none');
    coinInner.setAttribute('stroke', '#d97706');
    coinInner.setAttribute('stroke-width', '1.5');
    svg.appendChild(coinInner);
  });
});

const labelTop = document.createElementNS(svgNS, 'text');
labelTop.setAttribute('x', '190');
labelTop.setAttribute('y', '22');
labelTop.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
labelTop.setAttribute('font-size', '22');
labelTop.setAttribute('font-weight', '700');
labelTop.setAttribute('fill', '#0f172a');
labelTop.setAttribute('text-anchor', 'middle');
labelTop.setAttribute('dominant-baseline', 'central');
labelTop.textContent = '6 ÷ 2 = ?';
svg.appendChild(labelTop);

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Quantas vezes o número 2 cabe inteiro dentro do número 6?' },
  { id: 'opt-2', text: 'Quanto sobra se tirarmos 2 de 6 apenas uma vez?' },
  { id: 'opt-3', text: 'Quantas vezes precisamos dobrar o número 6 para alcançar 2?' }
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
    title: 'Olhar certeiro',
    message: 'Dividir nada mais é do que medir quantas vezes uma quantidade menor cabe dentro de uma quantidade maior.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Pense na repetição',
    message: 'Subtrair uma única vez retira apenas uma parte. A divisão quer saber quantas dessas partes preenchem todo o total.'
  };
}
return {
  isCorrect: false,
  title: 'Reveja a ideia de grupo',
  message: 'Se você tem 6 objetos e quer formar pacotes de 2, o que você procura descobrir sobre esses pacotes?'
};
}
    },
    {
      stepId: "step-2-encaixando-fatias",
      stepType: "svg_interactive",
      title: "Fatias na bandeja",
      pedagogicalIntent: "Vivenciar sensorialmente que duas fatias de um quarto cobrem perfeitamente uma área de uma metade.",
      hook: "Uma assadeira retangular tem exatamente metade do seu espaço ocupada por uma torta.",
      instruction: "Arraste as fatias menores de um quarto da bancada até a assadeira para descobrir quantas delas preenchem exatamente essa metade.",
      fillBlankTarget: "",
      initialState: {"placedSlicesCount": 0, "targetAreaFilled": false, "sliceLocations": [null, null, null, null]},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
if (!Array.isArray(state.sliceLocations)) {
  state.sliceLocations = [null, null, null, null];
}

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '440px';
svg.style.margin = '0 auto';
svg.style.display = 'block';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

const trayShadow = document.createElementNS(svgNS, 'rect');
trayShadow.setAttribute('x', '22');
trayShadow.setAttribute('y', '36');
trayShadow.setAttribute('width', '336');
trayShadow.setAttribute('height', '96');
trayShadow.setAttribute('rx', '14');
trayShadow.setAttribute('fill', '#0f172a');
svg.appendChild(trayShadow);

const trayRim = document.createElementNS(svgNS, 'rect');
trayRim.setAttribute('x', '22');
trayRim.setAttribute('y', '30');
trayRim.setAttribute('width', '336');
trayRim.setAttribute('height', '96');
trayRim.setAttribute('rx', '14');
trayRim.setAttribute('fill', '#1e293b');
svg.appendChild(trayRim);

const trayInner = document.createElementNS(svgNS, 'rect');
trayInner.setAttribute('x', '30');
trayInner.setAttribute('y', '38');
trayInner.setAttribute('width', '320');
trayInner.setAttribute('height', '80');
trayInner.setAttribute('rx', '8');
trayInner.setAttribute('fill', '#f8fafc');
svg.appendChild(trayInner);

const halfZone = document.createElementNS(svgNS, 'rect');
halfZone.setAttribute('x', '30');
halfZone.setAttribute('y', '38');
halfZone.setAttribute('width', '160');
halfZone.setAttribute('height', '80');
halfZone.setAttribute('rx', '8');
halfZone.setAttribute('fill', '#eff6ff');
svg.appendChild(halfZone);

const halfLabelTop = document.createElementNS(svgNS, 'text');
halfLabelTop.setAttribute('x', '110');
halfLabelTop.setAttribute('y', '16');
halfLabelTop.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
halfLabelTop.setAttribute('font-size', '18');
halfLabelTop.setAttribute('font-weight', '700');
halfLabelTop.setAttribute('fill', '#2563eb');
halfLabelTop.setAttribute('text-anchor', 'middle');
halfLabelTop.setAttribute('dominant-baseline', 'central');
halfLabelTop.textContent = '1/2 da assadeira';
svg.appendChild(halfLabelTop);

const midLine = document.createElementNS(svgNS, 'line');
midLine.setAttribute('x1', '190');
midLine.setAttribute('y1', '34');
midLine.setAttribute('x2', '190');
midLine.setAttribute('y2', '122');
midLine.setAttribute('stroke', '#334155');
midLine.setAttribute('stroke-width', '3');
svg.appendChild(midLine);

for (let s = 1; s < 4; s++) {
  if (s === 2) continue;
  const guideLine = document.createElementNS(svgNS, 'line');
  guideLine.setAttribute('x1', String(30 + s * 80));
  guideLine.setAttribute('y1', '38');
  guideLine.setAttribute('x2', String(30 + s * 80));
  guideLine.setAttribute('y2', '118');
  guideLine.setAttribute('stroke', '#cbd5e1');
  guideLine.setAttribute('stroke-width', '1.5');
  guideLine.setAttribute('stroke-dasharray', '4,4');
  svg.appendChild(guideLine);
}

const traySlots = [
  { idx: 0, x: 30, y: 38 },
  { idx: 1, x: 110, y: 38 },
  { idx: 2, x: 190, y: 38 },
  { idx: 3, x: 270, y: 38 }
];

traySlots.forEach(slot => {
  const hitSlot = document.createElementNS(svgNS, 'rect');
  hitSlot.setAttribute('x', String(slot.x));
  hitSlot.setAttribute('y', String(slot.y));
  hitSlot.setAttribute('width', '80');
  hitSlot.setAttribute('height', '80');
  hitSlot.setAttribute('fill', 'transparent');
  hitSlot.style.cursor = 'pointer';
  hitSlot.addEventListener('click', () => {
    const occupiedSlice = state.sliceLocations.indexOf(slot.idx);
    if (occupiedSlice !== -1) {
      state.sliceLocations[occupiedSlice] = null;
      helpers.playSound('release');
      syncAndRender();
    } else {
      const freeSlice = state.sliceLocations.indexOf(null);
      if (freeSlice !== -1) {
        state.sliceLocations[freeSlice] = slot.idx;
        helpers.playSound('snap');
        syncAndRender();
      }
    }
  });
  svg.appendChild(hitSlot);
});

const benchShelf = document.createElementNS(svgNS, 'rect');
benchShelf.setAttribute('x', '16');
benchShelf.setAttribute('y', '162');
benchShelf.setAttribute('width', '348');
benchShelf.setAttribute('height', '84');
benchShelf.setAttribute('rx', '12');
benchShelf.setAttribute('fill', '#f1f5f9');
benchShelf.setAttribute('stroke', '#cbd5e1');
benchShelf.setAttribute('stroke-width', '2');
benchShelf.setAttribute('stroke-dasharray', '5,5');
svg.appendChild(benchShelf);

const poolPositions = [
  { x: 26, y: 170 },
  { x: 112, y: 170 },
  { x: 198, y: 170 },
  { x: 284, y: 170 }
];

function syncStateValues() {
  const placedInTray = state.sliceLocations.filter(loc => loc !== null);
  const placedInLeftHalf = state.sliceLocations.filter(loc => loc === 0 || loc === 1);
  const placedInRightHalf = state.sliceLocations.filter(loc => loc === 2 || loc === 3);
  state.placedSlicesCount = placedInTray.length;
  state.targetAreaFilled = (placedInLeftHalf.length === 2 && placedInRightHalf.length === 0);
  onInteract(Object.assign({}, state));
}

function syncAndRender() {
  syncStateValues();
  renderSlices();
}

const slicesLayer = document.createElementNS(svgNS, 'g');
svg.appendChild(slicesLayer);

function renderSlices() {
  slicesLayer.innerHTML = '';
  for (let i = 0; i < 4; i++) {
    const loc = state.sliceLocations[i];
    const pos = loc !== null ? traySlots[loc] : poolPositions[i];
    const g = document.createElementNS(svgNS, 'g');
    g.style.cursor = 'grab';
    g.style.touchAction = 'none';

    const shadow = document.createElementNS(svgNS, 'rect');
    shadow.setAttribute('x', String(pos.x + 3));
    shadow.setAttribute('y', String(pos.y + 6));
    shadow.setAttribute('width', '74');
    shadow.setAttribute('height', '68');
    shadow.setAttribute('rx', '8');
    shadow.setAttribute('fill', '#1e40af');
    g.appendChild(shadow);

    const piece = document.createElementNS(svgNS, 'rect');
    piece.setAttribute('x', String(pos.x + 3));
    piece.setAttribute('y', String(pos.y + 3));
    piece.setAttribute('width', '74');
    piece.setAttribute('height', '68');
    piece.setAttribute('rx', '8');
    piece.setAttribute('fill', '#2563eb');
    piece.setAttribute('stroke', '#ffffff');
    piece.setAttribute('stroke-width', '2');
    g.appendChild(piece);

    const txt = document.createElementNS(svgNS, 'text');
    txt.setAttribute('x', String(pos.x + 40));
    txt.setAttribute('y', String(pos.y + 37));
    txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    txt.setAttribute('font-size', '20');
    txt.setAttribute('font-weight', '700');
    txt.setAttribute('fill', '#ffffff');
    txt.setAttribute('text-anchor', 'middle');
    txt.setAttribute('dominant-baseline', 'central');
    txt.textContent = '1/4';
    g.appendChild(txt);

    let startX = 0;
    let startY = 0;
    let dragging = false;
    let moved = false;

    g.addEventListener('pointerdown', e => {
      e.preventDefault();
      e.stopPropagation();
      g.setPointerCapture(e.pointerId);
      const pt = svg.createSVGPoint();
      pt.x = e.clientX;
      pt.y = e.clientY;
      const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
      startX = svgP.x;
      startY = svgP.y;
      dragging = true;
      moved = false;
      helpers.playSound('grab');
      slicesLayer.appendChild(g);
    });

    g.addEventListener('pointermove', e => {
      if (!dragging) return;
      const pt = svg.createSVGPoint();
      pt.x = e.clientX;
      pt.y = e.clientY;
      const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
      const dx = svgP.x - startX;
      const dy = svgP.y - startY;
      if (Math.hypot(dx, dy) > 6) moved = true;
      g.setAttribute('transform', 'translate(' + dx + ',' + dy + ')');
    });

    g.addEventListener('pointerup', e => {
      if (!dragging) return;
      dragging = false;
      g.releasePointerCapture(e.pointerId);
      const pt = svg.createSVGPoint();
      pt.x = e.clientX;
      pt.y = e.clientY;
      const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());

      if (!moved) {
        if (state.sliceLocations[i] === null) {
          const targetSlot = [0, 1, 2, 3].find(sIdx => !state.sliceLocations.includes(sIdx));
          if (targetSlot !== undefined) {
            state.sliceLocations[i] = targetSlot;
            helpers.playSound('snap');
          }
        } else {
          state.sliceLocations[i] = null;
          helpers.playSound('release');
        }
        syncAndRender();
        return;
      }

      if (svgP.y < 142 && svgP.x >= 20 && svgP.x <= 360) {
        let bestSlot = Math.floor((svgP.x - 30) / 80);
        bestSlot = Math.max(0, Math.min(3, bestSlot));
        const existingOwner = state.sliceLocations.indexOf(bestSlot);
        if (existingOwner !== -1 && existingOwner !== i) {
          const freeSlot = [0, 1, 2, 3].find(sIdx => !state.sliceLocations.includes(sIdx));
          if (freeSlot !== undefined) {
            state.sliceLocations[i] = freeSlot;
            helpers.playSound('snap');
          } else {
            state.sliceLocations[i] = null;
            helpers.playSound('release');
          }
        } else {
          state.sliceLocations[i] = bestSlot;
          helpers.playSound('snap');
        }
      } else {
        state.sliceLocations[i] = null;
        helpers.playSound('release');
      }
      syncAndRender();
    });

    slicesLayer.appendChild(g);
  }
}

renderSlices();
containerEl.appendChild(svg);
},
      validate: function(state) {
const count = state ? (state.placedSlicesCount || 0) : 0;
const filled = state ? Boolean(state.targetAreaFilled) : false;

if (count === 2 && filled) {
  return {
    isCorrect: true,
    title: 'Encaixe perfeito',
    message: 'Você acabou de provar fisicamente que dentro de um meio cabem exatamente duas fatias de um quarto.'
  };
}
if (count === 1) {
  return {
    isCorrect: false,
    title: 'Espaço restante',
    message: 'Ainda há espaço livre na metade da assadeira. Será que cabe mais uma fatia do mesmo tamanho?'
  };
}
if (count >= 3) {
  return {
    isCorrect: false,
    title: 'Transbordando',
    message: 'A terceira fatia ultrapassa a marca de metade da assadeira. Queremos cobrir apenas o espaço da metade.'
  };
}
return {
  isCorrect: false,
  title: 'Observe o espaço',
  message: 'Ajuste as peças para cobrir com precisão toda a área demarcada de metade da assadeira, sem faltar nem sobrar.'
};
}
    },
    {
      stepId: "step-3-a-conta-da-torta",
      stepType: "fill_in_the_blank",
      title: "Traduzindo para números",
      pedagogicalIntent: "Traduzir a observação visual do passo anterior para a notação da divisão: 1/2 dividido por 1/4 é igual a 2.",
      hook: "Se você acabou de verificar quantas fatias de um quarto cabem em uma metade, você já sabe o resultado dessa divisão.",
      instruction: "Digite o valor numérico que responde: quanto é 1/2 dividido por 1/4?",
      fillBlankTarget: "2",
      initialState: {"input_value": "", "error_count": 0},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 180');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.margin = '0 auto 16px auto';
svg.style.display = 'block';

const braceLine = document.createElementNS(svgNS, 'path');
braceLine.setAttribute('d', 'M 50 48 L 50 38 L 330 38 L 330 48');
braceLine.setAttribute('fill', 'none');
braceLine.setAttribute('stroke', '#334155');
braceLine.setAttribute('stroke-width', '2.5');
svg.appendChild(braceLine);

const topText = document.createElementNS(svgNS, 'text');
topText.setAttribute('x', '190');
topText.setAttribute('y', '20');
topText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
topText.setAttribute('font-size', '20');
topText.setAttribute('font-weight', '700');
topText.setAttribute('fill', '#0f172a');
topText.setAttribute('text-anchor', 'middle');
topText.setAttribute('dominant-baseline', 'central');
topText.textContent = 'Espaço total: 1/2';
svg.appendChild(topText);

const barShadow = document.createElementNS(svgNS, 'rect');
barShadow.setAttribute('x', '50');
barShadow.setAttribute('y', '64');
barShadow.setAttribute('width', '280');
barShadow.setAttribute('height', '86');
barShadow.setAttribute('rx', '14');
barShadow.setAttribute('fill', '#0f172a');
svg.appendChild(barShadow);

const barFrame = document.createElementNS(svgNS, 'rect');
barFrame.setAttribute('x', '50');
barFrame.setAttribute('y', '58');
barFrame.setAttribute('width', '280');
barFrame.setAttribute('height', '86');
barFrame.setAttribute('rx', '14');
barFrame.setAttribute('fill', '#1e293b');
svg.appendChild(barFrame);

const leftSlice = document.createElementNS(svgNS, 'rect');
leftSlice.setAttribute('x', '58');
leftSlice.setAttribute('y', '66');
leftSlice.setAttribute('width', '130');
leftSlice.setAttribute('height', '70');
leftSlice.setAttribute('rx', '8');
leftSlice.setAttribute('fill', '#2563eb');
svg.appendChild(leftSlice);

const rightSlice = document.createElementNS(svgNS, 'rect');
rightSlice.setAttribute('x', '192');
rightSlice.setAttribute('y', '66');
rightSlice.setAttribute('width', '130');
rightSlice.setAttribute('height', '70');
rightSlice.setAttribute('rx', '8');
rightSlice.setAttribute('fill', '#2563eb');
svg.appendChild(rightSlice);

[123, 257].forEach(cx => {
  const lbl = document.createElementNS(svgNS, 'text');
  lbl.setAttribute('x', String(cx));
  lbl.setAttribute('y', '101');
  lbl.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  lbl.setAttribute('font-size', '24');
  lbl.setAttribute('font-weight', '700');
  lbl.setAttribute('fill', '#ffffff');
  lbl.setAttribute('text-anchor', 'middle');
  lbl.setAttribute('dominant-baseline', 'central');
  lbl.textContent = '1/4';
  svg.appendChild(lbl);
});

containerEl.appendChild(svg);

const box = document.createElement('div');
box.className = 'statement-quote';
box.style.display = 'flex';
box.style.alignItems = 'center';
box.style.justifyContent = 'center';
box.style.gap = '12px';
box.style.fontSize = '22px';
box.style.fontWeight = '700';

const eqLabel = document.createElement('span');
eqLabel.textContent = '1/2 ÷ 1/4 =';
box.appendChild(eqLabel);

const input = document.createElement('input');
input.type = 'text';
input.inputMode = 'numeric';
input.value = state.input_value || '';
input.placeholder = '?';
input.style.width = '96px';
input.style.height = '50px';
input.style.textAlign = 'center';
input.style.fontSize = '22px';
input.style.fontWeight = '700';
input.style.border = '2px solid #cbd5e1';
input.style.borderRadius = '10px';
input.style.backgroundColor = '#ffffff';
input.style.color = '#0f172a';

input.addEventListener('input', e => {
  state.input_value = e.target.value;
  onInteract(Object.assign({}, state, { input_value: e.target.value }));
});

input.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    document.getElementById('btnCheckAnswer')?.click();
  }
});

box.appendChild(input);
containerEl.appendChild(box);
},
      validate: function(state) {
const rawVal = (state.input_value || state.input || '').trim().toLowerCase();
const normalizedVal = rawVal.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

if (!normalizedVal) {
  return {
    isCorrect: false,
    title: 'Campo vazio',
    message: 'Digite um valor numérico para responder à divisão.'
  };
}

if (normalizedVal === '2') {
  return {
    isCorrect: true,
    title: 'Raciocínio exato',
    message: 'Como a fatia de um quarto cabe exatamente duas vezes dentro de uma metade, 1/2 dividido por 1/4 resulta em 2.'
  };
}

state.error_count = (state.error_count || 0) + 1;
if (state.error_count >= 3) {
  return {
    isCorrect: false,
    advance: true,
    title: 'Resposta Correta',
    message: 'A resposta correta é: 2. Como a fatia de um quarto cabe exatamente duas vezes dentro de uma metade, 1/2 dividido por 1/4 resulta em 2.'
  };
}

if (normalizedVal === '1/8' || normalizedVal === '0,125' || normalizedVal === '0.125') {
  return {
    isCorrect: false,
    title: 'Cuidado com o tamanho',
    message: 'Na lição passada vimos que fatiar a fatia cria pedacinhos menores. Aqui estamos contando quantas fatias inteiras couberam na bandeja.'
  };
}

if (normalizedVal === '1/2' || normalizedVal === '0,5' || normalizedVal === '0.5') {
  return {
    isCorrect: false,
    title: 'Pense na contagem',
    message: 'Lembre-se de quantas fatias de um quarto você precisou colocar na assadeira para completar a metade.'
  };
}

return {
  isCorrect: false,
  title: 'Conte os pedaços',
  message: 'A pergunta da divisão busca o total de peças menores que preenchem o espaço maior.'
};
}
    },
    {
      stepId: "step-4-o-mito-do-resultado-menor",
      stepType: "conceptual_screen",
      title: "Dividir nem sempre encolhe",
      pedagogicalIntent: "Desconstruir a crença errônea de que toda divisão precisa obrigatoriamente gerar uma resposta menor do que os números iniciais.",
      hook: "Muitas pessoas acham que dividir sempre faz o número diminuir. Com frações, algo surpreendente acontece.",
      instruction: "Compreenda como medir porções pequenas altera o resultado final da nossa contagem.",
      fillBlankTarget: "",
      initialState: {"viewed": true},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 250');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.margin = '0 auto 16px auto';
svg.style.display = 'block';

const defs = document.createElementNS(svgNS, 'defs');
const marker = document.createElementNS(svgNS, 'marker');
marker.setAttribute('id', 'arrowBlue');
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
svg.appendChild(defs);

const pitcherShadow = document.createElementNS(svgNS, 'rect');
pitcherShadow.setAttribute('x', '34');
pitcherShadow.setAttribute('y', '48');
pitcherShadow.setAttribute('width', '96');
pitcherShadow.setAttribute('height', '156');
pitcherShadow.setAttribute('rx', '16');
pitcherShadow.setAttribute('fill', '#0f172a');
svg.appendChild(pitcherShadow);

const pitcherBody = document.createElementNS(svgNS, 'rect');
pitcherBody.setAttribute('x', '34');
pitcherBody.setAttribute('y', '42');
pitcherBody.setAttribute('width', '96');
pitcherBody.setAttribute('height', '156');
pitcherBody.setAttribute('rx', '16');
pitcherBody.setAttribute('fill', '#1e293b');
svg.appendChild(pitcherBody);

const pitcherGlass = document.createElementNS(svgNS, 'rect');
pitcherGlass.setAttribute('x', '42');
pitcherGlass.setAttribute('y', '50');
pitcherGlass.setAttribute('width', '80');
pitcherGlass.setAttribute('height', '140');
pitcherGlass.setAttribute('rx', '10');
pitcherGlass.setAttribute('fill', '#f8fafc');
svg.appendChild(pitcherGlass);

const liquidPitcher = document.createElementNS(svgNS, 'rect');
liquidPitcher.setAttribute('x', '42');
liquidPitcher.setAttribute('y', '120');
liquidPitcher.setAttribute('width', '80');
liquidPitcher.setAttribute('height', '70');
liquidPitcher.setAttribute('rx', '8');
liquidPitcher.setAttribute('fill', '#2563eb');
svg.appendChild(liquidPitcher);

const pitcherMark = document.createElementNS(svgNS, 'line');
pitcherMark.setAttribute('x1', '42');
pitcherMark.setAttribute('y1', '120');
pitcherMark.setAttribute('x2', '122');
pitcherMark.setAttribute('y2', '120');
pitcherMark.setAttribute('stroke', '#93c5fd');
pitcherMark.setAttribute('stroke-width', '2');
pitcherMark.setAttribute('stroke-dasharray', '4,4');
svg.appendChild(pitcherMark);

const pitcherText = document.createElementNS(svgNS, 'text');
pitcherText.setAttribute('x', '82');
pitcherText.setAttribute('y', '155');
pitcherText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
pitcherText.setAttribute('font-size', '22');
pitcherText.setAttribute('font-weight', '700');
pitcherText.setAttribute('fill', '#ffffff');
pitcherText.setAttribute('text-anchor', 'middle');
pitcherText.setAttribute('dominant-baseline', 'central');
pitcherText.textContent = '1/2 L';
svg.appendChild(pitcherText);

const arrow1 = document.createElementNS(svgNS, 'path');
arrow1.setAttribute('d', 'M 142 120 Q 175 85 206 78');
arrow1.setAttribute('fill', 'none');
arrow1.setAttribute('stroke', '#2563eb');
arrow1.setAttribute('stroke-width', '3');
arrow1.setAttribute('marker-end', 'url(#arrowBlue)');
svg.appendChild(arrow1);

const arrow2 = document.createElementNS(svgNS, 'path');
arrow2.setAttribute('d', 'M 142 135 Q 175 168 206 172');
arrow2.setAttribute('fill', 'none');
arrow2.setAttribute('stroke', '#2563eb');
arrow2.setAttribute('stroke-width', '3');
arrow2.setAttribute('marker-end', 'url(#arrowBlue)');
svg.appendChild(arrow2);

[36, 134].forEach(cy => {
  const cupShadow = document.createElementNS(svgNS, 'rect');
  cupShadow.setAttribute('x', '220');
  cupShadow.setAttribute('y', String(cy + 5));
  cupShadow.setAttribute('width', '74');
  cupShadow.setAttribute('height', '76');
  cupShadow.setAttribute('rx', '12');
  cupShadow.setAttribute('fill', '#0f172a');
  svg.appendChild(cupShadow);

  const cupBody = document.createElementNS(svgNS, 'rect');
  cupBody.setAttribute('x', '220');
  cupBody.setAttribute('y', String(cy));
  cupBody.setAttribute('width', '74');
  cupBody.setAttribute('height', '76');
  cupBody.setAttribute('rx', '12');
  cupBody.setAttribute('fill', '#1e293b');
  svg.appendChild(cupBody);

  const cupLiquid = document.createElementNS(svgNS, 'rect');
  cupLiquid.setAttribute('x', '226');
  cupLiquid.setAttribute('y', String(cy + 14));
  cupLiquid.setAttribute('width', '62');
  cupLiquid.setAttribute('height', '56');
  cupLiquid.setAttribute('rx', '8');
  cupLiquid.setAttribute('fill', '#2563eb');
  svg.appendChild(cupLiquid);

  const cupText = document.createElementNS(svgNS, 'text');
  cupText.setAttribute('x', '257');
  cupText.setAttribute('y', String(cy + 42));
  cupText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  cupText.setAttribute('font-size', '18');
  cupText.setAttribute('font-weight', '700');
  cupText.setAttribute('fill', '#ffffff');
  cupText.setAttribute('text-anchor', 'middle');
  cupText.setAttribute('dominant-baseline', 'central');
  cupText.textContent = '1/4 L';
  svg.appendChild(cupText);
});

const badgeCircle = document.createElementNS(svgNS, 'circle');
badgeCircle.setAttribute('cx', '338');
badgeCircle.setAttribute('cy', '124');
badgeCircle.setAttribute('r', '26');
badgeCircle.setAttribute('fill', '#eff6ff');
badgeCircle.setAttribute('stroke', '#2563eb');
badgeCircle.setAttribute('stroke-width', '3');
svg.appendChild(badgeCircle);

const badgeNum = document.createElementNS(svgNS, 'text');
badgeNum.setAttribute('x', '338');
badgeNum.setAttribute('y', '124');
badgeNum.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
badgeNum.setAttribute('font-size', '28');
badgeNum.setAttribute('font-weight', '700');
badgeNum.setAttribute('fill', '#2563eb');
badgeNum.setAttribute('text-anchor', 'middle');
badgeNum.setAttribute('dominant-baseline', 'central');
badgeNum.textContent = '2';
svg.appendChild(badgeNum);

containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.textContent = 'Dividir não significa obrigatoriamente diminuir um valor. Quando dividimos por uma fração pequena, estamos contando quantas porções miúdas cabem no espaço que temos — e por isso a contagem final resulta em um número maior.';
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
      stepId: "step-5-fatias-ainda-menores",
      stepType: "multiple_choice",
      title: "Diminuindo o pedaço",
      pedagogicalIntent: "Generalizar a intuição deduzida aplicando o mesmo raciocínio de contagem para fatias de um oitavo dentro de um quarto.",
      hook: "Imagine agora que você tem uma fatia de 1/4 de torta e quer cortá-la em pedacinhos ainda menores, de 1/8.",
      instruction: "Pense no tamanho dos pedaços e deduza quanto deve ser o resultado de 1/4 dividido por 1/8.",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.margin = '0 auto 16px auto';
svg.style.display = 'block';

const cardShadow = document.createElementNS(svgNS, 'rect');
cardShadow.setAttribute('x', '40');
cardShadow.setAttribute('y', '26');
cardShadow.setAttribute('width', '300');
cardShadow.setAttribute('height', '172');
cardShadow.setAttribute('rx', '20');
cardShadow.setAttribute('fill', '#0f172a');
svg.appendChild(cardShadow);

const cardBase = document.createElementNS(svgNS, 'rect');
cardBase.setAttribute('x', '40');
cardBase.setAttribute('y', '20');
cardBase.setAttribute('width', '300');
cardBase.setAttribute('height', '172');
cardBase.setAttribute('rx', '20');
cardBase.setAttribute('fill', '#1e293b');
svg.appendChild(cardBase);

const innerBoard = document.createElementNS(svgNS, 'rect');
innerBoard.setAttribute('x', '52');
innerBoard.setAttribute('y', '32');
innerBoard.setAttribute('width', '276');
innerBoard.setAttribute('height', '148');
innerBoard.setAttribute('rx', '14');
innerBoard.setAttribute('fill', '#f8fafc');
svg.appendChild(innerBoard);

const sector1 = document.createElementNS(svgNS, 'path');
sector1.setAttribute('d', 'M 120 156 L 120 46 A 110 110 0 0 1 198 78 Z');
sector1.setAttribute('fill', '#2563eb');
sector1.setAttribute('stroke', '#ffffff');
sector1.setAttribute('stroke-width', '2');
svg.appendChild(sector1);

const sector2 = document.createElementNS(svgNS, 'path');
sector2.setAttribute('d', 'M 120 156 L 198 78 A 110 110 0 0 1 230 156 Z');
sector2.setAttribute('fill', '#93c5fd');
sector2.setAttribute('stroke', '#ffffff');
sector2.setAttribute('stroke-width', '2');
svg.appendChild(sector2);

const dashedCut = document.createElementNS(svgNS, 'line');
dashedCut.setAttribute('x1', '120');
dashedCut.setAttribute('y1', '156');
dashedCut.setAttribute('x2', '204');
dashedCut.setAttribute('y2', '72');
dashedCut.setAttribute('stroke', '#0f172a');
dashedCut.setAttribute('stroke-width', '2.5');
dashedCut.setAttribute('stroke-dasharray', '5,5');
svg.appendChild(dashedCut);

const lbl1 = document.createElementNS(svgNS, 'text');
lbl1.setAttribute('x', '148');
lbl1.setAttribute('y', '96');
lbl1.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
lbl1.setAttribute('font-size', '18');
lbl1.setAttribute('font-weight', '700');
lbl1.setAttribute('fill', '#ffffff');
lbl1.setAttribute('text-anchor', 'middle');
lbl1.setAttribute('dominant-baseline', 'central');
lbl1.textContent = '1/8';
svg.appendChild(lbl1);

const lbl2 = document.createElementNS(svgNS, 'text');
lbl2.setAttribute('x', '184');
lbl2.setAttribute('y', '132');
lbl2.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
lbl2.setAttribute('font-size', '18');
lbl2.setAttribute('font-weight', '700');
lbl2.setAttribute('fill', '#0f172a');
lbl2.setAttribute('text-anchor', 'middle');
lbl2.setAttribute('dominant-baseline', 'central');
lbl2.textContent = '1/8';
svg.appendChild(lbl2);

const totalTag = document.createElementNS(svgNS, 'text');
totalTag.setAttribute('x', '268');
totalTag.setAttribute('y', '76');
totalTag.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
totalTag.setAttribute('font-size', '22');
totalTag.setAttribute('font-weight', '700');
totalTag.setAttribute('fill', '#0f172a');
totalTag.setAttribute('text-anchor', 'middle');
totalTag.setAttribute('dominant-baseline', 'central');
totalTag.textContent = 'Total: 1/4';
svg.appendChild(totalTag);

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: '2, porque cabem exatamente dois oitavos dentro de um quarto.' },
  { id: 'opt-2', text: '1/2, porque oitavos são fatias que encolhem pela metade.' },
  { id: 'opt-3', text: '4, porque precisamos multiplicar as duas frações.' }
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
    title: 'Percepção afiada',
    message: 'Como cada oitavo é a metade de um quarto, precisamos de dois oitavos para formar um quarto inteiro. Por isso a resposta é 2.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Atenção ao que contamos',
    message: 'Não estamos calculando o tamanho da fatia final, mas sim contando quantas fatias pequenas preenchem o espaço disponível.'
  };
}
return {
  isCorrect: false,
  title: 'Pense no encaixe',
  message: 'Quantos pedacinhos de um oitavo você precisa juntar para obter o mesmo tamanho de um quarto?'
};
}
    },
    {
      stepId: "step-6-montando-a-sentenca",
      stepType: "formula_builder",
      title: "A estrutura da pergunta",
      pedagogicalIntent: "Formalizar a síntese matemática estruturando a operação completa a partir das grandezas deduzidas.",
      hook: "Toda a descoberta que fizemos pode ser escrita com símbolos matemáticos organizados com precisão.",
      instruction: "Monte a equação que expressa a pergunta: quantas vezes a fatia de 1/4 cabe dentro de 1/2?",
      fillBlankTarget: "",
      initialState: {"slots": {"slot-1": null, "slot-2": null, "slot-3": null}, "selectedToken": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
if (!state.slots) {
  state.slots = { 'slot-1': null, 'slot-2': null, 'slot-3': null };
}

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 110');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.margin = '0 auto 14px auto';
svg.style.display = 'block';

const barBg = document.createElementNS(svgNS, 'rect');
barBg.setAttribute('x', '50');
barBg.setAttribute('y', '24');
barBg.setAttribute('width', '280');
barBg.setAttribute('height', '62');
barBg.setAttribute('rx', '12');
barBg.setAttribute('fill', '#1e293b');
svg.appendChild(barBg);

const part1 = document.createElementNS(svgNS, 'rect');
part1.setAttribute('x', '56');
part1.setAttribute('y', '30');
part1.setAttribute('width', '132');
part1.setAttribute('height', '50');
part1.setAttribute('rx', '8');
part1.setAttribute('fill', '#2563eb');
svg.appendChild(part1);

const part2 = document.createElementNS(svgNS, 'rect');
part2.setAttribute('x', '192');
part2.setAttribute('y', '30');
part2.setAttribute('width', '132');
part2.setAttribute('height', '50');
part2.setAttribute('rx', '8');
part2.setAttribute('fill', '#2563eb');
svg.appendChild(part2);

[122, 258].forEach(cx => {
  const t = document.createElementNS(svgNS, 'text');
  t.setAttribute('x', String(cx));
  t.setAttribute('y', '55');
  t.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  t.setAttribute('font-size', '20');
  t.setAttribute('font-weight', '700');
  t.setAttribute('fill', '#ffffff');
  t.setAttribute('text-anchor', 'middle');
  t.setAttribute('dominant-baseline', 'central');
  t.textContent = '1/4';
  svg.appendChild(t);
});

containerEl.appendChild(svg);

const allTokens = ['1/2', '1/4', '2', '1/8', '4'];
const board = document.createElement('div');
board.className = 'formula-board';

const eqWrapper = document.createElement('div');
eqWrapper.className = 'formula-equation-wrapper';
eqWrapper.style.display = 'flex';
eqWrapper.style.alignItems = 'center';
eqWrapper.style.justifyContent = 'center';
eqWrapper.style.gap = '10px';
eqWrapper.style.flexWrap = 'wrap';

const pool = document.createElement('div');
pool.className = 'formula-tokens-pool';
pool.style.display = 'flex';
pool.style.alignItems = 'center';
pool.style.justifyContent = 'center';
pool.style.gap = '10px';
pool.style.flexWrap = 'wrap';
pool.style.marginTop = '16px';

function updateUI() {
  eqWrapper.innerHTML = '';
  pool.innerHTML = '';

  const structure = [
    { type: 'slot', id: 'slot-1' },
    { type: 'symbol', text: '÷' },
    { type: 'slot', id: 'slot-2' },
    { type: 'symbol', text: '=' },
    { type: 'slot', id: 'slot-3' }
  ];

  structure.forEach(item => {
    if (item.type === 'symbol') {
      const sym = document.createElement('span');
      sym.className = 'formula-symbol';
      sym.style.fontSize = '24px';
      sym.style.fontWeight = '700';
      sym.style.color = '#0f172a';
      sym.textContent = item.text;
      eqWrapper.appendChild(sym);
    } else {
      const slotEl = document.createElement('button');
      slotEl.type = 'button';
      slotEl.className = 'formula-slot';
      slotEl.setAttribute('data-slot-id', item.id);
      slotEl.style.minWidth = '68px';
      slotEl.style.minHeight = '50px';
      slotEl.style.fontSize = '20px';
      slotEl.style.fontWeight = '700';
      slotEl.style.cursor = 'pointer';
      const currentVal = state.slots[item.id];
      if (currentVal) {
        slotEl.textContent = currentVal;
        slotEl.style.backgroundColor = '#eff6ff';
        slotEl.style.border = '2px solid #2563eb';
        slotEl.style.color = '#2563eb';
      } else {
        slotEl.textContent = '?';
        slotEl.style.backgroundColor = '#f8fafc';
        slotEl.style.border = '2px dashed #cbd5e1';
        slotEl.style.color = '#94a3b8';
      }
      slotEl.addEventListener('click', () => {
        if (state.selectedToken) {
          Object.keys(state.slots).forEach(k => {
            if (state.slots[k] === state.selectedToken) state.slots[k] = null;
          });
          state.slots[item.id] = state.selectedToken;
          state.selectedToken = null;
          helpers.playSound('snap');
          onInteract(Object.assign({}, state));
          updateUI();
        } else if (state.slots[item.id]) {
          state.slots[item.id] = null;
          helpers.playSound('release');
          onInteract(Object.assign({}, state));
          updateUI();
        }
      });
      eqWrapper.appendChild(slotEl);
    }
  });

  const usedTokens = Object.values(state.slots).filter(Boolean);
  allTokens.forEach(tok => {
    if (usedTokens.includes(tok)) return;
    const tokenBtn = document.createElement('button');
    tokenBtn.type = 'button';
    tokenBtn.className = 'formula-token' + (state.selectedToken === tok ? ' selected' : '');
    tokenBtn.style.minWidth = '64px';
    tokenBtn.style.minHeight = '48px';
    tokenBtn.style.fontSize = '19px';
    tokenBtn.style.fontWeight = '700';
    tokenBtn.style.cursor = 'pointer';
    tokenBtn.textContent = tok;
    tokenBtn.addEventListener('click', () => {
      if (state.selectedToken === tok) {
        state.selectedToken = null;
        helpers.playSound('release');
      } else {
        state.selectedToken = tok;
        helpers.playSound('grab');
      }
      onInteract(Object.assign({}, state));
      updateUI();
    });
    pool.appendChild(tokenBtn);
  });
}

updateUI();
board.appendChild(eqWrapper);
board.appendChild(pool);
containerEl.appendChild(board);
},
      validate: function(state) {
const slots = (state && state.slots) ? state.slots : {};
if (!slots['slot-1'] || !slots['slot-2'] || !slots['slot-3']) {
  return {
    isCorrect: false,
    title: 'Fórmula incompleta',
    message: 'Preencha todos os espaços da equação antes de verificar.'
  };
}

if (slots['slot-1'] === '1/2' && slots['slot-2'] === '1/4' && slots['slot-3'] === '2') {
  return {
    isCorrect: true,
    title: 'Equação completa',
    message: 'Você expressou perfeitamente o princípio da divisão: pegar o espaço inicial de 1/2, medir com pedaços de 1/4 e encontrar o total de 2 fatias.'
  };
}

if (slots['slot-1'] === '1/4' && slots['slot-2'] === '1/2') {
  return {
    isCorrect: false,
    title: 'Quem cabe em quem?',
    message: 'O primeiro número indica a quantidade total que temos, e o segundo número indica o tamanho da régua ou fatia com a qual estamos medindo.'
  };
}

return {
  isCorrect: false,
  title: 'Revise as posições',
  message: 'Coloque a quantidade que tínhamos no início no primeiro espaço, o tamanho da fatia que foi medida no segundo, e o total obtido no resultado.'
};
}
    }
  ]
};
