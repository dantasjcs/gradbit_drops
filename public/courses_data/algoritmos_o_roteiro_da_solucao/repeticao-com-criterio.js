/**
 * Módulo de Lição Interativa: Repetições Controladas: Laços e Paradas
 * Curso: algoritmos-o-roteiro-da-solucao
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "algoritmos-o-roteiro-da-solucao",
  lessonId: "repeticao-com-criterio",
  title: "Repetições Controladas: Laços e Paradas",
  description: "Automatize tarefas reiteradas estabelecendo condições explícitas para o encerramento seguro de cada ciclo.",
  steps: [
    {
      stepId: "step-1-o-poder-de-repetir",
      stepType: "multiple_choice",
      title: "O Desafio da Tarefa Repetitiva",
      hook: "Escrever a mesma instrução dezenas de vezes torna qualquer algoritmo longo, rígido e sujeito a falhas.",
      instruction: "Selecione a instrução que expressa a tarefa com máxima precisão, sem precisar adivinhar quantas gotas já estavam no recipiente.",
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

svg.innerHTML = `
  <!-- Bancada -->
  <line x1="60" y1="220" x2="320" y2="220" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round" />

  <!-- Conta-gotas no topo -->
  <g transform="translate(190, 10)">
    <rect x="-10" y="0" width="20" height="22" rx="8" fill="#475569" />
    <path d="M -7 20 L -7 44 L -3 54 L 3 54 L 7 44 L 7 20 Z" fill="#f8fafc" stroke="#64748b" stroke-width="2" />
    <!-- Gota suspensa -->
    <path d="M 0 60 C -6 68, -6 76, 0 76 C 6 76, 6 68, 0 60 Z" fill="#2563eb" />
  </g>

  <!-- Recipiente graduado (Béquer) -->
  <g transform="translate(120, 90)">
    <!-- Água atual (~30%) -->
    <path d="M 2 90 L 138 90 L 138 122 Q 138 128 132 128 L 8 128 Q 2 128 2 122 Z" fill="#eff6ff" />
    <path d="M 2 90 L 138 90 L 138 122 Q 138 128 132 128 L 8 128 Q 2 128 2 122 Z" fill="#38bdf8" opacity="0.35" />
    <line x1="2" y1="90" x2="138" y2="90" stroke="#2563eb" stroke-width="2.5" />

    <!-- Linha de meta 100 ml -->
    <line x1="0" y1="30" x2="140" y2="30" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,5" />
    <text x="152" y="30" fill="#2563eb" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" text-anchor="start" dominant-baseline="central">100 ml</text>

    <!-- Marcações graduadas -->
    <line x1="0" y1="50" x2="18" y2="50" stroke="#94a3b8" stroke-width="2" />
    <line x1="0" y1="70" x2="14" y2="70" stroke="#94a3b8" stroke-width="2" />
    <line x1="0" y1="90" x2="18" y2="90" stroke="#94a3b8" stroke-width="2" />
    <line x1="0" y1="110" x2="14" y2="110" stroke="#94a3b8" stroke-width="2" />

    <!-- Contorno de vidro -->
    <path d="M -6 0 L 0 6 L 0 122 Q 0 130 8 130 L 132 130 Q 140 130 140 122 L 140 6 L 146 0" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />

    <!-- Rótulo de estado inicial desconhecido -->
    <text x="70" y="109" fill="#1e3a8a" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="central">? ml</text>
  </g>
`;
containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Pingar exatamente 50 gotas de água sem olhar o nível do frasco.' },
  { id: 'opt-2', text: 'Repetir: pingar uma gota, até que o nível atinja a marca de 100 ml.' },
  { id: 'opt-3', text: 'Pingar uma gota, parar o programa e reiniciar manualmente a cada tentativa.' },
  { id: 'opt-4', text: 'Verificar se o frasco está cheio e pingar todas as gotas de uma só vez.' }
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
    title: 'Reavalie a Estratégia',
    message: 'Selecione uma das instruções propostas para avaliar o controle da repetição.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: true,
    title: 'Critério e Ação em Harmonia',
    message: 'Ao vincular a ação reiterada a um teste de parada baseado no estado do recipiente, a tarefa se adapta com precisão a qualquer quantidade inicial de líquido.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Pense no Estado Inicial',
    message: 'Se o frasco já continha água antes de você começar, o que acontecerá ao adicionar uma quantidade fixa e cega de 50 gotas?'
  };
}
if (state.selectedOption === 'opt-4') {
  return {
    isCorrect: false,
    title: 'Reavaliação Contínua',
    message: 'Testar a condição uma única vez no início não permite acompanhar como o nível do líquido sobe a cada gota individual adicionada.'
  };
}
return {
  isCorrect: false,
  title: 'Reavalie a Estratégia',
  message: 'Como podemos garantir que o recipiente fique perfeitamente cheio sem transbordar, independentemente de quanta água já havia dentro dele?'
};
}
    },
    {
      stepId: "step-2-definindo-a-parada",
      stepType: "svg_interactive",
      title: "Ajustando o Ponto de Parada",
      hook: "Uma repetição precisa de uma fronteira clara para saber o momento exato de interromper suas ações.",
      instruction: "Ajuste o seletor da condição de parada para que o reservatório atinja exatamente 8 litros. Observe que ele já começa com 2 litros e cada ciclo de bombeamento adiciona 2 litros.",
      initialState: {"stopLevel": 4},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const stopValues = [4, 6, 8, 10];
const currentStop = stopValues.includes(state.stopLevel) ? state.stopLevel : 4;

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';

function yForLiters(L) {
  return 220 - (L * 18);
}

const cycles = Math.max(0, (currentStop - 2) / 2);
const targetY = yForLiters(currentStop);

svg.innerHTML = `
  <defs>
    <marker id="arrowBlue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>

  <!-- Reservatório à esquerda -->
  <g id="tank">
    <!-- Fundo do tanque -->
    <rect x="48" y="35" width="94" height="185" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5" />
    
    <!-- Volume proyectado até a condição de parada -->
    <rect id="proj-water" x="50" y="${targetY}" width="90" height="${220 - targetY}" fill="#dbeafe" style="transition: all 0.2s ease;" />

    <!-- Água inicial (2L fixos) -->
    <rect x="50" y="${yForLiters(2)}" width="90" height="36" rx="3" fill="#38bdf8" opacity="0.7" />
    <line x1="50" y1="${yForLiters(2)}" x2="140" y2="${yForLiters(2)}" stroke="#0284c7" stroke-width="2" />
    <text x="95" y="202" fill="#0f172a" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" text-anchor="middle" dominant-baseline="central">Início: 2L</text>

    <!-- Linhas de graduação 0 a 10L -->
    ${[0, 2, 4, 6, 8, 10].map(L => {
      const y = yForLiters(L);
      return `
        <line x1="42" y1="${y}" x2="54" y2="${y}" stroke="#64748b" stroke-width="2" />
        <text x="36" y="${y}" fill="#475569" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" text-anchor="end" dominant-baseline="central">${L}L</text>
      `;
    }).join('')}

    <!-- Linha de Critério de Parada selecionada -->
    <line id="stop-line" x1="46" y1="${targetY}" x2="156" y2="${targetY}" stroke="#2563eb" stroke-width="3" stroke-dasharray="5,4" style="transition: all 0.2s ease;" />
  </g>

  <!-- Painel Central: Válvula e Contador de Ciclos -->
  <g transform="translate(164, 52)">
    <rect x="0" y="0" width="96" height="140" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2" />
    <text x="48" y="26" fill="#475569" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" text-anchor="middle" dominant-baseline="central">+2L / ciclo</text>
    <line x1="14" y1="44" x2="82" y2="44" stroke="#e2e8f0" stroke-width="1.5" />
    <text x="48" y="68" fill="#64748b" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" text-anchor="middle" dominant-baseline="central">CICLOS</text>
    <text id="cycles-count" x="48" y="104" fill="#2563eb" font-family="system-ui, -apple-system, sans-serif" font-size="30" font-weight="700" text-anchor="middle" dominant-baseline="central">${cycles}</text>
  </g>

  <!-- Cabeçalho do Seletor à Direita -->
  <text x="322" y="20" fill="#0f172a" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" text-anchor="middle" dominant-baseline="central">PARAR EM:</text>
`;

const selectorGroup = document.createElementNS(svgNS, 'g');
stopValues.slice().reverse().forEach((val, idx) => {
  const btnY = 40 + idx * 50;
  const isSelected = val === currentStop;
  const g = document.createElementNS(svgNS, 'g');
  g.style.cursor = 'pointer';
  g.setAttribute('class', 'interactive-piece');

  const rect = document.createElementNS(svgNS, 'rect');
  rect.setAttribute('x', '278');
  rect.setAttribute('y', String(btnY));
  rect.setAttribute('width', '88');
  rect.setAttribute('height', '44');
  rect.setAttribute('rx', '8');
  rect.setAttribute('fill', isSelected ? '#2563eb' : '#f8fafc');
  rect.setAttribute('stroke', isSelected ? '#1d4ed8' : '#94a3b8');
  rect.setAttribute('stroke-width', '2');

  const txt = document.createElementNS(svgNS, 'text');
  txt.setAttribute('x', '322');
  txt.setAttribute('y', String(btnY + 22));
  txt.setAttribute('fill', isSelected ? '#ffffff' : '#0f172a');
  txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  txt.setAttribute('font-size', '20');
  txt.setAttribute('font-weight', '700');
  txt.setAttribute('text-anchor', 'middle');
  txt.setAttribute('dominant-baseline', 'central');
  txt.textContent = val + ' L';

  g.appendChild(rect);
  g.appendChild(txt);

  g.addEventListener('click', () => {
    helpers.playSound('click');
    state.stopLevel = val;
    onInteract(Object.assign({}, state, { stopLevel: val }));
    
    // Atualizar visualmente sem recriar tudo
    const newY = yForLiters(val);
    const newCycles = Math.max(0, (val - 2) / 2);
    const stopLine = svg.querySelector('#stop-line');
    const projWater = svg.querySelector('#proj-water');
    const cyclesTxt = svg.querySelector('#cycles-count');
    
    stopLine.setAttribute('y1', String(newY));
    stopLine.setAttribute('y2', String(newY));
    projWater.setAttribute('y', String(newY));
    projWater.setAttribute('height', String(220 - newY));
    cyclesTxt.textContent = String(newCycles);

    Array.from(selectorGroup.children).forEach((childG, cIdx) => {
      const cVal = stopValues.slice().reverse()[cIdx];
      const cRect = childG.querySelector('rect');
      const cTxt = childG.querySelector('text');
      if (cVal === val) {
        cRect.setAttribute('fill', '#2563eb');
        cRect.setAttribute('stroke', '#1d4ed8');
        cTxt.setAttribute('fill', '#ffffff');
      } else {
        cRect.setAttribute('fill', '#f8fafc');
        cRect.setAttribute('stroke', '#94a3b8');
        cTxt.setAttribute('fill', '#0f172a');
      }
    });
  });

  selectorGroup.appendChild(g);
});

svg.appendChild(selectorGroup);
containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.style.marginTop = '12px';
quoteEl.style.textAlign = 'center';
quoteEl.innerHTML = 'Critério ativo: <strong>Parar quando o nível for igual a <span id="quote-val">' + currentStop + '</span> litros</strong>.';
containerEl.appendChild(quoteEl);

svg.addEventListener('click', () => {
  const qVal = containerEl.querySelector('#quote-val');
  if (qVal) qVal.textContent = String(state.stopLevel);
});
},
      validate: function(state) {
const val = state && state.stopLevel ? Number(state.stopLevel) : 4;
if (val === 8) {
  return {
    isCorrect: true,
    title: 'Fronteira Precisa',
    message: 'Iniciando em 2 litros e somando 2 litros a cada repetição, o sistema alcança 4, 6 e interrompe precisamente no terceiro ciclo ao verificar que atingiu 8 litros.'
  };
}
if (val === 6) {
  return {
    isCorrect: false,
    title: 'Considere o Nível Inicial',
    message: 'O reservatório não estava vazio no ponto de partida. Se já havia 2 litros nele e adicionamos água até o medidor marcar 6 litros, o volume final atenderá ao objetivo estipulado de 8 litros?'
  };
}
if (val === 10) {
  return {
    isCorrect: false,
    title: 'Risco de Transbordamento',
    message: 'Se permitirmos que o ciclo continue até a marca de 10 litros, o reservatório ultrapassará a capacidade desejada de 8 litros.'
  };
}
return {
  isCorrect: false,
  title: 'Acompanhe o Total Acumulado',
  message: 'Some o conteúdo já existente com o incremento que cada ciclo produz e encontre o valor que deve acionar o freio do algoritmo.'
};
}
    },
    {
      stepId: "step-3-o-ciclo-de-um-laco",
      stepType: "conceptual_screen",
      title: "A Anatomia de um Laço",
      hook: "Todo laço de repetição opera como um circuito fechado formado por teste, ação e atualização.",
      instruction: "Analise o diagrama da rota circular percorrida pelo algoritmo e clique em Continuar para o próximo passo.",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';
svg.style.marginBottom = '14px';

svg.innerHTML = `
  <defs>
    <marker id="arrowFlow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
    </marker>
    <marker id="arrowExit" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
    </marker>
  </defs>

  <!-- Bloco 1: Testar Condição -->
  <rect x="60" y="16" width="176" height="46" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5" />
  <text x="148" y="39" fill="#1e3a8a" font-family="system-ui, -apple-system, sans-serif" font-size="17" font-weight="700" text-anchor="middle" dominant-baseline="central">1. Testar Condição</text>

  <!-- Seta 1 -> 2 (Falso, continua no laço) -->
  <line x1="148" y1="62" x2="148" y2="96" stroke="#2563eb" stroke-width="3" marker-end="url(#arrowFlow)" />

  <!-- Saída Lateral: Se Verdadeiro -> Encerrar Laço -->
  <path d="M 236 39 L 315 39 L 315 96" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#arrowExit)" />
  <text x="278" y="25" fill="#047857" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" text-anchor="middle" dominant-baseline="central">Parar: Sim</text>

  <rect x="258" y="102" width="114" height="46" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="2.5" />
  <text x="315" y="125" fill="#065f46" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="central">Encerrar</text>

  <!-- Bloco 2: Executar Ação -->
  <rect x="60" y="102" width="176" height="46" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="2" />
  <text x="148" y="125" fill="#0f172a" font-family="system-ui, -apple-system, sans-serif" font-size="17" font-weight="700" text-anchor="middle" dominant-baseline="central">2. Executar Ação</text>

  <!-- Seta 2 -> 3 -->
  <line x1="148" y1="148" x2="148" y2="182" stroke="#2563eb" stroke-width="3" marker-end="url(#arrowFlow)" />

  <!-- Bloco 3: Atualizar Estado -->
  <rect x="60" y="188" width="176" height="46" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="2" />
  <text x="148" y="211" fill="#0f172a" font-family="system-ui, -apple-system, sans-serif" font-size="17" font-weight="700" text-anchor="middle" dominant-baseline="central">3. Atualizar Estado</text>

  <!-- Seta Curva 3 -> 1 (Retorno ao Topo) -->
  <path d="M 60 211 L 22 211 Q 12 211 12 201 L 12 49 Q 12 39 22 39 L 52 39" fill="none" stroke="#2563eb" stroke-width="3" marker-end="url(#arrowFlow)" />
  <text x="34" y="125" fill="#2563eb" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" text-anchor="middle" dominant-baseline="central" transform="rotate(-90, 34, 125)">Repete o ciclo</text>
`;
containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.innerHTML = 'A condição atua como uma guarita de verificação: a cada volta, ela inspeciona o estado atual antes de autorizar uma nova execução.';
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
      stepId: "step-4-o-perigo-do-ciclo-infinito",
      stepType: "multiple_choice",
      title: "O Ponto Cego da Condição",
      hook: "Se uma condição de parada for incompatível com o passo da repetição, o algoritmo pode entrar em um ciclo perpétuo.",
      instruction: "Considere um contador que inicia em 1 e aumenta de 2 em 2 a cada ciclo. A regra de parada é: 'Interromper quando o contador for exatamente igual a 10'. O que acontecerá?",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';
svg.style.marginBottom = '16px';

function xForNum(n) {
  return 25 + (n - 1) * 33;
}

svg.innerHTML = `
  <defs>
    <marker id="jumpArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>

  <!-- Rótulo de Regra -->
  <rect x="65" y="14" width="250" height="36" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="2" />
  <text x="190" y="32" fill="#92400e" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="central">Parar quando contador = 10</text>

  <!-- Reta Numérica -->
  <line x1="12" y1="145" x2="368" y2="145" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round" />

  <!-- Arcos de Salto (+2) de 1->3, 3->5, 5->7, 7->9, 9->11 -->
  ${[1, 3, 5, 7, 9].map(n => {
    const x1 = xForNum(n);
    const x2 = xForNum(n + 2);
    const midX = (x1 + x2) / 2;
    return `
      <path d="M ${x1} 135 Q ${midX} 75 ${x2 - 3} 133" fill="none" stroke="#2563eb" stroke-width="2.5" marker-end="url(#jumpArrow)" />
      <text x="${midX}" y="94" fill="#2563eb" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" text-anchor="middle" dominant-baseline="central">+2</text>
    `;
  }).join('')}

  <!-- Marcadores 1 a 11 -->
  ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(n => {
    const x = xForNum(n);
    const isOdd = n % 2 === 1;
    const isTen = n === 10;
    return `
      <circle cx="${x}" cy="145" r="${isTen ? 11 : (isOdd ? 7 : 4)}" fill="${isTen ? '#fef3c7' : (isOdd ? '#2563eb' : '#94a3b8')}" stroke="${isTen ? '#f59e0b' : '#ffffff'}" stroke-width="2" />
      <text x="${x}" y="178" fill="${isTen ? '#d97706' : (isOdd ? '#0f172a' : '#94a3b8')}" font-family="system-ui, -apple-system, sans-serif" font-size="${isTen || isOdd ? 18 : 15}" font-weight="700" text-anchor="middle" dominant-baseline="central">${n}</text>
    `;
  }).join('')}
`;
containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'O contador vai parar no número 9, pois é o valor mais próximo de 10.' },
  { id: 'opt-2', text: 'O contador saltará de 9 para 11 e continuará crescendo sem jamais parar.' },
  { id: 'opt-3', text: 'O algoritmo ajustará automaticamente o incremento para somar apenas 1 no final.' }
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
    title: 'Trace os Valores',
    message: 'Selecione uma alternativa após observar a sequência de saltos na reta numérica.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: true,
    title: 'O Salto Crítico',
    message: 'Como o contador produz apenas números ímpares (1, 3, 5, 7, 9, 11...), o valor exato de 10 nunca é assumido. A igualdade estrita falha em capturar o momento de parada, gerando um ciclo infinito.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Rigor Algorítmico',
    message: 'Lembre-se da primeira lição sobre ausência de ambiguidade: um algoritmo executa exatamente a condição estipulada, sem inferir aproximações por conta própria.'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Limites da Instrução',
    message: 'A instrução determinou somar 2 a cada ciclo. Sem uma linha de código que ordene mudar o tamanho do salto, o algoritmo manterá seu padrão inalterado.'
  };
}
return {
  isCorrect: false,
  title: 'Trace os Valores',
  message: 'Liste os primeiros valores que o contador assume partindo de 1 e somando 2 sucessivamente. O número 10 faz parte dessa sequência?'
};
}
    },
    {
      stepId: "step-5-a-ordem-do-ciclo",
      stepType: "drag_order",
      title: "A Sequência Interna do Laço",
      hook: "A ordem em que o teste e as modificações acontecem define se uma instrução será executada a tempo ou tardiamente.",
      instruction: "Ordene as etapas lógicas na sequência correta em que devem ocorrer dentro de uma iteração segura.",
      initialState: {"order": ["passo-atualizar", "passo-verificar", "passo-retornar", "passo-executar"]},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const itemsMap = {
  'passo-verificar': 'Verificar o critério de parada',
  'passo-executar': 'Executar a tarefa principal',
  'passo-atualizar': 'Atualizar a variável de contagem',
  'passo-retornar': 'Retornar ao topo do ciclo'
};

const defaultOrder = ['passo-atualizar', 'passo-verificar', 'passo-retornar', 'passo-executar'];
const currentOrder = (state && Array.isArray(state.order) && state.order.length === 4) ? state.order.slice() : defaultOrder;
state.order = currentOrder;

const listEl = document.createElement('div');
listEl.className = 'order-list';

function renderList() {
  listEl.innerHTML = '';
  state.order.forEach((itemId, idx) => {
    const row = document.createElement('div');
    row.className = 'order-item';
    row.style.touchAction = 'none';

    const left = document.createElement('div');
    left.className = 'order-item-left';

    const badge = document.createElement('span');
    badge.className = 'order-badge-idx';
    badge.textContent = String(idx + 1);

    const textSpan = document.createElement('span');
    textSpan.className = 'order-item-text';
    textSpan.textContent = itemsMap[itemId] || itemId;

    left.appendChild(badge);
    left.appendChild(textSpan);

    const controls = document.createElement('div');
    controls.className = 'order-controls';

    const btnUp = document.createElement('button');
    btnUp.type = 'button';
    btnUp.className = 'btn-order-move';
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

    // Pointer Drag vertical suporte dual-mode
    let startY = 0;
    let isDragging = false;
    row.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      isDragging = true;
      startY = e.clientY;
      row.setPointerCapture(e.pointerId);
      helpers.playSound('grab');
      row.style.zIndex = '10';
    });
    row.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dy = e.clientY - startY;
      row.style.transform = `translateY(${dy}px)`;
      if (dy < -42 && idx > 0) {
        isDragging = false;
        row.style.transform = '';
        const temp = state.order[idx - 1];
        state.order[idx - 1] = state.order[idx];
        state.order[idx] = temp;
        helpers.playSound('tick');
        onInteract(Object.assign({}, state, { order: state.order.slice() }));
        renderList();
      } else if (dy > 42 && idx < state.order.length - 1) {
        isDragging = false;
        row.style.transform = '';
        const temp = state.order[idx + 1];
        state.order[idx + 1] = state.order[idx];
        state.order[idx] = temp;
        helpers.playSound('tick');
        onInteract(Object.assign({}, state, { order: state.order.slice() }));
        renderList();
      }
    });
    const endDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      row.style.transform = '';
      row.style.zIndex = '';
      helpers.playSound('release');
    };
    row.addEventListener('pointerup', endDrag);
    row.addEventListener('pointercancel', endDrag);

    listEl.appendChild(row);
  });
}

renderList();
containerEl.appendChild(listEl);
},
      validate: function(state) {
const target = ['passo-verificar', 'passo-executar', 'passo-atualizar', 'passo-retornar'];
const current = (state && Array.isArray(state.order)) ? state.order : [];

const isExact = target.length === current.length && target.every((v, i) => v === current[i]);
if (isExact) {
  return {
    isCorrect: true,
    title: 'Fluxo Perfeito',
    message: 'Primeiro testamos se ainda há permissão para agir, executamos a tarefa planejada, atualizamos as variáveis de controle e apenas então regressamos ao início para uma nova inspeção.'
  };
}

const idxVer = current.indexOf('passo-verificar');
const idxExe = current.indexOf('passo-executar');
const idxAtu = current.indexOf('passo-atualizar');

if (idxExe !== -1 && idxVer !== -1 && idxExe < idxVer) {
  return {
    isCorrect: false,
    title: 'Segurança Antes da Ação',
    message: 'Se realizarmos a tarefa antes de testar a condição, o que ocorrerá se o reservatório já estiver completamente cheio no início?'
  };
}

if (idxAtu !== -1 && idxExe !== -1 && idxAtu < idxExe) {
  return {
    isCorrect: false,
    title: 'Momento do Registro',
    message: 'Geralmente contabilizamos ou registramos o progresso de uma ação após ela ter sido efetivamente cumprida, mantendo o controle sincronizado com a realidade.'
  };
}

return {
  isCorrect: false,
  title: 'Pense na Causalidade',
  message: 'Qual deve ser a primeira checagem antes de gastar recursos realizando uma tarefa repetida?'
};
}
    },
    {
      stepId: "step-6-quantas-voltas",
      stepType: "fill_in_the_blank",
      title: "Prevendo as Iterações",
      hook: "Um bom programador sabe exatamente quantas vezes um laço rodará antes mesmo de apertar o botão de início.",
      instruction: "Um carrinho robótico parte da marca 0 metros. A cada repetição, ele avança 3 metros. A condição do laço é: 'Interromper assim que a posição for estritamente maior que 10 metros'. Quantos ciclos completos de avanço o robô executará?",
      initialState: {"input_value": ""},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.display = 'block';
svg.style.marginBottom = '16px';

function xForMeter(m) {
  return 28 + m * 21.6;
}

const x10 = xForMeter(10);
const x15 = xForMeter(15);

svg.innerHTML = `
  <defs>
    <marker id="stepArrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>

  <!-- Zona de Parada (> 10m) -->
  <rect x="${x10 + 2}" y="42" width="${x15 - x10 + 10}" height="126" rx="6" fill="#fee2e2" opacity="0.75" />
  <line x1="${x10}" y1="36" x2="${x10}" y2="175" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="5,4" />
  <text x="${(x10 + x15) / 2}" y="62" fill="#b91c1c" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" text-anchor="middle" dominant-baseline="central">Parar (&gt; 10m)</text>

  <!-- Pista Linear -->
  <line x1="16" y1="145" x2="364" y2="145" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round" />

  <!-- Seta de indicação do 1º passo (+3m) -->
  <path d="M ${xForMeter(0)} 92 Q ${xForMeter(1.5)} 66 ${xForMeter(3)} 92" fill="none" stroke="#2563eb" stroke-width="2.5" marker-end="url(#stepArrow)" />
  <text x="${xForMeter(1.5)}" y="66" fill="#2563eb" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" text-anchor="middle" dominant-baseline="central">+3m / ciclo</text>

  <!-- Carrinho Robótico sobre o marco 0 -->
  <g transform="translate(${xForMeter(0)}, 145)">
    <rect x="-16" y="-30" width="32" height="20" rx="5" fill="#2563eb" stroke="#ffffff" stroke-width="2" />
    <rect x="-9" y="-38" width="18" height="10" rx="3" fill="#60a5fa" />
    <circle cx="-9" cy="-8" r="6" fill="#0f172a" stroke="#ffffff" stroke-width="1.5" />
    <circle cx="9" cy="-8" r="6" fill="#0f172a" stroke="#ffffff" stroke-width="1.5" />
  </g>

  <!-- Marcações 0 a 15m -->
  ${[0, 3, 6, 9, 10, 12, 15].map(m => {
    const x = xForMeter(m);
    const isTen = m === 10;
    return `
      <line x1="${x}" y1="139" x2="${x}" y2="151" stroke="${isTen ? '#ef4444' : '#475569'}" stroke-width="2.5" />
      <text x="${x}" y="172" fill="${isTen ? '#dc2626' : '#0f172a'}" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="central">${m}</text>
    `;
  }).join('')}
`;
containerEl.appendChild(svg);

const inputWrap = document.createElement('div');
inputWrap.className = 'statement-quote';
inputWrap.style.display = 'flex';
inputWrap.style.flexDirection = 'column';
inputWrap.style.alignItems = 'center';
inputWrap.style.gap = '10px';

const label = document.createElement('label');
label.textContent = 'Número total de ciclos executados:';
label.style.fontWeight = '700';
label.style.color = '#0f172a';

const input = document.createElement('input');
input.type = 'number';
input.inputMode = 'numeric';
input.placeholder = 'Digite o número';
input.value = state && state.input_value !== undefined ? state.input_value : '';
input.style.width = '180px';
input.style.minHeight = '48px';
input.style.padding = '8px 14px';
input.style.fontSize = '20px';
input.style.fontWeight = '700';
input.style.textAlign = 'center';
input.style.border = '2px solid #cbd5e1';
input.style.borderRadius = '10px';
input.style.outline = 'none';

input.addEventListener('input', (e) => {
  state.input_value = e.target.value;
  onInteract(Object.assign({}, state, { input_value: e.target.value }));
});

inputWrap.appendChild(label);
inputWrap.appendChild(input);
containerEl.appendChild(inputWrap);
},
      validate: function(state) {
const raw = (state && state.input_value !== undefined) ? String(state.input_value).trim() : '';
const normalized = raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

if (!normalized) {
  return {
    isCorrect: false,
    title: 'Acompanhe Ciclo a Ciclo',
    message: 'Digite a quantidade de ciclos necessários para o robô ultrapassar a marca de 10 metros.'
  };
}

if (normalized === '4' || normalized === 'quatro') {
  return {
    isCorrect: true,
    title: 'Raciocínio Rigoroso',
    message: 'Ciclo 1: atinge 3 m (não é > 10). Ciclo 2: atinge 6 m (não é > 10). Ciclo 3: atinge 9 m (não é > 10). Ciclo 4: atinge 12 m. Como 12 é estritamente maior que 10, a condição de parada é satisfeita após exatamente 4 ciclos.'
  };
}

if (normalized === '3' || normalized === 'tres') {
  return {
    isCorrect: false,
    title: 'Atenção ao Operador de Parada',
    message: 'No terceiro ciclo o robô chega a 9 metros. O número 9 é maior do que 10? O critério de encerramento já foi acionado?'
  };
}

const numVal = Number(normalized);
if (!isNaN(numVal) && numVal >= 5) {
  return {
    isCorrect: false,
    title: 'Interrupção Imediata',
    message: 'Assim que a posição do robô ultrapassa a marca de 10 metros, o ciclo não recomeça. Verifique a posição logo ao concluir o quarto ciclo.'
  };
}

return {
  isCorrect: false,
  title: 'Acompanhe Ciclo a Ciclo',
  message: 'Some 3 metros a cada ciclo a partir de 0 e compare o resultado com a condição: o valor atual já é estritamente maior que 10?'
};
}
    }
  ]
};
