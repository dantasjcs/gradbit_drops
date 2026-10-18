/**
 * Módulo de Lição Interativa: Contando os Pedaços Selecionados
 * Curso: o-sentido-da-partilha
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "o-sentido-da-partilha",
  lessonId: "contando-os-pedacos",
  title: "Contando os Pedaços Selecionados",
  description: "Descubra como o número superior da fração registra a quantidade exata de partes selecionadas e compreenda a anatomia completa de uma partilha justa.",
  steps: [
    {
      stepId: "step-1-selecao-visual",
      stepType: "svg_interactive",
      title: "Separando porções no prato",
      pedagogicalIntent: "Experimentar concretamente a ação física de coletar fatias individuais de um todo já particionado, percebendo que a quantidade selecionada varia livremente enquanto a divisão básica permanece fixa.",
      hook: "Na lição anterior, você viu que o número de baixo define em quantas partes iguais o bolo foi cortado. Mas o que acontece quando decidimos quantas dessas fatias vamos realmente comer?",
      instruction: "Toque nas fatias do bolo para selecionar exatamente 3 pedaços para colocar no prato de servir.",
      fillBlankTarget: "",
      initialState: {"selectedSlices": []},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
if (!Array.isArray(state.selectedSlices)) state.selectedSlices = [];

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 250');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto';
svg.style.userSelect = 'none';

function polarToCartesian(cx, cy, r, angleInDegrees) {
  const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
  return {
    x: cx + (r * Math.cos(angleInRadians)),
    y: cy + (r * Math.sin(angleInRadians))
  };
}

function createSlicePath(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
  return [
    'M', cx, cy,
    'L', start.x.toFixed(2), start.y.toFixed(2),
    'A', r, r, 0, largeArcFlag, 0, end.x.toFixed(2), end.y.toFixed(2),
    'Z'
  ].join(' ');
}

function renderScene() {
  svg.innerHTML = '';

  // Sombra e Prato Principal (Esquerda)
  const mainShadow = document.createElementNS(svgNS, 'circle');
  mainShadow.setAttribute('cx', '105');
  mainShadow.setAttribute('cy', '118');
  mainShadow.setAttribute('r', '84');
  mainShadow.setAttribute('fill', '#cbd5e1');
  svg.appendChild(mainShadow);

  const mainPlate = document.createElementNS(svgNS, 'circle');
  mainPlate.setAttribute('cx', '105');
  mainPlate.setAttribute('cy', '112');
  mainPlate.setAttribute('r', '84');
  mainPlate.setAttribute('fill', '#f8fafc');
  mainPlate.setAttribute('stroke', '#94a3b8');
  mainPlate.setAttribute('stroke-width', '2');
  svg.appendChild(mainPlate);

  const mainInner = document.createElementNS(svgNS, 'circle');
  mainInner.setAttribute('cx', '105');
  mainInner.setAttribute('cy', '112');
  mainInner.setAttribute('r', '74');
  mainInner.setAttribute('fill', '#f1f5f9');
  svg.appendChild(mainInner);

  // Sombra e Prato de Servir (Direita)
  const serveShadow = document.createElementNS(svgNS, 'circle');
  serveShadow.setAttribute('cx', '285');
  serveShadow.setAttribute('cy', '118');
  serveShadow.setAttribute('r', '76');
  serveShadow.setAttribute('fill', '#cbd5e1');
  svg.appendChild(serveShadow);

  const servePlate = document.createElementNS(svgNS, 'circle');
  servePlate.setAttribute('cx', '285');
  servePlate.setAttribute('cy', '112');
  servePlate.setAttribute('r', '76');
  servePlate.setAttribute('fill', '#f8fafc');
  servePlate.setAttribute('stroke', '#94a3b8');
  servePlate.setAttribute('stroke-width', '2');
  svg.appendChild(servePlate);

  const serveInner = document.createElementNS(svgNS, 'circle');
  serveInner.setAttribute('cx', '285');
  serveInner.setAttribute('cy', '112');
  serveInner.setAttribute('r', '64');
  serveInner.setAttribute('fill', '#f1f5f9');
  serveInner.setAttribute('stroke', '#cbd5e1');
  serveInner.setAttribute('stroke-width', '1.5');
  serveInner.setAttribute('stroke-dasharray', '4,4');
  svg.appendChild(serveInner);

  // 6 Fatias no Prato Principal
  for (let i = 0; i < 6; i++) {
    const startAngle = i * 60;
    const endAngle = (i + 1) * 60;
    const isSelected = state.selectedSlices.includes(i);

    const g = document.createElementNS(svgNS, 'g');
    g.style.cursor = 'pointer';
    g.setAttribute('class', 'interactive-piece');

    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', createSlicePath(105, 112, 68, startAngle, endAngle));
    path.setAttribute('fill', isSelected ? '#eff6ff' : '#e2e8f0');
    path.setAttribute('stroke', isSelected ? '#93c5fd' : '#64748b');
    path.setAttribute('stroke-width', '2');
    if (isSelected) {
      path.setAttribute('stroke-dasharray', '4,3');
    }
    g.appendChild(path);

    if (!isSelected) {
      const midAngle = startAngle + 30;
      const berryPos = polarToCartesian(105, 112, 42, midAngle);
      const berry = document.createElementNS(svgNS, 'circle');
      berry.setAttribute('cx', berryPos.x.toFixed(2));
      berry.setAttribute('cy', berryPos.y.toFixed(2));
      berry.setAttribute('r', '5');
      berry.setAttribute('fill', '#94a3b8');
      g.appendChild(berry);
    }

    g.addEventListener('click', () => {
      helpers.playSound('click');
      const idx = state.selectedSlices.indexOf(i);
      if (idx >= 0) {
        state.selectedSlices.splice(idx, 1);
      } else {
        state.selectedSlices.push(i);
      }
      onInteract(Object.assign({}, state, { selectedSlices: state.selectedSlices.slice() }));
      renderScene();
    });

    svg.appendChild(g);
  }

  // Réplicas das Fatias Selecionadas no Prato de Servir
  state.selectedSlices.forEach((sliceIndex) => {
    const startAngle = sliceIndex * 60;
    const endAngle = (sliceIndex + 1) * 60;
    const midAngle = startAngle + 30;
    const offset = polarToCartesian(0, 0, 3, midAngle);

    const gServe = document.createElementNS(svgNS, 'g');
    gServe.style.cursor = 'pointer';
    gServe.setAttribute('class', 'interactive-piece');

    const pathServe = document.createElementNS(svgNS, 'path');
    pathServe.setAttribute('d', createSlicePath(285 + offset.x, 112 + offset.y, 58, startAngle, endAngle));
    pathServe.setAttribute('fill', '#2563eb');
    pathServe.setAttribute('stroke', '#ffffff');
    pathServe.setAttribute('stroke-width', '2');
    gServe.appendChild(pathServe);

    const berryPos = polarToCartesian(285 + offset.x, 112 + offset.y, 35, midAngle);
    const berry = document.createElementNS(svgNS, 'circle');
    berry.setAttribute('cx', berryPos.x.toFixed(2));
    berry.setAttribute('cy', berryPos.y.toFixed(2));
    berry.setAttribute('r', '4.5');
    berry.setAttribute('fill', '#93c5fd');
    gServe.appendChild(berry);

    gServe.addEventListener('click', () => {
      helpers.playSound('click');
      const idx = state.selectedSlices.indexOf(sliceIndex);
      if (idx >= 0) {
        state.selectedSlices.splice(idx, 1);
      }
      onInteract(Object.assign({}, state, { selectedSlices: state.selectedSlices.slice() }));
      renderScene();
    });

    svg.appendChild(gServe);
  });

  // Seta direcional sutil no centro
  const arrowPath = document.createElementNS(svgNS, 'path');
  arrowPath.setAttribute('d', 'M 192 112 L 204 112 M 200 107 L 205 112 L 200 117');
  arrowPath.setAttribute('stroke', '#94a3b8');
  arrowPath.setAttribute('stroke-width', '2.5');
  arrowPath.setAttribute('stroke-linecap', 'round');
  arrowPath.setAttribute('stroke-linejoin', 'round');
  arrowPath.setAttribute('fill', 'none');
  svg.appendChild(arrowPath);

  // Placar inferior dentro do SVG
  const badgeShadow = document.createElementNS(svgNS, 'rect');
  badgeShadow.setAttribute('x', '95');
  badgeShadow.setAttribute('y', '211');
  badgeShadow.setAttribute('width', '190');
  badgeShadow.setAttribute('height', '34');
  badgeShadow.setAttribute('rx', '10');
  badgeShadow.setAttribute('fill', '#0f172a');
  svg.appendChild(badgeShadow);

  const badgeBg = document.createElementNS(svgNS, 'rect');
  badgeBg.setAttribute('x', '95');
  badgeBg.setAttribute('y', '208');
  badgeBg.setAttribute('width', '190');
  badgeBg.setAttribute('height', '34');
  badgeBg.setAttribute('rx', '10');
  badgeBg.setAttribute('fill', '#1e293b');
  svg.appendChild(badgeBg);

  const countText = document.createElementNS(svgNS, 'text');
  countText.setAttribute('x', '190');
  countText.setAttribute('y', '225');
  countText.setAttribute('fill', '#f8fafc');
  countText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  countText.setAttribute('font-size', '18');
  countText.setAttribute('font-weight', '700');
  countText.setAttribute('text-anchor', 'middle');
  countText.setAttribute('dominant-baseline', 'central');
  countText.textContent = 'Pedaços no prato: ' + state.selectedSlices.length;
  svg.appendChild(countText);
}

renderScene();
containerEl.appendChild(svg);
},
      validate: function(state) {
const count = Array.isArray(state.selectedSlices) ? state.selectedSlices.length : 0;
if (count === 3) {
  return {
    isCorrect: true,
    title: 'Contagem precisa',
    message: 'Você separou 3 partes de um total de 6 pedaços iguais. O bolo continuou dividido em sextos, mas a sua escolha isolou exatamente 3 dessas unidades.'
  };
}
if (count < 3) {
  return {
    isCorrect: false,
    title: 'Observe a porção no prato',
    message: 'Conte quantas fatias você transferiu até agora. Precisamos reunir exatamente 3 unidades no prato de servir.'
  };
}
return {
  isCorrect: false,
  title: 'Quantidade além do pedido',
  message: 'Você retirou mais fatias do que o necessário. Toque nas fatias excedentes para devolvê-las ao prato principal e manter apenas 3.'
};
}
    },
    {
      stepId: "step-2-o-que-mudou",
      stepType: "multiple_choice",
      title: "O papel de cada número",
      pedagogicalIntent: "Diferenciar a contagem de fatias selecionadas (que varia com a escolha) da estrutura de corte da peça (que permanece fixa em 6 partes).",
      hook: "Ao separar as fatias no passo anterior, algo permaneceu idêntico e algo mudou na mesa.",
      instruction: "Analise a situação da etapa anterior e identifique o que o número 3 realmente representa.",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 12px auto';

function polarToCartesian(cx, cy, r, angleInDegrees) {
  const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
  return {
    x: cx + (r * Math.cos(angleInRadians)),
    y: cy + (r * Math.sin(angleInRadians))
  };
}

function createSlicePath(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  return [
    'M', cx, cy,
    'L', start.x.toFixed(2), start.y.toFixed(2),
    'A', r, r, 0, '0', 0, end.x.toFixed(2), end.y.toFixed(2),
    'Z'
  ].join(' ');
}

// Prato Editorial Flat
const plateShadow = document.createElementNS(svgNS, 'circle');
plateShadow.setAttribute('cx', '135');
plateShadow.setAttribute('cy', '116');
plateShadow.setAttribute('r', '86');
plateShadow.setAttribute('fill', '#cbd5e1');
svg.appendChild(plateShadow);

const plateBase = document.createElementNS(svgNS, 'circle');
plateBase.setAttribute('cx', '135');
plateBase.setAttribute('cy', '110');
plateBase.setAttribute('r', '86');
plateBase.setAttribute('fill', '#f8fafc');
plateBase.setAttribute('stroke', '#94a3b8');
plateBase.setAttribute('stroke-width', '2');
svg.appendChild(plateBase);

for (let i = 0; i < 6; i++) {
  const startAngle = i * 60;
  const endAngle = (i + 1) * 60;
  const isPicked = i < 3;
  const midAngle = startAngle + 30;
  const offset = isPicked ? polarToCartesian(0, 0, 12, midAngle) : { x: 0, y: 0 };

  const slice = document.createElementNS(svgNS, 'path');
  slice.setAttribute('d', createSlicePath(135 + offset.x, 110 + offset.y, 68, startAngle, endAngle));
  slice.setAttribute('fill', isPicked ? '#2563eb' : '#cbd5e1');
  slice.setAttribute('stroke', isPicked ? '#ffffff' : '#64748b');
  slice.setAttribute('stroke-width', '2');
  svg.appendChild(slice);
}

// Cartão lateral destacando o número 3
const cardShadow = document.createElementNS(svgNS, 'rect');
cardShadow.setAttribute('x', '255');
cardShadow.setAttribute('y', '66');
cardShadow.setAttribute('width', '96');
cardShadow.setAttribute('height', '96');
cardShadow.setAttribute('rx', '18');
cardShadow.setAttribute('fill', '#0f172a');
svg.appendChild(cardShadow);

const cardBody = document.createElementNS(svgNS, 'rect');
cardBody.setAttribute('x', '255');
cardBody.setAttribute('y', '60');
cardBody.setAttribute('width', '96');
cardBody.setAttribute('height', '96');
cardBody.setAttribute('rx', '18');
cardBody.setAttribute('fill', '#1e293b');
svg.appendChild(cardBody);

const cardInner = document.createElementNS(svgNS, 'rect');
cardInner.setAttribute('x', '265');
cardInner.setAttribute('y', '70');
cardInner.setAttribute('width', '76');
cardInner.setAttribute('height', '76');
cardInner.setAttribute('rx', '12');
cardInner.setAttribute('fill', '#eff6ff');
svg.appendChild(cardInner);

const bigThree = document.createElementNS(svgNS, 'text');
bigThree.setAttribute('x', '303');
bigThree.setAttribute('y', '108');
bigThree.setAttribute('fill', '#2563eb');
bigThree.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
bigThree.setAttribute('font-size', '36');
bigThree.setAttribute('font-weight', '700');
bigThree.setAttribute('text-anchor', 'middle');
bigThree.setAttribute('dominant-baseline', 'central');
bigThree.textContent = '3 ?';
svg.appendChild(bigThree);

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'O tamanho total em que cada fatia foi cortada' },
  { id: 'opt-2', text: 'A quantidade de pedaços que você decidiu pegar' },
  { id: 'opt-3', text: 'O número total de fatias que existiam no início' }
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
    title: 'Distinção fundamental',
    message: 'O total de cortes necessários para formar o bolo inteiro continua sendo 6 (o denominador). O número 3 surge unicamente para contar quantas dessas porções foram recolhidas.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Atenção ao corte original',
    message: 'O tamanho de cada fatia foi determinado no momento em que dividimos o bolo inteiro em 6 partes iguais. Pegar 3 pedaços altera o tamanho individual de cada um ou apenas a quantidade que você tem na mão?'
  };
}
return {
  isCorrect: false,
  title: 'Lembre-se do bolo completo',
  message: 'O bolo completo era composto por 6 pedaços iguais. O número 3 refere-se apenas ao grupo que você escolheu retirar.'
};
}
    },
    {
      stepId: "step-3-anatomia-da-fracao",
      stepType: "conceptual_screen",
      title: "O contador e o divisor",
      pedagogicalIntent: "Consolidar formalmente a função dos dois termos da fração: o número superior enumera as partes escolhidas (numerador), enquanto o inferior dá nome à partição (denominador).",
      hook: "Toda fração conta uma história de dois números trabalhando em conjunto sobre uma barra de partilha.",
      instruction: "Observe como cada termo da fração desempenha um papel fundamental na representação da partilha.",
      fillBlankTarget: "",
      initialState: {"viewed": true},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 14px auto';

// Painel principal em Estilo Editorial Flat 2.5D
const shadow = document.createElementNS(svgNS, 'rect');
shadow.setAttribute('x', '20');
shadow.setAttribute('y', '22');
shadow.setAttribute('width', '340');
shadow.setAttribute('height', '220');
shadow.setAttribute('rx', '22');
shadow.setAttribute('fill', '#0f172a');
svg.appendChild(shadow);

const chassis = document.createElementNS(svgNS, 'rect');
chassis.setAttribute('x', '20');
chassis.setAttribute('y', '14');
chassis.setAttribute('width', '340');
chassis.setAttribute('height', '220');
chassis.setAttribute('rx', '22');
chassis.setAttribute('fill', '#1e293b');
svg.appendChild(chassis);

const innerPanel = document.createElementNS(svgNS, 'rect');
innerPanel.setAttribute('x', '32');
innerPanel.setAttribute('y', '26');
innerPanel.setAttribute('width', '316');
innerPanel.setAttribute('height', '196');
innerPanel.setAttribute('rx', '16');
innerPanel.setAttribute('fill', '#f8fafc');
svg.appendChild(innerPanel);

// Bloco da Fração (Esquerda)
const numBoxShadow = document.createElementNS(svgNS, 'rect');
numBoxShadow.setAttribute('x', '52');
numBoxShadow.setAttribute('y', '52');
numBoxShadow.setAttribute('width', '64');
numBoxShadow.setAttribute('height', '54');
numBoxShadow.setAttribute('rx', '12');
numBoxShadow.setAttribute('fill', '#1e40af');
svg.appendChild(numBoxShadow);

const numBox = document.createElementNS(svgNS, 'rect');
numBox.setAttribute('x', '52');
numBox.setAttribute('y', '48');
numBox.setAttribute('width', '64');
numBox.setAttribute('height', '54');
numBox.setAttribute('rx', '12');
numBox.setAttribute('fill', '#2563eb');
svg.appendChild(numBox);

const numText = document.createElementNS(svgNS, 'text');
numText.setAttribute('x', '84');
numText.setAttribute('y', '75');
numText.setAttribute('fill', '#ffffff');
numText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
numText.setAttribute('font-size', '32');
numText.setAttribute('font-weight', '700');
numText.setAttribute('text-anchor', 'middle');
numText.setAttribute('dominant-baseline', 'central');
numText.textContent = '3';
svg.appendChild(numText);

// Barra divisória da fração
const fracBar = document.createElementNS(svgNS, 'rect');
fracBar.setAttribute('x', '46');
fracBar.setAttribute('y', '118');
fracBar.setAttribute('width', '76');
fracBar.setAttribute('height', '8');
fracBar.setAttribute('rx', '4');
fracBar.setAttribute('fill', '#0f172a');
svg.appendChild(fracBar);

// Bloco do Denominador
const denBoxShadow = document.createElementNS(svgNS, 'rect');
denBoxShadow.setAttribute('x', '52');
denBoxShadow.setAttribute('y', '142');
denBoxShadow.setAttribute('width', '64');
denBoxShadow.setAttribute('height', '54');
denBoxShadow.setAttribute('rx', '12');
denBoxShadow.setAttribute('fill', '#0f172a');
svg.appendChild(denBoxShadow);

const denBox = document.createElementNS(svgNS, 'rect');
denBox.setAttribute('x', '52');
denBox.setAttribute('y', '138');
denBox.setAttribute('width', '64');
denBox.setAttribute('height', '54');
denBox.setAttribute('rx', '12');
denBox.setAttribute('fill', '#334155');
svg.appendChild(denBox);

const denText = document.createElementNS(svgNS, 'text');
denText.setAttribute('x', '84');
denText.setAttribute('y', '165');
denText.setAttribute('fill', '#ffffff');
denText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
denText.setAttribute('font-size', '32');
denText.setAttribute('font-weight', '700');
denText.setAttribute('text-anchor', 'middle');
denText.setAttribute('dominant-baseline', 'central');
denText.textContent = '6';
svg.appendChild(denText);

// Conectores e Rótulos Curtos à Direita
const lineTop = document.createElementNS(svgNS, 'path');
lineTop.setAttribute('d', 'M 124 75 L 148 75');
lineTop.setAttribute('stroke', '#2563eb');
lineTop.setAttribute('stroke-width', '3');
lineTop.setAttribute('stroke-linecap', 'round');
svg.appendChild(lineTop);

const tagTop = document.createElementNS(svgNS, 'rect');
tagTop.setAttribute('x', '154');
tagTop.setAttribute('y', '51');
tagTop.setAttribute('width', '178');
tagTop.setAttribute('height', '48');
tagTop.setAttribute('rx', '10');
tagTop.setAttribute('fill', '#eff6ff');
tagTop.setAttribute('stroke', '#93c5fd');
tagTop.setAttribute('stroke-width', '2');
svg.appendChild(tagTop);

const labelTop = document.createElementNS(svgNS, 'text');
labelTop.setAttribute('x', '243');
labelTop.setAttribute('y', '75');
labelTop.setAttribute('fill', '#1e40af');
labelTop.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
labelTop.setAttribute('font-size', '19');
labelTop.setAttribute('font-weight', '700');
labelTop.setAttribute('text-anchor', 'middle');
labelTop.setAttribute('dominant-baseline', 'central');
labelTop.textContent = 'NUMERADOR';
svg.appendChild(labelTop);

const lineBottom = document.createElementNS(svgNS, 'path');
lineBottom.setAttribute('d', 'M 124 165 L 148 165');
lineBottom.setAttribute('stroke', '#334155');
lineBottom.setAttribute('stroke-width', '3');
lineBottom.setAttribute('stroke-linecap', 'round');
svg.appendChild(lineBottom);

const tagBottom = document.createElementNS(svgNS, 'rect');
tagBottom.setAttribute('x', '154');
tagBottom.setAttribute('y', '141');
tagBottom.setAttribute('width', '178');
tagBottom.setAttribute('height', '48');
tagBottom.setAttribute('rx', '10');
tagBottom.setAttribute('fill', '#f1f5f9');
tagBottom.setAttribute('stroke', '#cbd5e1');
tagBottom.setAttribute('stroke-width', '2');
svg.appendChild(tagBottom);

const labelBottom = document.createElementNS(svgNS, 'text');
labelBottom.setAttribute('x', '243');
labelBottom.setAttribute('y', '165');
labelBottom.setAttribute('fill', '#1e293b');
labelBottom.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
labelBottom.setAttribute('font-size', '19');
labelBottom.setAttribute('font-weight', '700');
labelBottom.setAttribute('text-anchor', 'middle');
labelBottom.setAttribute('dominant-baseline', 'central');
labelBottom.textContent = 'DENOMINADOR';
svg.appendChild(labelBottom);

containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.innerHTML = '<strong>NUMERADOR (em cima):</strong> Conta quantas partes temos selecionadas.<br><br><strong>DENOMINADOR (embaixo):</strong> Nomeia o tipo da parte (em quantos pedaços iguais o todo foi dividido).';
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
      stepId: "step-4-pareamento-de-fracoes",
      stepType: "drag_match",
      title: "Conectando figuras aos seus símbolos",
      pedagogicalIntent: "Generalizar a leitura do numerador associando diferentes quantidades de fatias selecionadas sobre diferentes denominadores visuais.",
      hook: "Agora que você sabe quem conta e quem nomeia, relacione cada partilha visual ao seu respectivo registro numérico.",
      instruction: "Arraste cada fração numérica até a figura correspondente ou toque no cartão e depois no seu par para conectar.",
      fillBlankTarget: "",
      initialState: {"matches": {}, "poolItems": ["2/5", "1/4", "5/6"], "selectedItem": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
if (!state.matches) state.matches = {};
if (!Array.isArray(state.poolItems)) state.poolItems = ['2/5', '1/4', '5/6'];

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 185');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 12px auto';

function polarToCartesian(cx, cy, r, angleInDegrees) {
  const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
  return {
    x: cx + (r * Math.cos(angleInRadians)),
    y: cy + (r * Math.sin(angleInRadians))
  };
}

// Cartões de fundo para as 3 figuras (A, B, C)
const cols = [
  { x: 10, label: 'Figura A', cx: 65 },
  { x: 135, label: 'Figura B', cx: 190 },
  { x: 260, label: 'Figura C', cx: 315 }
];

cols.forEach(c => {
  const card = document.createElementNS(svgNS, 'rect');
  card.setAttribute('x', c.x);
  card.setAttribute('y', '10');
  card.setAttribute('width', '110');
  card.setAttribute('height', '165');
  card.setAttribute('rx', '14');
  card.setAttribute('fill', '#f8fafc');
  card.setAttribute('stroke', '#cbd5e1');
  card.setAttribute('stroke-width', '2');
  svg.appendChild(card);

  const title = document.createElementNS(svgNS, 'text');
  title.setAttribute('x', c.cx);
  title.setAttribute('y', '32');
  title.setAttribute('fill', '#1e293b');
  title.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  title.setAttribute('font-size', '18');
  title.setAttribute('font-weight', '700');
  title.setAttribute('text-anchor', 'middle');
  title.setAttribute('dominant-baseline', 'central');
  title.textContent = c.label;
  svg.appendChild(title);
});

// Figura A: Círculo dividido em 4 partes com 1 preenchida
for (let i = 0; i < 4; i++) {
  const sAngle = i * 90;
  const eAngle = (i + 1) * 90;
  const p1 = polarToCartesian(65, 108, 42, eAngle);
  const p2 = polarToCartesian(65, 108, 42, sAngle);
  const d = ['M', 65, 108, 'L', p1.x.toFixed(1), p1.y.toFixed(1), 'A', 42, 42, 0, 0, 0, p2.x.toFixed(1), p2.y.toFixed(1), 'Z'].join(' ');
  const path = document.createElementNS(svgNS, 'path');
  path.setAttribute('d', d);
  path.setAttribute('fill', i === 0 ? '#2563eb' : '#e2e8f0');
  path.setAttribute('stroke', '#334155');
  path.setAttribute('stroke-width', '2');
  svg.appendChild(path);
}

// Figura B: Barra dividida em 5 partes com 2 preenchidas
for (let i = 0; i < 5; i++) {
  const rect = document.createElementNS(svgNS, 'rect');
  rect.setAttribute('x', 145 + i * 18);
  rect.setAttribute('y', '84');
  rect.setAttribute('width', '18');
  rect.setAttribute('height', '48');
  rect.setAttribute('fill', i < 2 ? '#2563eb' : '#e2e8f0');
  rect.setAttribute('stroke', '#334155');
  rect.setAttribute('stroke-width', '2');
  svg.appendChild(rect);
}

// Figura C: Hexágono dividido em 6 triângulos com 5 preenchidos
for (let i = 0; i < 6; i++) {
  const sAngle = i * 60;
  const eAngle = (i + 1) * 60;
  const p1 = polarToCartesian(315, 108, 44, sAngle);
  const p2 = polarToCartesian(315, 108, 44, eAngle);
  const d = ['M', 315, 108, 'L', p1.x.toFixed(1), p1.y.toFixed(1), 'L', p2.x.toFixed(1), p2.y.toFixed(1), 'Z'].join(' ');
  const tri = document.createElementNS(svgNS, 'path');
  tri.setAttribute('d', d);
  tri.setAttribute('fill', i < 5 ? '#2563eb' : '#e2e8f0');
  tri.setAttribute('stroke', '#334155');
  tri.setAttribute('stroke-width', '2');
  svg.appendChild(tri);
}

containerEl.appendChild(svg);

const targets = [
  { id: 'circulo-4', label: 'Figura A (Círculo)' },
  { id: 'barra-5', label: 'Figura B (Barra)' },
  { id: 'hexagono-6', label: 'Figura C (Hexágono)' }
];

const board = document.createElement('div');
board.className = 'match-board';
containerEl.appendChild(board);

function getAssignedFractionForTarget(targetId) {
  for (const frac of ['1/4', '2/5', '5/6']) {
    if (state.matches[frac] === targetId) return frac;
  }
  return null;
}

function assignFractionToTarget(fracId, targetId) {
  // Remove qualquer outra fração que já estava neste target
  for (const k of Object.keys(state.matches)) {
    if (state.matches[k] === targetId) {
      delete state.matches[k];
    }
  }
  state.matches[fracId] = targetId;
  state.selectedItem = null;
  helpers.playSound('snap');
  onInteract(Object.assign({}, state, { matches: Object.assign({}, state.matches), selectedItem: null }));
  renderBoard();
}

function renderBoard() {
  board.innerHTML = '';

  const pool = document.createElement('div');
  pool.className = 'match-pool';

  const allFracs = ['2/5', '1/4', '5/6'];
  const availableFracs = allFracs.filter(f => !state.matches[f]);

  availableFracs.forEach(fracId => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'match-card' + (state.selectedItem === fracId ? ' selected' : '');
    card.textContent = fracId;
    card.style.touchAction = 'none';

    card.addEventListener('click', () => {
      helpers.playSound('grab');
      state.selectedItem = state.selectedItem === fracId ? null : fracId;
      onInteract(Object.assign({}, state));
      renderBoard();
    });

    pool.appendChild(card);
  });

  board.appendChild(pool);

  const slotsGrid = document.createElement('div');
  slotsGrid.className = 'match-slots-grid';

  targets.forEach(t => {
    const row = document.createElement('div');
    row.className = 'match-pair-row';

    const labelEl = document.createElement('div');
    labelEl.className = 'match-target-label';
    labelEl.textContent = t.label;
    row.appendChild(labelEl);

    const slotEl = document.createElement('div');
    slotEl.className = 'match-slot';
    slotEl.setAttribute('data-target-id', t.id);

    const assignedFrac = getAssignedFractionForTarget(t.id);
    if (assignedFrac) {
      const placedCard = document.createElement('button');
      placedCard.type = 'button';
      placedCard.className = 'match-card';
      placedCard.textContent = assignedFrac;
      placedCard.addEventListener('click', (e) => {
        e.stopPropagation();
        if (state.selectedItem) {
          assignFractionToTarget(state.selectedItem, t.id);
        } else {
          delete state.matches[assignedFrac];
          helpers.playSound('release');
          onInteract(Object.assign({}, state, { matches: Object.assign({}, state.matches) }));
          renderBoard();
        }
      });
      slotEl.appendChild(placedCard);
    } else {
      slotEl.textContent = state.selectedItem ? 'Toque para encaixar' : 'Espaço vazio';
      slotEl.style.color = '#64748b';
      slotEl.style.fontSize = '0.9rem';
    }

    slotEl.addEventListener('click', () => {
      if (state.selectedItem) {
        assignFractionToTarget(state.selectedItem, t.id);
      }
    });

    row.appendChild(slotEl);
    slotsGrid.appendChild(row);
  });

  board.appendChild(slotsGrid);
}

renderBoard();
},
      validate: function(state) {
const m = (state && state.matches) ? state.matches : {};
if (!m['1/4'] || !m['2/5'] || !m['5/6']) {
  return {
    isCorrect: false,
    title: 'Pareamento incompleto',
    message: 'Conecte todas as três fichas de fração às suas respectivas figuras geométricas antes de verificar.'
  };
}
if (m['1/4'] === 'circulo-4' && m['2/5'] === 'barra-5' && m['5/6'] === 'hexagono-6') {
  return {
    isCorrect: true,
    title: 'Correspondência exata',
    message: 'Você identificou perfeitamente: o número de baixo confere o total de divisões da figura, e o número de cima conta exatamente as áreas destacadas.'
  };
}
if (m['2/5'] === 'hexagono-6' || m['5/6'] === 'barra-5') {
  return {
    isCorrect: false,
    title: 'Verifique o número total de pedaços',
    message: 'Conte com cuidado tanto as fatias pintadas quanto o número total de pedaços em que a figura inteira foi repartida.'
  };
}
return {
  isCorrect: false,
  title: 'Revise os pares',
  message: 'Observe atentamente o total de partes de cada figura e quantas delas estão em destaque para conectar à fração certa.'
};
}
    },
    {
      stepId: "step-5-montador-de-fracoes",
      stepType: "formula_builder",
      title: "Montando a fração na bancada",
      pedagogicalIntent: "Construir ativamente a notação formal posicionando os algarismos nos seus lugares canônicos com base em uma nova situação concreta.",
      hook: "Uma barra de chocolate veio de fábrica dividida em 8 quadradinhos iguais. Uma pessoa retirou 5 quadradinhos para compartilhar.",
      instruction: "Posicione as fichas corretas nos espaços superior e inferior para representar a porção de chocolate que foi retirada.",
      fillBlankTarget: "",
      initialState: {"slots": {"slot-numerador": null, "slot-denominador": null}, "selectedToken": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
if (!state.slots) state.slots = { 'slot-numerador': null, 'slot-denominador': null };

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 170');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 12px auto';

// Bandeja da barra de chocolate (Estilo Editorial Flat)
const trayShadow = document.createElementNS(svgNS, 'rect');
trayShadow.setAttribute('x', '45');
trayShadow.setAttribute('y', '22');
trayShadow.setAttribute('width', '290');
trayShadow.setAttribute('height', '132');
trayShadow.setAttribute('rx', '18');
trayShadow.setAttribute('fill', '#cbd5e1');
svg.appendChild(trayShadow);

const trayBase = document.createElementNS(svgNS, 'rect');
trayBase.setAttribute('x', '45');
trayBase.setAttribute('y', '16');
trayBase.setAttribute('width', '290');
trayBase.setAttribute('height', '132');
trayBase.setAttribute('rx', '18');
trayBase.setAttribute('fill', '#f8fafc');
trayBase.setAttribute('stroke', '#94a3b8');
trayBase.setAttribute('stroke-width', '2');
svg.appendChild(trayBase);

// 8 quadradinhos de chocolate (4 colunas x 2 linhas)
for (let i = 0; i < 8; i++) {
  const col = i % 4;
  const row = Math.floor(i / 4);
  const isPicked = i < 5;

  const xBase = 71 + col * 62;
  const yBase = 32 + row * 52;
  const yOffset = isPicked ? -4 : 0;

  // Cavidade / Base
  const slotBg = document.createElementNS(svgNS, 'rect');
  slotBg.setAttribute('x', xBase);
  slotBg.setAttribute('y', yBase);
  slotBg.setAttribute('width', '52');
  slotBg.setAttribute('height', '42');
  slotBg.setAttribute('rx', '8');
  slotBg.setAttribute('fill', '#e2e8f0');
  slotBg.setAttribute('stroke', '#cbd5e1');
  slotBg.setAttribute('stroke-width', '1.5');
  svg.appendChild(slotBg);

  if (isPicked) {
    // Sombra 2.5D do quadradinho destacado
    const chocoShadow = document.createElementNS(svgNS, 'rect');
    chocoShadow.setAttribute('x', xBase);
    chocoShadow.setAttribute('y', yBase + yOffset + 4);
    chocoShadow.setAttribute('width', '52');
    chocoShadow.setAttribute('height', '42');
    chocoShadow.setAttribute('rx', '8');
    chocoShadow.setAttribute('fill', '#1e40af');
    svg.appendChild(chocoShadow);

    const chocoPiece = document.createElementNS(svgNS, 'rect');
    chocoPiece.setAttribute('x', xBase);
    chocoPiece.setAttribute('y', yBase + yOffset);
    chocoPiece.setAttribute('width', '52');
    chocoPiece.setAttribute('height', '42');
    chocoPiece.setAttribute('rx', '8');
    chocoPiece.setAttribute('fill', '#2563eb');
    chocoPiece.setAttribute('stroke', '#ffffff');
    chocoPiece.setAttribute('stroke-width', '1.5');
    svg.appendChild(chocoPiece);

    const chocoInner = document.createElementNS(svgNS, 'rect');
    chocoInner.setAttribute('x', xBase + 8);
    chocoInner.setAttribute('y', yBase + yOffset + 7);
    chocoInner.setAttribute('width', '36');
    chocoInner.setAttribute('height', '28');
    chocoInner.setAttribute('rx', '4');
    chocoInner.setAttribute('fill', '#1d4ed8');
    svg.appendChild(chocoInner);
  } else {
    // Quadradinhos que sobraram na base
    const restPiece = document.createElementNS(svgNS, 'rect');
    restPiece.setAttribute('x', xBase + 4);
    restPiece.setAttribute('y', yBase + 4);
    restPiece.setAttribute('width', '44');
    restPiece.setAttribute('height', '34');
    restPiece.setAttribute('rx', '6');
    restPiece.setAttribute('fill', '#cbd5e1');
    svg.appendChild(restPiece);
  }
}

containerEl.appendChild(svg);

const board = document.createElement('div');
board.className = 'formula-board';
containerEl.appendChild(board);

const allTokens = ['3', '5', '8', '13'];

function assignTokenToSlot(tokenVal, slotId) {
  // Se o token já estiver no outro slot, limpa de lá
  Object.keys(state.slots).forEach(k => {
    if (state.slots[k] === tokenVal) state.slots[k] = null;
  });
  state.slots[slotId] = tokenVal;
  state.selectedToken = null;
  helpers.playSound('snap');
  onInteract(Object.assign({}, state, { slots: Object.assign({}, state.slots), selectedToken: null }));
  renderFormulaBuilder();
}

function renderFormulaBuilder() {
  board.innerHTML = '';

  const eqWrapper = document.createElement('div');
  eqWrapper.className = 'formula-equation-wrapper';
  eqWrapper.style.display = 'flex';
  eqWrapper.style.flexDirection = 'column';
  eqWrapper.style.alignItems = 'center';
  eqWrapper.style.justifyContent = 'center';
  eqWrapper.style.gap = '10px';

  // Slot Numerador
  const numSlot = document.createElement('button');
  numSlot.type = 'button';
  numSlot.className = 'formula-slot';
  numSlot.setAttribute('data-slot-id', 'slot-numerador');
  numSlot.style.minWidth = '84px';
  numSlot.style.minHeight = '54px';
  numSlot.style.fontSize = '1.35rem';
  numSlot.style.fontWeight = '700';
  numSlot.style.cursor = 'pointer';

  const numVal = state.slots['slot-numerador'];
  if (numVal) {
    numSlot.textContent = numVal;
    numSlot.style.background = '#eff6ff';
    numSlot.style.border = '2px solid #2563eb';
    numSlot.style.color = '#1e40af';
  } else {
    numSlot.textContent = '?';
    numSlot.style.color = '#94a3b8';
  }

  numSlot.addEventListener('click', () => {
    if (state.selectedToken) {
      assignTokenToSlot(state.selectedToken, 'slot-numerador');
    } else if (state.slots['slot-numerador']) {
      state.slots['slot-numerador'] = null;
      helpers.playSound('release');
      onInteract(Object.assign({}, state, { slots: Object.assign({}, state.slots) }));
      renderFormulaBuilder();
    }
  });
  eqWrapper.appendChild(numSlot);

  // Barra de Fração
  const bar = document.createElement('div');
  bar.className = 'formula-symbol';
  bar.style.width = '96px';
  bar.style.height = '6px';
  bar.style.borderRadius = '3px';
  bar.style.background = '#0f172a';
  eqWrapper.appendChild(bar);

  // Slot Denominador
  const denSlot = document.createElement('button');
  denSlot.type = 'button';
  denSlot.className = 'formula-slot';
  denSlot.setAttribute('data-slot-id', 'slot-denominador');
  denSlot.style.minWidth = '84px';
  denSlot.style.minHeight = '54px';
  denSlot.style.fontSize = '1.35rem';
  denSlot.style.fontWeight = '700';
  denSlot.style.cursor = 'pointer';

  const denVal = state.slots['slot-denominador'];
  if (denVal) {
    denSlot.textContent = denVal;
    denSlot.style.background = '#eff6ff';
    denSlot.style.border = '2px solid #2563eb';
    denSlot.style.color = '#1e40af';
  } else {
    denSlot.textContent = '?';
    denSlot.style.color = '#94a3b8';
  }

  denSlot.addEventListener('click', () => {
    if (state.selectedToken) {
      assignTokenToSlot(state.selectedToken, 'slot-denominador');
    } else if (state.slots['slot-denominador']) {
      state.slots['slot-denominador'] = null;
      helpers.playSound('release');
      onInteract(Object.assign({}, state, { slots: Object.assign({}, state.slots) }));
      renderFormulaBuilder();
    }
  });
  eqWrapper.appendChild(denSlot);

  board.appendChild(eqWrapper);

  // Bandeja de Tokens
  const pool = document.createElement('div');
  pool.className = 'formula-tokens-pool';

  const usedTokens = Object.values(state.slots).filter(Boolean);
  allTokens.forEach(tok => {
    if (usedTokens.includes(tok)) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'formula-token' + (state.selectedToken === tok ? ' selected' : '');
    btn.textContent = tok;
    btn.style.touchAction = 'none';
    btn.addEventListener('click', () => {
      helpers.playSound('grab');
      state.selectedToken = state.selectedToken === tok ? null : tok;
      onInteract(Object.assign({}, state));
      renderFormulaBuilder();
    });
    pool.appendChild(btn);
  });

  board.appendChild(pool);
}

renderFormulaBuilder();
},
      validate: function(state) {
const slots = (state && state.slots) ? state.slots : {};
const num = slots['slot-numerador'];
const den = slots['slot-denominador'];

if (!num || !den) {
  return {
    isCorrect: false,
    title: 'Fórmula incompleta',
    message: 'Preencha tanto o espaço superior quanto o inferior da fração antes de verificar.'
  };
}
if (num === '5' && den === '8') {
  return {
    isCorrect: true,
    title: 'Construção perfeita',
    message: 'O número 8 na base registra o tamanho da partição (oitavos), e o número 5 no topo conta quantas dessas unidades foram recolhidas.'
  };
}
if (num === '8' && den === '5') {
  return {
    isCorrect: false,
    title: 'Posição dos termos',
    message: 'Lembre-se da regra de ouro: quem dá o nome da partição fica embaixo; quem conta as partes retiradas fica em cima.'
  };
}
if (num === '3') {
  return {
    isCorrect: false,
    title: 'Atenção ao que foi solicitado',
    message: 'O número 3 representa as sobras. A pergunta pede para representar a porção que foi retirada.'
  };
}
return {
  isCorrect: false,
  title: 'Revise as posições',
  message: 'Identifique quantas fatias compõem a barra inteira e quantas foram retiradas para colocar cada ficha em seu respectivo lugar.'
};
}
    },
    {
      stepId: "step-6-o-limite-da-unidade",
      stepType: "multiple_choice",
      title: "O que significa pegar todas as fatias?",
      pedagogicalIntent: "Compreender o caso limite em que o numerador se iguala ao denominador, percebendo intuitivamente que selecionar todas as fatias reconstrói a unidade inteira.",
      hook: "Imagine que uma torta foi cortada em 4 pedaços iguais e você serviu exatamente os 4 pedaços.",
      instruction: "Se representarmos essa porção pela fração 4/4, o que temos em mãos?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 12px auto';

function polarToCartesian(cx, cy, r, angleInDegrees) {
  const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
  return {
    x: cx + (r * Math.cos(angleInRadians)),
    y: cy + (r * Math.sin(angleInRadians))
  };
}

function createSlicePath(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  return [
    'M', cx, cy,
    'L', start.x.toFixed(2), start.y.toFixed(2),
    'A', r, r, 0, '0', 0, end.x.toFixed(2), end.y.toFixed(2),
    'Z'
  ].join(' ');
}

// Prato cerâmico Editorial Flat
const plateShadow = document.createElementNS(svgNS, 'circle');
plateShadow.setAttribute('cx', '135');
plateShadow.setAttribute('cy', '116');
plateShadow.setAttribute('r', '86');
plateShadow.setAttribute('fill', '#cbd5e1');
svg.appendChild(plateShadow);

const plateBase = document.createElementNS(svgNS, 'circle');
plateBase.setAttribute('cx', '135');
plateBase.setAttribute('cy', '110');
plateBase.setAttribute('r', '86');
plateBase.setAttribute('fill', '#f8fafc');
plateBase.setAttribute('stroke', '#94a3b8');
plateBase.setAttribute('stroke-width', '2');
svg.appendChild(plateBase);

// As 4 fatias selecionadas formando o círculo completo
for (let i = 0; i < 4; i++) {
  const startAngle = i * 90;
  const endAngle = (i + 1) * 90;
  const slice = document.createElementNS(svgNS, 'path');
  slice.setAttribute('d', createSlicePath(135, 110, 68, startAngle, endAngle));
  slice.setAttribute('fill', '#2563eb');
  slice.setAttribute('stroke', '#ffffff');
  slice.setAttribute('stroke-width', '2.5');
  svg.appendChild(slice);

  const midAngle = startAngle + 45;
  const dotPos = polarToCartesian(135, 110, 38, midAngle);
  const dot = document.createElementNS(svgNS, 'circle');
  dot.setAttribute('cx', dotPos.x.toFixed(2));
  dot.setAttribute('cy', dotPos.y.toFixed(2));
  dot.setAttribute('r', '5');
  dot.setAttribute('fill', '#93c5fd');
  svg.appendChild(dot);
}

// Card lateral 4/4
const cardShadow = document.createElementNS(svgNS, 'rect');
cardShadow.setAttribute('x', '250');
cardShadow.setAttribute('y', '52');
cardShadow.setAttribute('width', '104');
cardShadow.setAttribute('height', '124');
cardShadow.setAttribute('rx', '18');
cardShadow.setAttribute('fill', '#0f172a');
svg.appendChild(cardShadow);

const cardBody = document.createElementNS(svgNS, 'rect');
cardBody.setAttribute('x', '250');
cardBody.setAttribute('y', '46');
cardBody.setAttribute('width', '104');
cardBody.setAttribute('height', '124');
cardBody.setAttribute('rx', '18');
cardBody.setAttribute('fill', '#1e293b');
svg.appendChild(cardBody);

const cardInner = document.createElementNS(svgNS, 'rect');
cardInner.setAttribute('x', '260');
cardInner.setAttribute('y', '56');
cardInner.setAttribute('width', '84');
cardInner.setAttribute('height', '104');
cardInner.setAttribute('rx', '12');
cardInner.setAttribute('fill', '#f8fafc');
svg.appendChild(cardInner);

const topFour = document.createElementNS(svgNS, 'text');
topFour.setAttribute('x', '302');
topFour.setAttribute('y', '84');
topFour.setAttribute('fill', '#2563eb');
topFour.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
topFour.setAttribute('font-size', '28');
topFour.setAttribute('font-weight', '700');
topFour.setAttribute('text-anchor', 'middle');
topFour.setAttribute('dominant-baseline', 'central');
topFour.textContent = '4';
svg.appendChild(topFour);

const barLine = document.createElementNS(svgNS, 'rect');
barLine.setAttribute('x', '278');
barLine.setAttribute('y', '105');
barLine.setAttribute('width', '48');
barLine.setAttribute('height', '5');
barLine.setAttribute('rx', '2.5');
barLine.setAttribute('fill', '#0f172a');
svg.appendChild(barLine);

const botFour = document.createElementNS(svgNS, 'text');
botFour.setAttribute('x', '302');
botFour.setAttribute('y', '132');
botFour.setAttribute('fill', '#1e293b');
botFour.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
botFour.setAttribute('font-size', '28');
botFour.setAttribute('font-weight', '700');
botFour.setAttribute('text-anchor', 'middle');
botFour.setAttribute('dominant-baseline', 'central');
botFour.textContent = '4';
svg.appendChild(botFour);

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Temos 4 tortas inteiras na mesa' },
  { id: 'opt-2', text: 'Temos exatamente 1 torta inteira, totalmente reconstruída' },
  { id: 'opt-3', text: 'Temos uma fração que não pode existir na matemática' }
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
    title: 'Unidade recomposta',
    message: 'Quando o número de fatias que pegamos (numerador) é igual ao total de fatias em que o todo foi dividido (denominador), nós reunimos todas as partes, ou seja, temos o inteiro completo.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Cuidado com o tamanho das partes',
    message: 'O número 4 no denominador indica que uma única torta foi cortada em 4 pedaços. Se reunirmos os 4 pedaços dessa mesma torta, teremos 4 tortas ou apenas uma recomposta?'
  };
}
return {
  isCorrect: false,
  title: 'Frações cobrem todas as situações',
  message: 'Podemos pegar uma fatia, duas, ou até mesmo todas elas. Pegar todas as partes cortadas é perfeitamente válido e representa a unidade completa.'
};
}
    }
  ]
};
