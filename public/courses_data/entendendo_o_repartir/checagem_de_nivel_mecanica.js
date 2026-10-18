/**
 * Módulo de Lição Interativa: Desafio de Maestria da Partilha
 * Curso: entendendo-o-repartir
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "entendendo-o-repartir",
  lessonId: "checagem-de-nivel-mecanica",
  title: "Desafio de Maestria da Partilha",
  description: "Coloque a prova seu olhar sobre grupos, restos e reconstrucoes em desafios rapidos.",
  steps: [
    {
      stepId: "step-1-partilha-ativa",
      stepType: "svg_interactive",
      title: "Distribuindo na Mesa de Jogo",
      pedagogicalIntent: "Ativar a intuição básica de repartir igualmente itens discretos e identificar a sobra natural que impede uma nova rodada completa.",
      hook: "Uma nova partida vai comecar com 23 cartas na mesa e 4 jogadores esperando.",
      instruction: "Arraste as cartas da pilha central para os 4 montes até distribuir o maximo possível em partes iguais.",
      fillBlankTarget: "",
      initialState: {"monte1": 0, "monte2": 0, "monte3": 0, "monte4": 0, "cartasRestantes": 23},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';
containerEl.appendChild(svg);

const positions = [
  { key: 'monte1', label: 'J1', x: 75, y: 65 },
  { key: 'monte2', label: 'J2', x: 305, y: 65 },
  { key: 'monte3', label: 'J3', x: 75, y: 195 },
  { key: 'monte4', label: 'J4', x: 305, y: 195 }
];

const center = { x: 190, y: 130 };

const uiLayer = document.createElementNS(svgNS, 'g');
svg.appendChild(uiLayer);

const dragLayer = document.createElementNS(svgNS, 'g');
svg.appendChild(dragLayer);

function rebuildUI() {
  uiLayer.innerHTML = '';

  positions.forEach(p => {
    const line = document.createElementNS(svgNS, 'line');
    line.setAttribute('x1', center.x);
    line.setAttribute('y1', center.y);
    line.setAttribute('x2', p.x);
    line.setAttribute('y2', p.y);
    line.setAttribute('stroke', '#cbd5e1');
    line.setAttribute('stroke-width', '2');
    line.setAttribute('stroke-dasharray', '5,5');
    uiLayer.appendChild(line);
  });

  positions.forEach(p => {
    const val = state[p.key] || 0;
    const g = document.createElementNS(svgNS, 'g');
    g.style.cursor = 'pointer';

    const shadow = document.createElementNS(svgNS, 'circle');
    shadow.setAttribute('cx', p.x);
    shadow.setAttribute('cy', p.y + 4);
    shadow.setAttribute('r', '42');
    shadow.setAttribute('fill', '#cbd5e1');
    g.appendChild(shadow);

    const circle = document.createElementNS(svgNS, 'circle');
    circle.setAttribute('cx', p.x);
    circle.setAttribute('cy', p.y);
    circle.setAttribute('r', '42');
    circle.setAttribute('fill', val > 0 ? '#eff6ff' : '#f8fafc');
    circle.setAttribute('stroke', val > 0 ? '#2563eb' : '#94a3b8');
    circle.setAttribute('stroke-width', '2.5');
    if (val === 0) circle.setAttribute('stroke-dasharray', '4,4');
    g.appendChild(circle);

    const lbl = document.createElementNS(svgNS, 'text');
    lbl.setAttribute('x', p.x);
    lbl.setAttribute('y', p.y - 16);
    lbl.setAttribute('text-anchor', 'middle');
    lbl.setAttribute('dominant-baseline', 'central');
    lbl.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    lbl.setAttribute('font-size', '14');
    lbl.setAttribute('font-weight', '700');
    lbl.setAttribute('fill', '#475569');
    lbl.textContent = p.label;
    g.appendChild(lbl);

    const countTxt = document.createElementNS(svgNS, 'text');
    countTxt.setAttribute('x', p.x);
    countTxt.setAttribute('y', p.y + 10);
    countTxt.setAttribute('text-anchor', 'middle');
    countTxt.setAttribute('dominant-baseline', 'central');
    countTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    countTxt.setAttribute('font-size', '26');
    countTxt.setAttribute('font-weight', '800');
    countTxt.setAttribute('fill', val > 0 ? '#2563eb' : '#64748b');
    countTxt.textContent = val;
    g.appendChild(countTxt);

    const touchTarget = document.createElementNS(svgNS, 'circle');
    touchTarget.setAttribute('cx', p.x);
    touchTarget.setAttribute('cy', p.y);
    touchTarget.setAttribute('r', '46');
    touchTarget.setAttribute('fill', 'transparent');
    g.appendChild(touchTarget);

    g.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      const rem = state.cartasRestantes !== undefined ? state.cartasRestantes : 23;
      if (rem > 0 && (state[p.key] || 0) < 8) {
        state[p.key] = (state[p.key] || 0) + 1;
        state.cartasRestantes = rem - 1;
        helpers.playSound('snap');
      } else if ((state[p.key] || 0) > 0) {
        state[p.key] -= 1;
        state.cartasRestantes = rem + 1;
        helpers.playSound('release');
      }
      onInteract(Object.assign({}, state));
      rebuildUI();
    });

    uiLayer.appendChild(g);
  });

  const rem = state.cartasRestantes !== undefined ? state.cartasRestantes : 23;
  const deckG = document.createElementNS(svgNS, 'g');
  deckG.style.cursor = rem > 0 ? 'grab' : 'pointer';

  for (let i = Math.min(3, Math.ceil(rem / 6)); i >= 1; i--) {
    const stackCard = document.createElementNS(svgNS, 'rect');
    stackCard.setAttribute('x', center.x - 32 + i * 3);
    stackCard.setAttribute('y', center.y - 42 + i * 3);
    stackCard.setAttribute('width', '64');
    stackCard.setAttribute('height', '84');
    stackCard.setAttribute('rx', '10');
    stackCard.setAttribute('fill', '#cbd5e1');
    stackCard.setAttribute('stroke', '#94a3b8');
    stackCard.setAttribute('stroke-width', '1.5');
    deckG.appendChild(stackCard);
  }

  const mainCard = document.createElementNS(svgNS, 'rect');
  mainCard.setAttribute('x', center.x - 32);
  mainCard.setAttribute('y', center.y - 42);
  mainCard.setAttribute('width', '64');
  mainCard.setAttribute('height', '84');
  mainCard.setAttribute('rx', '10');
  mainCard.setAttribute('fill', '#ffffff');
  mainCard.setAttribute('stroke', '#1e293b');
  mainCard.setAttribute('stroke-width', '2.5');
  deckG.appendChild(mainCard);

  const innerBorder = document.createElementNS(svgNS, 'rect');
  innerBorder.setAttribute('x', center.x - 25);
  innerBorder.setAttribute('y', center.y - 35);
  innerBorder.setAttribute('width', '50');
  innerBorder.setAttribute('height', '70');
  innerBorder.setAttribute('rx', '6');
  innerBorder.setAttribute('fill', '#eff6ff');
  innerBorder.setAttribute('stroke', '#bfdbfe');
  innerBorder.setAttribute('stroke-width', '1.5');
  deckG.appendChild(innerBorder);

  const deckLbl = document.createElementNS(svgNS, 'text');
  deckLbl.setAttribute('x', center.x);
  deckLbl.setAttribute('y', center.y - 16);
  deckLbl.setAttribute('text-anchor', 'middle');
  deckLbl.setAttribute('dominant-baseline', 'central');
  deckLbl.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  deckLbl.setAttribute('font-size', '12');
  deckLbl.setAttribute('font-weight', '700');
  deckLbl.setAttribute('fill', '#1e40af');
  deckLbl.textContent = 'MESA';
  deckG.appendChild(deckLbl);

  const deckNum = document.createElementNS(svgNS, 'text');
  deckNum.setAttribute('x', center.x);
  deckNum.setAttribute('y', center.y + 10);
  deckNum.setAttribute('text-anchor', 'middle');
  deckNum.setAttribute('dominant-baseline', 'central');
  deckNum.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  deckNum.setAttribute('font-size', '26');
  deckNum.setAttribute('font-weight', '800');
  deckNum.setAttribute('fill', '#1e293b');
  deckNum.textContent = rem;
  deckG.appendChild(deckNum);

  const handleTouch = document.createElementNS(svgNS, 'rect');
  handleTouch.setAttribute('x', center.x - 42);
  handleTouch.setAttribute('y', center.y - 50);
  handleTouch.setAttribute('width', '84');
  handleTouch.setAttribute('height', '100');
  handleTouch.setAttribute('fill', 'transparent');
  deckG.appendChild(handleTouch);

  let isDragging = false;
  let startPt = { x: 0, y: 0 };
  let ghostCard = null;

  deckG.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    const currentRem = state.cartasRestantes !== undefined ? state.cartasRestantes : 23;
    if (currentRem <= 0) {
      state.monte1 = 0;
      state.monte2 = 0;
      state.monte3 = 0;
      state.monte4 = 0;
      state.cartasRestantes = 23;
      helpers.playSound('release');
      onInteract(Object.assign({}, state));
      rebuildUI();
      return;
    }
    isDragging = true;
    handleTouch.setPointerCapture(e.pointerId);
    helpers.playSound('grab');

    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    startPt = { x: svgP.x, y: svgP.y };

    ghostCard = document.createElementNS(svgNS, 'g');
    const gcRect = document.createElementNS(svgNS, 'rect');
    gcRect.setAttribute('x', -22);
    gcRect.setAttribute('y', -28);
    gcRect.setAttribute('width', '44');
    gcRect.setAttribute('height', '56');
    gcRect.setAttribute('rx', '8');
    gcRect.setAttribute('fill', '#2563eb');
    gcRect.setAttribute('stroke', '#ffffff');
    gcRect.setAttribute('stroke-width', '2.5');
    ghostCard.appendChild(gcRect);

    const gcTxt = document.createElementNS(svgNS, 'text');
    gcTxt.setAttribute('x', '0');
    gcTxt.setAttribute('y', '0');
    gcTxt.setAttribute('text-anchor', 'middle');
    gcTxt.setAttribute('dominant-baseline', 'central');
    gcTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    gcTxt.setAttribute('font-size', '18');
    gcTxt.setAttribute('font-weight', '700');
    gcTxt.setAttribute('fill', '#ffffff');
    gcTxt.textContent = '+1';
    ghostCard.appendChild(gcTxt);

    ghostCard.setAttribute('transform', 'translate(' + svgP.x + ',' + svgP.y + ')');
    dragLayer.appendChild(ghostCard);
  });

  deckG.addEventListener('pointermove', (e) => {
    if (!isDragging || !ghostCard) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    ghostCard.setAttribute('transform', 'translate(' + svgP.x + ',' + svgP.y + ')');
  });

  deckG.addEventListener('pointerup', (e) => {
    if (!isDragging) return;
    isDragging = false;
    if (ghostCard) {
      ghostCard.remove();
      ghostCard = null;
    }
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    const distMove = Math.hypot(svgP.x - startPt.x, svgP.y - startPt.y);

    let droppedOn = null;
    positions.forEach(p => {
      if (Math.hypot(svgP.x - p.x, svgP.y - p.y) <= 55) {
        droppedOn = p;
      }
    });

    if (droppedOn && state.cartasRestantes > 0) {
      state[droppedOn.key] = (state[droppedOn.key] || 0) + 1;
      state.cartasRestantes -= 1;
      helpers.playSound('snap');
    } else if (distMove < 12) {
      if (state.cartasRestantes >= 4) {
        state.monte1 = (state.monte1 || 0) + 1;
        state.monte2 = (state.monte2 || 0) + 1;
        state.monte3 = (state.monte3 || 0) + 1;
        state.monte4 = (state.monte4 || 0) + 1;
        state.cartasRestantes -= 4;
        helpers.playSound('snap');
      } else {
        state.monte1 = 0;
        state.monte2 = 0;
        state.monte3 = 0;
        state.monte4 = 0;
        state.cartasRestantes = 23;
        helpers.playSound('release');
      }
    } else {
      helpers.playSound('release');
    }
    onInteract(Object.assign({}, state));
    rebuildUI();
  });

  uiLayer.appendChild(deckG);
}

rebuildUI();
},
      validate: function(state) {
const m1 = state.monte1 || 0;
const m2 = state.monte2 || 0;
const m3 = state.monte3 || 0;
const m4 = state.monte4 || 0;
const rem = state.cartasRestantes !== undefined ? state.cartasRestantes : 23;

if (m1 === 5 && m2 === 5 && m3 === 5 && m4 === 5 && rem === 3) {
  return {
    isCorrect: true,
    title: 'Partilha justa alcançada',
    message: 'Cada jogador recebeu exatamente 5 cartas. As 3 que ficaram na mesa não são suficientes para dar mais uma a cada um dos 4 jogadores sem criar injustiça.'
  };
}

if (m1 !== m2 || m2 !== m3 || m3 !== m4) {
  return {
    isCorrect: false,
    title: 'Montes desiguais',
    message: 'Se um monte tiver mais cartas que outro, a partilha não foi igualitária. Quantas cartas completas e iguais conseguimos dar para os quatro ao mesmo tempo?'
  };
}

if (m1 === 4 && rem === 7) {
  return {
    isCorrect: false,
    title: 'Ainda dá para repartir',
    message: 'Observe as 7 cartas que sobraram no centro. Se temos 4 jogadores, essas sobras não seriam suficientes para entregar mais uma rodada completa?'
  };
}

return {
  isCorrect: false,
  title: 'Ajuste os montes',
  message: 'Distribua as cartas de modo que todos os 4 montes recebam exatamente a mesma quantia e a sobra seja menor do que 4.'
};
}
    },
    {
      stepId: "step-2-o-resto-impossivel",
      stepType: "multiple_choice",
      title: "O Relatorio de Partilha",
      pedagogicalIntent: "Reconhecer que qualquer divisão cujo resto seja igual ou maior que o divisor esta incompleta.",
      hook: "Em um jogo de tabuleiro, Lucas tentou dividir 31 moedas entre 4 caixas e anotou: cada caixa recebeu 6 moedas e sobraram 7 moedas.",
      instruction: "Análise a afirmacao de Lucas e aponte o motivo pelo qual essa conta esta incompleta.",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 200');
svg.style.width = '100%';
svg.style.height = 'auto';

for (let i = 0; i < 4; i++) {
  const bx = 14 + i * 66;
  const by = 45;

  const shadow = document.createElementNS(svgNS, 'rect');
  shadow.setAttribute('x', bx);
  shadow.setAttribute('y', by + 5);
  shadow.setAttribute('width', '58');
  shadow.setAttribute('height', '95');
  shadow.setAttribute('rx', '12');
  shadow.setAttribute('fill', '#cbd5e1');
  svg.appendChild(shadow);

  const box = document.createElementNS(svgNS, 'rect');
  box.setAttribute('x', bx);
  box.setAttribute('y', by);
  box.setAttribute('width', '58');
  box.setAttribute('height', '95');
  box.setAttribute('rx', '12');
  box.setAttribute('fill', '#eff6ff');
  box.setAttribute('stroke', '#2563eb');
  box.setAttribute('stroke-width', '2.5');
  svg.appendChild(box);

  const title = document.createElementNS(svgNS, 'text');
  title.setAttribute('x', bx + 29);
  title.setAttribute('y', by + 24);
  title.setAttribute('text-anchor', 'middle');
  title.setAttribute('dominant-baseline', 'central');
  title.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  title.setAttribute('font-size', '12');
  title.setAttribute('font-weight', '700');
  title.setAttribute('fill', '#1e40af');
  title.textContent = 'CAIXA ' + (i + 1);
  svg.appendChild(title);

  const num = document.createElementNS(svgNS, 'text');
  num.setAttribute('x', bx + 29);
  num.setAttribute('y', by + 60);
  num.setAttribute('text-anchor', 'middle');
  num.setAttribute('dominant-baseline', 'central');
  num.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  num.setAttribute('font-size', '28');
  num.setAttribute('font-weight', '800');
  num.setAttribute('fill', '#2563eb');
  num.textContent = '6';
  svg.appendChild(num);
}

const sx = 286;
const sy = 35;
const sShadow = document.createElementNS(svgNS, 'rect');
sShadow.setAttribute('x', sx);
sShadow.setAttribute('y', sy + 6);
sShadow.setAttribute('width', '80');
sShadow.setAttribute('height', '115');
sShadow.setAttribute('rx', '14');
sShadow.setAttribute('fill', '#0f172a');
svg.appendChild(sShadow);

const sBox = document.createElementNS(svgNS, 'rect');
sBox.setAttribute('x', sx);
sBox.setAttribute('y', sy);
sBox.setAttribute('width', '80');
sBox.setAttribute('height', '115');
sBox.setAttribute('rx', '14');
sBox.setAttribute('fill', '#1e293b');
svg.appendChild(sBox);

const sInner = document.createElementNS(svgNS, 'rect');
sInner.setAttribute('x', sx + 6);
sInner.setAttribute('y', sy + 6);
sInner.setAttribute('width', '68');
sInner.setAttribute('height', '103');
sInner.setAttribute('rx', '10');
sInner.setAttribute('fill', '#fef3c7');
sInner.setAttribute('stroke', '#f59e0b');
sInner.setAttribute('stroke-width', '2');
svg.appendChild(sInner);

const sTitle = document.createElementNS(svgNS, 'text');
sTitle.setAttribute('x', sx + 40);
sTitle.setAttribute('y', sy + 28);
sTitle.setAttribute('text-anchor', 'middle');
sTitle.setAttribute('dominant-baseline', 'central');
sTitle.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
sTitle.setAttribute('font-size', '13');
sTitle.setAttribute('font-weight', '800');
sTitle.setAttribute('fill', '#b45309');
sTitle.textContent = 'SOBRA';
svg.appendChild(sTitle);

const sNum = document.createElementNS(svgNS, 'text');
sNum.setAttribute('x', sx + 40);
sNum.setAttribute('y', sy + 68);
sNum.setAttribute('text-anchor', 'middle');
sNum.setAttribute('dominant-baseline', 'central');
sNum.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
sNum.setAttribute('font-size', '32');
sNum.setAttribute('font-weight', '800');
sNum.setAttribute('fill', '#d97706');
sNum.textContent = '7';
svg.appendChild(sNum);

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'A conta está correta, pois 6 vezes 4 moedas dá 24, e com mais 7 fecha em 31 moedas.' },
  { id: 'opt-2', text: 'Ele errou apenas a soma final, pois 31 é um número que não pode ser dividido por 4.' },
  { id: 'opt-3', text: 'A sobra de 7 moedas é maior que 4 caixas, permitindo entregar mais uma moeda para cada caixa.' },
  { id: 'opt-4', text: 'Ele deveria ter colocado 8 moedas em cada caixa para não sobrar nenhuma moeda.' }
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
    title: 'Olhar clínico afiado',
    message: 'A sobra nunca pode ser igual ou maior que o número de caixas. Se sobraram 7 moedas e há 4 caixas, ainda era possível dar mais 1 moeda para cada caixa, ficando 7 em cada e restando apenas 3.'
  };
}

if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Atenção à regra da partilha máxima',
    message: 'A recomposição matemática fecha em 31, mas a distribuição parou antes da hora. Se sobraram 7 moedas na mesa, não dava para colocar mais uma em cada uma das 4 caixas?'
  };
}

if (state.selectedOption === 'opt-4') {
  return {
    isCorrect: false,
    title: 'Verifique o total necessário',
    message: 'Se colocássemos 8 moedas nas 4 caixas, precisaríamos de 8 vezes 4, que são 32 moedas. Mas Lucas tinha apenas 31 moedas.'
  };
}

return {
  isCorrect: false,
  title: 'Pense no tamanho da sobra',
  message: 'Lembre-se da regra de ouro: se a sobra for grande o bastante para atender a todas as caixas mais uma vez, a partilha ainda não chegou ao fim.'
};
}
    },
    {
      stepId: "step-3-reconstrucao-do-bau",
      stepType: "svg_interactive",
      title: "O Bau Trancado",
      pedagogicalIntent: "Aplicar o princípio da recomposição para deduzir o total original a partir do tamanho dos grupos, da quantidade de grupos e do resto.",
      hook: "Um bau guardava um lote secreto de pedras preciosas. Elas foram organizadas em 5 saquinhos com 8 pedras cada, e restaram 3 pedras soltas.",
      instruction: "Mova o cursor da esteira de recomposição até marcar a quantidade exata de pedras que estavam dentro do bau.",
      fillBlankTarget: "",
      initialState: {"sliderValue": 30},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';
containerEl.appendChild(svg);

for (let i = 0; i < 5; i++) {
  const sx = 14 + i * 54;
  const sy = 25;

  const shadow = document.createElementNS(svgNS, 'rect');
  shadow.setAttribute('x', sx);
  shadow.setAttribute('y', sy + 4);
  shadow.setAttribute('width', '46');
  shadow.setAttribute('height', '58');
  shadow.setAttribute('rx', '14');
  shadow.setAttribute('fill', '#1e40af');
  svg.appendChild(shadow);

  const bag = document.createElementNS(svgNS, 'rect');
  bag.setAttribute('x', sx);
  bag.setAttribute('y', sy);
  bag.setAttribute('width', '46');
  bag.setAttribute('height', '58');
  bag.setAttribute('rx', '14');
  bag.setAttribute('fill', '#2563eb');
  svg.appendChild(bag);

  const tie = document.createElementNS(svgNS, 'rect');
  tie.setAttribute('x', sx + 10);
  tie.setAttribute('y', sy + 8);
  tie.setAttribute('width', '26');
  tie.setAttribute('height', '5');
  tie.setAttribute('rx', '2.5');
  tie.setAttribute('fill', '#93c5fd');
  svg.appendChild(tie);

  const txt = document.createElementNS(svgNS, 'text');
  txt.setAttribute('x', sx + 23);
  txt.setAttribute('y', sy + 36);
  txt.setAttribute('text-anchor', 'middle');
  txt.setAttribute('dominant-baseline', 'central');
  txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  txt.setAttribute('font-size', '22');
  txt.setAttribute('font-weight', '800');
  txt.setAttribute('fill', '#ffffff');
  txt.textContent = '8';
  svg.appendChild(txt);
}

const px = 292;
const py = 32;
const plateShadow = document.createElementNS(svgNS, 'rect');
plateShadow.setAttribute('x', px);
plateShadow.setAttribute('y', py + 4);
plateShadow.setAttribute('width', '74');
plateShadow.setAttribute('height', '50');
plateShadow.setAttribute('rx', '12');
plateShadow.setAttribute('fill', '#0f172a');
svg.appendChild(plateShadow);

const plate = document.createElementNS(svgNS, 'rect');
plate.setAttribute('x', px);
plate.setAttribute('y', py);
plate.setAttribute('width', '74');
plate.setAttribute('height', '50');
plate.setAttribute('rx', '12');
plate.setAttribute('fill', '#1e293b');
svg.appendChild(plate);

const gemCoords = [
  { cx: px + 20, cy: py + 28 },
  { cx: px + 37, cy: py + 20 },
  { cx: px + 54, cy: py + 28 }
];
gemCoords.forEach(gc => {
  const gem = document.createElementNS(svgNS, 'circle');
  gem.setAttribute('cx', gc.cx);
  gem.setAttribute('cy', gc.cy);
  gem.setAttribute('r', '7');
  gem.setAttribute('fill', '#ef4444');
  gem.setAttribute('stroke', '#fca5a5');
  gem.setAttribute('stroke-width', '1.5');
  svg.appendChild(gem);
});

const plusLbl = document.createElementNS(svgNS, 'text');
plusLbl.setAttribute('x', px + 37);
plusLbl.setAttribute('y', py + 42);
plusLbl.setAttribute('text-anchor', 'middle');
plusLbl.setAttribute('dominant-baseline', 'central');
plusLbl.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
plusLbl.setAttribute('font-size', '12');
plusLbl.setAttribute('font-weight', '700');
plusLbl.setAttribute('fill', '#f8fafc');
plusLbl.textContent = '+3';
svg.appendChild(plusLbl);

const dispShadow = document.createElementNS(svgNS, 'rect');
dispShadow.setAttribute('x', '115');
dispShadow.setAttribute('y', '109');
dispShadow.setAttribute('width', '150');
dispShadow.setAttribute('height', '62');
dispShadow.setAttribute('rx', '16');
dispShadow.setAttribute('fill', '#0f172a');
svg.appendChild(dispShadow);

const dispBody = document.createElementNS(svgNS, 'rect');
dispBody.setAttribute('x', '115');
dispBody.setAttribute('y', '103');
dispBody.setAttribute('width', '150');
dispBody.setAttribute('height', '62');
dispBody.setAttribute('rx', '16');
dispBody.setAttribute('fill', '#1e293b');
svg.appendChild(dispBody);

const dispScreen = document.createElementNS(svgNS, 'rect');
dispScreen.setAttribute('x', '123');
dispScreen.setAttribute('y', '111');
dispScreen.setAttribute('width', '134');
dispScreen.setAttribute('height', '46');
dispScreen.setAttribute('rx', '10');
dispScreen.setAttribute('fill', '#eff6ff');
dispScreen.setAttribute('stroke', '#cbd5e1');
dispScreen.setAttribute('stroke-width', '2');
svg.appendChild(dispScreen);

const dispText = document.createElementNS(svgNS, 'text');
dispText.setAttribute('x', '190');
dispText.setAttribute('y', '134');
dispText.setAttribute('text-anchor', 'middle');
dispText.setAttribute('dominant-baseline', 'central');
dispText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
dispText.setAttribute('font-size', '30');
dispText.setAttribute('font-weight', '800');
dispText.setAttribute('fill', '#1e293b');
dispText.textContent = state.sliderValue || 30;
svg.appendChild(dispText);

const trackX1 = 40;
const trackX2 = 340;
const trackY = 215;
const minVal = 30;
const maxVal = 50;

const trackBg = document.createElementNS(svgNS, 'line');
trackBg.setAttribute('x1', trackX1);
trackBg.setAttribute('y1', trackY);
trackBg.setAttribute('x2', trackX2);
trackBg.setAttribute('y2', trackY);
trackBg.setAttribute('stroke', '#cbd5e1');
trackBg.setAttribute('stroke-width', '6');
trackBg.setAttribute('stroke-linecap', 'round');
svg.appendChild(trackBg);

const trackFill = document.createElementNS(svgNS, 'line');
trackFill.setAttribute('x1', trackX1);
trackFill.setAttribute('y1', trackY);
trackFill.setAttribute('y2', trackY);
trackFill.setAttribute('stroke', '#2563eb');
trackFill.setAttribute('stroke-width', '6');
trackFill.setAttribute('stroke-linecap', 'round');
svg.appendChild(trackFill);

[30, 35, 40, 45, 50].forEach(v => {
  const tx = trackX1 + ((v - minVal) / (maxVal - minVal)) * (trackX2 - trackX1);
  const tick = document.createElementNS(svgNS, 'line');
  tick.setAttribute('x1', tx);
  tick.setAttribute('y1', trackY + 10);
  tick.setAttribute('x2', tx);
  tick.setAttribute('y2', trackY + 16);
  tick.setAttribute('stroke', '#94a3b8');
  tick.setAttribute('stroke-width', '2');
  svg.appendChild(tick);

  const tLbl = document.createElementNS(svgNS, 'text');
  tLbl.setAttribute('x', tx);
  tLbl.setAttribute('y', trackY + 28);
  tLbl.setAttribute('text-anchor', 'middle');
  tLbl.setAttribute('dominant-baseline', 'central');
  tLbl.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  tLbl.setAttribute('font-size', '14');
  tLbl.setAttribute('font-weight', '700');
  tLbl.setAttribute('fill', '#64748b');
  tLbl.textContent = v;
  svg.appendChild(tLbl);
});

const handleG = document.createElementNS(svgNS, 'g');
handleG.style.cursor = 'grab';

const handleHalo = document.createElementNS(svgNS, 'circle');
handleHalo.setAttribute('cy', trackY);
handleHalo.setAttribute('r', '26');
handleHalo.setAttribute('fill', '#2563eb');
handleHalo.setAttribute('opacity', '0.18');
handleG.appendChild(handleHalo);

const handleVis = document.createElementNS(svgNS, 'circle');
handleVis.setAttribute('cy', trackY);
handleVis.setAttribute('r', '18');
handleVis.setAttribute('fill', '#2563eb');
handleVis.setAttribute('stroke', '#ffffff');
handleVis.setAttribute('stroke-width', '3');
handleG.appendChild(handleVis);

const handleTouch = document.createElementNS(svgNS, 'circle');
handleTouch.setAttribute('cy', trackY);
handleTouch.setAttribute('r', '30');
handleTouch.setAttribute('fill', 'transparent');
handleG.appendChild(handleTouch);

svg.appendChild(handleG);

function updateSliderPos(val) {
  const clamped = Math.max(minVal, Math.min(maxVal, Math.round(val)));
  const cx = trackX1 + ((clamped - minVal) / (maxVal - minVal)) * (trackX2 - trackX1);
  handleHalo.setAttribute('cx', cx);
  handleVis.setAttribute('cx', cx);
  handleTouch.setAttribute('cx', cx);
  trackFill.setAttribute('x2', cx);
  dispText.textContent = clamped;
}

updateSliderPos(state.sliderValue || 30);

let dragging = false;
svg.addEventListener('pointerdown', (e) => {
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
  if (svgP.y >= 170) {
    dragging = true;
    svg.setPointerCapture(e.pointerId);
    helpers.playSound('grab');
    const ratio = (svgP.x - trackX1) / (trackX2 - trackX1);
    const newVal = Math.max(minVal, Math.min(maxVal, Math.round(minVal + ratio * (maxVal - minVal))));
    if (newVal !== state.sliderValue) {
      state.sliderValue = newVal;
      updateSliderPos(newVal);
      onInteract(Object.assign({}, state));
    }
  }
});

svg.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
  const ratio = (svgP.x - trackX1) / (trackX2 - trackX1);
  const newVal = Math.max(minVal, Math.min(maxVal, Math.round(minVal + ratio * (maxVal - minVal))));
  if (newVal !== state.sliderValue) {
    state.sliderValue = newVal;
    helpers.playSound('tick');
    updateSliderPos(newVal);
    onInteract(Object.assign({}, state));
  }
});

svg.addEventListener('pointerup', () => {
  if (!dragging) return;
  dragging = false;
  helpers.playSound('release');
});
},
      validate: function(state) {
const val = state.sliderValue || 30;

if (val === 43) {
  return {
    isCorrect: true,
    title: 'Total reconstruído com exatidão',
    message: 'Cinco grupos de 8 pedras totalizam 40 pedras. Juntando as 3 pedras que ficaram soltas na sobra, o total original no baú era de 43 pedras.'
  };
}

if (val === 40) {
  return {
    isCorrect: false,
    title: 'Não esqueça dos soltos',
    message: 'Cinco vezes 8 explica as pedras guardadas nos sacos. Onde foram parar as 3 pedras que ficaram soltas no pratinho?'
  };
}

if (val === 48) {
  return {
    isCorrect: false,
    title: 'Verifique o valor da sobra',
    message: 'Temos 5 sacos de 8 pedras, não 6. A sobra que não coube em um novo saco foi de apenas 3 pedras.'
  };
}

return {
  isCorrect: false,
  title: 'Junte grupos e restos',
  message: 'Multiplique a quantidade de sacos pelas pedras em cada um e adicione as pedras que sobraram.'
};
}
    },
    {
      stepId: "step-4-saltos-de-dez",
      stepType: "svg_interactive",
      title: "Distribuicao com Pacotes",
      pedagogicalIntent: "Aplicar a estrategia de distribuir dezenas inteiras antes das unidades para otimizar partilhas de quantidades maiores.",
      hook: "Temos 74 figurinhas para dividir entre 3 amigos: 7 envelopes fechados com 10 cada e 4 figurinhas soltas.",
      instruction: "Arraste os envelopes de 10 da bandeja para entregar o maximo possível de pacotes inteiros e iguais para os 3 amigos.",
      fillBlankTarget: "",
      initialState: {"amigo1Pacotes": 0, "amigo2Pacotes": 0, "amigo3Pacotes": 0, "envelopesRestantes": 7},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';
containerEl.appendChild(svg);

const mainLayer = document.createElementNS(svgNS, 'g');
svg.appendChild(mainLayer);
const dragLayer = document.createElementNS(svgNS, 'g');
svg.appendChild(dragLayer);

const friends = [
  { key: 'amigo1Pacotes', label: 'AMIGO 1', x: 14, cx: 67 },
  { key: 'amigo2Pacotes', label: 'AMIGO 2', x: 137, cx: 190 },
  { key: 'amigo3Pacotes', label: 'AMIGO 3', x: 260, cx: 313 }
];

function rebuildUI() {
  mainLayer.innerHTML = '';

  const trayShadow = document.createElementNS(svgNS, 'rect');
  trayShadow.setAttribute('x', '14');
  trayShadow.setAttribute('y', '16');
  trayShadow.setAttribute('width', '352');
  trayShadow.setAttribute('height', '86');
  trayShadow.setAttribute('rx', '16');
  trayShadow.setAttribute('fill', '#cbd5e1');
  mainLayer.appendChild(trayShadow);

  const tray = document.createElementNS(svgNS, 'rect');
  tray.setAttribute('x', '14');
  tray.setAttribute('y', '12');
  tray.setAttribute('width', '352');
  tray.setAttribute('height', '86');
  tray.setAttribute('rx', '16');
  tray.setAttribute('fill', '#f8fafc');
  tray.setAttribute('stroke', '#94a3b8');
  tray.setAttribute('stroke-width', '2');
  mainLayer.appendChild(tray);

  const remEnv = state.envelopesRestantes !== undefined ? state.envelopesRestantes : 7;

  for (let i = 0; i < remEnv; i++) {
    const ex = 26 + i * 36;
    const ey = 32;
    const envG = document.createElementNS(svgNS, 'g');
    envG.style.cursor = 'grab';

    const eShadow = document.createElementNS(svgNS, 'rect');
    eShadow.setAttribute('x', ex);
    eShadow.setAttribute('y', ey + 3);
    eShadow.setAttribute('width', '30');
    eShadow.setAttribute('height', '44');
    eShadow.setAttribute('rx', '6');
    eShadow.setAttribute('fill', '#b45309');
    envG.appendChild(eShadow);

    const eRect = document.createElementNS(svgNS, 'rect');
    eRect.setAttribute('x', ex);
    eRect.setAttribute('y', ey);
    eRect.setAttribute('width', '30');
    eRect.setAttribute('height', '44');
    eRect.setAttribute('rx', '6');
    eRect.setAttribute('fill', '#f59e0b');
    eRect.setAttribute('stroke', '#ffffff');
    eRect.setAttribute('stroke-width', '1.5');
    envG.appendChild(eRect);

    const eTxt = document.createElementNS(svgNS, 'text');
    eTxt.setAttribute('x', ex + 15);
    eTxt.setAttribute('y', ey + 22);
    eTxt.setAttribute('text-anchor', 'middle');
    eTxt.setAttribute('dominant-baseline', 'central');
    eTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    eTxt.setAttribute('font-size', '15');
    eTxt.setAttribute('font-weight', '800');
    eTxt.setAttribute('fill', '#ffffff');
    eTxt.textContent = '10';
    envG.appendChild(eTxt);

    const eTouch = document.createElementNS(svgNS, 'rect');
    eTouch.setAttribute('x', ex - 4);
    eTouch.setAttribute('y', ey - 6);
    eTouch.setAttribute('width', '38');
    eTouch.setAttribute('height', '56');
    eTouch.setAttribute('fill', 'transparent');
    envG.appendChild(eTouch);

    let isDragging = false;
    let startPt = { x: 0, y: 0 };
    let ghost = null;

    envG.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      isDragging = true;
      eTouch.setPointerCapture(e.pointerId);
      helpers.playSound('grab');

      const pt = svg.createSVGPoint();
      pt.x = e.clientX;
      pt.y = e.clientY;
      const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
      startPt = { x: svgP.x, y: svgP.y };

      ghost = document.createElementNS(svgNS, 'g');
      const gr = document.createElementNS(svgNS, 'rect');
      gr.setAttribute('x', '-18');
      gr.setAttribute('y', '-24');
      gr.setAttribute('width', '36');
      gr.setAttribute('height', '48');
      gr.setAttribute('rx', '6');
      gr.setAttribute('fill', '#f59e0b');
      gr.setAttribute('stroke', '#1e293b');
      gr.setAttribute('stroke-width', '2');
      ghost.appendChild(gr);

      const gt = document.createElementNS(svgNS, 'text');
      gt.setAttribute('x', '0');
      gt.setAttribute('y', '0');
      gt.setAttribute('text-anchor', 'middle');
      gt.setAttribute('dominant-baseline', 'central');
      gt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
      gt.setAttribute('font-size', '16');
      gt.setAttribute('font-weight', '800');
      gt.setAttribute('fill', '#ffffff');
      gt.textContent = '10';
      ghost.appendChild(gt);
      ghost.setAttribute('transform', 'translate(' + svgP.x + ',' + svgP.y + ')');
      dragLayer.appendChild(ghost);
    });

    envG.addEventListener('pointermove', (e) => {
      if (!isDragging || !ghost) return;
      const pt = svg.createSVGPoint();
      pt.x = e.clientX;
      pt.y = e.clientY;
      const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
      ghost.setAttribute('transform', 'translate(' + svgP.x + ',' + svgP.y + ')');
    });

    envG.addEventListener('pointerup', (e) => {
      if (!isDragging) return;
      isDragging = false;
      if (ghost) {
        ghost.remove();
        ghost = null;
      }
      const pt = svg.createSVGPoint();
      pt.x = e.clientX;
      pt.y = e.clientY;
      const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
      const dist = Math.hypot(svgP.x - startPt.x, svgP.y - startPt.y);

      let targetFriend = null;
      friends.forEach(f => {
        if (svgP.x >= f.x && svgP.x <= f.x + 106 && svgP.y >= 120) {
          targetFriend = f;
        }
      });

      if (targetFriend && state.envelopesRestantes > 0) {
        state[targetFriend.key] = (state[targetFriend.key] || 0) + 1;
        state.envelopesRestantes -= 1;
        helpers.playSound('snap');
      } else if (dist < 12 && state.envelopesRestantes >= 3) {
        state.amigo1Pacotes = (state.amigo1Pacotes || 0) + 1;
        state.amigo2Pacotes = (state.amigo2Pacotes || 0) + 1;
        state.amigo3Pacotes = (state.amigo3Pacotes || 0) + 1;
        state.envelopesRestantes -= 3;
        helpers.playSound('snap');
      } else {
        helpers.playSound('release');
      }
      onInteract(Object.assign({}, state));
      rebuildUI();
    });

    mainLayer.appendChild(envG);
  }

  const unitCoords = [
    { cx: 305, cy: 40 },
    { cx: 335, cy: 40 },
    { cx: 305, cy: 70 },
    { cx: 335, cy: 70 }
  ];
  unitCoords.forEach(uc => {
    const c = document.createElementNS(svgNS, 'circle');
    c.setAttribute('cx', uc.cx);
    c.setAttribute('cy', uc.cy);
    c.setAttribute('r', '11');
    c.setAttribute('fill', '#10b981');
    c.setAttribute('stroke', '#ffffff');
    c.setAttribute('stroke-width', '1.5');
    mainLayer.appendChild(c);

    const t = document.createElementNS(svgNS, 'text');
    t.setAttribute('x', uc.cx);
    t.setAttribute('y', uc.cy);
    t.setAttribute('text-anchor', 'middle');
    t.setAttribute('dominant-baseline', 'central');
    t.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    t.setAttribute('font-size', '12');
    t.setAttribute('font-weight', '800');
    t.setAttribute('fill', '#ffffff');
    t.textContent = '1';
    mainLayer.appendChild(t);
  });

  friends.forEach(f => {
    const count = state[f.key] || 0;
    const fg = document.createElementNS(svgNS, 'g');
    fg.style.cursor = 'pointer';

    const bShadow = document.createElementNS(svgNS, 'rect');
    bShadow.setAttribute('x', f.x);
    bShadow.setAttribute('y', '134');
    bShadow.setAttribute('width', '106');
    bShadow.setAttribute('height', '112');
    bShadow.setAttribute('rx', '14');
    bShadow.setAttribute('fill', '#cbd5e1');
    fg.appendChild(bShadow);

    const bRect = document.createElementNS(svgNS, 'rect');
    bRect.setAttribute('x', f.x);
    bRect.setAttribute('y', '130');
    bRect.setAttribute('width', '106');
    bRect.setAttribute('height', '112');
    bRect.setAttribute('rx', '14');
    bRect.setAttribute('fill', count > 0 ? '#eff6ff' : '#f8fafc');
    bRect.setAttribute('stroke', count > 0 ? '#2563eb' : '#94a3b8');
    bRect.setAttribute('stroke-width', '2.5');
    fg.appendChild(bRect);

    const fLbl = document.createElementNS(svgNS, 'text');
    fLbl.setAttribute('x', f.cx);
    fLbl.setAttribute('y', '150');
    fLbl.setAttribute('text-anchor', 'middle');
    fLbl.setAttribute('dominant-baseline', 'central');
    fLbl.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    fLbl.setAttribute('font-size', '13');
    fLbl.setAttribute('font-weight', '800');
    fLbl.setAttribute('fill', '#334155');
    fLbl.textContent = f.label;
    fg.appendChild(fLbl);

    for (let k = 0; k < count; k++) {
      const px = f.x + 14 + k * 28;
      const py = 172;
      const miniEnv = document.createElementNS(svgNS, 'rect');
      miniEnv.setAttribute('x', px);
      miniEnv.setAttribute('y', py);
      miniEnv.setAttribute('width', '24');
      miniEnv.setAttribute('height', '34');
      miniEnv.setAttribute('rx', '5');
      miniEnv.setAttribute('fill', '#f59e0b');
      miniEnv.setAttribute('stroke', '#b45309');
      miniEnv.setAttribute('stroke-width', '1.5');
      fg.appendChild(miniEnv);

      const miniTxt = document.createElementNS(svgNS, 'text');
      miniTxt.setAttribute('x', px + 12);
      miniTxt.setAttribute('y', py + 17);
      miniTxt.setAttribute('text-anchor', 'middle');
      miniTxt.setAttribute('dominant-baseline', 'central');
      miniTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
      miniTxt.setAttribute('font-size', '12');
      miniTxt.setAttribute('font-weight', '800');
      miniTxt.setAttribute('fill', '#ffffff');
      miniTxt.textContent = '10';
      fg.appendChild(miniTxt);
    }

    const totalTxt = document.createElementNS(svgNS, 'text');
    totalTxt.setAttribute('x', f.cx);
    totalTxt.setAttribute('y', '224');
    totalTxt.setAttribute('text-anchor', 'middle');
    totalTxt.setAttribute('dominant-baseline', 'central');
    totalTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    totalTxt.setAttribute('font-size', '16');
    totalTxt.setAttribute('font-weight', '800');
    totalTxt.setAttribute('fill', '#2563eb');
    totalTxt.textContent = count + (count === 1 ? ' pacote' : ' pacotes');
    fg.appendChild(totalTxt);

    fg.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      const rem = state.envelopesRestantes !== undefined ? state.envelopesRestantes : 7;
      if (rem > 0 && (state[f.key] || 0) < 3) {
        state[f.key] = (state[f.key] || 0) + 1;
        state.envelopesRestantes = rem - 1;
        helpers.playSound('snap');
      } else if ((state[f.key] || 0) > 0) {
        state[f.key] -= 1;
        state.envelopesRestantes = rem + 1;
        helpers.playSound('release');
      }
      onInteract(Object.assign({}, state));
      rebuildUI();
    });

    mainLayer.appendChild(fg);
  });
}

rebuildUI();
},
      validate: function(state) {
const a1 = state.amigo1Pacotes || 0;
const a2 = state.amigo2Pacotes || 0;
const a3 = state.amigo3Pacotes || 0;
const rem = state.envelopesRestantes !== undefined ? state.envelopesRestantes : 7;

if (a1 === 2 && a2 === 2 && a3 === 2 && rem === 1) {
  return {
    isCorrect: true,
    title: 'Saltos bem calculados',
    message: 'Cada amigo recebeu 2 pacotes de 10 (20 figurinhas cada). Sobrou 1 pacote fechado de 10, que poderá agora ser aberto e somado às 4 figurinhas soltas para a próxima etapa.'
  };
}

if (a1 !== a2 || a2 !== a3) {
  return {
    isCorrect: false,
    title: 'Mantenha a igualdade nos pacotes',
    message: 'Para a distribuição ser justa, todos os amigos devem receber a mesma quantidade de pacotes de 10.'
  };
}

if (a1 === 1 && rem === 4) {
  return {
    isCorrect: false,
    title: 'Ainda sobram muitos pacotes',
    message: 'Se sobraram 4 envelopes de 10 na mesa e temos 3 amigos, não é possível entregar mais um pacote para cada um?'
  };
}

return {
  isCorrect: false,
  title: 'Ajuste os envelopes',
  message: 'Entregue a mesma quantidade de envelopes de 10 para os três amigos sem que sobrem 3 ou mais envelopes na mesa.'
};
}
    },
    {
      stepId: "step-5-conectar-as-recomposicoes",
      stepType: "drag_match",
      title: "Pareando Situações e Totais",
      pedagogicalIntent: "Consolidar a relação estrutural entre grupos formados, sobra e total através do pareamento ativo de expressoes.",
      hook: "Diferentes mesas terminaram suas divisões. Cada situação corresponde a uma quantidade inicial exata de itens.",
      instruction: "Arraste cada situação até o valor total original correspondente.",
      fillBlankTarget: "",
      initialState: {"matches": {}, "poolItems": ["card-34", "card-28", "card-30a", "card-30b"], "selectedItem": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';

const cardsData = {
  'card-34': { id: 'card-34', text: '34', val: 34 },
  'card-28': { id: 'card-28', text: '28', val: 28 },
  'card-30a': { id: 'card-30a', text: '30', val: 30 },
  'card-30b': { id: 'card-30b', text: '30', val: 30 }
};

const targetsData = [
  { id: '4 grupos de 7 com sobra 2', label: '4 grupos de 7 com sobra 2' },
  { id: '6 grupos de 5 com sobra 4', label: '6 grupos de 5 com sobra 4' },
  { id: '3 grupos de 9 com sobra 1', label: '3 grupos de 9 com sobra 1' },
  { id: '5 grupos de 6 com sobra 0', label: '5 grupos de 6 com sobra 0' }
];

if (!state.matches) state.matches = {};

const board = document.createElement('div');
board.className = 'match-board';
containerEl.appendChild(board);

function rebuildUI() {
  board.innerHTML = '';

  const allocatedIds = Object.values(state.matches);
  const availableIds = Object.keys(cardsData).filter(id => !allocatedIds.includes(id));

  const pool = document.createElement('div');
  pool.className = 'match-pool';

  availableIds.forEach(cid => {
    const cObj = cardsData[cid];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'match-card' + (state.selectedItem === cid ? ' selected' : '');
    btn.textContent = cObj.text;
    btn.addEventListener('click', () => {
      if (state.selectedItem === cid) {
        state.selectedItem = null;
        helpers.playSound('release');
      } else {
        state.selectedItem = cid;
        helpers.playSound('grab');
      }
      onInteract(Object.assign({}, state));
      rebuildUI();
    });
    pool.appendChild(btn);
  });

  board.appendChild(pool);

  const slotsGrid = document.createElement('div');
  slotsGrid.className = 'match-slots-grid';

  targetsData.forEach(t => {
    const row = document.createElement('div');
    row.className = 'match-pair-row';

    const lbl = document.createElement('div');
    lbl.className = 'match-target-label';
    lbl.textContent = t.label;
    row.appendChild(lbl);

    const slot = document.createElement('button');
    slot.type = 'button';
    const matchedCardId = state.matches[t.id];
    slot.className = 'match-slot' + (matchedCardId ? ' filled' : '');
    if (matchedCardId && cardsData[matchedCardId]) {
      slot.textContent = cardsData[matchedCardId].text;
    } else {
      slot.textContent = 'Toque para encaixar';
    }

    slot.addEventListener('click', () => {
      if (state.selectedItem) {
        state.matches[t.id] = state.selectedItem;
        state.selectedItem = null;
        helpers.playSound('snap');
        onInteract(Object.assign({}, state));
        rebuildUI();
      } else if (state.matches[t.id]) {
        delete state.matches[t.id];
        helpers.playSound('release');
        onInteract(Object.assign({}, state));
        rebuildUI();
      }
    });

    row.appendChild(slot);
    slotsGrid.appendChild(row);
  });

  board.appendChild(slotsGrid);
}

rebuildUI();
},
      validate: function(state) {
const matches = state.matches || {};
const valMap = {
  'card-34': 34,
  'card-28': 28,
  'card-30a': 30,
  'card-30b': 30
};

const v1 = valMap[matches['4 grupos de 7 com sobra 2']];
const v2 = valMap[matches['6 grupos de 5 com sobra 4']];
const v3 = valMap[matches['3 grupos de 9 com sobra 1']];
const v4 = valMap[matches['5 grupos de 6 com sobra 0']];

if (!v1 || !v2 || !v3 || !v4) {
  return {
    isCorrect: false,
    title: 'Pareamento incompleto',
    message: 'Conecte todas as 4 situações aos seus valores correspondentes antes de verificar.'
  };
}

if (v1 === 30 && v2 === 34 && v3 === 28 && v4 === 30) {
  return {
    isCorrect: true,
    title: 'Conexões impecáveis',
    message: 'Você reconstruiu com precisão cada total: multiplicando o número de grupos pelo seu tamanho e acrescentando a sobra final.'
  };
}

if (v1 === 28) {
  return {
    isCorrect: false,
    title: 'A sobra precisa entrar na conta',
    message: 'Quatro vezes 7 dá 28. Mas havia 2 itens restantes na mesa. Some-os ao 28 para encontrar o valor correto.'
  };
}

if (v2 === 30) {
  return {
    isCorrect: false,
    title: 'Revise as multiplicações',
    message: 'Calcule passo a passo: 6 grupos de 5 resulta em 30. Com mais 4 na sobra, para quanto vai esse total?'
  };
}

return {
  isCorrect: false,
  title: 'Pense na regra da recomposição',
  message: 'Calcule o total de itens dentro dos grupos e depois some as fichas que ficaram soltas.'
};
}
    },
    {
      stepId: "step-6-o-limite-da-sobra",
      stepType: "multiple_choice",
      title: "O Maior Resto Possível",
      pedagogicalIntent: "Formalizar indutivamente que o maior resto possível em qualquer divisão é exatamente uma unidade menor que o divisor.",
      hook: "Imagine que você esta dividindo um punhado enorme de balas igualmente entre 8 colegas.",
      instruction: "Qual e o maior número de balas que pode sobrar na mesa quando a divisão terminar?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 200');
svg.style.width = '100%';
svg.style.height = 'auto';

const cx = 190;
const cy = 100;

const tableShadow = document.createElementNS(svgNS, 'circle');
tableShadow.setAttribute('cx', cx);
tableShadow.setAttribute('cy', cy + 6);
tableShadow.setAttribute('r', '52');
tableShadow.setAttribute('fill', '#0f172a');
svg.appendChild(tableShadow);

const tableBody = document.createElementNS(svgNS, 'circle');
tableBody.setAttribute('cx', cx);
tableBody.setAttribute('cy', cy);
tableBody.setAttribute('r', '52');
tableBody.setAttribute('fill', '#1e293b');
svg.appendChild(tableBody);

const tableInner = document.createElementNS(svgNS, 'circle');
tableInner.setAttribute('cx', cx);
tableInner.setAttribute('cy', cy);
tableInner.setAttribute('r', '42');
tableInner.setAttribute('fill', '#2563eb');
svg.appendChild(tableInner);

const qMark = document.createElementNS(svgNS, 'text');
qMark.setAttribute('x', cx);
qMark.setAttribute('y', cy);
qMark.setAttribute('text-anchor', 'middle');
qMark.setAttribute('dominant-baseline', 'central');
qMark.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
qMark.setAttribute('font-size', '34');
qMark.setAttribute('font-weight', '800');
qMark.setAttribute('fill', '#ffffff');
qMark.textContent = '?';
svg.appendChild(qMark);

for (let i = 0; i < 8; i++) {
  const angle = (i * Math.PI * 2) / 8 - Math.PI / 2;
  const px = cx + Math.cos(angle) * 82;
  const py = cy + Math.sin(angle) * 76;

  const pShadow = document.createElementNS(svgNS, 'circle');
  pShadow.setAttribute('cx', px);
  pShadow.setAttribute('cy', py + 3);
  pShadow.setAttribute('r', '18');
  pShadow.setAttribute('fill', '#cbd5e1');
  svg.appendChild(pShadow);

  const plate = document.createElementNS(svgNS, 'circle');
  plate.setAttribute('cx', px);
  plate.setAttribute('cy', py);
  plate.setAttribute('r', '18');
  plate.setAttribute('fill', '#f8fafc');
  plate.setAttribute('stroke', '#94a3b8');
  plate.setAttribute('stroke-width', '2');
  svg.appendChild(plate);

  const pNum = document.createElementNS(svgNS, 'text');
  pNum.setAttribute('x', px);
  pNum.setAttribute('y', py);
  pNum.setAttribute('text-anchor', 'middle');
  pNum.setAttribute('dominant-baseline', 'central');
  pNum.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  pNum.setAttribute('font-size', '13');
  pNum.setAttribute('font-weight', '700');
  pNum.setAttribute('fill', '#475569');
  pNum.textContent = i + 1;
  svg.appendChild(pNum);
}

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Podem sobrar 8 balas, pois há exatamente 8 colegas para recebê-las.' },
  { id: 'opt-2', text: 'O maior resto possível é 7 balas, pois se sobrassem 8 poderíamos dar mais uma para cada colega.' },
  { id: 'opt-3', text: 'Não existe limite para a sobra, desde que o número total inicial de balas seja bem grande.' },
  { id: 'opt-4', text: 'O maior resto possível é 1 bala, porque a divisão sempre busca sobrar o mínimo.' }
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
    title: 'Domínio absoluto do limite',
    message: 'Exatamente. Se sobrassem 8 balas para 8 colegas, a partilha não estaria encerrada: cada um ganharia mais uma bala e a sobra seria zero. Por isso, a maior sobra possível para 8 caixas é sempre 7.'
  };
}

if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Pense no que aconteceria com 8 balas',
    message: 'Se sobraram 8 balas e temos 8 colegas na sua frente, você guardaria essas balas ou entregaria mais uma para cada um?'
  };
}

if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'O que manda é o número de grupos',
    message: 'Mesmo que você tenha 10 mil balas, se está distribuindo entre 8 colegas, nunca poderá sobrar 8 ou mais, pois mais uma rodada inteira seria distribuída.'
  };
}

return {
  isCorrect: false,
  title: 'Avalie o momento de parar',
  message: 'Lembre-se: a distribuição só empaca quando a quantidade de itens na mesa for menor do que o número de pessoas que esperam.'
};
}
    },
    {
      stepId: "step-7-sintese-de-maestria",
      stepType: "conceptual_screen",
      title: "A Engrenagem da Partilha",
      pedagogicalIntent: "Sintetizar as três leis fundamentais da mecanica de repartir (partilha equitativa, limite estrito do resto e formula da recomposição).",
      hook: "Você decifrou todos os segredos de como repartir, controlar sobras e reconstruir totais com precisão.",
      instruction: "Observe como os três princípios fundamentais se conectam para formar o mecanismo completo da divisão.",
      fillBlankTarget: "",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';

const baseShadow = document.createElementNS(svgNS, 'rect');
baseShadow.setAttribute('x', '120');
baseShadow.setAttribute('y', '228');
baseShadow.setAttribute('width', '140');
baseShadow.setAttribute('height', '18');
baseShadow.setAttribute('rx', '9');
baseShadow.setAttribute('fill', '#0f172a');
svg.appendChild(baseShadow);

const baseBody = document.createElementNS(svgNS, 'rect');
baseBody.setAttribute('x', '120');
baseBody.setAttribute('y', '222');
baseBody.setAttribute('width', '140');
baseBody.setAttribute('height', '18');
baseBody.setAttribute('rx', '9');
baseBody.setAttribute('fill', '#1e293b');
svg.appendChild(baseBody);

const pillar = document.createElementNS(svgNS, 'rect');
pillar.setAttribute('x', '182');
pillar.setAttribute('y', '115');
pillar.setAttribute('width', '16');
pillar.setAttribute('height', '110');
pillar.setAttribute('rx', '4');
pillar.setAttribute('fill', '#334155');
svg.appendChild(pillar);

const beam = document.createElementNS(svgNS, 'rect');
beam.setAttribute('x', '55');
beam.setAttribute('y', '112');
beam.setAttribute('width', '270');
beam.setAttribute('height', '12');
beam.setAttribute('rx', '6');
beam.setAttribute('fill', '#1e293b');
svg.appendChild(beam);

const pivot = document.createElementNS(svgNS, 'circle');
pivot.setAttribute('cx', '190');
pivot.setAttribute('cy', '118');
pivot.setAttribute('r', '10');
pivot.setAttribute('fill', '#f59e0b');
pivot.setAttribute('stroke', '#ffffff');
pivot.setAttribute('stroke-width', '2.5');
svg.appendChild(pivot);

const leftStem = document.createElementNS(svgNS, 'line');
leftStem.setAttribute('x1', '85');
leftStem.setAttribute('y1', '124');
leftStem.setAttribute('x2', '85');
leftStem.setAttribute('y2', '165');
leftStem.setAttribute('stroke', '#94a3b8');
leftStem.setAttribute('stroke-width', '3');
svg.appendChild(leftStem);

const rightStem = document.createElementNS(svgNS, 'line');
rightStem.setAttribute('x1', '295');
rightStem.setAttribute('y1', '124');
rightStem.setAttribute('x2', '295');
rightStem.setAttribute('y2', '165');
rightStem.setAttribute('stroke', '#94a3b8');
rightStem.setAttribute('stroke-width', '3');
svg.appendChild(rightStem);

const leftPan = document.createElementNS(svgNS, 'rect');
leftPan.setAttribute('x', '25');
leftPan.setAttribute('y', '162');
leftPan.setAttribute('width', '120');
leftPan.setAttribute('height', '10');
leftPan.setAttribute('rx', '5');
leftPan.setAttribute('fill', '#334155');
svg.appendChild(leftPan);

const rightPan = document.createElementNS(svgNS, 'rect');
rightPan.setAttribute('x', '235');
rightPan.setAttribute('y', '162');
rightPan.setAttribute('width', '120');
rightPan.setAttribute('height', '10');
rightPan.setAttribute('rx', '5');
rightPan.setAttribute('fill', '#334155');
svg.appendChild(rightPan);

const totalShadow = document.createElementNS(svgNS, 'rect');
totalShadow.setAttribute('x', '40');
totalShadow.setAttribute('y', '94');
totalShadow.setAttribute('width', '90');
totalShadow.setAttribute('height', '68');
totalShadow.setAttribute('rx', '12');
totalShadow.setAttribute('fill', '#1e40af');
svg.appendChild(totalShadow);

const totalBlock = document.createElementNS(svgNS, 'rect');
totalBlock.setAttribute('x', '40');
totalBlock.setAttribute('y', '90');
totalBlock.setAttribute('width', '90');
totalBlock.setAttribute('height', '68');
totalBlock.setAttribute('rx', '12');
totalBlock.setAttribute('fill', '#2563eb');
svg.appendChild(totalBlock);

const totalTxt = document.createElementNS(svgNS, 'text');
totalTxt.setAttribute('x', '85');
totalTxt.setAttribute('y', '124');
totalTxt.setAttribute('text-anchor', 'middle');
totalTxt.setAttribute('dominant-baseline', 'central');
totalTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
totalTxt.setAttribute('font-size', '18');
totalTxt.setAttribute('font-weight', '800');
totalTxt.setAttribute('fill', '#ffffff');
totalTxt.textContent = 'TOTAL';
svg.appendChild(totalTxt);

const grpShadow = document.createElementNS(svgNS, 'rect');
grpShadow.setAttribute('x', '242');
grpShadow.setAttribute('y', '94');
grpShadow.setAttribute('width', '68');
grpShadow.setAttribute('height', '68');
grpShadow.setAttribute('rx', '10');
grpShadow.setAttribute('fill', '#1e40af');
svg.appendChild(grpShadow);

const grpBlock = document.createElementNS(svgNS, 'rect');
grpBlock.setAttribute('x', '242');
grpBlock.setAttribute('y', '90');
grpBlock.setAttribute('width', '68');
grpBlock.setAttribute('height', '68');
grpBlock.setAttribute('rx', '10');
grpBlock.setAttribute('fill', '#2563eb');
svg.appendChild(grpBlock);

const grpTxt = document.createElementNS(svgNS, 'text');
grpTxt.setAttribute('x', '276');
grpTxt.setAttribute('y', '124');
grpTxt.setAttribute('text-anchor', 'middle');
grpTxt.setAttribute('dominant-baseline', 'central');
grpTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
grpTxt.setAttribute('font-size', '13');
grpTxt.setAttribute('font-weight', '800');
grpTxt.setAttribute('fill', '#ffffff');
grpTxt.textContent = 'GRUPOS';
svg.appendChild(grpTxt);

const remShadow = document.createElementNS(svgNS, 'rect');
remShadow.setAttribute('x', '314');
remShadow.setAttribute('y', '118');
remShadow.setAttribute('width', '36');
remShadow.setAttribute('height', '44');
remShadow.setAttribute('rx', '8');
remShadow.setAttribute('fill', '#b45309');
svg.appendChild(remShadow);

const remBlock = document.createElementNS(svgNS, 'rect');
remBlock.setAttribute('x', '314');
remBlock.setAttribute('y', '114');
remBlock.setAttribute('width', '36');
remBlock.setAttribute('height', '44');
remBlock.setAttribute('rx', '8');
remBlock.setAttribute('fill', '#f59e0b');
svg.appendChild(remBlock);

const remTxt = document.createElementNS(svgNS, 'text');
remTxt.setAttribute('x', '332');
remTxt.setAttribute('y', '136');
remTxt.setAttribute('text-anchor', 'middle');
remTxt.setAttribute('dominant-baseline', 'central');
remTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
remTxt.setAttribute('font-size', '11');
remTxt.setAttribute('font-weight', '800');
remTxt.setAttribute('fill', '#ffffff');
remTxt.textContent = '+R';
svg.appendChild(remTxt);

containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.textContent = 'Equilíbrio da Partilha: O Total é sempre igual aos Grupos multiplicados pelas Caixas somados ao Resto (sendo o Resto sempre menor que o número de Caixas).';
containerEl.appendChild(quote);
},
      validate: function(state) {
return {
  isCorrect: true,
  title: 'Mestre da partilha',
  message: 'Você compreendeu que repartir não é apenas fazer contas de cabeça, mas entender uma lei universal de equilíbrio: formar grupos iguais, respeitar o teto do resto e reconstruir o total quando quiser.'
};
}
    }
  ]
};
