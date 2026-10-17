/**
 * Módulo de Lição Interativa: Juntando Pedaços do Mesmo Tamanho
 * Curso: adicao-e-subtracao-de-fracoes
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "adicao-e-subtracao-de-fracoes",
  lessonId: "juntando-pedacos-do-mesmo-tamanho",
  title: "Juntando Pedaços do Mesmo Tamanho",
  description: "Descubra como somar e subtrair pedaços de tamanhos iguais e entenda por que o número de baixo nunca muda nessa conta.",
  steps: [
    {
      stepId: "step-1-juntando-fatias-de-chocolate",
      stepType: "svg_interactive",
      title: "Reunindo os pedaços",
      pedagogicalIntent: "Construir a intuição concreta de que somar partes de mesmo tamanho significa simplesmente contar quantas fatias temos no total, mantendo a fatia com o mesmo corte.",
      hook: "Imagine uma barra de chocolate dividida em 6 pedacinhos idênticos. Se você já tem 2 pedacinhos e ganha mais 1, com quantos fica?",
      instruction: "Toque nos pedacinhos vazios da barra para juntar mais 1 pedaço aos 2 que você já possui e complete a quantidade final.",
      fillBlankTarget: "",
      initialState: {"slots": [true, true, false, false, false, false], "activeSlotsCount": 2},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '460px';
svg.style.display = 'block';
svg.style.margin = '0 auto';
svg.style.userSelect = 'none';

const slots = Array.isArray(state.slots) ? state.slots.slice() : [true, true, false, false, false, false];
const activeCount = slots.filter(Boolean).length;

const shadowRect = document.createElementNS(svgNS, 'rect');
shadowRect.setAttribute('x', '22');
shadowRect.setAttribute('y', '66');
shadowRect.setAttribute('width', '336');
shadowRect.setAttribute('height', '106');
shadowRect.setAttribute('rx', '14');
shadowRect.setAttribute('fill', '#0f172a');
shadowRect.setAttribute('opacity', '0.12');
svg.appendChild(shadowRect);

const frameRect = document.createElementNS(svgNS, 'rect');
frameRect.setAttribute('x', '22');
frameRect.setAttribute('y', '58');
frameRect.setAttribute('width', '336');
frameRect.setAttribute('height', '106');
frameRect.setAttribute('rx', '14');
frameRect.setAttribute('fill', '#1e293b');
svg.appendChild(frameRect);

const slotWidth = 52;
const slotGap = 3;
const startX = 27.5;
const startY = 64;
const slotHeight = 94;

const counterPill = document.createElementNS(svgNS, 'rect');
counterPill.setAttribute('x', '115');
counterPill.setAttribute('y', '186');
counterPill.setAttribute('width', '150');
counterPill.setAttribute('height', '38');
counterPill.setAttribute('rx', '19');
counterPill.setAttribute('fill', '#eff6ff');
counterPill.setAttribute('stroke', '#bfdbfe');
counterPill.setAttribute('stroke-width', '2');
svg.appendChild(counterPill);

const counterText = document.createElementNS(svgNS, 'text');
counterText.setAttribute('x', '190');
counterText.setAttribute('y', '205');
counterText.setAttribute('text-anchor', 'middle');
counterText.setAttribute('dominant-baseline', 'central');
counterText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
counterText.setAttribute('font-size', '20');
counterText.setAttribute('font-weight', '700');
counterText.setAttribute('fill', '#1e40af');
counterText.textContent = activeCount + ' / 6';
svg.appendChild(counterText);

slots.forEach((isActive, idx) => {
  const g = document.createElementNS(svgNS, 'g');
  g.style.cursor = idx < 2 ? 'default' : 'pointer';
  const x = startX + idx * (slotWidth + slotGap);

  const base = document.createElementNS(svgNS, 'rect');
  base.setAttribute('x', String(x));
  base.setAttribute('y', String(startY + 4));
  base.setAttribute('width', String(slotWidth));
  base.setAttribute('height', String(slotHeight - 4));
  base.setAttribute('rx', '8');
  base.setAttribute('fill', isActive ? '#1e40af' : '#cbd5e1');
  g.appendChild(base);

  const piece = document.createElementNS(svgNS, 'rect');
  piece.setAttribute('x', String(x));
  piece.setAttribute('y', String(isActive ? startY + 2 : startY));
  piece.setAttribute('width', String(slotWidth));
  piece.setAttribute('height', String(slotHeight - 4));
  piece.setAttribute('rx', '8');
  piece.setAttribute('fill', isActive ? '#2563eb' : '#f8fafc');
  piece.setAttribute('stroke', isActive ? '#93c5fd' : '#94a3b8');
  piece.setAttribute('stroke-width', '2');
  piece.style.transition = 'filter 0.18s ease, fill 0.18s ease';
  g.appendChild(piece);

  if (idx < 2) {
    const badge = document.createElementNS(svgNS, 'circle');
    badge.setAttribute('cx', String(x + slotWidth / 2));
    badge.setAttribute('cy', String(startY + (slotHeight - 4) / 2));
    badge.setAttribute('r', '6');
    badge.setAttribute('fill', '#eff6ff');
    badge.setAttribute('opacity', '0.7');
    g.appendChild(badge);
  } else {
    const plusIcon = document.createElementNS(svgNS, 'text');
    plusIcon.setAttribute('x', String(x + slotWidth / 2));
    plusIcon.setAttribute('y', String(startY + (slotHeight - 4) / 2));
    plusIcon.setAttribute('text-anchor', 'middle');
    plusIcon.setAttribute('dominant-baseline', 'central');
    plusIcon.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    plusIcon.setAttribute('font-size', '22');
    plusIcon.setAttribute('font-weight', '700');
    plusIcon.setAttribute('fill', isActive ? '#ffffff' : '#94a3b8');
    plusIcon.textContent = isActive ? '1/6' : '+';
    g.appendChild(plusIcon);
  }

  if (idx >= 2) {
    g.onclick = () => {
      helpers.playSound('click');
      const nextSlots = (state.slots || [true, true, false, false, false, false]).slice();
      nextSlots[idx] = !nextSlots[idx];
      const nextCount = nextSlots.filter(Boolean).length;
      state.slots = nextSlots;
      state.activeSlotsCount = nextCount;
      onInteract(Object.assign({}, state, { slots: nextSlots, activeSlotsCount: nextCount }));
      const active = nextSlots[idx];
      base.setAttribute('fill', active ? '#1e40af' : '#cbd5e1');
      piece.setAttribute('fill', active ? '#2563eb' : '#f8fafc');
      piece.setAttribute('stroke', active ? '#93c5fd' : '#94a3b8');
      piece.setAttribute('y', String(active ? startY + 2 : startY));
      plusIcon.setAttribute('fill', active ? '#ffffff' : '#94a3b8');
      plusIcon.textContent = active ? '1/6' : '+';
      counterText.textContent = nextCount + ' / 6';
    };
  }

  svg.appendChild(g);
});

containerEl.appendChild(svg);
},
      validate: function(state) {
const count = typeof state.activeSlotsCount === 'number' ? state.activeSlotsCount : 2;
if (count === 3) {
  return {
    isCorrect: true,
    title: 'Contagem perfeita',
    message: 'Você tinha 2 fatias de tamanho 6 e juntou mais 1 fatia de mesmo tamanho. Agora você tem exatamente 3 fatias de uma barra feita de 6 partes.'
  };
}
if (count > 3) {
  return {
    isCorrect: false,
    title: 'Observe a quantidade que chegou',
    message: 'Você já começou com 2 pedaços garantidos. Precisamos acrescentar apenas mais 1 pedacinho à sua coleção.'
  };
}
if (count === 2) {
  return {
    isCorrect: false,
    title: 'Falta adicionar a fatia',
    message: 'A barra ainda mostra apenas os 2 pedaços iniciais. Toque em mais uma fatia vazia para representar o pedaço que você acabou de ganhar.'
  };
}
return {
  isCorrect: false,
  title: 'Verifique a soma das partes',
  message: 'Pense no total de pedacinhos: comece com os 2 que já estavam lá e ative apenas mais 1.'
};
}
    },
    {
      stepId: "step-2-o-mistério-do-número-de-baixo",
      stepType: "multiple_choice",
      title: "O que aconteceu com a barra?",
      pedagogicalIntent: "Desconstruir o erro mais clássico da matemática básica: somar os números de baixo achando que o tamanho dos pedaços mudou.",
      hook: "No passo anterior, você juntou 2 pedaços de tamanho 6 com mais 1 pedaço de tamanho 6 e ficou com 3 pedaços.",
      instruction: "Por que o resultado dessa conta é 3 pedaços de tamanho 6 (3/6) e NÃO 3 pedaços de tamanho 12 (3/12)?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 210');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '440px';
svg.style.display = 'block';
svg.style.margin = '0 auto 14px auto';

const topShadow = document.createElementNS(svgNS, 'rect');
topShadow.setAttribute('x', '24');
topShadow.setAttribute('y', '24');
topShadow.setAttribute('width', '264');
topShadow.setAttribute('height', '62');
topShadow.setAttribute('rx', '10');
topShadow.setAttribute('fill', '#0f172a');
topShadow.setAttribute('opacity', '0.1');
svg.appendChild(topShadow);

const topFrame = document.createElementNS(svgNS, 'rect');
topFrame.setAttribute('x', '24');
topFrame.setAttribute('y', '18');
topFrame.setAttribute('width', '264');
topFrame.setAttribute('height', '62');
topFrame.setAttribute('rx', '10');
topFrame.setAttribute('fill', '#1e293b');
svg.appendChild(topFrame);

for (let i = 0; i < 6; i++) {
  const r = document.createElementNS(svgNS, 'rect');
  r.setAttribute('x', String(29 + i * 42.5));
  r.setAttribute('y', '23');
  r.setAttribute('width', '39.5');
  r.setAttribute('height', '52');
  r.setAttribute('rx', '6');
  r.setAttribute('fill', i < 3 ? '#2563eb' : '#f1f5f9');
  r.setAttribute('stroke', i < 3 ? '#93c5fd' : '#cbd5e1');
  r.setAttribute('stroke-width', '1.5');
  svg.appendChild(r);
}

const topLabel = document.createElementNS(svgNS, 'text');
topLabel.setAttribute('x', '332');
topLabel.setAttribute('y', '49');
topLabel.setAttribute('text-anchor', 'middle');
topLabel.setAttribute('dominant-baseline', 'central');
topLabel.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
topLabel.setAttribute('font-size', '22');
topLabel.setAttribute('font-weight', '700');
topLabel.setAttribute('fill', '#2563eb');
topLabel.textContent = '3/6';
svg.appendChild(topLabel);

const botFrame = document.createElementNS(svgNS, 'rect');
botFrame.setAttribute('x', '24');
botFrame.setAttribute('y', '114');
botFrame.setAttribute('width', '264');
botFrame.setAttribute('height', '62');
botFrame.setAttribute('rx', '10');
botFrame.setAttribute('fill', '#f8fafc');
botFrame.setAttribute('stroke', '#94a3b8');
botFrame.setAttribute('stroke-width', '2');
botFrame.setAttribute('stroke-dasharray', '5,4');
svg.appendChild(botFrame);

for (let i = 0; i < 12; i++) {
  const r = document.createElementNS(svgNS, 'rect');
  r.setAttribute('x', String(28 + i * 21.4));
  r.setAttribute('y', '120');
  r.setAttribute('width', '18.4');
  r.setAttribute('height', '50');
  r.setAttribute('rx', '4');
  r.setAttribute('fill', i < 3 ? '#cbd5e1' : '#f1f5f9');
  r.setAttribute('stroke', '#cbd5e1');
  r.setAttribute('stroke-width', '1');
  svg.appendChild(r);
}

const botLabel = document.createElementNS(svgNS, 'text');
botLabel.setAttribute('x', '332');
botLabel.setAttribute('y', '145');
botLabel.setAttribute('text-anchor', 'middle');
botLabel.setAttribute('dominant-baseline', 'central');
botLabel.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
botLabel.setAttribute('font-size', '22');
botLabel.setAttribute('font-weight', '700');
botLabel.setAttribute('fill', '#64748b');
botLabel.textContent = '3/12?';
svg.appendChild(botLabel);

containerEl.appendChild(svg);

const options = [
  {
    id: 'opt-1',
    text: 'Porque a barra inteira continua dividida em 6 partes; o tamanho da fatia não mudou, só a quantidade que temos.'
  },
  {
    id: 'opt-2',
    text: 'Porque se somássemos os números de baixo, o número ficaria grande demais para caber na barra.'
  },
  {
    id: 'opt-3',
    text: 'Porque a regra diz que só somamos números pares na parte de baixo de qualquer fração.'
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
    title: 'Percepção brilhante',
    message: 'O número de baixo funciona como uma etiqueta ou sobrenome do pedaço: ele apenas diz em quantas partes o todo foi repartido. Ganhar mais fatias não faz a barra inteira se repartir em mais pedacinhos.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Pense no tamanho real da fatia',
    message: 'Se a fração virasse 3/12, cada pedacinho teria que ser cortado pela metade e ficaria bem menor. Mas ninguém mexeu no tamanho do corte original da barra.'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Cuidado com regras decoradas',
    message: 'A matemática faz sentido pela observação da realidade, não por regras mágicas sobre números pares ou ímpares. Olhe para os pedaços da barra: o tamanho de cada corte mudou?'
  };
}
return {
  isCorrect: false,
  title: 'Pense na etiqueta do pedaço',
  message: 'Lembre-se: o número de baixo apenas dá o nome do tamanho da fatia. Juntar fatias altera quantas você tem, ou muda a forma como a barra foi cortada na fábrica?'
};
}
    },
    {
      stepId: "step-3-subtraindo-fatias-da-mesma-barra",
      stepType: "svg_interactive",
      title: "Retirando pedaços",
      pedagogicalIntent: "Estender a intuição de conservação do tamanho dos pedaços para a operação de subtração.",
      hook: "A mesma lógica vale quando compartilhamos nosso chocolate. Se temos 5 pedacinhos de uma barra de 8 e comemos 2, quantas fatias sobram?",
      instruction: "Toque exatamente em 2 das 5 fatias azuis para consumi-las e deixar na barra apenas as que restaram.",
      fillBlankTarget: "",
      initialState: {"slots": [true, true, true, true, true, false, false, false], "activeSlotsCount": 5},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '460px';
svg.style.display = 'block';
svg.style.margin = '0 auto';
svg.style.userSelect = 'none';

const slots = Array.isArray(state.slots) ? state.slots.slice() : [true, true, true, true, true, false, false, false];
const activeCount = slots.filter(Boolean).length;

const shadowRect = document.createElementNS(svgNS, 'rect');
shadowRect.setAttribute('x', '14');
shadowRect.setAttribute('y', '66');
shadowRect.setAttribute('width', '352');
shadowRect.setAttribute('height', '104');
shadowRect.setAttribute('rx', '14');
shadowRect.setAttribute('fill', '#0f172a');
shadowRect.setAttribute('opacity', '0.12');
svg.appendChild(shadowRect);

const frameRect = document.createElementNS(svgNS, 'rect');
frameRect.setAttribute('x', '14');
frameRect.setAttribute('y', '58');
frameRect.setAttribute('width', '352');
frameRect.setAttribute('height', '104');
frameRect.setAttribute('rx', '14');
frameRect.setAttribute('fill', '#1e293b');
svg.appendChild(frameRect);

const slotWidth = 39.5;
const slotGap = 3;
const startX = 20;
const startY = 64;
const slotHeight = 92;

const counterPill = document.createElementNS(svgNS, 'rect');
counterPill.setAttribute('x', '115');
counterPill.setAttribute('y', '186');
counterPill.setAttribute('width', '150');
counterPill.setAttribute('height', '38');
counterPill.setAttribute('rx', '19');
counterPill.setAttribute('fill', '#eff6ff');
counterPill.setAttribute('stroke', '#bfdbfe');
counterPill.setAttribute('stroke-width', '2');
svg.appendChild(counterPill);

const counterText = document.createElementNS(svgNS, 'text');
counterText.setAttribute('x', '190');
counterText.setAttribute('y', '205');
counterText.setAttribute('text-anchor', 'middle');
counterText.setAttribute('dominant-baseline', 'central');
counterText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
counterText.setAttribute('font-size', '20');
counterText.setAttribute('font-weight', '700');
counterText.setAttribute('fill', '#1e40af');
counterText.textContent = activeCount + ' / 8';
svg.appendChild(counterText);

slots.forEach((isActive, idx) => {
  const g = document.createElementNS(svgNS, 'g');
  g.style.cursor = idx < 5 ? 'pointer' : 'default';
  const x = startX + idx * (slotWidth + slotGap);

  const base = document.createElementNS(svgNS, 'rect');
  base.setAttribute('x', String(x));
  base.setAttribute('y', String(startY + 4));
  base.setAttribute('width', String(slotWidth));
  base.setAttribute('height', String(slotHeight - 4));
  base.setAttribute('rx', '7');
  base.setAttribute('fill', isActive ? '#1e40af' : '#cbd5e1');
  g.appendChild(base);

  const piece = document.createElementNS(svgNS, 'rect');
  piece.setAttribute('x', String(x));
  piece.setAttribute('y', String(isActive ? startY : startY + 2));
  piece.setAttribute('width', String(slotWidth));
  piece.setAttribute('height', String(slotHeight - 4));
  piece.setAttribute('rx', '7');
  piece.setAttribute('fill', isActive ? '#2563eb' : '#f1f5f9');
  piece.setAttribute('stroke', isActive ? '#93c5fd' : '#94a3b8');
  piece.setAttribute('stroke-width', '2');
  piece.style.transition = 'filter 0.18s ease, fill 0.18s ease';
  g.appendChild(piece);

  const label = document.createElementNS(svgNS, 'text');
  label.setAttribute('x', String(x + slotWidth / 2));
  label.setAttribute('y', String(startY + (slotHeight - 4) / 2));
  label.setAttribute('text-anchor', 'middle');
  label.setAttribute('dominant-baseline', 'central');
  label.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  label.setAttribute('font-size', '18');
  label.setAttribute('font-weight', '700');
  label.setAttribute('fill', isActive ? '#ffffff' : '#94a3b8');
  label.textContent = idx < 5 ? (isActive ? '1/8' : '−') : '';
  g.appendChild(label);

  if (idx < 5) {
    g.onclick = () => {
      helpers.playSound('click');
      const nextSlots = (state.slots || [true, true, true, true, true, false, false, false]).slice();
      nextSlots[idx] = !nextSlots[idx];
      const nextCount = nextSlots.filter(Boolean).length;
      state.slots = nextSlots;
      state.activeSlotsCount = nextCount;
      onInteract(Object.assign({}, state, { slots: nextSlots, activeSlotsCount: nextCount }));
      const active = nextSlots[idx];
      base.setAttribute('fill', active ? '#1e40af' : '#cbd5e1');
      piece.setAttribute('fill', active ? '#2563eb' : '#f1f5f9');
      piece.setAttribute('stroke', active ? '#93c5fd' : '#94a3b8');
      piece.setAttribute('y', String(active ? startY : startY + 2));
      label.setAttribute('fill', active ? '#ffffff' : '#94a3b8');
      label.textContent = active ? '1/8' : '−';
      counterText.textContent = nextCount + ' / 8';
    };
  }

  svg.appendChild(g);
});

containerEl.appendChild(svg);
},
      validate: function(state) {
const count = typeof state.activeSlotsCount === 'number' ? state.activeSlotsCount : 5;
if (count === 3) {
  return {
    isCorrect: true,
    title: 'Subtração visual perfeita',
    message: 'Você tinha 5 pedaços de tamanho 8 e retirou 2. Restaram 3 pedaços de tamanho 8. O tamanho de cada pedaço continuou exatamente o mesmo durante toda a refeição.'
  };
}
if (count === 4) {
  return {
    isCorrect: false,
    title: 'Retire mais um pedaço',
    message: 'Você retirou apenas 1 pedaço até agora. Lembre-se de que comemos 2 pedacinhos dos 5 que tínhamos.'
  };
}
if (count < 3) {
  return {
    isCorrect: false,
    title: 'Pedaços retirados em excesso',
    message: 'Você removeu mais fatias do que o planejado. Queremos subtrair apenas 2 fatias daquelas 5 iniciais.'
  };
}
return {
  isCorrect: false,
  title: 'Observe as fatias restantes',
  message: 'Começamos com 5 pedaços preenchidos. Remova exatamente 2 e veja quantas fatias azuis continuam na barra.'
};
}
    },
    {
      stepId: "step-4-o-papel-de-cada-número",
      stepType: "conceptual_screen",
      title: "O contador e a etiqueta",
      pedagogicalIntent: "Formalizar verbalmente e visualmente as funções do numerador (contador de fatias) e do denominador (tamanho/nome da fatia) sem jargões acadêmicos pesados.",
      hook: "Uma fração nada mais é do que uma etiqueta que conta coisas de mesmo tamanho.",
      instruction: "Observe como os dois números cumprem funções completamente diferentes na hora de somar ou subtrair.",
      fillBlankTarget: "",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '440px';
svg.style.display = 'block';
svg.style.margin = '0 auto 14px auto';

const cardShadow = document.createElementNS(svgNS, 'rect');
cardShadow.setAttribute('x', '22');
cardShadow.setAttribute('y', '22');
cardShadow.setAttribute('width', '145');
cardShadow.setAttribute('height', '214');
cardShadow.setAttribute('rx', '20');
cardShadow.setAttribute('fill', '#0f172a');
cardShadow.setAttribute('opacity', '0.12');
svg.appendChild(cardShadow);

const cardBody = document.createElementNS(svgNS, 'rect');
cardBody.setAttribute('x', '22');
cardBody.setAttribute('y', '16');
cardBody.setAttribute('width', '145');
cardBody.setAttribute('height', '214');
cardBody.setAttribute('rx', '20');
cardBody.setAttribute('fill', '#1e293b');
svg.appendChild(cardBody);

const cardInner = document.createElementNS(svgNS, 'rect');
cardInner.setAttribute('x', '32');
cardInner.setAttribute('y', '26');
cardInner.setAttribute('width', '125');
cardInner.setAttribute('height', '194');
cardInner.setAttribute('rx', '14');
cardInner.setAttribute('fill', '#f8fafc');
svg.appendChild(cardInner);

for (let r = 0; r < 4; r++) {
  for (let c = 0; c < 2; c++) {
    const idx = r * 2 + c;
    const cell = document.createElementNS(svgNS, 'rect');
    cell.setAttribute('x', String(44 + c * 52));
    cell.setAttribute('y', String(38 + r * 43));
    cell.setAttribute('width', '46');
    cell.setAttribute('height', '37');
    cell.setAttribute('rx', '6');
    cell.setAttribute('fill', idx < 3 ? '#2563eb' : '#e2e8f0');
    cell.setAttribute('stroke', idx < 3 ? '#1e40af' : '#cbd5e1');
    cell.setAttribute('stroke-width', '2');
    svg.appendChild(cell);
  }
}

const numBox = document.createElementNS(svgNS, 'rect');
numBox.setAttribute('x', '200');
numBox.setAttribute('y', '34');
numBox.setAttribute('width', '156');
numBox.setAttribute('height', '78');
numBox.setAttribute('rx', '14');
numBox.setAttribute('fill', '#eff6ff');
numBox.setAttribute('stroke', '#2563eb');
numBox.setAttribute('stroke-width', '2.5');
svg.appendChild(numBox);

const numText = document.createElementNS(svgNS, 'text');
numText.setAttribute('x', '238');
numText.setAttribute('y', '73');
numText.setAttribute('text-anchor', 'middle');
numText.setAttribute('dominant-baseline', 'central');
numText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
numText.setAttribute('font-size', '34');
numText.setAttribute('font-weight', '700');
numText.setAttribute('fill', '#2563eb');
numText.textContent = '3';
svg.appendChild(numText);

const numRole = document.createElementNS(svgNS, 'text');
numRole.setAttribute('x', '304');
numRole.setAttribute('y', '73');
numRole.setAttribute('text-anchor', 'middle');
numRole.setAttribute('dominant-baseline', 'central');
numRole.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
numRole.setAttribute('font-size', '18');
numRole.setAttribute('font-weight', '700');
numRole.setAttribute('fill', '#1e40af');
numRole.textContent = 'Contador';
svg.appendChild(numRole);

const fracBar = document.createElementNS(svgNS, 'rect');
fracBar.setAttribute('x', '200');
fracBar.setAttribute('y', '123');
fracBar.setAttribute('width', '156');
fracBar.setAttribute('height', '6');
fracBar.setAttribute('rx', '3');
fracBar.setAttribute('fill', '#334155');
svg.appendChild(fracBar);

const denBox = document.createElementNS(svgNS, 'rect');
denBox.setAttribute('x', '200');
denBox.setAttribute('y', '140');
denBox.setAttribute('width', '156');
denBox.setAttribute('height', '78');
denBox.setAttribute('rx', '14');
denBox.setAttribute('fill', '#f8fafc');
denBox.setAttribute('stroke', '#94a3b8');
denBox.setAttribute('stroke-width', '2.5');
svg.appendChild(denBox);

const denText = document.createElementNS(svgNS, 'text');
denText.setAttribute('x', '238');
denText.setAttribute('y', '179');
denText.setAttribute('text-anchor', 'middle');
denText.setAttribute('dominant-baseline', 'central');
denText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
denText.setAttribute('font-size', '34');
denText.setAttribute('font-weight', '700');
denText.setAttribute('fill', '#0f172a');
denText.textContent = '8';
svg.appendChild(denText);

const denRole = document.createElementNS(svgNS, 'text');
denRole.setAttribute('x', '304');
denRole.setAttribute('y', '179');
denRole.setAttribute('text-anchor', 'middle');
denRole.setAttribute('dominant-baseline', 'central');
denRole.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
denRole.setAttribute('font-size', '18');
denRole.setAttribute('font-weight', '700');
denRole.setAttribute('fill', '#475569');
denRole.textContent = 'Etiqueta';
svg.appendChild(denRole);

const line1 = document.createElementNS(svgNS, 'path');
line1.setAttribute('d', 'M 145 73 L 195 73');
line1.setAttribute('stroke', '#2563eb');
line1.setAttribute('stroke-width', '2');
line1.setAttribute('stroke-dasharray', '4,4');
svg.appendChild(line1);

const line2 = document.createElementNS(svgNS, 'path');
line2.setAttribute('d', 'M 167 179 L 195 179');
line2.setAttribute('stroke', '#94a3b8');
line2.setAttribute('stroke-width', '2');
line2.setAttribute('stroke-dasharray', '4,4');
svg.appendChild(line2);

containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.innerHTML = '<strong>Contador (em cima):</strong> indica quantas fatias temos na mão.<br><strong>Etiqueta (embaixo):</strong> dá o nome do corte dizendo em quantos pedaços iguais o inteiro foi repartido.';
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
      stepId: "step-5-montando-a-equacao-dos-pedacos",
      stepType: "formula_builder",
      title: "Sintetizando a regra",
      pedagogicalIntent: "Concluir a lição permitindo que o estudante monte formalmente a conta matemática a partir da experiência construída nas telas anteriores.",
      hook: "Agora é a sua vez de registrar a conta que fizemos com a nossa barra de chocolate dividida em 7 partes iguais.",
      instruction: "Arraste os números certos para os espaços vazios e monte a conta: 2 fatias de tamanho 7 somadas com 3 fatias de tamanho 7.",
      fillBlankTarget: "",
      initialState: {"slots": {"slot-1": null, "slot-2": null, "slot-3": null, "slot-4": null}, "selectedToken": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const tokens = [
  { id: '2', label: '2' },
  { id: '3', label: '3' },
  { id: '5', label: '5' },
  { id: '7', label: '7' },
  { id: '14', label: '14' }
];

if (!state.slots) {
  state.slots = { 'slot-1': null, 'slot-2': null, 'slot-3': null, 'slot-4': null };
}

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 86');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 12px auto';

const barFrame = document.createElementNS(svgNS, 'rect');
barFrame.setAttribute('x', '24');
barFrame.setAttribute('y', '16');
barFrame.setAttribute('width', '332');
barFrame.setAttribute('height', '54');
barFrame.setAttribute('rx', '10');
barFrame.setAttribute('fill', '#1e293b');
svg.appendChild(barFrame);

for (let i = 0; i < 7; i++) {
  const r = document.createElementNS(svgNS, 'rect');
  r.setAttribute('x', String(29 + i * 46.2));
  r.setAttribute('y', '21');
  r.setAttribute('width', '43');
  r.setAttribute('height', '44');
  r.setAttribute('rx', '6');
  let fill = '#f1f5f9';
  if (i < 2) fill = '#2563eb';
  else if (i < 5) fill = '#3b82f6';
  r.setAttribute('fill', fill);
  r.setAttribute('stroke', i < 5 ? '#93c5fd' : '#cbd5e1');
  r.setAttribute('stroke-width', '1.5');
  svg.appendChild(r);
}
containerEl.appendChild(svg);

const board = document.createElement('div');
board.className = 'formula-board';
board.style.maxWidth = '580px';
board.style.margin = '0 auto';

const eqWrapper = document.createElement('div');
eqWrapper.className = 'formula-equation-wrapper';
eqWrapper.style.display = 'flex';
eqWrapper.style.alignItems = 'center';
eqWrapper.style.justifyContent = 'center';
eqWrapper.style.gap = '14px';
eqWrapper.style.background = '#ffffff';
eqWrapper.style.border = '2px solid #e2e8f0';
eqWrapper.style.borderRadius = '14px';
eqWrapper.style.padding = '18px 12px';
eqWrapper.style.marginBottom = '16px';

function createSlotElement(slotId) {
  const val = state.slots[slotId];
  const slotEl = document.createElement('button');
  slotEl.type = 'button';
  slotEl.className = 'formula-slot' + (val ? ' filled' : '');
  slotEl.setAttribute('data-slot-id', slotId);
  slotEl.style.minWidth = '54px';
  slotEl.style.height = '48px';
  slotEl.style.borderRadius = '10px';
  slotEl.style.fontSize = '1.25rem';
  slotEl.style.fontWeight = '700';
  slotEl.style.cursor = 'pointer';
  slotEl.style.display = 'flex';
  slotEl.style.alignItems = 'center';
  slotEl.style.justifyContent = 'center';
  slotEl.style.background = val ? '#eff6ff' : '#f8fafc';
  slotEl.style.border = val ? '2px solid #2563eb' : '2px dashed #cbd5e1';
  slotEl.style.color = val ? '#1e40af' : '#64748b';
  slotEl.textContent = val || '?';

  slotEl.addEventListener('click', () => {
    if (state.selectedToken) {
      helpers.playSound('snap');
      state.slots[slotId] = state.selectedToken;
      state.selectedToken = null;
      onInteract(Object.assign({}, state, { slots: Object.assign({}, state.slots), selectedToken: null }));
      rebuildUI();
    } else if (state.slots[slotId]) {
      helpers.playSound('release');
      state.slots[slotId] = null;
      onInteract(Object.assign({}, state, { slots: Object.assign({}, state.slots) }));
      rebuildUI();
    }
  });
  return slotEl;
}

function createFractionCol(topEl, bottomEl) {
  const col = document.createElement('div');
  col.style.display = 'flex';
  col.style.flexDirection = 'column';
  col.style.alignItems = 'center';
  col.style.gap = '6px';
  const bar = document.createElement('div');
  bar.style.width = '58px';
  bar.style.height = '4px';
  bar.style.background = '#334155';
  bar.style.borderRadius = '2px';
  col.appendChild(topEl);
  col.appendChild(bar);
  col.appendChild(bottomEl);
  return col;
}

function createFixedNum(numStr) {
  const el = document.createElement('div');
  el.className = 'formula-symbol';
  el.style.minWidth = '54px';
  el.style.height = '44px';
  el.style.display = 'flex';
  el.style.alignItems = 'center';
  el.style.justifyContent = 'center';
  el.style.fontSize = '1.35rem';
  el.style.fontWeight = '700';
  el.style.color = '#0f172a';
  el.textContent = numStr;
  return el;
}

function createOpSymbol(sym) {
  const el = document.createElement('span');
  el.className = 'formula-symbol';
  el.style.fontSize = '1.6rem';
  el.style.fontWeight = '700';
  el.style.color = '#334155';
  el.textContent = sym;
  return el;
}

const pool = document.createElement('div');
pool.className = 'formula-tokens-pool';
pool.style.display = 'flex';
pool.style.flexWrap = 'wrap';
pool.style.justifyContent = 'center';
pool.style.gap = '10px';
pool.style.padding = '14px';
pool.style.background = '#f8fafc';
pool.style.border = '2px dashed #cbd5e1';
pool.style.borderRadius = '12px';

function rebuildUI() {
  eqWrapper.innerHTML = '';
  eqWrapper.appendChild(createFractionCol(createSlotElement('slot-1'), createFixedNum('7')));
  eqWrapper.appendChild(createOpSymbol('+'));
  eqWrapper.appendChild(createFractionCol(createSlotElement('slot-2'), createFixedNum('7')));
  eqWrapper.appendChild(createOpSymbol('='));
  eqWrapper.appendChild(createFractionCol(createSlotElement('slot-3'), createSlotElement('slot-4')));

  pool.innerHTML = '';
  tokens.forEach(tok => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const isSelected = state.selectedToken === tok.id;
    btn.className = 'formula-token' + (isSelected ? ' selected' : '');
    btn.setAttribute('data-token-id', tok.id);
    btn.style.minWidth = '54px';
    btn.style.height = '48px';
    btn.style.padding = '0 16px';
    btn.style.background = isSelected ? '#eff6ff' : '#ffffff';
    btn.style.border = isSelected ? '2px solid #2563eb' : '2px solid #cbd5e1';
    btn.style.borderRadius = '10px';
    btn.style.fontSize = '1.2rem';
    btn.style.fontWeight = '700';
    btn.style.color = isSelected ? '#1e40af' : '#0f172a';
    btn.style.cursor = 'pointer';
    btn.textContent = tok.label;

    btn.addEventListener('click', () => {
      helpers.playSound('grab');
      state.selectedToken = state.selectedToken === tok.id ? null : tok.id;
      onInteract(Object.assign({}, state));
      rebuildUI();
    });
    pool.appendChild(btn);
  });
}

rebuildUI();
board.appendChild(eqWrapper);
board.appendChild(pool);
containerEl.appendChild(board);
},
      validate: function(state) {
const slots = (state && state.slots) || {};
const s1 = slots['slot-1'];
const s2 = slots['slot-2'];
const s3 = slots['slot-3'];
const s4 = slots['slot-4'];

if (!s1 || !s2 || !s3 || !s4) {
  return {
    isCorrect: false,
    title: 'Fórmula incompleta',
    message: 'Preencha todos os espaços da equação antes de verificar sua resposta.'
  };
}

const validInputs = (s1 === '2' && s2 === '3') || (s1 === '3' && s2 === '2');
if (validInputs && s3 === '5' && s4 === '7') {
  return {
    isCorrect: true,
    title: 'Você construiu a regra',
    message: '2 fatias mais 3 fatias resultam em 5 fatias. E como todos os pedaços continuam medindo um sétimo da barra, o número 7 permaneceu intocado embaixo.'
  };
}

if (s4 === '14') {
  return {
    isCorrect: false,
    title: 'Atenção ao número de baixo',
    message: 'Lembre-se da nossa barra: juntar mais fatias não faz a barra ser cortada em 14 pedacinhos fininhos. O tamanho de cada fatia continua sendo 7.'
  };
}

if (s3 !== '5' && s4 === '7') {
  return {
    isCorrect: false,
    title: 'Conte o total de fatias',
    message: 'No número de cima nós apenas contamos quantas fatias reunimos: se tínhamos 2 e ganhamos 3, quantas temos agora?'
  };
}

return {
  isCorrect: false,
  title: 'Revise as posições da conta',
  message: 'Em cima, somamos as quantidades de fatias que temos (2 e 3). Embaixo, mantemos a etiqueta que dá o tamanho dos pedaços (7).'
};
}
    }
  ]
};
