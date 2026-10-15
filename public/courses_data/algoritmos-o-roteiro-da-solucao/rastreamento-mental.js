/**
 * Módulo de Lição Interativa: Rastreamento Mental: Testando no Papel
 * Curso: algoritmos-o-roteiro-da-solucao
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "algoritmos-o-roteiro-da-solucao",
  lessonId: "rastreamento-mental",
  title: "Rastreamento Mental: Testando no Papel",
  description: "Aprenda a atuar como o próprio executor de um algoritmo, simulando cada instrução passo a passo para identificar falhas lógicas antes da execução real.",
  steps: [
    {
      stepId: "step-1-simulando-a-caixa",
      stepType: "multiple_choice",
      title: "O computador de papel",
      hook: "Antes de confiar cegamente em uma sequência de ordens, nossa mente pode atuar como o primeiro executor do plano.",
      instruction: "Acompanhe mentalmente as operações sobre a caixa de moedas e selecione qual será o valor final guardado.",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.marginBottom = '16px';

svg.innerHTML = `
  <defs>
    <marker id="arrow-s1" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>
  <!-- Caixa de Moedas -->
  <g transform="translate(18, 45)">
    <rect x="0" y="25" width="130" height="115" rx="10" fill="#f8fafc" stroke="#64748b" stroke-width="2.5" />
    <path d="M 10 25 L 25 5 L 105 5 L 120 25 Z" fill="#e2e8f0" stroke="#64748b" stroke-width="2.5" stroke-linejoin="round" />
    <rect x="45" y="13" width="40" height="6" rx="3" fill="#334155" />
    <!-- Moedas decorativas -->
    <circle cx="48" cy="58" r="13" fill="#f59e0b" stroke="#ffffff" stroke-width="2" />
    <circle cx="82" cy="58" r="13" fill="#f59e0b" stroke="#ffffff" stroke-width="2" />
    <!-- Visor -->
    <rect x="20" y="84" width="90" height="42" rx="6" fill="#0f172a" />
    <text x="65" y="105" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">2</text>
    <text x="65" y="162" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">Início</text>
  </g>

  <!-- Seta conectora -->
  <line x1="158" y1="115" x2="192" y2="115" stroke="#2563eb" stroke-width="3" marker-end="url(#arrow-s1)" />

  <!-- Bloco de Notas Esquemático -->
  <g transform="translate(205, 25)">
    <rect x="0" y="10" width="155" height="180" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
    <!-- Argolas do bloco -->
    <rect x="28" y="2" width="8" height="18" rx="4" fill="#475569" />
    <rect x="74" y="2" width="8" height="18" rx="4" fill="#475569" />
    <rect x="120" y="2" width="8" height="18" rx="4" fill="#475569" />
    
    <!-- Passos visuais grandes -->
    <rect x="16" y="34" width="123" height="40" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5" />
    <text x="77" y="54" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#1d4ed8" text-anchor="middle" dominant-baseline="central">1. + 3</text>

    <rect x="16" y="84" width="123" height="40" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5" />
    <text x="77" y="104" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#1d4ed8" text-anchor="middle" dominant-baseline="central">2. × 2</text>

    <rect x="16" y="134" width="123" height="40" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5" />
    <text x="77" y="154" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#1d4ed8" text-anchor="middle" dominant-baseline="central">3. - 1</text>
  </g>
`;
containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.style.marginBottom = '16px';
quoteEl.innerHTML = '<strong>Roteiro de instruções:</strong><br>1. Somar 3 moedas<br>2. Dobrar o valor total da caixa<br>3. Retirar 1 moeda';
containerEl.appendChild(quoteEl);

const options = [
  { id: 'opt-9', text: '9 moedas' },
  { id: 'opt-10', text: '10 moedas' },
  { id: 'opt-7', text: '7 moedas' }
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
if (!state || !state.selectedOption) {
  return {
    isCorrect: false,
    title: 'Siga a ordem estrita',
    message: 'Calcule o resultado de uma linha e use unicamente esse novo valor para a linha seguinte.'
  };
}
if (state.selectedOption === 'opt-9') {
  return {
    isCorrect: true,
    title: 'Execução precisa',
    message: 'Você atualizou o estado da caixa a cada passo isolado: iniciou com 2, somou 3 obtendo 5, dobrou chegando a 10 e subtraiu 1, restando exatamente 9 moedas.'
  };
}
if (state.selectedOption === 'opt-10') {
  return {
    isCorrect: false,
    title: 'Atenção ao encerramento',
    message: 'Você realizou a duplicação com sucesso, mas observou a terceira instrução descrita no bloco de notas?'
  };
}
if (state.selectedOption === 'opt-7') {
  return {
    isCorrect: false,
    title: 'Cuidado com a operação',
    message: 'Dobrar uma quantidade significa multiplicar o valor acumulado por dois, e não adicionar duas unidades.'
  };
}
return {
  isCorrect: false,
  title: 'Siga a ordem estrita',
  message: 'Calcule o resultado de uma linha e use unicamente esse novo valor para a linha seguinte.'
};
}
    },
    {
      stepId: "step-2-tabela-de-rastreamento",
      stepType: "conceptual_screen",
      title: "O teste de mesa",
      hook: "Conforme os algoritmos ganham variáveis e decisões, confiar apenas na memória de trabalho torna os erros inevitáveis.",
      instruction: "Observe a estrutura de colunas do teste de mesa e compreenda como o registro isola o estado das variáveis antes de prosseguir.",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 250');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.marginBottom = '16px';

svg.innerHTML = `
  <defs>
    <marker id="arrow-s2" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>
  <!-- Estrutura da Tabela de Teste de Mesa -->
  <rect x="15" y="15" width="350" height="220" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <!-- Cabeçalho -->
  <path d="M 15 25 Q 15 15 25 15 L 355 15 Q 365 15 365 25 L 365 65 L 15 65 Z" fill="#0f172a" />
  
  <!-- Divisórias Horizontais -->
  <line x1="15" y1="122" x2="365" y2="122" stroke="#cbd5e1" stroke-width="1.5" />
  <line x1="15" y1="178" x2="365" y2="178" stroke="#cbd5e1" stroke-width="1.5" />
  
  <!-- Divisórias Verticais -->
  <line x1="115" y1="15" x2="115" y2="235" stroke="#cbd5e1" stroke-width="1.5" />
  <line x1="235" y1="15" x2="235" y2="235" stroke="#cbd5e1" stroke-width="1.5" />

  <!-- Títulos das Colunas -->
  <text x="65" y="40" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">Passo</text>
  <text x="175" y="40" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">X</text>
  <text x="300" y="40" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">Ação</text>

  <!-- Linha 1 -->
  <text x="65" y="93" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">1</text>
  <rect x="145" y="75" width="60" height="36" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5" />
  <text x="175" y="93" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">2</text>
  <text x="300" y="93" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#475569" text-anchor="middle" dominant-baseline="central">Início</text>

  <!-- Linha 2 -->
  <text x="65" y="150" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">2</text>
  <rect x="145" y="132" width="60" height="36" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5" />
  <text x="175" y="150" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">5</text>
  <text x="300" y="150" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#475569" text-anchor="middle" dominant-baseline="central">X + 3</text>

  <!-- Linha 3 -->
  <text x="65" y="206" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">3</text>
  <rect x="145" y="188" width="60" height="36" rx="6" fill="#2563eb" />
  <text x="175" y="206" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">10</text>
  <text x="300" y="206" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#475569" text-anchor="middle" dominant-baseline="central">X × 2</text>

  <!-- Setas de transição de estado -->
  <path d="M 212 93 Q 225 121 212 146" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#arrow-s2)" />
  <path d="M 212 150 Q 225 178 212 202" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#arrow-s2)" />
`;
containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.innerHTML = 'No <strong>teste de mesa</strong>, cada nova linha substitui o estado vigente da variável, mas preserva o histórico completo das linhas anteriores para evitar confusões de memória.';
containerEl.appendChild(quoteEl);
},
      validate: function(state) {
return {
  isCorrect: true,
  title: 'Conceito assimilado',
  message: 'Ao isolar cada variável em uma coluna e cada instante em uma linha, você impede que suposições prematuras contaminem o teste.'
};
}
    },
    {
      stepId: "step-3-rastreando-bifurcacoes",
      stepType: "drag_match",
      title: "Rastreando bifurcações",
      hook: "Uma decisão condicional depende exclusivamente do valor que a variável carrega no instante exato do teste.",
      instruction: "Arraste cada momento da execução até o valor exato correspondente da variável Saldo ou toque no card e depois no slot correspondente.",
      initialState: {"matches": {}, "poolItems": ["card-linha1", "card-final", "card-inicio"], "selectedItem": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 185');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.marginBottom = '12px';

svg.innerHTML = `
  <defs>
    <marker id="arrow-s3" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>
  <!-- Início e Linha 1 -->
  <rect x="115" y="8" width="150" height="34" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <text x="190" y="25" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">Saldo = 10</text>
  <line x1="190" y1="42" x2="190" y2="56" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrow-s3)" />

  <rect x="115" y="60" width="150" height="34" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <text x="190" y="77" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">+ 5</text>
  <line x1="190" y1="94" x2="190" y2="110" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrow-s3)" />

  <!-- Bifurcação Condicional -->
  <rect x="125" y="114" width="130" height="36" rx="18" fill="#0f172a" />
  <text x="190" y="132" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">&gt; 12 ?</text>

  <!-- Ramo Sim -->
  <path d="M 125 132 L 65 132 L 65 148" fill="none" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrow-s3)" />
  <rect x="20" y="152" width="90" height="30" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="2" />
  <text x="65" y="167" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#1d4ed8" text-anchor="middle" dominant-baseline="central">+ 5</text>

  <!-- Ramo Não -->
  <path d="M 255 132 L 315 132 L 315 148" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,4" />
  <rect x="270" y="152" width="90" height="30" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <text x="315" y="167" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#475569" text-anchor="middle" dominant-baseline="central">- 2</text>
`;
containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.style.marginBottom = '14px';
quoteEl.innerHTML = '<strong>Início:</strong> Saldo = 10<br><strong>Linha 1:</strong> Saldo = Saldo + 5<br><strong>Linha 2:</strong> Se Saldo &gt; 12 então Saldo = Saldo + 5 senão Saldo = Saldo - 2';
containerEl.appendChild(quoteEl);

const cardsMeta = {
  'card-inicio': { id: 'card-inicio', label: 'Momento Inicial' },
  'card-linha1': { id: 'card-linha1', label: 'Após a Linha 1' },
  'card-final': { id: 'card-final', label: 'Ao final da Linha 2' }
};

const targetsMeta = [
  { id: 'slot-10', label: 'Saldo = 10' },
  { id: 'slot-15', label: 'Saldo = 15' },
  { id: 'slot-20', label: 'Saldo = 20' }
];

if (!state.matches) state.matches = {};
if (!state.poolItems) state.poolItems = ['card-linha1', 'card-final', 'card-inicio'];

const board = document.createElement('div');
board.className = 'match-board';

const pool = document.createElement('div');
pool.className = 'match-pool';

const slotsGrid = document.createElement('div');
slotsGrid.className = 'match-slots-grid';

function assignCardToSlot(cardId, slotId) {
  Object.keys(state.matches).forEach(k => {
    if (state.matches[k] === cardId) {
      delete state.matches[k];
    }
  });
  const previousCard = state.matches[slotId];
  if (previousCard && !state.poolItems.includes(previousCard)) {
    state.poolItems.push(previousCard);
  }
  state.matches[slotId] = cardId;
  state.poolItems = state.poolItems.filter(id => id !== cardId);
  state.selectedItem = null;
  helpers.playSound('snap');
  onInteract(Object.assign({}, state));
  renderBoard();
}

function returnCardToPool(cardId) {
  Object.keys(state.matches).forEach(k => {
    if (state.matches[k] === cardId) {
      delete state.matches[k];
    }
  });
  if (!state.poolItems.includes(cardId)) {
    state.poolItems.push(cardId);
  }
  state.selectedItem = null;
  helpers.playSound('release');
  onInteract(Object.assign({}, state));
  renderBoard();
}

function setupPointerDrag(btn, cardId, fromPool) {
  btn.style.touchAction = 'none';
  let startX = 0, startY = 0, isDragging = false;

  btn.addEventListener('pointerdown', (e) => {
    startX = e.clientX;
    startY = e.clientY;
    isDragging = false;
    btn.setPointerCapture(e.pointerId);
  });

  btn.addEventListener('pointermove', (e) => {
    if (!btn.hasPointerCapture(e.pointerId)) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (!isDragging && Math.hypot(dx, dy) > 8) {
      isDragging = true;
      helpers.playSound('grab');
      btn.style.zIndex = '50';
      btn.style.position = 'relative';
    }
    if (isDragging) {
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    }
  });

  btn.addEventListener('pointerup', (e) => {
    if (!btn.hasPointerCapture(e.pointerId)) return;
    btn.releasePointerCapture(e.pointerId);
    if (isDragging) {
      btn.style.transform = '';
      btn.style.zIndex = '';
      btn.style.position = '';
      const slotEls = slotsGrid.querySelectorAll('.match-slot');
      let matchedSlotId = null;
      slotEls.forEach(slotEl => {
        const rect = slotEl.getBoundingClientRect();
        if (e.clientX >= rect.left - 15 && e.clientX <= rect.right + 15 && e.clientY >= rect.top - 15 && e.clientY <= rect.bottom + 15) {
          matchedSlotId = slotEl.dataset.slotId;
        }
      });
      if (matchedSlotId) {
        assignCardToSlot(cardId, matchedSlotId);
      } else if (!fromPool) {
        returnCardToPool(cardId);
      } else {
        helpers.playSound('release');
      }
    } else {
      if (fromPool) {
        helpers.playSound('grab');
        state.selectedItem = (state.selectedItem === cardId) ? null : cardId;
        onInteract(Object.assign({}, state));
        renderBoard();
      } else {
        returnCardToPool(cardId);
      }
    }
  });
}

function renderBoard() {
  pool.innerHTML = '';
  slotsGrid.innerHTML = '';

  state.poolItems.forEach(cardId => {
    const meta = cardsMeta[cardId];
    if (!meta) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'match-card' + (state.selectedItem === cardId ? ' selected' : '');
    btn.textContent = meta.label;
    setupPointerDrag(btn, cardId, true);
    pool.appendChild(btn);
  });

  targetsMeta.forEach(target => {
    const row = document.createElement('div');
    row.className = 'match-pair-row';

    const labelEl = document.createElement('div');
    labelEl.className = 'match-target-label';
    labelEl.textContent = target.label;

    const slotEl = document.createElement('div');
    slotEl.className = 'match-slot';
    slotEl.dataset.slotId = target.id;

    const assignedCardId = state.matches[target.id];
    if (assignedCardId && cardsMeta[assignedCardId]) {
      const cardBtn = document.createElement('button');
      cardBtn.type = 'button';
      cardBtn.className = 'match-card snap-animation';
      cardBtn.textContent = cardsMeta[assignedCardId].label;
      setupPointerDrag(cardBtn, assignedCardId, false);
      slotEl.appendChild(cardBtn);
    } else {
      slotEl.textContent = state.selectedItem ? 'Toque para encaixar' : 'Arraste ou toque aqui';
      slotEl.addEventListener('click', () => {
        if (state.selectedItem) {
          assignCardToSlot(state.selectedItem, target.id);
        }
      });
    }

    row.appendChild(labelEl);
    row.appendChild(slotEl);
    slotsGrid.appendChild(row);
  });
}

renderBoard();
board.appendChild(pool);
board.appendChild(slotsGrid);
containerEl.appendChild(board);
},
      validate: function(state) {
const m = (state && state.matches) ? state.matches : {};
const c10 = m['slot-10'];
const c15 = m['slot-15'];
const c20 = m['slot-20'];

if (!c10 || !c15 || !c20) {
  return {
    isCorrect: false,
    title: 'Acompanhe a linha do tempo',
    message: 'Verifique o valor acumulado imediatamente antes de cada operação para garantir a correspondência completa de todos os momentos.'
  };
}

if (c10 === 'card-inicio' && c15 === 'card-linha1' && c20 === 'card-final') {
  return {
    isCorrect: true,
    title: 'Avaliação lógica correta',
    message: 'Ao chegar na bifurcação, o Saldo já valia 15. Como 15 é maior que 12, apenas o ramo verdadeiro foi acionado, somando mais 5 e resultando em 20.'
  };
}

if (c10 === 'card-linha1') {
  return {
    isCorrect: false,
    title: 'Efeito da instrução',
    message: 'A instrução "Saldo = Saldo + 5" modifica ativamente o valor prévio da variável.'
  };
}

if (c20 !== 'card-final') {
  return {
    isCorrect: false,
    title: 'Teste o critério atual',
    message: 'Qual era o valor de Saldo imediatamente antes de entrar no "Se"? O teste 15 > 12 resultou em verdadeiro ou falso?'
  };
}

return {
  isCorrect: false,
  title: 'Acompanhe a linha do tempo',
  message: 'Verifique o valor acumulado imediatamente antes de cada operação para garantir a correspondência correta.'
};
}
    },
    {
      stepId: "step-4-o-instante-da-parada",
      stepType: "fill_in_the_blank",
      title: "O instante da parada",
      hook: "Em uma repetição, o valor que encerra o ciclo nem sempre é o limite estrito do teste, mas o valor real que tornou o teste falso.",
      instruction: "Rastreie o laço no papel: 'Pontos começa em 1. Enquanto Pontos < 6, repita: Pontos = Pontos + 2'. Digite o valor final de Pontos ao terminar.",
      initialState: {"input_value": ""},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 230');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.marginBottom = '14px';

svg.innerHTML = `
  <defs>
    <marker id="arrow-s4" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>

  <!-- Bloco de entrada -->
  <rect x="25" y="20" width="130" height="42" rx="8" fill="#0f172a" />
  <text x="90" y="41" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">Pontos = 1</text>
  <line x1="90" y1="62" x2="90" y2="95" stroke="#2563eb" stroke-width="3" marker-end="url(#arrow-s4)" />

  <!-- Ciclo de repetição -->
  <circle cx="90" cy="145" r="42" fill="#eff6ff" stroke="#2563eb" stroke-width="3" />
  <text x="90" y="135" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#1d4ed8" text-anchor="middle" dominant-baseline="central">&lt; 6 ?</text>
  <text x="90" y="158" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">+ 2</text>

  <!-- Seta de retorno do laço -->
  <path d="M 48 145 C 12 145 12 100 55 112" fill="none" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrow-s4)" />

  <!-- Seta de saída com barreira -->
  <line x1="132" y1="145" x2="212" y2="145" stroke="#2563eb" stroke-width="3" marker-end="url(#arrow-s4)" />
  <line x1="172" y1="125" x2="172" y2="165" stroke="#ef4444" stroke-width="3" stroke-dasharray="4,4" />

  <!-- Folha de anotações do valor final -->
  <rect x="222" y="65" width="135" height="135" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <text x="290" y="95" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#475569" text-anchor="middle" dominant-baseline="central">Saída</text>
  <rect x="255" y="115" width="70" height="55" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2" />
  <text x="290" y="143" font-family="system-ui, -apple-system, sans-serif" font-size="30" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">?</text>
`;
containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.style.marginBottom = '16px';
quoteEl.innerHTML = '<strong>Algoritmo:</strong><br>Pontos começa em 1.<br>Enquanto <strong>Pontos &lt; 6</strong>, repita:<br>&nbsp;&nbsp;Pontos = Pontos + 2';
containerEl.appendChild(quoteEl);

const inputWrap = document.createElement('div');
inputWrap.style.display = 'flex';
inputWrap.style.flexDirection = 'column';
inputWrap.style.alignItems = 'center';
inputWrap.style.gap = '8px';

const input = document.createElement('input');
input.type = 'number';
input.inputMode = 'numeric';
input.placeholder = 'Valor final de Pontos';
input.value = state.input_value || '';
input.style.width = '100%';
input.style.maxWidth = '260px';
input.style.minHeight = '52px';
input.style.padding = '10px 16px';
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

inputWrap.appendChild(input);
containerEl.appendChild(inputWrap);
},
      validate: function(state) {
const raw = (state && state.input_value !== undefined && state.input_value !== null) ? String(state.input_value) : '';
const val = raw.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

if (!val) {
  return {
    isCorrect: false,
    title: 'Rastreie cada ciclo',
    message: 'Anote os valores de Pontos em cada volta: 1, 3, 5... e avalie em qual número exato a condição "menor que 6" é rompida.'
  };
}

if (val === '7' || val === 'sete') {
  return {
    isCorrect: true,
    title: 'Percepção refinada',
    message: 'No último ciclo válido, Pontos era 5 (5 < 6 é verdadeiro), recebendo mais 2 e passando a valer 7. Foi o valor 7 que fez o teste falhar e encerrou o ciclo.'
  };
}

if (val === '5' || val === 'cinco') {
  return {
    isCorrect: false,
    title: 'Verifique a última repetição',
    message: 'Quando Pontos chegou a 5, o teste "5 < 6" era verdadeiro. O bloco interno foi executado mais uma vez antes de parar?'
  };
}

if (val === '6' || val === 'seis') {
  return {
    isCorrect: false,
    title: 'Observe o incremento',
    message: 'A variável avança somando de 2 em 2 unidades a partir de 1. Ela passa em algum momento pelo valor 6?'
  };
}

return {
  isCorrect: false,
  title: 'Rastreie cada ciclo',
  message: 'Anote os valores de Pontos em cada volta: 1, 3, 5... e avalie em qual número exato a condição "menor que 6" é rompida.'
};
}
    },
    {
      stepId: "step-5-caca-ao-erro-sutil",
      stepType: "multiple_choice",
      title: "O deslize do contador",
      hook: "Muitos erros lógicos não travam o sistema: eles apenas entregam um resultado silenciosamente divergente do planejado.",
      instruction: "Um programador queria soar um alarme exatamente 4 vezes. Analise o código e selecione quantos toques soarão na realidade.",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 230');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.marginBottom = '14px';

svg.innerHTML = `
  <!-- Sino de Alarme Minimalista -->
  <g transform="translate(55, 22)">
    <!-- Ondas sonoras -->
    <path d="M -12 30 A 24 24 0 0 0 -12 62" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round" />
    <path d="M 92 30 A 24 24 0 0 1 92 62" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round" />
    <!-- Topo e corpo do sino -->
    <circle cx="40" cy="10" r="6" fill="#334155" />
    <path d="M 40 16 C 18 16 12 34 12 58 L 4 68 L 76 68 L 68 58 C 68 34 62 16 40 16 Z" fill="#334155" />
    <circle cx="40" cy="74" r="8" fill="#f59e0b" />
  </g>

  <!-- Destaque da Condição -->
  <g transform="translate(175, 32)">
    <rect x="0" y="0" width="180" height="64" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
    <text x="90" y="32" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">&lt;= 4</text>
  </g>

  <!-- Linha do Tempo dos Estados de Toques -->
  <line x1="40" y1="168" x2="340" y2="168" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="5,5" />

  <g transform="translate(50, 168)">
    <circle cx="0" cy="0" r="20" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
    <text x="0" y="0" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">0</text>
  </g>
  <g transform="translate(120, 168)">
    <circle cx="0" cy="0" r="20" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
    <text x="0" y="0" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">1</text>
  </g>
  <g transform="translate(190, 168)">
    <circle cx="0" cy="0" r="20" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
    <text x="0" y="0" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">2</text>
  </g>
  <g transform="translate(260, 168)">
    <circle cx="0" cy="0" r="20" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
    <text x="0" y="0" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">3</text>
  </g>
  <g transform="translate(330, 168)">
    <circle cx="0" cy="0" r="20" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
    <text x="0" y="0" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">4</text>
  </g>
`;
containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.style.marginBottom = '16px';
quoteEl.innerHTML = '<strong>Código analisado:</strong><br>Toques = 0<br>Enquanto <strong>Toques &lt;= 4</strong> faça:<br>&nbsp;&nbsp;soar alarme<br>&nbsp;&nbsp;Toques = Toques + 1';
containerEl.appendChild(quoteEl);

const options = [
  { id: 'opt-4-toques', text: '4 toques' },
  { id: 'opt-5-toques', text: '5 toques' },
  { id: 'opt-3-toques', text: '3 toques' }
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
if (!state || !state.selectedOption) {
  return {
    isCorrect: false,
    title: 'Faça a contagem nos dedos',
    message: 'Liste cada valor assumido por Toques em que o alarme foi acionado e conte o total de elementos da lista.'
  };
}

if (state.selectedOption === 'opt-5-toques') {
  return {
    isCorrect: true,
    title: 'Deslize clássico identificado',
    message: 'Como o contador começou em 0 e foi até 4 inclusive, o alarme tocou nos estados 0, 1, 2, 3 e 4, totalizando 5 execuções. O teste no papel revelou o erro de um por um.'
  };
}

if (state.selectedOption === 'opt-4-toques') {
  return {
    isCorrect: false,
    title: 'Conte a largada',
    message: 'Se o contador iniciou em zero, quantas rodadas acontecem entre zero e quatro quando utilizamos "menor ou igual"?'
  };
}

if (state.selectedOption === 'opt-3-toques') {
  return {
    isCorrect: false,
    title: 'Observe o sinal',
    message: 'O teste utiliza "menor ou igual", o que significa que o valor quatro também entra na contagem ativa.'
  };
}

return {
  isCorrect: false,
  title: 'Faça a contagem nos dedos',
  message: 'Liste cada valor assumido por Toques em que o alarme foi acionado e conte o total de elementos da lista.'
};
}
    },
    {
      stepId: "step-6-o-metodo-do-teste-manual",
      stepType: "drag_order",
      title: "O método de rastreamento",
      hook: "Testar com rigor exige disciplina mental: seguir uma rotina sistemática impede que intuições precipitadas enganem a análise.",
      instruction: "Ordene as ações de um teste de mesa metódico, da preparação inicial ao encerramento da verificação.",
      initialState: {"order": ["item-registrar", "item-iniciar", "item-verificar", "item-executar"]},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 110');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.marginBottom = '16px';

svg.innerHTML = `
  <defs>
    <marker id="arrow-s6" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>
  <!-- 1: Prancheta -->
  <g transform="translate(15, 20)">
    <rect x="0" y="0" width="64" height="68" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
    <rect x="20" y="12" width="24" height="32" rx="3" fill="none" stroke="#334155" stroke-width="2.5" />
    <rect x="26" y="8" width="12" height="6" rx="2" fill="#2563eb" />
    <text x="32" y="56" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">1</text>
  </g>
  <line x1="84" y1="54" x2="106" y2="54" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrow-s6)" />

  <!-- 2: Seta de Avanço -->
  <g transform="translate(115, 20)">
    <rect x="0" y="0" width="64" height="68" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
    <polygon points="24,16 44,28 24,40" fill="#334155" />
    <text x="32" y="56" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">2</text>
  </g>
  <line x1="184" y1="54" x2="206" y2="54" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrow-s6)" />

  <!-- 3: Caneta / Registro -->
  <g transform="translate(215, 20)">
    <rect x="0" y="0" width="64" height="68" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
    <line x1="22" y1="36" x2="40" y2="18" stroke="#334155" stroke-width="4" stroke-linecap="round" />
    <line x1="20" y1="42" x2="44" y2="42" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round" />
    <text x="32" y="56" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">3</text>
  </g>
  <line x1="284" y1="54" x2="306" y2="54" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrow-s6)" />

  <!-- 4: Verificação -->
  <g transform="translate(315, 20)">
    <rect x="0" y="0" width="50" height="68" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
    <circle cx="25" cy="28" r="12" fill="none" stroke="#334155" stroke-width="2.5" />
    <circle cx="25" cy="28" r="4" fill="#2563eb" />
    <text x="25" y="56" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">4</text>
  </g>
`;
containerEl.appendChild(svg);

const itemsMeta = {
  'item-iniciar': 'Anotar os valores iniciais das variáveis na tabela',
  'item-executar': 'Processar mentalmente a instrução da linha atual',
  'item-registrar': 'Atualizar o novo valor gerado na coluna correspondente',
  'item-verificar': 'Conferir se a condição de parada do roteiro foi atingida'
};

if (!state.order || !Array.isArray(state.order) || state.order.length !== 4) {
  state.order = ['item-registrar', 'item-iniciar', 'item-verificar', 'item-executar'];
}

const listEl = document.createElement('div');
listEl.className = 'order-list';

function moveItem(fromIdx, toIdx) {
  if (toIdx < 0 || toIdx >= state.order.length || fromIdx === toIdx) return;
  const arr = state.order.slice();
  const [removed] = arr.splice(fromIdx, 1);
  arr.splice(toIdx, 0, removed);
  state.order = arr;
  helpers.playSound('tick');
  onInteract(Object.assign({}, state, { order: arr }));
  renderList();
}

function renderList() {
  listEl.innerHTML = '';
  state.order.forEach((itemId, idx) => {
    const row = document.createElement('div');
    row.className = 'order-item';
    row.style.touchAction = 'none';
    row.style.userSelect = 'none';
    row.style.cursor = 'grab';

    const left = document.createElement('div');
    left.className = 'order-item-left';

    const badge = document.createElement('span');
    badge.className = 'order-badge-idx';
    badge.textContent = String(idx + 1);

    const text = document.createElement('span');
    text.className = 'order-item-text';
    text.textContent = itemsMeta[itemId] || itemId;

    left.appendChild(badge);
    left.appendChild(text);

    const controls = document.createElement('div');
    controls.className = 'order-controls';

    const btnUp = document.createElement('button');
    btnUp.type = 'button';
    btnUp.className = 'btn-order-move';
    btnUp.textContent = '▲';
    btnUp.title = 'Mover para cima';
    btnUp.disabled = (idx === 0);
    btnUp.addEventListener('click', (e) => {
      e.stopPropagation();
      moveItem(idx, idx - 1);
    });

    const btnDown = document.createElement('button');
    btnDown.type = 'button';
    btnDown.className = 'btn-order-move';
    btnDown.textContent = '▼';
    btnDown.title = 'Mover para baixo';
    btnDown.disabled = (idx === state.order.length - 1);
    btnDown.addEventListener('click', (e) => {
      e.stopPropagation();
      moveItem(idx, idx + 1);
    });

    controls.appendChild(btnUp);
    controls.appendChild(btnDown);

    row.appendChild(left);
    row.appendChild(controls);

    // Pointer drag vertical fluido e dinâmico
    let startY = 0;
    let dragging = false;
    row.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.btn-order-move')) return;
      startY = e.clientY;
      dragging = false;
      row.setPointerCapture(e.pointerId);
    });
    row.addEventListener('pointermove', (e) => {
      if (!row.hasPointerCapture(e.pointerId)) return;
      const dy = e.clientY - startY;
      if (!dragging && Math.abs(dy) > 8) {
        dragging = true;
        helpers.playSound('grab');
        row.classList.add('dragging');
        row.style.zIndex = '30';
        row.style.position = 'relative';
        row.style.cursor = 'grabbing';
      }
      if (dragging) {
        row.style.transform = `translate3d(0, ${dy}px, 0)`;
      }
    });
    row.addEventListener('pointerup', (e) => {
      if (!row.hasPointerCapture(e.pointerId)) return;
      row.releasePointerCapture(e.pointerId);
      if (dragging) {
        const dy = e.clientY - startY;
        row.classList.remove('dragging');
        row.style.transform = '';
        row.style.zIndex = '';
        row.style.position = '';
        row.style.cursor = 'grab';

        const slotShift = Math.round(dy / 56);
        const newIdx = Math.max(0, Math.min(state.order.length - 1, idx + slotShift));
        if (newIdx !== idx) {
          moveItem(idx, newIdx);
        } else {
          helpers.playSound('release');
        }
      }
    });

    listEl.appendChild(row);
  });
}

renderList();
containerEl.appendChild(listEl);
},
      validate: function(state) {
const order = (state && Array.isArray(state.order)) ? state.order : [];
const targetPost = ['item-iniciar', 'item-executar', 'item-registrar', 'item-verificar'];
const targetPre = ['item-iniciar', 'item-verificar', 'item-executar', 'item-registrar'];

const isExactPost = order.length === 4 && order.every((v, i) => v === targetPost[i]);
const isExactPre = order.length === 4 && order.every((v, i) => v === targetPre[i]);

if (isExactPost) {
  return {
    isCorrect: true,
    title: 'Procedimento consolidado',
    message: 'Excelente! Primeiro estabelecemos os valores de largada, processamos a instrução vigente, registramos a mudança de estado na tabela e checamos o critério de parada ao final da iteração.'
  };
}

if (isExactPre) {
  return {
    isCorrect: true,
    title: 'Raciocínio de laço pré-testado perfeito',
    message: 'Perfeito! Em laços como "Enquanto" (estudados nas etapas anteriores), conferimos a condição de parada logo após o estado inicial, antes de executar as ordens e atualizar as variáveis.'
  };
}

if (order[0] !== 'item-iniciar') {
  return {
    isCorrect: false,
    title: 'Ponto de partida',
    message: 'Antes de qualquer cálculo ocorrer, qual é a primeira providência para saber o estado das variáveis?'
  };
}

const idxRegistrar = order.indexOf('item-registrar');
const idxExecutar = order.indexOf('item-executar');
if (idxRegistrar !== -1 && idxExecutar !== -1 && idxRegistrar < idxExecutar) {
  return {
    isCorrect: false,
    title: 'Causa antes do efeito',
    message: 'É possível registrar uma alteração na tabela antes de ter lido e processado a instrução que gera essa alteração?'
  };
}

return {
  isCorrect: false,
  title: 'Pense no ciclo de trabalho',
  message: 'Organize as etapas respeitando o fluxo natural de preparar a mesa, testar/executar a regra e anotar os resultados.'
};
}
    }
  ]
};
