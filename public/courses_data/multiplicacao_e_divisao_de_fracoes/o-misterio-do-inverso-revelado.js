/**
 * Módulo de Lição Interativa: O Segredo de Virar de Ponta-Cabeça
 * Curso: multiplicacao-e-divisao-de-fracoes
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "multiplicacao-e-divisao-de-fracoes",
  lessonId: "o-misterio-do-inverso-revelado",
  title: "O Segredo de Virar de Ponta-Cabeça",
  description: "Descubra por que dividir por uma fração é o mesmo que inverter a segunda fração e realizar uma multiplicação direta.",
  steps: [
    {
      stepId: "step-1-o-poder-de-medir-em-metades",
      stepType: "fill_in_the_blank",
      title: "Enchendo Copos com Garrafas",
      pedagogicalIntent: "Construir a intuição fundamental de que dividir por 1/2 dobra a quantidade de pedaços obtidos, conectando a pergunta 'quantas vezes cabe?' com a multiplicação por 2.",
      hook: "Se você tem 3 jarras cheias de suco e serve porções de meio litro, quantos copos consegue servir?",
      instruction: "Observe as 3 jarras de suco na bancada. Cada jarra de 1 litro foi partida ao meio em porções de 1/2 litro. Conte o total de copos obtidos e digite o número abaixo.",
      fillBlankTarget: "6",
      initialState: {"input_value":"","error_count":0},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';
svg.style.margin = '0 auto 16px auto';

let defs = `<defs>
  <marker id="arrowBlue1" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
    <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb" />
  </marker>
</defs>`;

let bottlesHtml = '';
const bx = [35, 155, 275];
for (let i = 0; i < 3; i++) {
  const x = bx[i];
  bottlesHtml += `
    <!-- Sombra base garrafa -->
    <rect x="${x + 2}" y="22" width="66" height="110" rx="10" fill="#cbd5e1" />
    <!-- Garrafa corpo -->
    <rect x="${x}" y="18" width="66" height="110" rx="10" fill="#f8fafc" stroke="#334155" stroke-width="2.5" />
    <!-- Líquido 1L -->
    <rect x="${x + 4}" y="28" width="58" height="96" rx="6" fill="#93c5fd" />
    <rect x="${x + 4}" y="76" width="58" height="48" rx="4" fill="#3b82f6" opacity="0.35" />
    <!-- Linha divisória 1/2 L -->
    <line x1="${x + 2}" y1="76" x2="${x + 64}" y2="76" stroke="#1e293b" stroke-width="2" stroke-dasharray="4,4" />
    <!-- Rótulo 1L -->
    <text x="${x + 33}" y="52" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">1/2</text>
    <text x="${x + 33}" y="100" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">1/2</text>
    
    <!-- Setas para os copos -->
    <line x1="${x + 20}" y1="134" x2="${x + 15}" y2="162" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrowBlue1)" />
    <line x1="${x + 46}" y1="134" x2="${x + 51}" y2="162" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrowBlue1)" />
    
    <!-- Dois copos de 1/2 L -->
    <rect x="${x - 2}" y="172" width="30" height="42" rx="5" fill="#eff6ff" stroke="#2563eb" stroke-width="2" />
    <rect x="${x + 1}" y="180" width="24" height="31" rx="3" fill="#60a5fa" />
    
    <rect x="${x + 38}" y="172" width="30" height="42" rx="5" fill="#eff6ff" stroke="#2563eb" stroke-width="2" />
    <rect x="${x + 41}" y="180" width="24" height="31" rx="3" fill="#60a5fa" />
  `;
}

let bench = `<rect x="15" y="218" width="350" height="10" rx="5" fill="#334155" />`;
svg.innerHTML = defs + bottlesHtml + bench;
containerEl.appendChild(svg);

const inputWrap = document.createElement('div');
inputWrap.className = 'statement-quote';
inputWrap.style.display = 'flex';
inputWrap.style.alignItems = 'center';
inputWrap.style.justifyContent = 'center';
inputWrap.style.gap = '12px';
inputWrap.style.flexWrap = 'wrap';
inputWrap.style.padding = '16px';

const labelEl = document.createElement('span');
labelEl.style.fontWeight = '700';
labelEl.style.fontSize = '18px';
labelEl.style.color = '#0f172a';
labelEl.textContent = 'Total de copos de 1/2 litro:';

const inputEl = document.createElement('input');
inputEl.type = 'text';
inputEl.inputMode = 'numeric';
inputEl.placeholder = '?';
inputEl.value = state.input_value || '';
inputEl.style.width = '96px';
inputEl.style.height = '48px';
inputEl.style.fontSize = '20px';
inputEl.style.fontWeight = '700';
inputEl.style.textAlign = 'center';
inputEl.style.border = '2px solid #cbd5e1';
inputEl.style.borderRadius = '10px';
inputEl.style.outline = 'none';
inputEl.style.color = '#0f172a';
inputEl.style.backgroundColor = '#ffffff';

inputEl.addEventListener('input', (e) => {
  state.input_value = e.target.value;
  onInteract(Object.assign({}, state, { input_value: e.target.value }));
});

inputEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    document.getElementById('btnCheckAnswer')?.click();
  }
});

inputWrap.appendChild(labelEl);
inputWrap.appendChild(inputEl);
containerEl.appendChild(inputWrap);
},
      validate: function(state) {
const rawVal = (state.input_value || state.input || '').trim().toLowerCase();
const normalizedVal = rawVal.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

if (!normalizedVal) {
  return {
    isCorrect: false,
    title: 'Campo vazio',
    message: 'Digite a quantidade total de copos obtidos na caixa acima para verificar.'
  };
}

if (normalizedVal === '6' || normalizedVal === 'seis') {
  return {
    isCorrect: true,
    title: 'Excelente contagem',
    message: 'Como cada jarra inteira contém exatamente duas metades, 3 jarras inteiras rendem 3 vezes 2, totalizando 6 copos. Dividir por meio fez a quantidade de fatias dobrar.'
  };
}

state.error_count = (state.error_count || 0) + 1;

if (state.error_count >= 3) {
  return {
    isCorrect: false,
    advance: true,
    title: 'Resposta Correta',
    message: 'A resposta correta é: 6. Como cada jarra inteira contém exatamente duas metades, 3 jarras inteiras rendem 3 vezes 2, totalizando 6 copos.'
  };
}

if (normalizedVal === '1.5' || normalizedVal === '1,5' || normalizedVal === '1' || normalizedVal === '3') {
  return {
    isCorrect: false,
    title: 'Atenção ao sentido da divisão',
    message: 'Estamos investigando quantas fatias de meio litro cabem dentro de 3 litros inteiros. Se apenas uma jarra já enche 2 copos, três jarras cheias encherão mais copos ou menos copos?'
  };
}

return {
  isCorrect: false,
  title: 'Pense nas metades',
  message: 'Se cada 1 litro inteiro rende 2 copos de meio litro, calcule quantos copos você obtém ao juntar as 3 garrafas inteiras.'
};
}
    },
    {
      stepId: "step-2-o-padrao-dos-quartos",
      stepType: "multiple_choice",
      title: "Fatiando em Quatros Pedaços",
      pedagogicalIntent: "Generalizar indutivamente que dividir um número inteiro por uma fração unitária (1/d) sempre equivale a multiplicar pelo denominador d.",
      hook: "Dividir por meio multiplicou tudo por 2. O que acontece se dividirmos barras inteiras por pedaços de um quarto?",
      instruction: "Se você tem 2 barras de chocolate e corta cada uma em pedaços de 1/4 de barra, quantas fatias você obtém no total?",
      fillBlankTarget: "",
      initialState: {"selectedOption":null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';
svg.style.margin = '0 auto 14px auto';

let barsSvg = '';
const barY = [35, 130];
for (let b = 0; b < 2; b++) {
  const y = barY[b];
  barsSvg += `
    <!-- Sombra base -->
    <rect x="54" y="${y + 5}" width="272" height="54" rx="8" fill="#0f172a" opacity="0.15" />
    <!-- Barra inteira -->
    <rect x="50" y="${y}" width="272" height="54" rx="8" fill="#78350f" stroke="#451a03" stroke-width="2.5" />
  `;
  for (let q = 0; q < 4; q++) {
    const qx = 50 + q * 68;
    barsSvg += `
      <rect x="${qx + 4}" y="${y + 5}" width="60" height="44" rx="4" fill="#92400e" stroke="#b45309" stroke-width="1.5" />
      <text x="${qx + 34}" y="${y + 27}" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#fef3c7" text-anchor="middle" dominant-baseline="central">1/4</text>
    `;
    if (q > 0) {
      barsSvg += `<line x1="${qx}" y1="${y - 6}" x2="${qx}" y2="${y + 60}" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4,3" />`;
    }
  }
}

svg.innerHTML = barsSvg;
containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: '2 fatias, pois dividimos 2 por 4' },
  { id: 'opt-2', text: '8 fatias, pois cada barra inteira rende 4 pedaços (2 × 4)' },
  { id: 'opt-3', text: '4 fatias, pois somamos os denominadores' }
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
    title: 'Padrão identificado com clareza',
    message: 'Cada barra inteira contém 4 quartos. Com duas barras, você tem 2 vezes 4 pedaços, ou seja, 8 fatias. Dividir por 1/4 é o mesmo que multiplicar por 4.'
  };
}

if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Lembre-se do tamanho da fatia',
    message: 'Não estamos repartindo 2 barras entre 4 pessoas, mas sim cortando cada barra em fatias pequenas de um quarto. Fatias menores geram uma quantidade maior de pedaços.'
  };
}

return {
  isCorrect: false,
  title: 'Analise a figura',
  message: 'Conte quantos quadradinhos de 1/4 existem dentro da primeira barra e multiplique pelo total de barras inteiras disponíveis.'
};
}
    },
    {
      stepId: "step-3-o-dilema-da-fracao-composta",
      stepType: "svg_interactive",
      title: "Agrupando os Quartos",
      pedagogicalIntent: "Descobrir o efeito de dividir por uma fração cujo numerador é maior que 1 (como 3/4), compreendendo que fatias são primeiro criadas pelo denominador e depois agrupadas pelo numerador.",
      hook: "E se a nossa porção não for de 1/4, mas de 3/4 de barra? Quantas porções de 3/4 cabem em 6 barras inteiras?",
      instruction: "Arraste o cursor seletor sobre a esteira de barras para juntar os quartos em pacotes de 3. Observe quantos pacotes completos são formados ao longo dos 24 quartos existentes.",
      fillBlankTarget: "",
      initialState: {"groupedPackages":0},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 250');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';
svg.style.margin = '0 auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

const startX = 22;
const sliceW = 14;
const totalW = 24 * sliceW;
const trackY = 185;

function renderScene(pkgs) {
  let html = '';
  
  // Painel mostrador no topo
  html += `
    <rect x="22" y="14" width="158" height="52" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2" />
    <text x="101" y="40" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">24 quartos</text>
    
    <rect x="192" y="14" width="166" height="52" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2" />
    <text x="275" y="40" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">Pacotes: ${pkgs}</text>
  `;

  // 6 barras subdivididas em 24 fatias de 1/4
  for (let i = 0; i < 24; i++) {
    const sx = startX + i * sliceW;
    const isGrouped = i < pkgs * 3;
    const fillCol = isGrouped ? '#93c5fd' : '#f1f5f9';
    const strokeCol = isGrouped ? '#2563eb' : '#94a3b8';
    html += `<rect x="${sx + 1}" y="92" width="${sliceW - 2}" height="48" rx="3" fill="${fillCol}" stroke="${strokeCol}" stroke-width="1.5" />`;
    if (i % 4 === 0 && i > 0) {
      html += `<line x1="${sx}" y1="84" x2="${sx}" y2="148" stroke="#334155" stroke-width="2" stroke-dasharray="3,3" />`;
    }
  }

  // Molduras dos pacotes de 3 quartos
  for (let p = 0; p < pkgs; p++) {
    const px = startX + p * 3 * sliceW;
    const pw = 3 * sliceW;
    html += `
      <rect x="${px}" y="88" width="${pw}" height="56" rx="6" fill="none" stroke="#1e40af" stroke-width="2.5" />
      <text x="${px + pw / 2}" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#1e40af" text-anchor="middle" dominant-baseline="central">${p + 1}</text>
    `;
  }

  // Trilho de controle
  const handleX = startX + pkgs * 3 * sliceW;
  html += `
    <line x1="${startX}" y1="${trackY}" x2="${startX + totalW}" y2="${trackY}" stroke="#cbd5e1" stroke-width="6" stroke-linecap="round" />
    <line x1="${startX}" y1="${trackY}" x2="${handleX}" y2="${trackY}" stroke="#2563eb" stroke-width="6" stroke-linecap="round" />
  `;

  for (let step = 0; step <= 8; step++) {
    const tx = startX + step * 3 * sliceW;
    html += `<circle cx="${tx}" cy="${trackY}" r="4" fill="${step <= pkgs ? '#2563eb' : '#94a3b8'}" />`;
  }

  // Linha guia da alça até a esteira
  html += `<line x1="${handleX}" y1="146" x2="${handleX}" y2="${trackY - 18}" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,4" />`;

  // Alça interativa com área de toque de 56px (r=28)
  html += `
    <g id="sliderHandle" style="cursor: grab;">
      <circle cx="${handleX}" cy="${trackY}" r="28" fill="transparent" />
      <circle cx="${handleX}" cy="${trackY}" r="22" fill="#2563eb" opacity="0.18" />
      <circle cx="${handleX}" cy="${trackY}" r="18" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
      <line x1="${handleX - 4}" y1="${trackY - 6}" x2="${handleX - 4}" y2="${trackY + 6}" stroke="#ffffff" stroke-width="2" stroke-linecap="round" />
      <line x1="${handleX + 4}" y1="${trackY - 6}" x2="${handleX + 4}" y2="${trackY + 6}" stroke="#ffffff" stroke-width="2" stroke-linecap="round" />
    </g>
  `;

  svg.innerHTML = html;
}

renderScene(state.groupedPackages || 0);
containerEl.appendChild(svg);

let isDragging = false;

function updateFromPointer(clientX) {
  const rect = svg.getBoundingClientRect();
  const scaleX = 380 / rect.width;
  const svgX = (clientX - rect.left) * scaleX;
  const rawPkg = Math.round((svgX - startX) / (3 * sliceW));
  const clampedPkg = Math.max(0, Math.min(8, rawPkg));
  if (clampedPkg !== state.groupedPackages) {
    state.groupedPackages = clampedPkg;
    helpers.playSound('tick');
    renderScene(state.groupedPackages);
    onInteract(Object.assign({}, state, { groupedPackages: state.groupedPackages }));
  }
}

svg.addEventListener('pointerdown', (e) => {
  isDragging = true;
  svg.setPointerCapture(e.pointerId);
  helpers.playSound('grab');
  updateFromPointer(e.clientX);
});

svg.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  updateFromPointer(e.clientX);
});

svg.addEventListener('pointerup', (e) => {
  if (!isDragging) return;
  isDragging = false;
  helpers.playSound('release');
});

svg.addEventListener('pointercancel', () => {
  isDragging = false;
});
},
      validate: function(state) {
const pkgs = state.groupedPackages || 0;

if (pkgs === 8) {
  return {
    isCorrect: true,
    title: 'Relação visual perfeita',
    message: 'Primeiro, as 6 barras viraram 24 quartos (6 × 4 = 24). Em seguida, como cada porção precisa de 3 quartos, dividimos esses 24 quartos por 3 (24 ÷ 3 = 8). Criamos 8 porções completas.'
  };
}

if (pkgs > 0 && pkgs < 8) {
  return {
    isCorrect: false,
    title: 'Continue empacotando',
    message: 'Ainda restam fatias soltas na esteira. Continue arrastando o seletor até que todos os 24 quartos de barra tenham sido agrupados em blocos de 3.'
  };
}

return {
  isCorrect: false,
  title: 'Ajuste o agrupamento',
  message: 'Certifique-se de deslizar a alça até contemplar a totalidade das 6 barras, reunindo exatamente 3 quartos em cada grupo.'
};
}
    },
    {
      stepId: "step-4-as-duas-etapas-secretas",
      stepType: "drag_match",
      title: "O Trabalho dos Dois Números",
      pedagogicalIntent: "Formalizar que dividir por uma fração qualquer (a/b) envolve duas ações complementares: multiplicar pelo denominador b (fatiar o todo) e dividir pelo numerador a (agrupar as fatias).",
      hook: "No desafio anterior, você dividiu 6 por 3/4 e realizou duas contas sem perceber: uma multiplicação é uma divisão.",
      instruction: "Arraste cada elemento da fração 3/4 para a função exata que ele desempenhou na resolução do problema.",
      fillBlankTarget: "",
      initialState: {"matches":{},"poolItems":["Denominador 4","Numerador 3"],"selectedItem":null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';

const targets = [
  { id: 'slot-multiplica', label: 'Multiplicou por 4 (fatiou cada barra inteira em quartos)' },
  { id: 'slot-divide', label: 'Dividiu por 3 (agrupou os quartos em porções de 3)' }
];

const allCards = ['Denominador 4', 'Numerador 3'];

function renderMatchBoard() {
  containerEl.innerHTML = '';
  const board = document.createElement('div');
  board.className = 'match-board';

  const pool = document.createElement('div');
  pool.className = 'match-pool';

  const usedItems = Object.values(state.matches || {});
  const availableItems = allCards.filter(item => !usedItems.includes(item));

  if (availableItems.length === 0) {
    const emptyMsg = document.createElement('span');
    emptyMsg.style.color = '#64748b';
    emptyMsg.style.fontSize = '14px';
    emptyMsg.textContent = 'Todos os cartões foram posicionados. Toque em um cartão encaixado se quiser devolvê-lo.';
    pool.appendChild(emptyMsg);
  } else {
    availableItems.forEach(itemText => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'match-card' + (state.selectedItem === itemText ? ' selected' : '');
      card.textContent = itemText;
      card.addEventListener('click', () => {
        if (state.selectedItem === itemText) {
          state.selectedItem = null;
          helpers.playSound('release');
        } else {
          state.selectedItem = itemText;
          helpers.playSound('grab');
        }
        onInteract(Object.assign({}, state));
        renderMatchBoard();
      });
      pool.appendChild(card);
    });
  }

  const slotsGrid = document.createElement('div');
  slotsGrid.className = 'match-slots-grid';

  targets.forEach(t => {
    const row = document.createElement('div');
    row.className = 'match-pair-row';

    const label = document.createElement('div');
    label.className = 'match-target-label';
    label.textContent = t.label;

    const slot = document.createElement('div');
    slot.className = 'match-slot';
    slot.setAttribute('data-slot-id', t.id);

    const matchedCard = Object.keys(state.matches || {}).find(k => state.matches[k] === t.id);

    if (matchedCard) {
      const placedBtn = document.createElement('button');
      placedBtn.type = 'button';
      placedBtn.className = 'match-card';
      placedBtn.style.width = '100%';
      placedBtn.textContent = matchedCard;
      placedBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        delete state.matches[matchedCard];
        state.selectedItem = null;
        helpers.playSound('release');
        onInteract(Object.assign({}, state));
        renderMatchBoard();
      });
      slot.appendChild(placedBtn);
    } else {
      slot.textContent = state.selectedItem ? 'Toque para encaixar aqui' : 'Espaço vazio';
      slot.style.color = state.selectedItem ? '#2563eb' : '#94a3b8';
      slot.style.fontWeight = state.selectedItem ? '600' : '500';
      slot.addEventListener('click', () => {
        if (state.selectedItem) {
          if (!state.matches) state.matches = {};
          state.matches[state.selectedItem] = t.id;
          state.selectedItem = null;
          helpers.playSound('snap');
          onInteract(Object.assign({}, state));
          renderMatchBoard();
        }
      });
    }

    row.appendChild(label);
    row.appendChild(slot);
    slotsGrid.appendChild(row);
  });

  board.appendChild(pool);
  board.appendChild(slotsGrid);
  containerEl.appendChild(board);
}

renderMatchBoard();
},
      validate: function(state) {
const matches = (state && state.matches) ? state.matches : {};
const d4 = matches['Denominador 4'];
const n3 = matches['Numerador 3'];

if (!d4 || !n3) {
  return {
    isCorrect: false,
    title: 'Pareamento incompleto',
    message: 'Posicione os dois cartões nos seus respectivos espaços antes de verificar sua resposta.'
  };
}

if (d4 === 'slot-multiplica' && n3 === 'slot-divide') {
  return {
    isCorrect: true,
    title: 'Mecanismo revelado',
    message: 'O denominador 4 multiplicou a quantidade de pedaços porque cada barra foi subdividida em 4 partes. Já o numerador 3 dividiu o total de pedaços porque cada porção consumiu 3 fatias de uma vez.'
  };
}

return {
  isCorrect: false,
  title: 'Pense no que aconteceu com as fatias',
  message: 'Quando cortamos cada barra em quartos, o número de pedaços aumentou ou diminuiu? E quando reunimos de 3 em 3 em um único pacote, a quantidade de pacotes ficou maior ou menor que 24?'
};
}
    },
    {
      stepId: "step-5-por-que-vira-de-cabeca-para-baixo",
      stepType: "conceptual_screen",
      title: "O Truque Revelado",
      pedagogicalIntent: "Consolidar a síntese conceitual: multiplicar pelo inverso (4/3) realiza rigorosamente as mesmas duas operações (multiplicar por 4 e dividir por 3) que dividir por (3/4).",
      hook: "Multiplicar por 4 e depois dividir por 3 é exatamente a mesma coisa que multiplicar pela fração 4/3.",
      instruction: "Observe o esquema visual e compreenda por que a segunda fração se inverte para manter as ações matemáticas corretas.",
      fillBlankTarget: "",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 250');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';
svg.style.margin = '0 auto 16px auto';

svg.innerHTML = `
  <defs>
    <marker id="arrowBlue5" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="#2563eb" />
    </marker>
    <marker id="arrowAmber5" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="#f59e0b" />
    </marker>
  </defs>

  <!-- Sombra e Card Esquerdo: Dividir por 3/4 -->
  <rect x="24" y="36" width="130" height="176" rx="18" fill="#0f172a" />
  <rect x="20" y="30" width="130" height="176" rx="18" fill="#1e293b" stroke="#334155" stroke-width="2" />
  <rect x="30" y="42" width="110" height="152" rx="12" fill="#f8fafc" />

  <!-- Símbolo ÷ -->
  <text x="55" y="118" font-family="system-ui, -apple-system, sans-serif" font-size="30" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">÷</text>
  
  <!-- Numerador 3 -->
  <rect x="78" y="56" width="48" height="46" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.5" />
  <text x="102" y="79" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="700" fill="#b45309" text-anchor="middle" dominant-baseline="central">3</text>

  <!-- Traço de fração -->
  <line x1="76" y1="118" x2="128" y2="118" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />

  <!-- Denominador 4 -->
  <rect x="78" y="132" width="48" height="46" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5" />
  <text x="102" y="155" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="700" fill="#1e40af" text-anchor="middle" dominant-baseline="central">4</text>

  <!-- Sinal de igualdade central -->
  <circle cx="190" cy="118" r="20" fill="#eff6ff" stroke="#bfdbfe" stroke-width="2" />
  <text x="190" y="118" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">=</text>

  <!-- Sombra e Card Direito: Multiplicar por 4/3 -->
  <rect x="234" y="36" width="130" height="176" rx="18" fill="#0f172a" />
  <rect x="230" y="30" width="130" height="176" rx="18" fill="#1e293b" stroke="#334155" stroke-width="2" />
  <rect x="240" y="42" width="110" height="152" rx="12" fill="#f8fafc" />

  <!-- Símbolo × -->
  <text x="265" y="118" font-family="system-ui, -apple-system, sans-serif" font-size="30" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">×</text>

  <!-- Novo Numerador 4 -->
  <rect x="288" y="56" width="48" height="46" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5" />
  <text x="312" y="79" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="700" fill="#1e40af" text-anchor="middle" dominant-baseline="central">4</text>

  <!-- Traço de fração -->
  <line x1="286" y1="118" x2="338" y2="118" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />

  <!-- Novo Denominador 3 -->
  <rect x="288" y="132" width="48" height="46" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.5" />
  <text x="312" y="155" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="700" fill="#b45309" text-anchor="middle" dominant-baseline="central">3</text>

  <!-- Setas curvas demonstrando a inversão -->
  <path d="M 128 162 C 185 245, 235 245, 286 82" fill="none" stroke="#2563eb" stroke-width="3" stroke-dasharray="5,4" marker-end="url(#arrowBlue5)" />
  <path d="M 128 74 C 185 -10, 235 -10, 286 154" fill="none" stroke="#f59e0b" stroke-width="3" stroke-dasharray="5,4" marker-end="url(#arrowAmber5)" />
`;

containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.innerHTML = '<strong>Por que invertemos a segunda fração?</strong><br>Na divisão por <strong>3/4</strong>, o denominador <strong>4</strong> multiplica as partes e o numerador <strong>3</strong> divide os grupos. Ao reescrever como multiplicação por <strong>4/3</strong>, o <strong>4</strong> sobe para multiplicar e o <strong>3</strong> desce para dividir, executando exatamente o mesmo trabalho.';
containerEl.appendChild(quote);
},
      validate: function(state) {
return {
  isCorrect: true,
  title: 'Virada de chave consolidada',
  message: 'A fração vira de ponta-cabeça não por mágica, mas por justiça matemática: quem cortava as unidades em mais pedaços passa para cima para multiplicar, e quem formava os blocos passa para baixo para dividir.'
};
}
    },
    {
      stepId: "step-6-construindo-a-equivalencia",
      stepType: "formula_builder",
      title: "Montando a Operação Equivalente",
      pedagogicalIntent: "Capacitar o estudante a converter formalmente uma divisão fracionária em sua respectiva multiplicação pelo inverso por meio do alinhamento estruturado de fichas.",
      hook: "Como reescrever a expressão 5 ÷ (2/7) no formato de uma multiplicação equivalente?",
      instruction: "Arraste os símbolos corretos para preencher a operação correspondente à divisão indicada.",
      fillBlankTarget: "",
      initialState: {"slots":{"op":null,"num":null,"den":null},"selectedToken":null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';

const tokensList = [
  { id: '×', label: '×' },
  { id: '÷', label: '÷' },
  { id: '+', label: '+' },
  { id: '7', label: '7' },
  { id: '2', label: '2' },
  { id: '5', label: '5' }
];

if (!state.slots) {
  state.slots = { op: null, num: null, den: null };
}

function renderFormulaBuilder() {
  containerEl.innerHTML = '';

  const board = document.createElement('div');
  board.className = 'formula-board';
  board.style.maxWidth = '580px';
  board.style.margin = '0 auto';

  const eqWrapper = document.createElement('div');
  eqWrapper.className = 'formula-equation-wrapper';
  eqWrapper.style.background = '#ffffff';
  eqWrapper.style.border = '2px solid #e2e8f0';
  eqWrapper.style.borderRadius = '14px';
  eqWrapper.style.padding = '20px';
  eqWrapper.style.display = 'flex';
  eqWrapper.style.alignItems = 'center';
  eqWrapper.style.justifyContent = 'center';
  eqWrapper.style.gap = '14px';
  eqWrapper.style.flexWrap = 'wrap';
  eqWrapper.style.marginBottom = '18px';

  const leftExpr = document.createElement('span');
  leftExpr.className = 'formula-symbol';
  leftExpr.style.fontSize = '24px';
  leftExpr.style.fontWeight = '700';
  leftExpr.style.color = '#0f172a';
  leftExpr.textContent = '5 ÷ (2/7) = 5';
  eqWrapper.appendChild(leftExpr);

  function createSlotEl(slotKey, placeholder) {
    const slotEl = document.createElement('button');
    slotEl.type = 'button';
    slotEl.className = 'formula-slot';
    slotEl.setAttribute('data-slot-id', slotKey);
    slotEl.style.minWidth = '52px';
    slotEl.style.height = '50px';
    slotEl.style.borderRadius = '10px';
    slotEl.style.fontSize = '22px';
    slotEl.style.fontWeight = '700';
    slotEl.style.cursor = 'pointer';
    slotEl.style.display = 'flex';
    slotEl.style.alignItems = 'center';
    slotEl.style.justifyContent = 'center';

    const val = state.slots[slotKey];
    if (val) {
      slotEl.style.background = '#eff6ff';
      slotEl.style.border = '2px solid #2563eb';
      slotEl.style.color = '#1e40af';
      slotEl.textContent = val;
    } else {
      slotEl.style.background = '#f8fafc';
      slotEl.style.border = state.selectedToken ? '2px dashed #2563eb' : '2px dashed #cbd5e1';
      slotEl.style.color = '#94a3b8';
      slotEl.textContent = placeholder;
    }

    slotEl.addEventListener('click', () => {
      if (state.selectedToken) {
        // Se esse token já estava em outro slot, limpa o outro
        Object.keys(state.slots).forEach(k => {
          if (state.slots[k] === state.selectedToken) {
            state.slots[k] = null;
          }
        });
        state.slots[slotKey] = state.selectedToken;
        state.selectedToken = null;
        helpers.playSound('snap');
        onInteract(Object.assign({}, state));
        renderFormulaBuilder();
      } else if (state.slots[slotKey]) {
        state.slots[slotKey] = null;
        helpers.playSound('release');
        onInteract(Object.assign({}, state));
        renderFormulaBuilder();
      }
    });

    return slotEl;
  }

  const opSlot = createSlotEl('op', '?');
  eqWrapper.appendChild(opSlot);

  const fracCol = document.createElement('div');
  fracCol.style.display = 'flex';
  fracCol.style.flexDirection = 'column';
  fracCol.style.alignItems = 'center';
  fracCol.style.gap = '6px';

  const numSlot = createSlotEl('num', '?');
  const fracBar = document.createElement('div');
  fracBar.style.width = '56px';
  fracBar.style.height = '4px';
  fracBar.style.background = '#0f172a';
  fracBar.style.borderRadius = '2px';
  const denSlot = createSlotEl('den', '?');

  fracCol.appendChild(numSlot);
  fracCol.appendChild(fracBar);
  fracCol.appendChild(denSlot);
  eqWrapper.appendChild(fracCol);

  const pool = document.createElement('div');
  pool.className = 'formula-tokens-pool';
  pool.style.display = 'flex';
  pool.style.flexWrap = 'wrap';
  pool.style.gap = '10px';
  pool.style.justifyContent = 'center';
  pool.style.padding = '16px';
  pool.style.background = '#f8fafc';
  pool.style.border = '2px dashed #cbd5e1';
  pool.style.borderRadius = '12px';

  const usedVals = Object.values(state.slots);

  tokensList.forEach(tok => {
    const isUsed = usedVals.includes(tok.id);
    if (isUsed) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'formula-token' + (state.selectedToken === tok.id ? ' selected' : '');
    const isSelected = state.selectedToken === tok.id;
    btn.style.minWidth = '54px';
    btn.style.height = '48px';
    btn.style.background = isSelected ? '#2563eb' : '#ffffff';
    btn.style.border = isSelected ? '2px solid #1d4ed8' : '2px solid #cbd5e1';
    btn.style.borderRadius = '10px';
    btn.style.fontSize = '20px';
    btn.style.fontWeight = '700';
    btn.style.color = isSelected ? '#ffffff' : '#0f172a';
    btn.style.cursor = 'pointer';
    btn.textContent = tok.label;

    btn.addEventListener('click', () => {
      if (state.selectedToken === tok.id) {
        state.selectedToken = null;
        helpers.playSound('release');
      } else {
        state.selectedToken = tok.id;
        helpers.playSound('grab');
      }
      onInteract(Object.assign({}, state));
      renderFormulaBuilder();
    });
    pool.appendChild(btn);
  });

  board.appendChild(eqWrapper);
  board.appendChild(pool);
  containerEl.appendChild(board);
}

renderFormulaBuilder();
},
      validate: function(state) {
const slots = (state && state.slots) ? state.slots : {};

if (!slots.op || !slots.num || !slots.den) {
  return {
    isCorrect: false,
    title: 'Fórmula incompleta',
    message: 'Preencha todos os espaços da expressão antes de verificar sua resposta.'
  };
}

if (slots.op === '×' && slots.num === '7' && slots.den === '2') {
  return {
    isCorrect: true,
    title: 'Equivalência montada com perfeição',
    message: 'Você transformou a divisão em multiplicação e inverteu 2/7 para 7/2. Cada unidade agora é fatiada em 7 partes (× 7) e distribuída em lotes de 2 (÷ 2).'
  };
}

if (slots.op === '÷' || (slots.num === '2' && slots.den === '7')) {
  return {
    isCorrect: false,
    title: 'Atenção à dupla transformação',
    message: 'Lembre-se de que a operação e a fração trabalham juntas: ao trocar a divisão pela multiplicação, a fração também precisa trocar as posições de quem multiplica e quem divide.'
  };
}

return {
  isCorrect: false,
  title: 'Revise as posições',
  message: 'Substitua a divisão pelo sinal de multiplicação e coloque no numerador o termo que antes estava no denominador.'
};
}
    },
    {
      stepId: "step-7-desfazendo-a-armadilha-do-inverso",
      stepType: "multiple_choice",
      title: "Qual Delas Deve Virar?",
      pedagogicalIntent: "Desconstruir o erro clássico de inverter a primeira fração em vez da segunda quando ambas são frações, consolidando a consciência do papel do dividendo e do divisor.",
      hook: "Quando temos duas frações, como em (2/3) ÷ (4/5), uma dúvida muito comum aparece: qual das duas frações deve ser virada de ponta-cabeça?",
      instruction: "Selecione a única interpretação correta para resolver a divisão (2/3) ÷ (4/5).",
      fillBlankTarget: "",
      initialState: {"selectedOption":null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 180');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';
svg.style.margin = '0 auto 14px auto';

svg.innerHTML = `
  <!-- Sombra e Card Central -->
  <rect x="44" y="22" width="292" height="140" rx="16" fill="#0f172a" opacity="0.12" />
  <rect x="40" y="16" width="292" height="140" rx="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5" />

  <!-- Primeira fração 2/3 -->
  <rect x="82" y="34" width="58" height="104" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <text x="111" y="60" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">2</text>
  <line x1="94" y1="86" x2="128" y2="86" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round" />
  <text x="111" y="112" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">3</text>

  <!-- Sinal de divisão -->
  <circle cx="186" cy="86" r="18" fill="#eff6ff" />
  <text x="186" y="86" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">÷</text>

  <!-- Segunda fração 4/5 -->
  <rect x="232" y="34" width="58" height="104" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <text x="261" y="60" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">4</text>
  <line x1="244" y1="86" x2="278" y2="86" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round" />
  <text x="261" y="112" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">5</text>
`;

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Invertemos a primeira fração, calculando (3/2) × (4/5)' },
  { id: 'opt-2', text: 'Invertemos as duas frações ao mesmo tempo, calculando (3/2) × (5/4)' },
  { id: 'opt-3', text: 'Mantemos a primeira fração e invertemos apenas a segunda, calculando (2/3) × (5/4)' }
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
    title: 'Domínio conceitual absoluto',
    message: 'A primeira fração representa o que você já possui (o ponto de partida). Quem está dividindo e ditando a regra do corte é a segunda fração. Por isso, apenas o divisor vira de ponta-cabeça ao se transformar em multiplicação.'
  };
}

if (state.selectedOption === 'opt-1' || state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Quem está fazendo a divisão?',
    message: 'Pense no exemplo do suco: as 3 jarras de suco originais não mudaram de tamanho. O que mudou foi o modo de fatiar e servir, definido pela segunda fração. O ponto de partida permanece intacto.'
  };
}

return {
  isCorrect: false,
  title: 'Identifique o divisor',
  message: 'Apenas o número que vem depois do sinal de divisão é responsável pela ação de dividir. É somente ele que deve ser invertido.'
};
}
    }
  ]
};
