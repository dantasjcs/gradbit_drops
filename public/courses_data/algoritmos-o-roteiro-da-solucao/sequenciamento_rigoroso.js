/**
 * Módulo de Lição Interativa: Passo a Passo: A Consequência da Ordem
 * Curso: algoritmos-o-roteiro-da-solucao
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "algoritmos-o-roteiro-da-solucao",
  lessonId: "sequenciamento-rigoroso",
  title: "Passo a Passo: A Consequência da Ordem",
  description: "Investigar como a alteração na ordem das etapas modifica fundamentalmente o resultado final de qualquer processo ou algoritmo.",
  steps: [
    {
      stepId: "step-1-ordem-cotidiana",
      stepType: "drag_order",
      title: "A Ordem Faz o Hábito",
      hook: "Instruções idênticas executadas em momentos diferentes podem gerar desfechos completamente opostos.",
      instruction: "Ordene as três ações necessárias para calçar os pés na sequência correta de execução, arrastando os cartões ou usando as setas.",
      initialState: {"order": ["passo-cadarco", "passo-tenis", "passo-meia"]},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 180');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 12px auto';

svg.innerHTML = `
  <defs>
    <marker id="arr1" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8" />
    </marker>
  </defs>
  <!-- Card 1: Pé -->
  <rect x="12" y="20" width="96" height="130" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <path d="M 48 45 L 48 92 C 48 104 54 108 66 108 L 88 108 C 94 108 96 102 92 97 L 70 88 L 70 45 Z" fill="#cbd5e1" stroke="#475569" stroke-width="2.5" stroke-linejoin="round" />
  <text x="60" y="132" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#334155" text-anchor="middle">Pé</text>

  <line x1="114" y1="85" x2="134" y2="85" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4,4" marker-end="url(#arr1)" />

  <!-- Card 2: Meia -->
  <rect x="142" y="20" width="96" height="130" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <path d="M 176 45 L 176 88 C 176 102 184 108 198 108 L 216 108 C 222 108 224 100 218 95 L 198 86 L 198 45 Z" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5" stroke-linejoin="round" />
  <line x1="176" y1="55" x2="198" y2="55" stroke="#2563eb" stroke-width="2.5" />
  <line x1="176" y1="62" x2="198" y2="62" stroke="#2563eb" stroke-width="2.5" />
  <text x="190" y="132" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#334155" text-anchor="middle">Meia</text>

  <line x1="244" y1="85" x2="264" y2="85" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4,4" marker-end="url(#arr1)" />

  <!-- Card 3: Tênis -->
  <rect x="272" y="20" width="96" height="130" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <path d="M 290 68 L 290 104 L 352 104 C 356 104 356 92 346 88 L 322 80 L 314 68 Z" fill="#334155" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
  <rect x="288" y="104" width="66" height="6" rx="3" fill="#f8fafc" stroke="#475569" stroke-width="1.5" />
  <path d="M 318 74 C 325 62 335 64 326 76" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round" />
  <path d="M 324 78 C 334 68 342 72 330 82" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round" />
  <text x="320" y="132" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#334155" text-anchor="middle">Tênis</text>
`;
containerEl.appendChild(svg);

const itemsMap = {
  'passo-meia': 'Vestir a meia',
  'passo-tenis': 'Calçar o tênis',
  'passo-cadarco': 'Amarrar o cadarço'
};

const listEl = document.createElement('div');
listEl.className = 'order-list';
containerEl.appendChild(listEl);

function renderList() {
  listEl.innerHTML = '';
  state.order.forEach((itemId, idx) => {
    const itemEl = document.createElement('div');
    itemEl.className = 'order-item';
    itemEl.style.touchAction = 'none';
    itemEl.dataset.id = itemId;

    const leftEl = document.createElement('div');
    leftEl.className = 'order-item-left';

    const badgeEl = document.createElement('span');
    badgeEl.className = 'order-badge-idx';
    badgeEl.textContent = (idx + 1);

    const textEl = document.createElement('span');
    textEl.className = 'order-item-text';
    textEl.textContent = itemsMap[itemId];

    leftEl.appendChild(badgeEl);
    leftEl.appendChild(textEl);

    const controlsEl = document.createElement('div');
    controlsEl.className = 'order-controls';

    const btnUp = document.createElement('button');
    btnUp.type = 'button';
    btnUp.className = 'btn-order-move';
    btnUp.style.minWidth = '44px';
    btnUp.style.minHeight = '44px';
    btnUp.textContent = '▲';
    btnUp.disabled = idx === 0;
    btnUp.addEventListener('click', (e) => {
      e.stopPropagation();
      if (idx > 0) {
        const newOrder = state.order.slice();
        const temp = newOrder[idx - 1];
        newOrder[idx - 1] = newOrder[idx];
        newOrder[idx] = temp;
        state.order = newOrder;
        helpers.playSound('tick');
        onInteract(Object.assign({}, state));
        renderList();
      }
    });

    const btnDown = document.createElement('button');
    btnDown.type = 'button';
    btnDown.className = 'btn-order-move';
    btnDown.style.minWidth = '44px';
    btnDown.style.minHeight = '44px';
    btnDown.textContent = '▼';
    btnDown.disabled = idx === state.order.length - 1;
    btnDown.addEventListener('click', (e) => {
      e.stopPropagation();
      if (idx < state.order.length - 1) {
        const newOrder = state.order.slice();
        const temp = newOrder[idx + 1];
        newOrder[idx + 1] = newOrder[idx];
        newOrder[idx] = temp;
        state.order = newOrder;
        helpers.playSound('tick');
        onInteract(Object.assign({}, state));
        renderList();
      }
    });

    controlsEl.appendChild(btnUp);
    controlsEl.appendChild(btnDown);

    itemEl.appendChild(leftEl);
    itemEl.appendChild(controlsEl);

    let startY = 0;
    let dragging = false;
    itemEl.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      dragging = true;
      startY = e.clientY;
      itemEl.setPointerCapture(e.pointerId);
      itemEl.style.transition = 'none';
      itemEl.style.zIndex = '10';
      helpers.playSound('grab');
    });

    itemEl.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dy = e.clientY - startY;
      itemEl.style.transform = 'translateY(' + dy + 'px)';
    });

    itemEl.addEventListener('pointerup', (e) => {
      if (!dragging) return;
      dragging = false;
      itemEl.releasePointerCapture(e.pointerId);
      const dy = e.clientY - startY;
      itemEl.style.transition = 'transform 0.2s ease';
      itemEl.style.transform = '';
      itemEl.style.zIndex = '';
      if (dy < -30 && idx > 0) {
        const newOrder = state.order.slice();
        const temp = newOrder[idx - 1];
        newOrder[idx - 1] = newOrder[idx];
        newOrder[idx] = temp;
        state.order = newOrder;
        helpers.playSound('snap');
        onInteract(Object.assign({}, state));
        renderList();
      } else if (dy > 30 && idx < state.order.length - 1) {
        const newOrder = state.order.slice();
        const temp = newOrder[idx + 1];
        newOrder[idx + 1] = newOrder[idx];
        newOrder[idx] = temp;
        state.order = newOrder;
        helpers.playSound('snap');
        onInteract(Object.assign({}, state));
        renderList();
      } else {
        helpers.playSound('release');
      }
    });

    listEl.appendChild(itemEl);
  });
}

renderList();
},
      validate: function(state) {
const order = state.order || [];
const target = ['passo-meia', 'passo-tenis', 'passo-cadarco'];
const isCorrect = order.length === 3 && order[0] === target[0] && order[1] === target[1] && order[2] === target[2];

if (isCorrect) {
  return {
    isCorrect: true,
    title: 'Pré-requisitos atendidos',
    message: 'Cada passo estabelece as condições físicas necessárias para o passo seguinte existir. Sem a meia ajustada ao pé, o calçado não veste adequadamente; e sem o pé dentro do calçado, o laço do cadarço perde sua função.'
  };
}

const idxMeia = order.indexOf('passo-meia');
const idxTenis = order.indexOf('passo-tenis');
const idxCadarco = order.indexOf('passo-cadarco');

if (idxTenis < idxMeia) {
  return {
    isCorrect: false,
    title: 'Observe a sobreposição',
    message: 'Se o tênis já estiver ocupando o espaço ao redor do pé, onde a meia iria parar fisicamente ao ser colocada depois?'
  };
}

if (idxCadarco < idxTenis) {
  return {
    isCorrect: false,
    title: 'Pense no ponto de apoio',
    message: 'É viável ajustar e amarrar um cadarço que depende da forma interna do calçado antes de colocar o calçado no pé?'
  };
}

return {
  isCorrect: false,
  title: 'Analise a dependência entre as etapas',
  message: 'Pergunte-se: qual dessas ações precisa obrigatoriamente estar concluída para que a próxima tenha sentido prático?'
};
}
    },
    {
      stepId: "step-2-esteira-de-transformacao",
      stepType: "svg_interactive",
      title: "A Esteira Numérica",
      hook: "Uma máquina processa um valor aplicando duas operações fixas, mas o resultado depende de qual delas opera primeiro.",
      instruction: "Clique no botão de inverter para alternar a ordem dos blocos na esteira até que o valor final gerado seja exatamente igual a 2.",
      initialState: {"bloco_1": "Subtrair 4", "bloco_2": "Dividir por 2"},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 250');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto';

function computeValues(b1, b2) {
  const input = 10;
  const mid = b1 === 'Subtrair 4' ? input - 4 : input / 2;
  const out = b2 === 'Subtrair 4' ? mid - 4 : mid / 2;
  return { input, mid, out };
}

function renderScene() {
  const vals = computeValues(state.bloco_1, state.bloco_2);
  const label1 = state.bloco_1 === 'Subtrair 4' ? '- 4' : '÷ 2';
  const label2 = state.bloco_2 === 'Subtrair 4' ? '- 4' : '÷ 2';

  svg.innerHTML = `
    <defs>
      <marker id="arrowBlue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
      </marker>
    </defs>

    <!-- Esteira transportadora -->
    <line x1="18" y1="138" x2="362" y2="138" stroke="#cbd5e1" stroke-width="6" stroke-linecap="round" />
    <line x1="18" y1="146" x2="362" y2="146" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6,6" />

    <!-- Entrada 10 -->
    <rect x="10" y="62" width="54" height="54" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
    <text x="37" y="89" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">10</text>

    <line x1="68" y1="89" x2="88" y2="89" stroke="#2563eb" stroke-width="3" marker-end="url(#arrowBlue)" />

    <!-- Bloco 1 -->
    <g id="grp-b1" style="transition: transform 0.2s ease;">
      <rect x="94" y="48" width="82" height="82" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5" />
      <text x="135" y="78" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="700" fill="#1d4ed8" text-anchor="middle" dominant-baseline="central">${label1}</text>
      <text x="135" y="108" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">${state.bloco_1}</text>
    </g>

    <!-- Seta Intermediária com Estado -->
    <line x1="180" y1="89" x2="212" y2="89" stroke="#2563eb" stroke-width="3" marker-end="url(#arrowBlue)" />
    <rect x="181" y="34" width="30" height="26" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="196" y="47" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#475569" text-anchor="middle" dominant-baseline="central">${vals.mid}</text>

    <!-- Bloco 2 -->
    <g id="grp-b2" style="transition: transform 0.2s ease;">
      <rect x="218" y="48" width="82" height="82" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5" />
      <text x="259" y="78" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="700" fill="#1d4ed8" text-anchor="middle" dominant-baseline="central">${label2}</text>
      <text x="259" y="108" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">${state.bloco_2}</text>
    </g>

    <line x1="304" y1="89" x2="320" y2="89" stroke="#2563eb" stroke-width="3" marker-end="url(#arrowBlue)" />

    <!-- Visor de Saída -->
    <rect x="324" y="56" width="48" height="66" rx="10" fill="#1e293b" stroke="#475569" stroke-width="2" />
    <text x="348" y="89" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="700" fill="#f8fafc" text-anchor="middle" dominant-baseline="central">${vals.out}</text>

    <!-- Botão Interativo no SVG (Touch target >= 48px) -->
    <g id="btn-swap-svg" style="cursor: pointer;">
      <rect x="65" y="174" width="250" height="54" rx="12" fill="#2563eb" stroke="#ffffff" stroke-width="2" />
      <text x="190" y="201" font-family="system-ui, -apple-system, sans-serif" font-size="17" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">⇄ Alternar Ordem dos Blocos</text>
    </g>
  `;

  const btnSwap = svg.querySelector('#btn-swap-svg');
  btnSwap.addEventListener('click', () => {
    helpers.playSound('click');
    const temp = state.bloco_1;
    state.bloco_1 = state.bloco_2;
    state.bloco_2 = temp;
    onInteract(Object.assign({}, state));
    renderScene();
  });
}

containerEl.appendChild(svg);
renderScene();
},
      validate: function(state) {
if (state.bloco_1 === 'Dividir por 2' && state.bloco_2 === 'Subtrair 4') {
  return {
    isCorrect: true,
    title: 'O impacto do ponto de partida',
    message: 'Quando dividimos 10 por 2 primeiro, obtemos 5; ao subtrair 4 desse valor, chegamos a 2. Na ordem inversa, a subtração alterava a base para 6 antes da divisão, gerando 3. As mesmas ações sobre os mesmos números produziram destinos distintos.'
  };
}

if (state.bloco_1 === 'Subtrair 4' && state.bloco_2 === 'Dividir por 2') {
  return {
    isCorrect: false,
    title: 'Calcule o estado intermediário',
    message: 'Se 10 perde 4 logo na primeira caixa, com qual valor a caixa de divisão terá que trabalhar em seguida?'
  };
}

return {
  isCorrect: false,
  title: 'Acompanhe o percurso do número',
  message: 'Verifique o resultado que sai da primeira caixa antes de deixá-lo entrar na segunda. O valor intermediário foi alterado?'
};
}
    },
    {
      stepId: "step-3-o-conceito-de-estado",
      stepType: "conceptual_screen",
      title: "O Estado Como Ponte Invisível",
      hook: "Em computação, nenhuma ação opera no vácuo: cada passo recebe o mundo exatamente como o passo anterior o deixou.",
      instruction: "Analise o diagrama para compreender a relação entre passos e estados intermediários e clique em Continuar para prosseguir.",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 250');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 14px auto';

svg.innerHTML = `
  <defs>
    <marker id="arrBlue3" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
    </marker>
    <marker id="arrRed3" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ef4444" />
    </marker>
  </defs>

  <!-- Fluxo Superior Correto -->
  <!-- Caixa 1: Pão puro -->
  <rect x="12" y="24" width="86" height="82" rx="10" fill="#f8fafc" stroke="#0284c7" stroke-width="2" />
  <path d="M 37 52 C 37 42 73 42 73 52 L 71 76 L 39 76 Z" fill="#f1f5f9" stroke="#64748b" stroke-width="2" />
  <text x="55" y="93" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#334155" text-anchor="middle">Pão puro</text>

  <!-- Seta 1: Torrar -->
  <line x1="102" y1="65" x2="140" y2="65" stroke="#2563eb" stroke-width="3" marker-end="url(#arrBlue3)" />
  <text x="121" y="52" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#2563eb" text-anchor="middle">Torrar</text>

  <!-- Caixa 2: Estado Intermediário (Quente) -->
  <rect x="146" y="24" width="88" height="82" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5" />
  <path d="M 172 52 C 172 42 208 42 208 52 L 206 76 L 174 76 Z" fill="#f59e0b" stroke="#b45309" stroke-width="2" />
  <path d="M 183 38 Q 186 33 183 29" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" />
  <path d="M 197 38 Q 200 33 197 29" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" />
  <text x="190" y="93" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#1d4ed8" text-anchor="middle">Quente</text>

  <!-- Seta 2: Manteiga -->
  <line x1="238" y1="65" x2="276" y2="65" stroke="#2563eb" stroke-width="3" marker-end="url(#arrBlue3)" />
  <text x="257" y="52" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#2563eb" text-anchor="middle">Manteiga</text>

  <!-- Caixa 3: Estado Final (Derretida) -->
  <rect x="282" y="24" width="86" height="82" rx="10" fill="#f8fafc" stroke="#0284c7" stroke-width="2" />
  <path d="M 307 52 C 307 42 343 42 343 52 L 341 76 L 309 76 Z" fill="#f59e0b" stroke="#b45309" stroke-width="2" />
  <ellipse cx="325" cy="61" rx="11" ry="6" fill="#fde047" />
  <text x="325" y="93" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#334155" text-anchor="middle">Derretida</text>

  <!-- Bifurcação Tracejada (Ordem Invertida) -->
  <path d="M 55 110 L 55 182 L 138 182" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5,5" marker-end="url(#arrRed3)" />
  <text x="96" y="170" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#475569" text-anchor="middle">1º Manteiga</text>

  <rect x="146" y="146" width="88" height="76" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,4" />
  <path d="M 172 174 C 172 164 208 164 208 174 L 206 196 L 174 196 Z" fill="#f1f5f9" stroke="#64748b" stroke-width="2" />
  <rect x="182" y="176" width="16" height="10" rx="2" fill="#eab308" />
  <text x="190" y="212" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#475569" text-anchor="middle">Pão frio</text>

  <line x1="238" y1="182" x2="276" y2="182" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="4,4" marker-end="url(#arrRed3)" />
  <text x="257" y="170" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#ef4444" text-anchor="middle">2º Torrar</text>

  <rect x="282" y="146" width="86" height="76" rx="10" fill="#f8fafc" stroke="#ef4444" stroke-width="2" />
  <circle cx="318" cy="178" r="10" fill="#64748b" opacity="0.7" />
  <circle cx="332" cy="172" r="12" fill="#475569" opacity="0.8" />
  <circle cx="325" cy="184" r="9" fill="#94a3b8" opacity="0.8" />
  <text x="325" y="212" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#ef4444" text-anchor="middle">Fumaça</text>
`;
containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.textContent = 'O estado intermediário é a ponte invisível entre duas instruções: a segunda ação nunca atua sobre a entrada original, mas sim sobre o estado exato deixado pela primeira.';
containerEl.appendChild(quoteEl);
},
      validate: function(state) {
return {
  isCorrect: true,
  title: 'Conexão estabelecida',
  message: 'O estado intermediário é a ponte causal: a segunda instrução não interage com a entrada inicial, mas sim com o que restou após a primeira instrução agir.'
};
}
    },
    {
      stepId: "step-4-pareamento-consequencias",
      stepType: "drag_match",
      title: "Ação e Repercussão",
      hook: "Trocar a ordem de duas instruções idênticas altera a consequência prática no ambiente de execução.",
      instruction: "Arraste cada par de comandos até a consequência que ele inevitavelmente produz ou toque nos cartões correspondentes.",
      initialState: {"matches": {}, "poolItems": ["seq-tinta-preta-depois-branca", "seq-tinta-branca-depois-preta", "seq-girar-depois-inserir"], "selectedItem": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 120');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 10px auto';

svg.innerHTML = `
  <!-- Ícone 1: Tinta e Estrela Clara -->
  <rect x="18" y="12" width="96" height="96" rx="10" fill="#0f172a" stroke="#475569" stroke-width="2" />
  <polygon points="66,28 73,48 94,48 77,60 83,80 66,68 49,80 55,60 38,48 59,48" fill="#f8fafc" />

  <!-- Ícone 2: Camada Preta por Cima -->
  <rect x="142" y="12" width="96" height="96" rx="10" fill="#f8fafc" stroke="#475569" stroke-width="2" />
  <polygon points="190,28 197,48 218,48 201,60 207,80 190,68 173,80 179,60 162,48 183,48" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1.5" />
  <rect x="152" y="22" width="76" height="76" rx="6" fill="#0f172a" opacity="0.92" />

  <!-- Ícone 3: Chave e Fechadura -->
  <rect x="266" y="12" width="96" height="96" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <rect x="322" y="36" width="24" height="48" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="2" />
  <circle cx="334" cy="54" r="4" fill="#0f172a" />
  <path d="M 332 56 L 330 68 L 338 68 L 336 56 Z" fill="#0f172a" />
  <circle cx="288" cy="60" r="10" fill="none" stroke="#2563eb" stroke-width="3" />
  <line x1="298" y1="60" x2="316" y2="60" stroke="#2563eb" stroke-width="3" stroke-linecap="round" />
  <line x1="308" y1="60" x2="308" y2="67" stroke="#2563eb" stroke-width="3" stroke-linecap="round" />
  <line x1="314" y1="60" x2="314" y2="67" stroke="#2563eb" stroke-width="3" stroke-linecap="round" />
`;
containerEl.appendChild(svg);

const cardsData = {
  'seq-tinta-preta-depois-branca': '1º Pintar fundo de preto → 2º Desenhar estrela branca',
  'seq-tinta-branca-depois-preta': '1º Desenhar estrela branca → 2º Pintar tudo de preto',
  'seq-girar-depois-inserir': '1º Girar a chave → 2º Inserir na fechadura'
};

const targetsData = [
  { id: 'res-estrela-visivel', label: 'Estrela branca visível sobre o fundo escuro' },
  { id: 'res-fundo-coberto', label: 'Desenho encoberto pela camada preta final' },
  { id: 'res-bloqueio-mecanico', label: 'Chave gira no ar e a porta continua trancada' }
];

const boardEl = document.createElement('div');
boardEl.className = 'match-board';
containerEl.appendChild(boardEl);

function assignCardToTarget(cardId, targetId) {
  const newMatches = Object.assign({}, state.matches);
  Object.keys(newMatches).forEach(k => {
    if (newMatches[k] === cardId) delete newMatches[k];
  });
  newMatches[targetId] = cardId;
  const matchedIds = Object.values(newMatches);
  const allIds = Object.keys(cardsData);
  state.matches = newMatches;
  state.poolItems = allIds.filter(id => !matchedIds.includes(id));
  state.selectedItem = null;
  helpers.playSound('snap');
  onInteract(Object.assign({}, state));
  renderBoard();
}

function returnCardToPool(cardId) {
  const newMatches = Object.assign({}, state.matches);
  Object.keys(newMatches).forEach(k => {
    if (newMatches[k] === cardId) delete newMatches[k];
  });
  const matchedIds = Object.values(newMatches);
  const allIds = Object.keys(cardsData);
  state.matches = newMatches;
  state.poolItems = allIds.filter(id => !matchedIds.includes(id));
  state.selectedItem = null;
  helpers.playSound('release');
  onInteract(Object.assign({}, state));
  renderBoard();
}

function attachCardDrag(cardEl, cardId) {
  cardEl.style.touchAction = 'none';
  let startX = 0;
  let startY = 0;
  let moved = false;
  let isDown = false;

  cardEl.addEventListener('pointerdown', (e) => {
    isDown = true;
    moved = false;
    startX = e.clientX;
    startY = e.clientY;
    cardEl.setPointerCapture(e.pointerId);
  });

  cardEl.addEventListener('pointermove', (e) => {
    if (!isDown) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.hypot(dx, dy) > 8) {
      moved = true;
      cardEl.style.transition = 'none';
      cardEl.style.transform = 'translate(' + dx + 'px, ' + dy + 'px)';
      cardEl.style.zIndex = '30';
    }
  });

  cardEl.addEventListener('pointerup', (e) => {
    if (!isDown) return;
    isDown = false;
    cardEl.releasePointerCapture(e.pointerId);
    if (moved) {
      cardEl.style.visibility = 'hidden';
      const dropTarget = document.elementFromPoint(e.clientX, e.clientY);
      cardEl.style.visibility = 'visible';
      cardEl.style.transition = 'transform 0.2s ease';
      cardEl.style.transform = '';
      cardEl.style.zIndex = '';
      const slotEl = dropTarget ? dropTarget.closest('.match-slot') : null;
      if (slotEl && slotEl.dataset.targetId) {
        assignCardToTarget(cardId, slotEl.dataset.targetId);
        return;
      }
      helpers.playSound('release');
    }
  });
}

function renderBoard() {
  boardEl.innerHTML = '';

  const poolEl = document.createElement('div');
  poolEl.className = 'match-pool';

  state.poolItems.forEach(cardId => {
    const cardBtn = document.createElement('button');
    cardBtn.type = 'button';
    cardBtn.className = 'match-card' + (state.selectedItem === cardId ? ' selected' : '');
    cardBtn.textContent = cardsData[cardId];
    cardBtn.addEventListener('click', () => {
      if (state.selectedItem === cardId) {
        state.selectedItem = null;
        helpers.playSound('release');
      } else {
        state.selectedItem = cardId;
        helpers.playSound('grab');
      }
      onInteract(Object.assign({}, state));
      renderBoard();
    });
    attachCardDrag(cardBtn, cardId);
    poolEl.appendChild(cardBtn);
  });

  boardEl.appendChild(poolEl);

  const slotsGrid = document.createElement('div');
  slotsGrid.className = 'match-slots-grid';

  targetsData.forEach(t => {
    const rowEl = document.createElement('div');
    rowEl.className = 'match-pair-row';

    const labelEl = document.createElement('div');
    labelEl.className = 'match-target-label';
    labelEl.textContent = t.label;

    const slotEl = document.createElement('div');
    slotEl.className = 'match-slot';
    slotEl.dataset.targetId = t.id;

    const matchedCardId = state.matches[t.id];
    if (matchedCardId) {
      const placedBtn = document.createElement('button');
      placedBtn.type = 'button';
      placedBtn.className = 'match-card';
      placedBtn.textContent = cardsData[matchedCardId];
      placedBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (state.selectedItem) {
          assignCardToTarget(state.selectedItem, t.id);
        } else {
          returnCardToPool(matchedCardId);
        }
      });
      attachCardDrag(placedBtn, matchedCardId);
      slotEl.appendChild(placedBtn);
    } else {
      slotEl.textContent = state.selectedItem ? 'Toque para encaixar aqui' : 'Solte ou toque aqui';
      slotEl.addEventListener('click', () => {
        if (state.selectedItem) {
          assignCardToTarget(state.selectedItem, t.id);
        }
      });
    }

    rowEl.appendChild(labelEl);
    rowEl.appendChild(slotEl);
    slotsGrid.appendChild(rowEl);
  });

  boardEl.appendChild(slotsGrid);
}

renderBoard();
},
      validate: function(state) {
const m = state.matches || {};
const c1 = m['res-estrela-visivel'] === 'seq-tinta-preta-depois-branca';
const c2 = m['res-fundo-coberto'] === 'seq-tinta-branca-depois-preta';
const c3 = m['res-bloqueio-mecanico'] === 'seq-girar-depois-inserir';

if (c1 && c2 && c3) {
  return {
    isCorrect: true,
    title: 'Percepção refinada de causalidade',
    message: 'Pintar o fundo de preto e depois desenhar com branco preserva a figura visível; aplicar preto por último encobre o desenho. Da mesma forma, tentar girar uma chave antes de inseri-la impede o mecanismo de funcionar.'
  };
}

if (m['res-estrela-visivel'] === 'seq-tinta-branca-depois-preta' || m['res-fundo-coberto'] === 'seq-tinta-preta-depois-branca') {
  return {
    isCorrect: false,
    title: 'Imagine as camadas físicas',
    message: 'A tinta fresca aplicada por último cobre o que estava embaixo ou fica por baixo da camada antiga?'
  };
}

if (m['res-estrela-visivel'] === 'seq-girar-depois-inserir' || m['res-fundo-coberto'] === 'seq-girar-depois-inserir' || (m['res-bloqueio-mecanico'] && m['res-bloqueio-mecanico'] !== 'seq-girar-depois-inserir')) {
  return {
    isCorrect: false,
    title: 'Observe a mecânica',
    message: 'Uma chave pode acionar os pinos internos de um cilindro girando no ar do lado de fora?'
  };
}

return {
  isCorrect: false,
  title: 'Simule mentalmente o processo',
  message: 'Execute cada passo mentalmente como se fosse uma gravação de vídeo, um segundo após o outro.'
};
}
    },
    {
      stepId: "step-5-clareza-vs-sequencia",
      stepType: "multiple_choice",
      title: "O Mito da Instrução Isolada",
      hook: "Na lição anterior, vimos que instruções sem ambiguidade garantem repetibilidade. Mas será que a clareza é suficiente se a ordem for alterada?",
      instruction: "Se todas as instruções de um programa forem perfeitamente claras e detalhadas, o que acontece se trocarmos a ordem de duas delas?",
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

svg.innerHTML = `
  <defs>
    <marker id="arrBlue5" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>

  <!-- Bloco de Programa A -->
  <rect x="20" y="20" width="130" height="180" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <text x="85" y="44" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#334155" text-anchor="middle">Sequência 1</text>

  <rect x="36" y="62" width="98" height="30" rx="6" fill="#e2e8f0" />
  <text x="85" y="77" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#475569" text-anchor="middle" dominant-baseline="central">Passo A</text>

  <rect x="36" y="104" width="98" height="30" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="2" />
  <text x="85" y="119" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#1d4ed8" text-anchor="middle" dominant-baseline="central">Passo B</text>

  <rect x="36" y="146" width="98" height="30" rx="6" fill="#38bdf8" stroke="#0284c7" stroke-width="2" />
  <text x="85" y="161" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">Passo C</text>

  <!-- Setas Curvas de Troca -->
  <path d="M 156 119 C 185 119 195 161 222 161" fill="none" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrBlue5)" />
  <path d="M 156 161 C 185 161 195 119 222 119" fill="none" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrBlue5)" />

  <!-- Bloco de Programa B -->
  <rect x="230" y="20" width="130" height="180" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <text x="295" y="44" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#334155" text-anchor="middle">Sequência 2</text>

  <rect x="246" y="62" width="98" height="30" rx="6" fill="#e2e8f0" />
  <text x="295" y="77" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#475569" text-anchor="middle" dominant-baseline="central">Passo A</text>

  <rect x="246" y="104" width="98" height="30" rx="6" fill="#38bdf8" stroke="#0284c7" stroke-width="2" />
  <text x="295" y="119" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">Passo C</text>

  <rect x="246" y="146" width="98" height="30" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="2" />
  <text x="295" y="161" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#1d4ed8" text-anchor="middle" dominant-baseline="central">Passo B</text>
`;
containerEl.appendChild(svg);

const options = [
  {
    id: 'opt-mesmo-resultado',
    text: 'O resultado final sempre será preservado, pois cada instrução individual já era clara e correta.'
  },
  {
    id: 'opt-ordem-modifica-estado',
    text: 'O resultado pode mudar completamente, pois cada passo atua sobre o estado resultante do passo anterior.'
  },
  {
    id: 'opt-apenas-matematica',
    text: 'A ordem só altera o resultado em contas matemáticas, mas nunca em tarefas materiais ou lógicas.'
  }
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
if (state.selectedOption === 'opt-ordem-modifica-estado') {
  return {
    isCorrect: true,
    title: 'O cerne do pensamento algorítmico',
    message: 'A ausência de ambiguidade garante que cada instrução seja interpretada de forma exata, mas é o sequenciamento rigoroso que garante que cada etapa receba os insumos corretos no momento certo.'
  };
}

if (state.selectedOption === 'opt-mesmo-resultado') {
  return {
    isCorrect: false,
    title: 'Lembre-se dos testes práticos',
    message: "'Vestir a meia' e 'Calçar o tênis' são instruções perfeitamente claras. Executá-las na ordem contrária manteve o resultado idêntico?"
  };
}

if (state.selectedOption === 'opt-apenas-matematica') {
  return {
    isCorrect: false,
    title: 'Olhe ao seu redor',
    message: 'Acender o fogo antes de colocar a panela com água ou acender depois modifica o processo culinário? O mundo físico também segue restrições de estado.'
  };
}

return {
  isCorrect: false,
  title: 'Considere o encadeamento de causas',
  message: 'Uma instrução perfeita consegue corrigir o fato de ter sido executada na hora errada?'
};
}
    }
  ]
};
