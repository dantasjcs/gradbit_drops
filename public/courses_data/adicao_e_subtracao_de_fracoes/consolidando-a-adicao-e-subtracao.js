/**
 * Módulo de Lição Interativa: O Segredo do Denominador Comum
 * Curso: adicao-e-subtracao-de-fracoes
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "adicao-e-subtracao-de-fracoes",
  lessonId: "consolidando-a-adicao-e-subtracao",
  title: "O Segredo do Denominador Comum",
  description: "Descubra como somar e subtrair qualquer fração entendendo passo a passo o segredo do denominador comum.",
  steps: [
    {
      stepId: "step-1-o-ponto-de-partida",
      stepType: "multiple_choice",
      title: "O encontro de pedaços diferentes",
      pedagogicalIntent: "Ativar a intuição prévia de que pedaços de tamanhos diferentes só podem ser somados quando cortados em uma medida comum que sirva para ambos.",
      hook: "Imagine que você ganhou meia barra de chocolate é um amigo lhe deu mais um terço de outra barra idêntica.",
      instruction: "Se tentarmos simplesmente juntar 1 pedaço com outro 1 pedaço sem refatiar, qual é o problema imediato?",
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
svg.style.margin = '0 auto 16px auto';

svg.innerHTML = `
  <g transform="translate(30, 20)">
    <!-- Barra A: 1/2 -->
    <rect x="0" y="6" width="320" height="52" rx="10" fill="#0f172a" opacity="0.12" />
    <rect x="0" y="0" width="320" height="52" rx="10" fill="#f8fafc" stroke="#334155" stroke-width="2.5" />
    <path d="M 10 0 L 160 0 L 160 52 L 10 52 A 10 10 0 0 1 0 42 L 0 10 A 10 10 0 0 1 10 0 Z" fill="#2563eb" />
    <line x1="160" y1="0" x2="160" y2="52" stroke="#1e293b" stroke-width="2.5" />
    <text x="80" y="26" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" text-anchor="middle" dominant-baseline="central">1/2</text>
    <text x="240" y="26" fill="#94a3b8" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="central">1/2</text>
  </g>

  <!-- Sinal de mais central -->
  <circle cx="190" cy="105" r="16" fill="#eff6ff" stroke="#bfdbfe" stroke-width="2" />
  <text x="190" y="105" fill="#2563eb" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" text-anchor="middle" dominant-baseline="central">+</text>

  <g transform="translate(30, 138)">
    <!-- Barra B: 1/3 -->
    <rect x="0" y="6" width="320" height="52" rx="10" fill="#0f172a" opacity="0.12" />
    <rect x="0" y="0" width="320" height="52" rx="10" fill="#f8fafc" stroke="#334155" stroke-width="2.5" />
    <path d="M 10 0 L 106.6 0 L 106.6 52 L 10 52 A 10 10 0 0 1 0 42 L 0 10 A 10 10 0 0 1 10 0 Z" fill="#f59e0b" />
    <line x1="106.6" y1="0" x2="106.6" y2="52" stroke="#1e293b" stroke-width="2.5" />
    <line x1="213.3" y1="0" x2="213.3" y2="52" stroke="#1e293b" stroke-width="2.5" />
    <text x="53.3" y="26" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" text-anchor="middle" dominant-baseline="central">1/3</text>
    <text x="160" y="26" fill="#94a3b8" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="central">1/3</text>
    <text x="266.6" y="26" fill="#94a3b8" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="central">1/3</text>
  </g>
`;
containerEl.appendChild(svg);

const options = [
  {
    id: 'opt-1',
    text: 'O total seria 2 pedaços, mas esses pedaços têm tamanhos desiguais e não formam uma fração clara da barra inteira.'
  },
  {
    id: 'opt-2',
    text: 'Basta somar os números de baixo e dizer que temos dois quintos da barra.'
  },
  {
    id: 'opt-3',
    text: 'Não há problema algum, pois qualquer pedaço de chocolate tem sempre a mesma massa.'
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
    title: 'Percepção certeira',
    message: 'Contar pedaços só faz sentido quando todos os pedaços são do mesmo tamanho. Para dizer que fração temos no total, precisamos que ambas as barras compartilhem a mesma divisão de base.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Observe o tamanho real',
    message: 'Meia barra já é metade de tudo. Se juntarmos mais um terço, o resultado deve ser maior que a metade. Dois quintos é menor do que metade. Como juntar algo resultaria em menos do que já tínhamos?'
  };
}
return {
  isCorrect: false,
  title: 'Pense no formato das fatias',
  message: 'Lembre-se de que o número de baixo dá o nome e o tamanho da fatia. Podemos somar fatias que não têm o mesmo tamanho sem antes padronizá-las?'
};
}
    },
    {
      stepId: "step-2-procurando-o-corte-comum",
      stepType: "drag_order",
      title: "A sequência do refatiamento",
      pedagogicalIntent: "Deduzir ativamente que o novo número de divisões precisa ser um múltiplo comum tanto de 2 quanto de 3 para que nenhuma fatia seja quebrada de forma irregular.",
      hook: "Para transformar fatias de tamanho 2 e de tamanho 3 em pedacinhos perfeitamente iguais, precisamos seguir uma ordem lógica.",
      instruction: "Ordene as ações mentais do início ao fim para descobrir o tamanho de corte perfeito.",
      fillBlankTarget: "",
      initialState: {"order": ["step-ord-3", "step-ord-1", "step-ord-4", "step-ord-2"]},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 110');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 14px auto';

svg.innerHTML = `
  <defs>
    <marker id="arrow-step2" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>
  <!-- Bloco 1: Cortes diferentes -->
  <g transform="translate(18, 20)">
    <rect x="0" y="0" width="92" height="68" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
    <rect x="12" y="14" width="68" height="16" rx="4" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5" />
    <line x1="46" y1="14" x2="46" y2="30" stroke="#2563eb" stroke-width="1.5" />
    <rect x="12" y="38" width="68" height="16" rx="4" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5" />
    <line x1="34.6" y1="38" x2="34.6" y2="54" stroke="#f59e0b" stroke-width="1.5" />
    <line x1="57.3" y1="38" x2="57.3" y2="54" stroke="#f59e0b" stroke-width="1.5" />
  </g>

  <line x1="116" y1="54" x2="136" y2="54" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrow-step2)" />

  <!-- Bloco 2: Grade comum -->
  <g transform="translate(144, 20)">
    <rect x="0" y="0" width="92" height="68" rx="10" fill="#f8fafc" stroke="#2563eb" stroke-width="2" />
    <rect x="10" y="22" width="72" height="24" rx="4" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5" />
    <line x1="22" y1="22" x2="22" y2="46" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="3,2" />
    <line x1="34" y1="22" x2="34" y2="46" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="3,2" />
    <line x1="46" y1="22" x2="46" y2="46" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="3,2" />
    <line x1="58" y1="22" x2="58" y2="46" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="3,2" />
    <line x1="70" y1="22" x2="70" y2="46" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="3,2" />
  </g>

  <line x1="242" y1="54" x2="262" y2="54" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrow-step2)" />

  <!-- Bloco 3: Contagem unificada -->
  <g transform="translate(270, 20)">
    <rect x="0" y="0" width="92" height="68" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
    <rect x="10" y="22" width="60" height="24" rx="4" fill="#2563eb" />
    <rect x="10" y="22" width="72" height="24" rx="4" fill="none" stroke="#1e293b" stroke-width="1.5" />
    <line x1="22" y1="22" x2="22" y2="46" stroke="#ffffff" stroke-width="1.2" />
    <line x1="34" y1="22" x2="34" y2="46" stroke="#ffffff" stroke-width="1.2" />
    <line x1="46" y1="22" x2="46" y2="46" stroke="#ffffff" stroke-width="1.2" />
    <line x1="58" y1="22" x2="58" y2="46" stroke="#ffffff" stroke-width="1.2" />
    <line x1="70" y1="22" x2="70" y2="46" stroke="#1e293b" stroke-width="1.2" />
  </g>
`;
containerEl.appendChild(svg);

const itemsMap = {
  'step-ord-1': 'Identificar os tamanhos originais dos pedaços (fatias de 2 e fatias de 3).',
  'step-ord-2': 'Listar números de divisões que servem simultaneamente para ambos (como 6 ou 12).',
  'step-ord-3': 'Cortar cada barra nesse novo total compartilhado de pedacinhos idênticos.',
  'step-ord-4': 'Juntar as novas fatias iguais contando apenas quantas temos no total.'
};

if (!Array.isArray(state.order) || state.order.length !== 4) {
  state.order = ['step-ord-3', 'step-ord-1', 'step-ord-4', 'step-ord-2'];
}

const listEl = document.createElement('div');
listEl.className = 'order-list';
containerEl.appendChild(listEl);

function renderList() {
  listEl.innerHTML = '';
  state.order.forEach((itemId, idx) => {
    const row = document.createElement('div');
    row.className = 'order-item';
    row.setAttribute('data-id', itemId);

    const left = document.createElement('div');
    left.className = 'order-item-left';

    const badge = document.createElement('span');
    badge.className = 'order-badge-idx';
    badge.textContent = String(idx + 1);

    const textSpan = document.createElement('span');
    textSpan.className = 'order-item-text';
    textSpan.textContent = itemsMap[itemId] || '';

    left.appendChild(badge);
    left.appendChild(textSpan);

    const controls = document.createElement('div');
    controls.className = 'order-controls';

    const btnUp = document.createElement('button');
    btnUp.type = 'button';
    btnUp.className = 'btn-order-move';
    btnUp.setAttribute('aria-label', 'Mover para cima');
    btnUp.textContent = '▲';
    btnUp.disabled = idx === 0;
    btnUp.addEventListener('click', (e) => {
      e.stopPropagation();
      if (idx > 0) {
        const temp = state.order[idx - 1];
        state.order[idx - 1] = state.order[idx];
        state.order[idx] = temp;
        helpers.playSound('tick');
        onInteract(Object.assign({}, state, { order: state.order.slice() }));
        renderList();
      }
    });

    const btnDown = document.createElement('button');
    btnDown.type = 'button';
    btnDown.className = 'btn-order-move';
    btnDown.setAttribute('aria-label', 'Mover para baixo');
    btnDown.textContent = '▼';
    btnDown.disabled = idx === state.order.length - 1;
    btnDown.addEventListener('click', (e) => {
      e.stopPropagation();
      if (idx < state.order.length - 1) {
        const temp = state.order[idx + 1];
        state.order[idx + 1] = state.order[idx];
        state.order[idx] = temp;
        helpers.playSound('tick');
        onInteract(Object.assign({}, state, { order: state.order.slice() }));
        renderList();
      }
    });

    controls.appendChild(btnUp);
    controls.appendChild(btnDown);
    row.appendChild(left);
    row.appendChild(controls);

    let startY = 0;
    let dragging = false;
    row.style.touchAction = 'none';
    row.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      dragging = true;
      startY = e.clientY;
      row.setPointerCapture(e.pointerId);
    });
    row.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dy = e.clientY - startY;
      if (dy < -42 && idx > 0) {
        dragging = false;
        const temp = state.order[idx - 1];
        state.order[idx - 1] = state.order[idx];
        state.order[idx] = temp;
        helpers.playSound('tick');
        onInteract(Object.assign({}, state, { order: state.order.slice() }));
        renderList();
      } else if (dy > 42 && idx < state.order.length - 1) {
        dragging = false;
        const temp = state.order[idx + 1];
        state.order[idx + 1] = state.order[idx];
        state.order[idx] = temp;
        helpers.playSound('tick');
        onInteract(Object.assign({}, state, { order: state.order.slice() }));
        renderList();
      }
    });
    row.addEventListener('pointerup', () => {
      dragging = false;
    });

    listEl.appendChild(row);
  });
}

renderList();
},
      validate: function(state) {
const current = (state && Array.isArray(state.order)) ? state.order : [];
const expected = ['step-ord-1', 'step-ord-2', 'step-ord-3', 'step-ord-4'];
const isCorrect = current.length === expected.length && expected.every((val, i) => current[i] === val);

if (isCorrect) {
  return {
    isCorrect: true,
    title: 'Raciocínio impecável',
    message: 'Primeiro reconhecemos as medidas diferentes, encontramos uma partição que caiba em ambas sem sobras, cortamos as barras nessa mesma medida e só então contamos os pedaços iguais.'
  };
}

const idxCut = current.indexOf('step-ord-3');
const idxCount = current.indexOf('step-ord-4');
if (idxCount < idxCut) {
  return {
    isCorrect: false,
    title: 'Atenção à ordem prática',
    message: 'Será que conseguimos contar pedaços padronizados antes mesmo de realizar o corte comum nas barras?'
  };
}

return {
  isCorrect: false,
  title: 'Siga o fluxo natural',
  message: 'Pense nas ações de um cozinheiro na bancada: o que você precisa verificar e preparar antes de poder misturar e contar as porções?'
};
}
    },
    {
      stepId: "step-3-multiplicando-sem-mudar-o-valor",
      stepType: "fill_in_the_blank",
      title: "Mantendo a mesma porção",
      pedagogicalIntent: "Compreender que ao multiplicar o número de baixo por um fator, o número de cima deve ser multiplicado pelo mesmo valor para manter a quantidade de chocolate intacta.",
      hook: "Decidimos fatiar a barra inteira em 6 pedacinhos iguais. A sua metade original agora foi dividida em pedaços menores.",
      instruction: "Se o número de divisões dobrou e triplicou até virar 6, quantas dessas 6 partes equivalem exatamente à sua 1 metade original?",
      fillBlankTarget: "3",
      initialState: {"input_value": "", "error_count": 0},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 210');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 16px auto';

svg.innerHTML = `
  <g transform="translate(40, 20)">
    <!-- Barra Superior: 1/2 -->
    <text x="150" y="-6" fill="#334155" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" text-anchor="middle">Barra dividida em 2 partes</text>
    <rect x="0" y="6" width="300" height="48" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="2.5" />
    <path d="M 8 6 L 150 6 L 150 54 L 8 54 A 8 8 0 0 1 0 46 L 0 14 A 8 8 0 0 1 8 6 Z" fill="#2563eb" />
    <line x1="150" y1="6" x2="150" y2="54" stroke="#1e293b" stroke-width="2.5" />
    <text x="75" y="30" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" text-anchor="middle" dominant-baseline="central">1/2</text>

    <!-- Linhas de alinhamento tracejadas -->
    <line x1="0" y1="56" x2="0" y2="114" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4,4" />
    <line x1="150" y1="56" x2="150" y2="114" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,4" />
    <line x1="300" y1="56" x2="300" y2="114" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4,4" />

    <!-- Barra Inferior: 6 partes -->
    <text x="150" y="104" fill="#334155" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" text-anchor="middle">Mesma barra subdividida em 6 partes</text>
    <rect x="0" y="114" width="300" height="48" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="2.5" />
    <path d="M 8 114 L 150 114 L 150 162 L 8 162 A 8 8 0 0 1 0 154 L 0 122 A 8 8 0 0 1 8 114 Z" fill="#93c5fd" />
    <line x1="50" y1="114" x2="50" y2="162" stroke="#1e293b" stroke-width="2" />
    <line x1="100" y1="114" x2="100" y2="162" stroke="#1e293b" stroke-width="2" />
    <line x1="150" y1="114" x2="150" y2="162" stroke="#1e293b" stroke-width="2.5" />
    <line x1="200" y1="114" x2="200" y2="162" stroke="#94a3b8" stroke-width="2" />
    <line x1="250" y1="114" x2="250" y2="162" stroke="#94a3b8" stroke-width="2" />
    <text x="75" y="138" fill="#1e3a8a" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" text-anchor="middle" dominant-baseline="central">? / 6</text>
  </g>
`;
containerEl.appendChild(svg);

const formWrap = document.createElement('div');
formWrap.className = 'statement-quote';
formWrap.style.display = 'flex';
formWrap.style.alignItems = 'center';
formWrap.style.justifyContent = 'center';
formWrap.style.gap = '12px';
formWrap.style.flexWrap = 'wrap';

const labelLeft = document.createElement('span');
labelLeft.style.fontSize = '22px';
labelLeft.style.fontWeight = '700';
labelLeft.style.color = '#0f172a';
labelLeft.textContent = '1/2 = ';

const input = document.createElement('input');
input.type = 'text';
input.setAttribute('inputmode', 'numeric');
input.placeholder = '?';
input.value = state.input_value || '';
input.style.width = '84px';
input.style.height = '50px';
input.style.fontSize = '22px';
input.style.fontWeight = '700';
input.style.textAlign = 'center';
input.style.border = '2px solid #2563eb';
input.style.borderRadius = '10px';
input.style.backgroundColor = '#ffffff';
input.style.color = '#0f172a';

input.addEventListener('input', (e) => {
  state.input_value = e.target.value;
  onInteract(Object.assign({}, state, { input_value: e.target.value }));
});

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    document.getElementById('btnCheckAnswer')?.click();
  }
});

const labelRight = document.createElement('span');
labelRight.style.fontSize = '22px';
labelRight.style.fontWeight = '700';
labelRight.style.color = '#0f172a';
labelRight.textContent = ' / 6';

formWrap.appendChild(labelLeft);
formWrap.appendChild(input);
formWrap.appendChild(labelRight);
containerEl.appendChild(formWrap);
},
      validate: function(state) {
const rawVal = (state.input_value || state.input || '').trim().toLowerCase();
const normalizedVal = rawVal.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

if (!normalizedVal) {
  return {
    isCorrect: false,
    title: 'Digite um valor',
    message: 'Preencha o espaço em branco com a quantidade de pedaços equivalentes.'
  };
}

if (normalizedVal === '3' || normalizedVal === 'tres') {
  return {
    isCorrect: true,
    title: 'Exatamente isso',
    message: 'Como cada metade foi cortada em 3 pedacinhos menores, ficamos com 3 pedaços de um total de 6. A quantidade total de chocolate continua rigorosamente a mesma: 1 metade é exatamente igual a 3 sextos.'
  };
}

state.error_count = (state.error_count || 0) + 1;

if (state.error_count >= 3) {
  return {
    isCorrect: false,
    advance: true,
    title: 'Resposta Correta',
    message: 'A resposta correta é: 3. Como a barra inteira foi dividida em 6 partes iguais, metade da barra corresponde exatamente a 3 dessas 6 partes (3/6).'
  };
}

if (normalizedVal === '1' || normalizedVal === '2') {
  return {
    isCorrect: false,
    title: 'Verifique o alinhamento visual',
    message: 'Se a barra inteira tem 6 pedaços iguais, quantos desses pedaços preenchem exatamente a primeira metade dela?'
  };
}

if (normalizedVal === '6') {
  return {
    isCorrect: false,
    title: 'Isso seria a barra inteira',
    message: 'Se você escolher 6 pedacinhos de 6, você terá a barra completa. Nós queremos apenas cobrir a metade que você já possuía.'
  };
}

return {
  isCorrect: false,
  title: 'Pense na equivalência',
  message: 'Se 1 barra inteira vale 6 pedacinhos, quantos pedacinhos correspondem a exatamente metade dessa barra?'
};
}
    },
    {
      stepId: "step-4-a-regra-de-ouro-em-sintese",
      stepType: "conceptual_screen",
      title: "A regra de ouro das frações",
      pedagogicalIntent: "Formalizar conceitualmente o princípio universal: para somar ou subtrair frações, converte-se cada uma para o mesmo denominador e opera-se apenas com a quantidade de pedaços (numeradores).",
      hook: "Quando os pedaços têm o mesmo tamanho, somar e subtrair torna-se tão simples quanto contar laranjas em uma cesta.",
      instruction: "Observe o esquema de conversão antes de colocar a regra em prática em novos desafios.",
      fillBlankTarget: "",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 250');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 16px auto';

svg.innerHTML = `
  <defs>
    <marker id="arrow-step4" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>

  <!-- Painel 1: Frações originais -->
  <g transform="translate(10, 20)">
    <rect x="0" y="6" width="104" height="200" rx="14" fill="#0f172a" opacity="0.08" />
    <rect x="0" y="0" width="104" height="200" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2" />
    <text x="52" y="38" fill="#2563eb" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700" text-anchor="middle" dominant-baseline="central">1/2</text>
    <rect x="16" y="58" width="72" height="20" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.5" />
    <rect x="16" y="58" width="36" height="20" rx="4" fill="#2563eb" />
    <text x="52" y="100" fill="#64748b" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" text-anchor="middle" dominant-baseline="central">+</text>
    <text x="52" y="132" fill="#d97706" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700" text-anchor="middle" dominant-baseline="central">1/3</text>
    <rect x="16" y="154" width="72" height="20" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.5" />
    <rect x="16" y="154" width="24" height="20" rx="4" fill="#f59e0b" />
  </g>

  <line x1="118" y1="120" x2="134" y2="120" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrow-step4)" />

  <!-- Painel 2: Base comum -->
  <g transform="translate(138, 20)">
    <rect x="0" y="6" width="104" height="200" rx="14" fill="#0f172a" opacity="0.08" />
    <rect x="0" y="0" width="104" height="200" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="2" />
    <text x="52" y="38" fill="#2563eb" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700" text-anchor="middle" dominant-baseline="central">3/6</text>
    <rect x="16" y="58" width="72" height="20" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.5" />
    <rect x="16" y="58" width="36" height="20" rx="4" fill="#2563eb" />
    <line x1="28" y1="58" x2="28" y2="78" stroke="#ffffff" stroke-width="1.2" />
    <line x1="40" y1="58" x2="40" y2="78" stroke="#ffffff" stroke-width="1.2" />
    <text x="52" y="100" fill="#2563eb" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" text-anchor="middle" dominant-baseline="central">+</text>
    <text x="52" y="132" fill="#d97706" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700" text-anchor="middle" dominant-baseline="central">2/6</text>
    <rect x="16" y="154" width="72" height="20" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.5" />
    <rect x="16" y="154" width="24" height="20" rx="4" fill="#f59e0b" />
    <line x1="28" y1="154" x2="28" y2="174" stroke="#ffffff" stroke-width="1.2" />
  </g>

  <line x1="246" y1="120" x2="262" y2="120" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrow-step4)" />

  <!-- Painel 3: Soma final -->
  <g transform="translate(266, 20)">
    <rect x="0" y="6" width="104" height="200" rx="14" fill="#0f172a" opacity="0.12" />
    <rect x="0" y="0" width="104" height="200" rx="14" fill="#1e293b" stroke="#0f172a" stroke-width="2" />
    <text x="52" y="68" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="30" font-weight="700" text-anchor="middle" dominant-baseline="central">5/6</text>
    <rect x="16" y="114" width="72" height="28" rx="5" fill="#334155" stroke="#94a3b8" stroke-width="1.5" />
    <rect x="16" y="114" width="36" height="28" fill="#2563eb" />
    <rect x="52" y="114" width="24" height="28" fill="#f59e0b" />
    <line x1="28" y1="114" x2="28" y2="142" stroke="#1e293b" stroke-width="1.5" />
    <line x1="40" y1="114" x2="40" y2="142" stroke="#1e293b" stroke-width="1.5" />
    <line x1="52" y1="114" x2="52" y2="142" stroke="#1e293b" stroke-width="1.5" />
    <line x1="64" y1="114" x2="64" y2="142" stroke="#1e293b" stroke-width="1.5" />
    <line x1="76" y1="114" x2="76" y2="142" stroke="#1e293b" stroke-width="1.5" />
  </g>
`;
containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.textContent = 'O denominador (número de baixo) dá o nome e o tamanho da fatia. Depois de igualar o tamanho das fatias, somamos ou subtraímos apenas a quantidade de pedaços (numeradores).';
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
      stepId: "step-5-desafio-da-subtracao",
      stepType: "multiple_choice",
      title: "Retirando pedaços desiguais",
      pedagogicalIntent: "Transferir com segurança a intuição do denominador comum para a operação de subtração, desconstruindo o erro de subtrair denominadores.",
      hook: "Você tem 3 quartos de uma torta e precisa dar 1 metade da torta para o seu colega.",
      instruction: "Para calcular quanta torta sobra para você, qual é o procedimento correto usando o denominador comum?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 210');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 16px auto';

svg.innerHTML = `
  <!-- Torta esquerda: 3/4 -->
  <g transform="translate(105, 95)">
    <circle cx="0" cy="4" r="66" fill="#0f172a" opacity="0.12" />
    <circle cx="0" cy="0" r="66" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5,4" />
    <!-- 3 setores de 90 graus preenchidos -->
    <path d="M 0 0 L 0 -66 A 66 66 0 0 1 66 0 Z" fill="#f59e0b" stroke="#1e293b" stroke-width="2" />
    <path d="M 0 0 L 66 0 A 66 66 0 0 1 0 66 Z" fill="#f59e0b" stroke="#1e293b" stroke-width="2" />
    <path d="M 0 0 L 0 66 A 66 66 0 0 1 -66 0 Z" fill="#f59e0b" stroke="#1e293b" stroke-width="2" />
    <text x="0" y="88" fill="#1e293b" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" text-anchor="middle" dominant-baseline="central">3/4</text>
  </g>

  <!-- Sinal de subtração central -->
  <circle cx="195" cy="95" r="16" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2" />
  <text x="195" y="95" fill="#1e293b" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700" text-anchor="middle" dominant-baseline="central">−</text>

  <!-- Porção direita: 1/2 a retirar -->
  <g transform="translate(285, 95)">
    <circle cx="0" cy="4" r="66" fill="#0f172a" opacity="0.08" />
    <circle cx="0" cy="0" r="66" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5,4" />
    <!-- Semicírculo direito (1/2) -->
    <path d="M 0 -66 A 66 66 0 0 1 0 66 Z" fill="#2563eb" stroke="#1e293b" stroke-width="2" />
    <line x1="0" y1="0" x2="66" y2="0" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="4,4" />
    <text x="0" y="88" fill="#2563eb" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" text-anchor="middle" dominant-baseline="central">1/2</text>
  </g>
`;
containerEl.appendChild(svg);

const options = [
  {
    id: 'opt-1',
    text: 'Subtrair os números de cima e de baixo diretamente, obtendo dois meios (2/2).'
  },
  {
    id: 'opt-2',
    text: 'Transformar 1 metade em 2 quartos e então fazer 3 quartos menos 2 quartos, restando 1 quarto.'
  },
  {
    id: 'opt-3',
    text: 'Transformar tudo em fatias de 8 pedaços, pois é proibido usar 4 como denominador comum.'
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
    title: 'Brilhante aplicação',
    message: 'Como 1 metade equivale perfeitamente a 2 quartos, o número 4 já serve como tamanho comum. Subtrair 2 quartos de 3 quartos deixa exatamente 1 quarto de torta.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Analise o resultado prático',
    message: 'Se tínhamos menos de uma torta inteira (apenas 3 quartos) e demos um pedaço embora, como poderíamos terminar com 2 meios, que é uma torta inteira completa?'
  };
}
return {
  isCorrect: false,
  title: 'Aproveite os cortes existentes',
  message: 'Se o número 4 já é múltiplo de 2, não precisamos fatiar ainda mais a torta que já está em quartos. Basta ajustar a metade para quartos.'
};
}
    },
    {
      stepId: "step-6-montando-a-estrutura-geral",
      stepType: "formula_builder",
      title: "A síntese da operação",
      pedagogicalIntent: "Consolidar a síntese formal da regra geral de soma e subtração de frações organizando as variáveis nos seus devidos papéis estruturais.",
      hook: "Agora que você desvendou o segredo, vamos montar a estrutura que funciona para qualquer soma de fatias já padronizadas.",
      instruction: "Preencha a expressão para demonstrar o que acontece ao somar duas frações que já compartilham o mesmo número de baixo.",
      fillBlankTarget: "",
      initialState: {"slots": {"slot-1": null, "slot-2": null, "slot-3": null}, "selectedToken": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 110');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 14px auto';

svg.innerHTML = `
  <g transform="translate(30, 18)">
    <!-- Barra ilustrativa com pedaços a e b sobre denominador d -->
    <rect x="0" y="6" width="320" height="52" rx="10" fill="#0f172a" opacity="0.1" />
    <rect x="0" y="0" width="320" height="52" rx="10" fill="#f8fafc" stroke="#334155" stroke-width="2.5" />
    <path d="M 10 0 L 120 0 L 120 52 L 10 52 A 10 10 0 0 1 0 42 L 0 10 A 10 10 0 0 1 10 0 Z" fill="#2563eb" />
    <rect x="120" y="0" width="100" height="52" fill="#f59e0b" />
    <line x1="120" y1="0" x2="120" y2="52" stroke="#1e293b" stroke-width="2.5" />
    <line x1="220" y1="0" x2="220" y2="52" stroke="#1e293b" stroke-width="2.5" />
    <text x="60" y="26" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" text-anchor="middle" dominant-baseline="central">a / d</text>
    <text x="170" y="26" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" text-anchor="middle" dominant-baseline="central">b / d</text>
  </g>
`;
containerEl.appendChild(svg);

if (!state.slots) {
  state.slots = { 'slot-1': null, 'slot-2': null, 'slot-3': null };
}

const tokensList = [
  { id: 'a', label: 'a' },
  { id: 'b', label: 'b' },
  { id: '(a + b)', label: '(a + b)' },
  { id: '(a × b)', label: '(a × b)' },
  { id: '2d', label: '2d' }
];

const board = document.createElement('div');
board.className = 'formula-board';
containerEl.appendChild(board);

function renderFormula() {
  board.innerHTML = '';

  const eqWrapper = document.createElement('div');
  eqWrapper.className = 'formula-equation-wrapper';
  eqWrapper.style.display = 'flex';
  eqWrapper.style.alignItems = 'center';
  eqWrapper.style.justifyContent = 'center';
  eqWrapper.style.gap = '10px';
  eqWrapper.style.flexWrap = 'wrap';

  function createFractionNode(slotId) {
    const frac = document.createElement('div');
    frac.style.display = 'inline-flex';
    frac.style.flexDirection = 'column';
    frac.style.alignItems = 'center';
    frac.style.gap = '4px';

    const slotEl = document.createElement('button');
    slotEl.type = 'button';
    slotEl.className = 'formula-slot';
    slotEl.setAttribute('data-slot-id', slotId);
    slotEl.style.minWidth = slotId === 'slot-3' ? '78px' : '56px';
    slotEl.style.minHeight = '48px';
    slotEl.style.padding = '4px 10px';
    slotEl.style.fontWeight = '700';
    slotEl.style.fontSize = '18px';

    const currentToken = state.slots[slotId];
    if (currentToken) {
      slotEl.textContent = currentToken;
      slotEl.style.backgroundColor = '#eff6ff';
      slotEl.style.border = '2px solid #2563eb';
      slotEl.style.color = '#1e3a8a';
    } else {
      slotEl.textContent = '?';
      slotEl.style.color = '#94a3b8';
    }

    slotEl.addEventListener('click', () => {
      if (state.selectedToken) {
        state.slots[slotId] = state.selectedToken;
        state.selectedToken = null;
        helpers.playSound('snap');
        onInteract(Object.assign({}, state, { slots: Object.assign({}, state.slots), selectedToken: null }));
        renderFormula();
      } else if (state.slots[slotId]) {
        state.slots[slotId] = null;
        helpers.playSound('release');
        onInteract(Object.assign({}, state, { slots: Object.assign({}, state.slots) }));
        renderFormula();
      }
    });

    const bar = document.createElement('div');
    bar.style.width = '100%';
    bar.style.height = '3px';
    bar.style.backgroundColor = '#1e293b';
    bar.style.borderRadius = '2px';

    const denom = document.createElement('div');
    denom.className = 'formula-symbol';
    denom.style.fontSize = '20px';
    denom.style.fontWeight = '700';
    denom.style.color = '#1e293b';
    denom.textContent = 'd';

    frac.appendChild(slotEl);
    frac.appendChild(bar);
    frac.appendChild(denom);
    return frac;
  }

  const plusSym = document.createElement('span');
  plusSym.className = 'formula-symbol';
  plusSym.style.fontSize = '24px';
  plusSym.style.fontWeight = '700';
  plusSym.textContent = '+';

  const eqSym = document.createElement('span');
  eqSym.className = 'formula-symbol';
  eqSym.style.fontSize = '24px';
  eqSym.style.fontWeight = '700';
  eqSym.textContent = '=';

  eqWrapper.appendChild(createFractionNode('slot-1'));
  eqWrapper.appendChild(plusSym);
  eqWrapper.appendChild(createFractionNode('slot-2'));
  eqWrapper.appendChild(eqSym);
  eqWrapper.appendChild(createFractionNode('slot-3'));

  const pool = document.createElement('div');
  pool.className = 'formula-tokens-pool';

  const usedTokens = Object.values(state.slots).filter(Boolean);

  tokensList.forEach(tok => {
    const isUsed = usedTokens.includes(tok.id);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'formula-token' + (state.selectedToken === tok.id ? ' selected' : '');
    btn.textContent = tok.label;
    btn.style.minHeight = '48px';
    btn.style.padding = '0 16px';
    if (isUsed) {
      btn.style.opacity = '0.35';
    }
    btn.addEventListener('click', () => {
      if (state.selectedToken === tok.id) {
        state.selectedToken = null;
        helpers.playSound('release');
      } else {
        state.selectedToken = tok.id;
        helpers.playSound('grab');
      }
      onInteract(Object.assign({}, state));
      renderFormula();
    });
    pool.appendChild(btn);
  });

  board.appendChild(eqWrapper);
  board.appendChild(pool);
}

renderFormula();
},
      validate: function(state) {
const slots = (state && state.slots) ? state.slots : {};
const s1 = slots['slot-1'];
const s2 = slots['slot-2'];
const s3 = slots['slot-3'];

if (!s1 || !s2 || !s3) {
  return {
    isCorrect: false,
    title: 'Fórmula Incompleta',
    message: 'Preencha todos os espaços da equação antes de verificar.'
  };
}

const validPair = (s1 === 'a' && s2 === 'b') || (s1 === 'b' && s2 === 'a');
if (validPair && s3 === '(a + b)') {
  return {
    isCorrect: true,
    title: 'Conclusão definitiva',
    message: 'Perfeito! Quando os pedaços têm o mesmo tamanho compartilhado (d), a conta ocorre exclusivamente na quantidade de pedaços: somamos a quantidade a com a quantidade b, e o tamanho d continua exatamente o mesmo.'
  };
}

if (s1 === '2d' || s2 === '2d' || s3 === '2d' || s3 === '(a × b)') {
  return {
    isCorrect: false,
    title: 'Pense no nome da fatia',
    message: 'Lembre-se: se juntamos 2 fatias de pizza com 3 fatias de pizza, continuamos tendo fatias de pizza, e não fatias em dobro. Na soma, juntamos as quantidades a e b.'
  };
}

return {
  isCorrect: false,
  title: 'Observe a quantidade versus o tamanho',
  message: 'Identifique quais fichas representam as quantidades individuais das duas primeiras frações e qual ficha representa a soma dessas quantidades no resultado.'
};
}
    }
  ]
};
