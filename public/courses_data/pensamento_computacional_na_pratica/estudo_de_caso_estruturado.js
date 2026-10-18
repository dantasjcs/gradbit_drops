/**
 * Módulo de Lição Interativa: Do Desafio à Estratégia: Estudo de Caso
 * Curso: pensamento-computacional-na-pratica
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "pensamento-computacional-na-pratica",
  lessonId: "estudo-de-caso-estruturado",
  title: "Do Desafio à Estratégia: Estudo de Caso",
  description: "Acompanhe a resolução sistemática de um desafio logístico real, aplicando cada um dos quatro pilares do pensamento computacional em sequência lógica.",
  steps: [
    {
      stepId: "step-1-visao-geral-desafio",
      stepType: "multiple_choice",
      title: "O Desafio da Distribuição",
      hook: "Uma central de distribuição precisa entregar dezenas de encomendas em uma cidade movimentada antes do fim do dia. Por onde começar quando o problema parece grande demais?",
      instruction: "Selecione a abordagem inicial mais produtiva para lidar com a complexidade antes de tentar qualquer entrega imediata.",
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

const gridGroup = document.createElementNS(svgNS, 'g');
gridGroup.setAttribute('stroke', '#cbd5e1');
gridGroup.setAttribute('stroke-width', '1.5');
gridGroup.setAttribute('stroke-dasharray', '4,4');

[50, 120, 190, 260, 330].forEach(x => {
  const line = document.createElementNS(svgNS, 'line');
  line.setAttribute('x1', x);
  line.setAttribute('y1', '15');
  line.setAttribute('x2', x);
  line.setAttribute('y2', '225');
  gridGroup.appendChild(line);
});
[45, 95, 145, 195].forEach(y => {
  const line = document.createElementNS(svgNS, 'line');
  line.setAttribute('x1', '20');
  line.setAttribute('y1', y);
  line.setAttribute('x2', '360');
  line.setAttribute('y2', y);
  gridGroup.appendChild(line);
});
svg.appendChild(gridGroup);

const roads = [
  'M 50 45 L 190 120 L 330 95',
  'M 120 195 L 190 120 L 260 195',
  'M 50 145 L 190 120 L 190 45'
];
roads.forEach(d => {
  const path = document.createElementNS(svgNS, 'path');
  path.setAttribute('d', d);
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', '#e2e8f0');
  path.setAttribute('stroke-width', '2.5');
  svg.appendChild(path);
});

const points = [
  {x: 65, y: 40}, {x: 135, y: 35}, {x: 295, y: 45}, {x: 335, y: 85},
  {x: 45, y: 110}, {x: 105, y: 155}, {x: 315, y: 150}, {x: 255, y: 80},
  {x: 75, y: 200}, {x: 165, y: 205}, {x: 265, y: 195}, {x: 340, y: 205}
];
points.forEach(pt => {
  const c = document.createElementNS(svgNS, 'circle');
  c.setAttribute('cx', pt.x);
  c.setAttribute('cy', pt.y);
  c.setAttribute('r', '7');
  c.setAttribute('fill', '#f8fafc');
  c.setAttribute('stroke', '#64748b');
  c.setAttribute('stroke-width', '2.5');
  svg.appendChild(c);
});

const hubHalo = document.createElementNS(svgNS, 'circle');
hubHalo.setAttribute('cx', '190');
hubHalo.setAttribute('cy', '120');
hubHalo.setAttribute('r', '26');
hubHalo.setAttribute('fill', '#2563eb');
hubHalo.setAttribute('opacity', '0.18');
svg.appendChild(hubHalo);

const hub = document.createElementNS(svgNS, 'circle');
hub.setAttribute('cx', '190');
hub.setAttribute('cy', '120');
hub.setAttribute('r', '16');
hub.setAttribute('fill', '#0f172a');
hub.setAttribute('stroke', '#ffffff');
hub.setAttribute('stroke-width', '2.5');
svg.appendChild(hub);

const hubLabel = document.createElementNS(svgNS, 'text');
hubLabel.setAttribute('x', '190');
hubLabel.setAttribute('y', '152');
hubLabel.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
hubLabel.setAttribute('font-size', '18');
hubLabel.setAttribute('font-weight', '700');
hubLabel.setAttribute('fill', '#0f172a');
hubLabel.setAttribute('text-anchor', 'middle');
hubLabel.setAttribute('dominant-baseline', 'central');
hubLabel.textContent = 'Base';
svg.appendChild(hubLabel);

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Tentar traçar rotas individuais de improviso para cada veículo no momento da partida.' },
  { id: 'opt-2', text: 'Dividir o desafio amplo em frentes menores e bem definidas antes da execução.' },
  { id: 'opt-3', text: 'Ignorar restrições de trânsito e distância para enviar todos os veículos ao mesmo tempo.' }
];

const grid = document.createElement('div');
grid.className = 'options-grid';
options.forEach(opt => {
  const btn = document.createElement('button');
  btn.type = 'button';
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
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: true,
    title: 'Abertura estruturada',
    message: 'Diante de um sistema complexo, a fragmentação controlada permite examinar componentes específicos sem que o volume global de informações sobrecarregue a tomada de decisão.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Observe o impacto da improvisação',
    message: 'Resolver um caso complexo ponto a ponto sem uma estrutura prévia costuma gerar caminhos duplicados e desperdício de recursos. Que atitude analítica organiza as variáveis antes da ação?'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Considere as restrições reais',
    message: 'Desconsiderar os limites de capacidade e espaço tende a gerar congestionamento e entregas atrasadas. Como podemos estruturar o problema antes de despachar qualquer recurso?'
  };
}
return {
  isCorrect: false,
  title: 'Reflita sobre o primeiro passo',
  message: 'Pense no primeiro pilar estudado: qual técnica nos permite transformar um problema intrincado em partes que podemos manipular individualmente?'
};
}
    },
    {
      stepId: "step-2-decomposicao-logistica",
      stepType: "drag_match",
      title: "Primeiro Pilar: Decomposição",
      hook: "Desmembrar não é apenas separar aleatoriamente; é criar blocos de trabalho que possuem objetivos próprios e complementares.",
      instruction: "Arraste cada subproblema logístico até a respectiva área de responsabilidade operacional.",
      initialState: {"matches": {}, "poolItems": ["card-1", "card-2", "card-3"], "selectedItem": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 150');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';
svg.style.marginBottom = '12px';

const defs = document.createElementNS(svgNS, 'defs');
const marker = document.createElementNS(svgNS, 'marker');
marker.setAttribute('id', 'arrow-step2');
marker.setAttribute('viewBox', '0 0 10 10');
marker.setAttribute('refX', '6');
marker.setAttribute('refY', '5');
marker.setAttribute('markerWidth', '5');
marker.setAttribute('markerHeight', '5');
marker.setAttribute('orient', 'auto-start-reverse');
const mPath = document.createElementNS(svgNS, 'path');
mPath.setAttribute('d', 'M 0 1 L 10 5 L 0 9 z');
mPath.setAttribute('fill', '#2563eb');
marker.appendChild(mPath);
defs.appendChild(marker);
svg.appendChild(defs);

const topBox = document.createElementNS(svgNS, 'rect');
topBox.setAttribute('x', '125');
topBox.setAttribute('y', '10');
topBox.setAttribute('width', '130');
topBox.setAttribute('height', '40');
topBox.setAttribute('rx', '8');
topBox.setAttribute('fill', '#0f172a');
svg.appendChild(topBox);

const topText = document.createElementNS(svgNS, 'text');
topText.setAttribute('x', '190');
topText.setAttribute('y', '30');
topText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
topText.setAttribute('font-size', '18');
topText.setAttribute('font-weight', '700');
topText.setAttribute('fill', '#ffffff');
topText.setAttribute('text-anchor', 'middle');
topText.setAttribute('dominant-baseline', 'central');
topText.textContent = 'Logística';
svg.appendChild(topText);

const branches = [
  { x: 65, label: 'Cargas' },
  { x: 190, label: 'Trajeto' },
  { x: 315, label: 'Recursos' }
];

branches.forEach(b => {
  const line = document.createElementNS(svgNS, 'path');
  line.setAttribute('d', 'M 190 50 L ' + b.x + ' 88');
  line.setAttribute('stroke', '#2563eb');
  line.setAttribute('stroke-width', '2.5');
  line.setAttribute('fill', 'none');
  line.setAttribute('marker-end', 'url(#arrow-step2)');
  svg.appendChild(line);

  const rect = document.createElementNS(svgNS, 'rect');
  rect.setAttribute('x', b.x - 52);
  rect.setAttribute('y', '95');
  rect.setAttribute('width', '104');
  rect.setAttribute('height', '42');
  rect.setAttribute('rx', '8');
  rect.setAttribute('fill', '#f8fafc');
  rect.setAttribute('stroke', '#94a3b8');
  rect.setAttribute('stroke-width', '2');
  svg.appendChild(rect);

  const txt = document.createElementNS(svgNS, 'text');
  txt.setAttribute('x', b.x);
  txt.setAttribute('y', '116');
  txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  txt.setAttribute('font-size', '18');
  txt.setAttribute('font-weight', '700');
  txt.setAttribute('fill', '#334155');
  txt.setAttribute('text-anchor', 'middle');
  txt.setAttribute('dominant-baseline', 'central');
  txt.textContent = b.label;
  svg.appendChild(txt);
});

containerEl.appendChild(svg);

const cardsData = {
  'card-1': 'Agrupar pacotes por peso e tamanho',
  'card-2': 'Calcular distâncias e sentidos das vias',
  'card-3': 'Definir disponibilidade de motoristas e veículos'
};

const targetsData = [
  { id: 'target-cargas', label: 'Gestão de Cargas' },
  { id: 'target-trajeto', label: 'Planejamento de Trajeto' },
  { id: 'target-recursos', label: 'Alocação de Recursos' }
];

const board = document.createElement('div');
board.className = 'match-board';
containerEl.appendChild(board);

function updateBoard() {
  board.innerHTML = '';
  const pool = document.createElement('div');
  pool.className = 'match-pool';

  const assignedCards = Object.values(state.matches || {});
  const availableIds = Object.keys(cardsData).filter(id => !assignedCards.includes(id));

  availableIds.forEach(cardId => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'match-card' + (state.selectedItem === cardId ? ' selected' : '');
    card.textContent = cardsData[cardId];
    card.style.touchAction = 'none';

    card.addEventListener('click', () => {
      helpers.playSound('grab');
      state.selectedItem = (state.selectedItem === cardId) ? null : cardId;
      onInteract(Object.assign({}, state));
      updateBoard();
    });

    let startX = 0, startY = 0, isDragging = false;
    card.addEventListener('pointerdown', (e) => {
      startX = e.clientX;
      startY = e.clientY;
      isDragging = false;
      card.setPointerCapture(e.pointerId);
    });
    card.addEventListener('pointermove', (e) => {
      if (!card.hasPointerCapture(e.pointerId)) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
        isDragging = true;
        card.style.transform = 'translate(' + dx + 'px, ' + dy + 'px)';
        card.style.zIndex = '50';
      }
    });
    card.addEventListener('pointerup', (e) => {
      if (!card.hasPointerCapture(e.pointerId)) return;
      card.releasePointerCapture(e.pointerId);
      if (isDragging) {
        card.style.transform = '';
        card.style.zIndex = '';
        const elBelow = document.elementFromPoint(e.clientX, e.clientY);
        const slotEl = elBelow ? elBelow.closest('[data-target-id]') : null;
        if (slotEl) {
          const targetId = slotEl.getAttribute('data-target-id');
          helpers.playSound('snap');
          state.matches = Object.assign({}, state.matches, { [targetId]: cardId });
          state.selectedItem = null;
          onInteract(Object.assign({}, state));
          updateBoard();
        }
      }
    });

    pool.appendChild(card);
  });

  board.appendChild(pool);

  const slotsGrid = document.createElement('div');
  slotsGrid.className = 'match-slots-grid';

  targetsData.forEach(t => {
    const row = document.createElement('div');
    row.className = 'match-pair-row';

    const label = document.createElement('div');
    label.className = 'match-target-label';
    label.textContent = t.label;
    row.appendChild(label);

    const slot = document.createElement('div');
    slot.className = 'match-slot';
    slot.setAttribute('data-target-id', t.id);

    const matchedCardId = state.matches && state.matches[t.id];
    if (matchedCardId) {
      const matchedBtn = document.createElement('button');
      matchedBtn.type = 'button';
      matchedBtn.className = 'match-card';
      matchedBtn.textContent = cardsData[matchedCardId];
      matchedBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (state.selectedItem) {
          helpers.playSound('snap');
          state.matches = Object.assign({}, state.matches, { [t.id]: state.selectedItem });
          state.selectedItem = null;
        } else {
          helpers.playSound('release');
          const nextMatches = Object.assign({}, state.matches);
          delete nextMatches[t.id];
          state.matches = nextMatches;
        }
        onInteract(Object.assign({}, state));
        updateBoard();
      });
      slot.appendChild(matchedBtn);
    } else {
      slot.textContent = state.selectedItem ? 'Toque para encaixar aqui' : 'Arraste ou toque para associar';
      slot.addEventListener('click', () => {
        if (state.selectedItem) {
          helpers.playSound('snap');
          state.matches = Object.assign({}, state.matches, { [t.id]: state.selectedItem });
          state.selectedItem = null;
          onInteract(Object.assign({}, state));
          updateBoard();
        }
      });
    }

    row.appendChild(slot);
    slotsGrid.appendChild(row);
  });

  board.appendChild(slotsGrid);
}

updateBoard();
},
      validate: function(state) {
const m = state.matches || {};
const isCorrect =
  m['target-cargas'] === 'card-1' &&
  m['target-trajeto'] === 'card-2' &&
  m['target-recursos'] === 'card-3';

if (isCorrect) {
  return {
    isCorrect: true,
    title: 'Divisão cirúrgica',
    message: 'Ao isolar carga, trajeto e frota, três problemas relativamente simples substituíram uma única questão confusa e inavegável.'
  };
}

if (m['target-trajeto'] === 'card-3') {
  return {
    isCorrect: false,
    title: 'Diferencie recursos físicos de caminhos geográficos',
    message: 'A malha viária e as ruas existem independentemente dos veículos. Qual subconjunto foca nas máquinas e condutores disponíveis para a tarefa?'
  };
}

return {
  isCorrect: false,
  title: 'Analise a natureza de cada demanda',
  message: 'Verifique a qual esfera pertence cada atividade: ao que é transportado, por onde se transita ou a quem realiza o transporte.'
};
}
    },
    {
      stepId: "step-3-padroes-de-entrega",
      stepType: "svg_interactive",
      title: "Segundo Pilar: Reconhecimento de Padrões",
      hook: "Mesmo quando os pedidos vêm de clientes distintos, comportamentos repetitivos no mapa revelam oportunidades de otimização.",
      instruction: "Selecione o critério de agrupamento que reúne as encomendas em lotes coesos, reduzindo idas e vindas desnecessárias.",
      initialState: {"criterio_selecionado": "Sem agrupamento"},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';
svg.style.marginBottom = '16px';

const gridLines = document.createElementNS(svgNS, 'g');
gridLines.setAttribute('stroke', '#cbd5e1');
gridLines.setAttribute('stroke-width', '1.5');
gridLines.setAttribute('stroke-dasharray', '4,4');

[60, 125, 190, 255, 320].forEach(x => {
  const l = document.createElementNS(svgNS, 'line');
  l.setAttribute('x1', x); l.setAttribute('y1', '15');
  l.setAttribute('x2', x); l.setAttribute('y2', '225');
  gridLines.appendChild(l);
});
[25, 75, 125, 175, 225].forEach(y => {
  const l = document.createElementNS(svgNS, 'line');
  l.setAttribute('x1', '45'); l.setAttribute('y1', y);
  l.setAttribute('x2', '335'); l.setAttribute('y2', y);
  gridLines.appendChild(l);
});
svg.appendChild(gridLines);

const axisGroup = document.createElementNS(svgNS, 'g');
axisGroup.setAttribute('stroke', '#94a3b8');
axisGroup.setAttribute('stroke-width', '2');
const hAxis = document.createElementNS(svgNS, 'line');
hAxis.setAttribute('x1', '45'); hAxis.setAttribute('y1', '125');
hAxis.setAttribute('x2', '335'); hAxis.setAttribute('y2', '125');
axisGroup.appendChild(hAxis);
const vAxis = document.createElementNS(svgNS, 'line');
vAxis.setAttribute('x1', '190'); vAxis.setAttribute('y1', '15');
vAxis.setAttribute('x2', '190'); vAxis.setAttribute('y2', '225');
axisGroup.appendChild(vAxis);
svg.appendChild(axisGroup);

const quadLabelN = document.createElementNS(svgNS, 'text');
quadLabelN.setAttribute('x', '95');
quadLabelN.setAttribute('y', '45');
quadLabelN.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
quadLabelN.setAttribute('font-size', '18');
quadLabelN.setAttribute('font-weight', '700');
quadLabelN.setAttribute('fill', '#64748b');
quadLabelN.setAttribute('text-anchor', 'middle');
quadLabelN.textContent = 'Norte';
svg.appendChild(quadLabelN);

const quadLabelS = document.createElementNS(svgNS, 'text');
quadLabelS.setAttribute('x', '285');
quadLabelS.setAttribute('y', '205');
quadLabelS.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
quadLabelS.setAttribute('font-size', '18');
quadLabelS.setAttribute('font-weight', '700');
quadLabelS.setAttribute('fill', '#64748b');
quadLabelS.setAttribute('text-anchor', 'middle');
quadLabelS.textContent = 'Sul';
svg.appendChild(quadLabelS);

const overlayGroup = document.createElementNS(svgNS, 'g');
svg.appendChild(overlayGroup);

const nodes = [
  { x: 225, y: 45, quad: 'N' },
  { x: 280, y: 50, quad: 'N' },
  { x: 245, y: 95, quad: 'N' },
  { x: 300, y: 90, quad: 'N' },
  { x: 85, y: 155, quad: 'S' },
  { x: 140, y: 150, quad: 'S' },
  { x: 95, y: 195, quad: 'S' },
  { x: 155, y: 195, quad: 'S' }
];

function renderCriterionOverlay(criterion) {
  overlayGroup.innerHTML = '';
  if (criterion === 'Proximidade geográfica por quadrante') {
    const boxN = document.createElementNS(svgNS, 'rect');
    boxN.setAttribute('x', '205'); boxN.setAttribute('y', '25');
    boxN.setAttribute('width', '115'); boxN.setAttribute('height', '90');
    boxN.setAttribute('rx', '12');
    boxN.setAttribute('fill', '#2563eb');
    boxN.setAttribute('fill-opacity', '0.12');
    boxN.setAttribute('stroke', '#2563eb');
    boxN.setAttribute('stroke-width', '2.5');
    overlayGroup.appendChild(boxN);

    const boxS = document.createElementNS(svgNS, 'rect');
    boxS.setAttribute('x', '65'); boxS.setAttribute('y', '135');
    boxS.setAttribute('width', '110'); boxS.setAttribute('height', '80');
    boxS.setAttribute('rx', '12');
    boxS.setAttribute('fill', '#2563eb');
    boxS.setAttribute('fill-opacity', '0.12');
    boxS.setAttribute('stroke', '#2563eb');
    boxS.setAttribute('stroke-width', '2.5');
    overlayGroup.appendChild(boxS);
  } else if (criterion === 'Ordem alfabética do destinatário') {
    const p1 = document.createElementNS(svgNS, 'path');
    p1.setAttribute('d', 'M 225 45 L 85 155 L 280 50 L 155 195');
    p1.setAttribute('fill', 'none');
    p1.setAttribute('stroke', '#2563eb');
    p1.setAttribute('stroke-width', '2.5');
    p1.setAttribute('stroke-dasharray', '5,5');
    overlayGroup.appendChild(p1);
  } else if (criterion === 'Valor financeiro da nota fiscal') {
    const p2 = document.createElementNS(svgNS, 'path');
    p2.setAttribute('d', 'M 300 90 L 95 195 L 245 95 L 140 150');
    p2.setAttribute('fill', 'none');
    p2.setAttribute('stroke', '#2563eb');
    p2.setAttribute('stroke-width', '2.5');
    p2.setAttribute('stroke-dasharray', '5,5');
    overlayGroup.appendChild(p2);
  }

  nodes.forEach(n => {
    const c = document.createElementNS(svgNS, 'circle');
    c.setAttribute('cx', n.x);
    c.setAttribute('cy', n.y);
    c.setAttribute('r', '10');
    const isActive = criterion !== 'Sem agrupamento';
    c.setAttribute('fill', isActive ? '#2563eb' : '#f8fafc');
    c.setAttribute('stroke', isActive ? '#ffffff' : '#334155');
    c.setAttribute('stroke-width', '2.5');
    overlayGroup.appendChild(c);
  });
}

renderCriterionOverlay(state.criterio_selecionado);
containerEl.appendChild(svg);

const criteriaOptions = [
  'Ordem alfabética do destinatário',
  'Proximidade geográfica por quadrante',
  'Valor financeiro da nota fiscal'
];

const grid = document.createElement('div');
grid.className = 'options-grid';
criteriaOptions.forEach(crit => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'option-card' + (state.criterio_selecionado === crit ? ' selected' : '');
  btn.innerHTML = '<span class="option-text">' + crit + '</span>';
  btn.addEventListener('click', () => {
    helpers.playSound('click');
    state.criterio_selecionado = crit;
    onInteract(Object.assign({}, state, { criterio_selecionado: crit }));
    grid.querySelectorAll('.option-card').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    renderCriterionOverlay(crit);
  });
  grid.appendChild(btn);
});
containerEl.appendChild(grid);
},
      validate: function(state) {
if (state.criterio_selecionado === 'Proximidade geográfica por quadrante') {
  return {
    isCorrect: true,
    title: 'Padrão espacial identificado',
    message: 'A regularidade espacial permite atender múltiplos destinos contíguos em um único deslocamento, eliminando travessias redundantes da cidade.'
  };
}
if (state.criterio_selecionado === 'Ordem alfabética do destinatário') {
  return {
    isCorrect: false,
    title: 'Avaliando a utilidade do padrão',
    message: 'A ordem alfabética é um padrão textual, mas ela reflete a posição dos imóveis no espaço geográfico? Como os veículos se deslocam no mundo real?'
  };
}
if (state.criterio_selecionado === 'Valor financeiro da nota fiscal') {
  return {
    isCorrect: false,
    title: 'Prioridade versus percurso',
    message: 'O valor monetário pode indicar seguro, mas reunir itens caros distantes entre si otimiza o gasto de combustível e tempo de percurso?'
  };
}
return {
  isCorrect: false,
  title: 'Busque correlações operacionais',
  message: 'Procure a regularidade entre os pedidos que impacta diretamente a rota física dos veículos.'
};
}
    },
    {
      stepId: "step-4-filtrando-o-essencial",
      stepType: "multiple_choice",
      title: "Terceiro Pilar: Abstração",
      hook: "Nem toda informação cadastrada em uma nota de entrega tem relevância para o cálculo da rota.",
      instruction: "Identifique a tupla de atributos que deve ser mantida para calcular o itinerário, descartando detalhes irrelevantes.",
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

const leftCard = document.createElementNS(svgNS, 'rect');
leftCard.setAttribute('x', '10');
leftCard.setAttribute('y', '20');
leftCard.setAttribute('width', '145');
leftCard.setAttribute('height', '200');
leftCard.setAttribute('rx', '10');
leftCard.setAttribute('fill', '#f8fafc');
leftCard.setAttribute('stroke', '#334155');
leftCard.setAttribute('stroke-width', '2.5');
svg.appendChild(leftCard);

const leftItems = ['Endereço', 'Coordenadas', 'Horário', 'Volume'];
leftItems.forEach((item, idx) => {
  const y = 55 + idx * 42;
  const pill = document.createElementNS(svgNS, 'rect');
  pill.setAttribute('x', '22');
  pill.setAttribute('y', y - 16);
  pill.setAttribute('width', '121');
  pill.setAttribute('height', '32');
  pill.setAttribute('rx', '6');
  pill.setAttribute('fill', '#eff6ff');
  pill.setAttribute('stroke', '#2563eb');
  pill.setAttribute('stroke-width', '1.5');
  svg.appendChild(pill);

  const txt = document.createElementNS(svgNS, 'text');
  txt.setAttribute('x', '82');
  txt.setAttribute('y', y);
  txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  txt.setAttribute('font-size', '18');
  txt.setAttribute('font-weight', '700');
  txt.setAttribute('fill', '#1d4ed8');
  txt.setAttribute('text-anchor', 'middle');
  txt.setAttribute('dominant-baseline', 'central');
  txt.textContent = item;
  svg.appendChild(txt);
});

const funnel = document.createElementNS(svgNS, 'polygon');
funnel.setAttribute('points', '168,85 212,85 197,125 197,155 183,155 183,125');
funnel.setAttribute('fill', '#334155');
svg.appendChild(funnel);

const rightCard = document.createElementNS(svgNS, 'rect');
rightCard.setAttribute('x', '225');
rightCard.setAttribute('y', '20');
rightCard.setAttribute('width', '145');
rightCard.setAttribute('height', '200');
rightCard.setAttribute('rx', '10');
rightCard.setAttribute('fill', '#f8fafc');
rightCard.setAttribute('stroke', '#cbd5e1');
rightCard.setAttribute('stroke-width', '2');
rightCard.setAttribute('stroke-dasharray', '4,4');
svg.appendChild(rightCard);

const rightItems = ['Cor da Caixa', 'Fabricante', 'Presente'];
rightItems.forEach((item, idx) => {
  const y = 65 + idx * 50;
  const txt = document.createElementNS(svgNS, 'text');
  txt.setAttribute('x', '297');
  txt.setAttribute('y', y);
  txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  txt.setAttribute('font-size', '18');
  txt.setAttribute('font-weight', '700');
  txt.setAttribute('fill', '#94a3b8');
  txt.setAttribute('text-anchor', 'middle');
  txt.setAttribute('dominant-baseline', 'central');
  txt.textContent = item;
  svg.appendChild(txt);

  const strike = document.createElementNS(svgNS, 'line');
  strike.setAttribute('x1', '242');
  strike.setAttribute('y1', y);
  strike.setAttribute('x2', '352');
  strike.setAttribute('y2', y);
  strike.setAttribute('stroke', '#cbd5e1');
  strike.setAttribute('stroke-width', '2');
  svg.appendChild(strike);
});

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Coordenadas do endereço, volume do pacote e janela permitida de horário.' },
  { id: 'opt-2', text: 'Nome completo do comprador, cor da caixa externa e telefone secundário.' },
  { id: 'opt-3', text: 'Método de pagamento do frete, mensagem de felicitações e marca do veículo.' }
];

const grid = document.createElement('div');
grid.className = 'options-grid';
options.forEach(opt => {
  const btn = document.createElement('button');
  btn.type = 'button';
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
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: true,
    title: 'Filtro analítico preciso',
    message: 'Ao ignorar detalhes que não afetam a geometria nem a capacidade do veículo, o modelo computacional torna-se leve, rápido e imune a distrações cadastrais.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Relevância para a rota',
    message: 'A cor da caixa externa e o nome do comprador alteram a distância ou a cabotagem do veículo? O que é estritamente indispensável para guiar o trajeto?'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Informações administrativas versus físicas',
    message: 'A forma como o frete foi pago tem peso sobre o itinerário viário? Isole apenas o que condiciona fisicamente a viagem.'
  };
}
return {
  isCorrect: false,
  title: 'Concentre-se no núcleo funcional',
  message: 'Pergunte-se: quais dados, se removidos, tornariam fisicamente impossível determinar onde ir e quanto cabe no compartimento de carga?'
};
}
    },
    {
      stepId: "step-5-sequenciamento-do-itinerario",
      stepType: "drag_order",
      title: "Quarto Pilar: Algoritmo",
      hook: "Com os dados filtrados e agrupados, resta formalizar o procedimento passo a passo que qualquer entregador pode seguir sem ambiguidade.",
      instruction: "Ordene as ações em uma sequência estritamente lógica, desde a preparação dos lotes até o retorno à base.",
      initialState: {"order": ["Registrar confirmação e retornar à base central", "Carregar o veículo respeitando a ordem inversa de entrega", "Separar os pacotes do quadrante designado", "Percorrer a rota visitando as paradas na ordem estabelecida"]},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 110');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';
svg.style.marginBottom = '12px';

const defs = document.createElementNS(svgNS, 'defs');
const marker = document.createElementNS(svgNS, 'marker');
marker.setAttribute('id', 'arrow-step5');
marker.setAttribute('viewBox', '0 0 10 10');
marker.setAttribute('refX', '6');
marker.setAttribute('refY', '5');
marker.setAttribute('markerWidth', '5');
marker.setAttribute('markerHeight', '5');
marker.setAttribute('orient', 'auto-start-reverse');
const mPath = document.createElementNS(svgNS, 'path');
mPath.setAttribute('d', 'M 0 1 L 10 5 L 0 9 z');
mPath.setAttribute('fill', '#2563eb');
marker.appendChild(mPath);
defs.appendChild(marker);
svg.appendChild(defs);

const xs = [50, 143, 236, 330];
for (let i = 0; i < 3; i++) {
  const line = document.createElementNS(svgNS, 'line');
  line.setAttribute('x1', xs[i] + 26);
  line.setAttribute('y1', '55');
  line.setAttribute('x2', xs[i + 1] - 30);
  line.setAttribute('y2', '55');
  line.setAttribute('stroke', '#2563eb');
  line.setAttribute('stroke-width', '3');
  line.setAttribute('marker-end', 'url(#arrow-step5)');
  svg.appendChild(line);
}

xs.forEach((x, idx) => {
  const box = document.createElementNS(svgNS, 'rect');
  box.setAttribute('x', x - 24);
  box.setAttribute('y', '31');
  box.setAttribute('width', '48');
  box.setAttribute('height', '48');
  box.setAttribute('rx', '10');
  box.setAttribute('fill', '#f8fafc');
  box.setAttribute('stroke', '#94a3b8');
  box.setAttribute('stroke-width', '2');
  svg.appendChild(box);

  const num = document.createElementNS(svgNS, 'text');
  num.setAttribute('x', x);
  num.setAttribute('y', '55');
  num.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  num.setAttribute('font-size', '24');
  num.setAttribute('font-weight', '700');
  num.setAttribute('fill', '#0f172a');
  num.setAttribute('text-anchor', 'middle');
  num.setAttribute('dominant-baseline', 'central');
  num.textContent = String(idx + 1);
  svg.appendChild(num);
});

containerEl.appendChild(svg);

const listEl = document.createElement('div');
listEl.className = 'order-list';
containerEl.appendChild(listEl);

function renderList() {
  listEl.innerHTML = '';
  const items = state.order || [];

  items.forEach((text, index) => {
    const row = document.createElement('div');
    row.className = 'order-item';
    row.style.touchAction = 'none';

    const left = document.createElement('div');
    left.className = 'order-item-left';

    const badge = document.createElement('span');
    badge.className = 'order-badge-idx';
    badge.textContent = String(index + 1);

    const spanText = document.createElement('span');
    spanText.className = 'order-item-text';
    spanText.textContent = text;

    left.appendChild(badge);
    left.appendChild(spanText);

    const controls = document.createElement('div');
    controls.className = 'order-controls';

    const btnUp = document.createElement('button');
    btnUp.type = 'button';
    btnUp.className = 'btn-order-move';
    btnUp.textContent = '▲';
    btnUp.disabled = index === 0;
    btnUp.addEventListener('click', (e) => {
      e.stopPropagation();
      if (index > 0) {
        helpers.playSound('tick');
        const nextOrder = items.slice();
        const temp = nextOrder[index - 1];
        nextOrder[index - 1] = nextOrder[index];
        nextOrder[index] = temp;
        state.order = nextOrder;
        onInteract(Object.assign({}, state, { order: nextOrder }));
        renderList();
      }
    });

    const btnDown = document.createElement('button');
    btnDown.type = 'button';
    btnDown.className = 'btn-order-move';
    btnDown.textContent = '▼';
    btnDown.disabled = index === items.length - 1;
    btnDown.addEventListener('click', (e) => {
      e.stopPropagation();
      if (index < items.length - 1) {
        helpers.playSound('tick');
        const nextOrder = items.slice();
        const temp = nextOrder[index + 1];
        nextOrder[index + 1] = nextOrder[index];
        nextOrder[index] = temp;
        state.order = nextOrder;
        onInteract(Object.assign({}, state, { order: nextOrder }));
        renderList();
      }
    });

    controls.appendChild(btnUp);
    controls.appendChild(btnDown);

    row.appendChild(left);
    row.appendChild(controls);

    let startY = 0;
    let dragging = false;
    row.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      startY = e.clientY;
      dragging = true;
      row.setPointerCapture(e.pointerId);
    });
    row.addEventListener('pointermove', (e) => {
      if (!dragging || !row.hasPointerCapture(e.pointerId)) return;
      const dy = e.clientY - startY;
      row.style.transform = 'translateY(' + dy + 'px)';
      row.style.zIndex = '20';
      if (dy < -42 && index > 0) {
        dragging = false;
        row.releasePointerCapture(e.pointerId);
        helpers.playSound('tick');
        const nextOrder = items.slice();
        const temp = nextOrder[index - 1];
        nextOrder[index - 1] = nextOrder[index];
        nextOrder[index] = temp;
        state.order = nextOrder;
        onInteract(Object.assign({}, state, { order: nextOrder }));
        renderList();
      } else if (dy > 42 && index < items.length - 1) {
        dragging = false;
        row.releasePointerCapture(e.pointerId);
        helpers.playSound('tick');
        const nextOrder = items.slice();
        const temp = nextOrder[index + 1];
        nextOrder[index + 1] = nextOrder[index];
        nextOrder[index] = temp;
        state.order = nextOrder;
        onInteract(Object.assign({}, state, { order: nextOrder }));
        renderList();
      }
    });
    row.addEventListener('pointerup', (e) => {
      if (row.hasPointerCapture(e.pointerId)) {
        row.releasePointerCapture(e.pointerId);
      }
      dragging = false;
      row.style.transform = '';
      row.style.zIndex = '';
    });

    listEl.appendChild(row);
  });
}

renderList();
},
      validate: function(state) {
const target = [
  'Separar os pacotes do quadrante designado',
  'Carregar o veículo respeitando a ordem inversa de entrega',
  'Percorrer a rota visitando as paradas na ordem estabelecida',
  'Registrar confirmação e retornar à base central'
];
const current = state.order || [];
const isExact = target.every((val, idx) => current[idx] === val);

if (isExact) {
  return {
    isCorrect: true,
    title: 'Procedimento inequívoco',
    message: 'Note a lógica física: carregar na ordem inversa permite que a primeira encomenda a ser entregue esteja imediatamente acessível na porta traseira do veículo, poupando tempo em cada parada.'
  };
}

const idxSeparar = current.indexOf('Separar os pacotes do quadrante designado');
const idxCarregar = current.indexOf('Carregar o veículo respeitando a ordem inversa de entrega');
const idxPercorrer = current.indexOf('Percorrer a rota visitando as paradas na ordem estabelecida');

if (idxCarregar < idxSeparar) {
  return {
    isCorrect: false,
    title: 'Pense nas dependências prévias',
    message: 'É possível carregar o veículo na sequência correta antes de saber quais pacotes pertencem àquela rota específica? Qual etapa fornece a matéria-prima para o carregamento?'
  };
}

if (idxPercorrer < idxCarregar) {
  return {
    isCorrect: false,
    title: 'Checagem de pré-requisitos',
    message: 'O veículo pode iniciar o trajeto pelas ruas antes de receber a carga arrumada em seu compartimento?'
  };
}

return {
  isCorrect: false,
  title: 'Encadeamento causal',
  message: 'Verifique quais ações dependem do término de uma etapa anterior para que possam ser executadas com sucesso.'
};
}
    },
    {
      stepId: "step-6-sinfonia-dos-pilares",
      stepType: "conceptual_screen",
      title: "A Solução Integrada",
      hook: "Os quatro pilares não são passos isolados em caixas estanques, mas engrenagens que transformam incerteza em estratégia sólida.",
      instruction: "Examine como a cooperação entre os pilares solucionou o estudo de caso logístico e clique em Continuar para consolidar sua jornada.",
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
const marker = document.createElementNS(svgNS, 'marker');
marker.setAttribute('id', 'arrow-step6');
marker.setAttribute('viewBox', '0 0 10 10');
marker.setAttribute('refX', '6');
marker.setAttribute('refY', '5');
marker.setAttribute('markerWidth', '5');
marker.setAttribute('markerHeight', '5');
marker.setAttribute('orient', 'auto-start-reverse');
const mPath = document.createElementNS(svgNS, 'path');
mPath.setAttribute('d', 'M 0 1 L 10 5 L 0 9 z');
mPath.setAttribute('fill', '#2563eb');
marker.appendChild(mPath);
defs.appendChild(marker);
svg.appendChild(defs);

const arrows = [
  'M 155 42 L 225 42',
  'M 295 75 L 295 165',
  'M 225 205 L 155 205',
  'M 85 165 L 85 75'
];
arrows.forEach(d => {
  const p = document.createElementNS(svgNS, 'path');
  p.setAttribute('d', d);
  p.setAttribute('fill', 'none');
  p.setAttribute('stroke', '#2563eb');
  p.setAttribute('stroke-width', '2.5');
  p.setAttribute('marker-end', 'url(#arrow-step6)');
  svg.appendChild(p);
});

const centerCircle = document.createElementNS(svgNS, 'circle');
centerCircle.setAttribute('cx', '190');
centerCircle.setAttribute('cy', '125');
centerCircle.setAttribute('r', '42');
centerCircle.setAttribute('fill', '#0f172a');
svg.appendChild(centerCircle);

const centerText = document.createElementNS(svgNS, 'text');
centerText.setAttribute('x', '190');
centerText.setAttribute('y', '125');
centerText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
centerText.setAttribute('font-size', '18');
centerText.setAttribute('font-weight', '700');
centerText.setAttribute('fill', '#ffffff');
centerText.setAttribute('text-anchor', 'middle');
centerText.setAttribute('dominant-baseline', 'central');
centerText.textContent = 'Solução';
svg.appendChild(centerText);

const nodes = [
  { x: 85, y: 42, label: '1. Decompor' },
  { x: 295, y: 42, label: '2. Padrões' },
  { x: 295, y: 205, label: '3. Abstração' },
  { x: 85, y: 205, label: '4. Algoritmo' }
];

nodes.forEach(n => {
  const rect = document.createElementNS(svgNS, 'rect');
  rect.setAttribute('x', n.x - 68);
  rect.setAttribute('y', n.y - 24);
  rect.setAttribute('width', '136');
  rect.setAttribute('height', '48');
  rect.setAttribute('rx', '10');
  rect.setAttribute('fill', '#f8fafc');
  rect.setAttribute('stroke', '#94a3b8');
  rect.setAttribute('stroke-width', '2');
  svg.appendChild(rect);

  const txt = document.createElementNS(svgNS, 'text');
  txt.setAttribute('x', n.x);
  txt.setAttribute('y', n.y);
  txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  txt.setAttribute('font-size', '18');
  txt.setAttribute('font-weight', '700');
  txt.setAttribute('fill', '#334155');
  txt.setAttribute('text-anchor', 'middle');
  txt.setAttribute('dominant-baseline', 'central');
  txt.textContent = n.label;
  svg.appendChild(txt);
});

containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.textContent = 'Você vivenciou como fragmentar o problema, detectar semelhanças, focar no essencial e estipular regras ordenadas permite resolver qualquer desafio prático com clareza e previsibilidade.';
containerEl.appendChild(quote);
},
      validate: function(state) {
return {
  isCorrect: true,
  title: 'Conceito assimilado',
  message: 'Continue explorando os próximos passos.'
};
}
    }
  ]
};
