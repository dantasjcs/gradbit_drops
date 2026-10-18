/**
 * Módulo de Lição Interativa: Fração de Uma Quantidade
 * Curso: multiplicacao-e-divisao-de-fracoes
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "multiplicacao-e-divisao-de-fracoes",
  lessonId: "fracao-como-operador-de-quantidade",
  title: "Fração de Uma Quantidade",
  description: "Descubra como encontrar pedaços de um grupo de objetos usando o pacote de figurinhas como guia prático.",
  steps: [
    {
      stepId: "step-1-repartir-em-montes",
      stepType: "hotspot_click",
      title: "Separando as figurinhas",
      pedagogicalIntent: "Compreender intuitivamente que o denominador de uma fração funciona como um comando de repartição: ele determina em quantos grupos de mesmo tamanho o total de objetos será organizado.",
      hook: "Você acabou de abrir um pacote especial com 12 figurinhas e quer descobrir quanto vale 1/3 dessa coleção.",
      instruction: "Para descobrir quanto vale 1/3, precisamos primeiro repartir as 12 figurinhas em 3 grupos com a mesma quantidade. Toque no arranjo que mostra essa divisão perfeita.",
      fillBlankTarget: "",
      initialState: {"selectedHotspot": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '500px';
svg.style.display = 'block';
svg.style.margin = '0 auto';
svg.style.overflow = 'visible';

const spots = [
  {
    id: 'spot-1',
    x: 8,
    y: 15,
    w: 112,
    h: 225,
    label: 'Arranjo A',
    groups: [
      { count: 6, y: 42 },
      { count: 4, y: 108 },
      { count: 2, y: 174 }
    ]
  },
  {
    id: 'spot-2',
    x: 134,
    y: 15,
    w: 112,
    h: 225,
    label: 'Arranjo B',
    groups: [
      { count: 4, y: 42 },
      { count: 4, y: 108 },
      { count: 4, y: 174 }
    ]
  },
  {
    id: 'spot-3',
    x: 260,
    y: 15,
    w: 112,
    h: 225,
    label: 'Arranjo C',
    groups: [
      { count: 3, y: 36 },
      { count: 3, y: 84 },
      { count: 3, y: 132 },
      { count: 3, y: 180 }
    ]
  }
];

function draw() {
  svg.innerHTML = '';
  spots.forEach(spot => {
    const isSelected = state.selectedHotspot === spot.id;
    const g = document.createElementNS(svgNS, 'g');
    g.setAttribute('class', 'hotspot-zone' + (isSelected ? ' selected' : ''));
    g.setAttribute('data-hotspot-id', spot.id);
    g.style.cursor = 'pointer';

    const shadow = document.createElementNS(svgNS, 'rect');
    shadow.setAttribute('x', spot.x);
    shadow.setAttribute('y', spot.y + 4);
    shadow.setAttribute('width', spot.w);
    shadow.setAttribute('height', spot.h);
    shadow.setAttribute('rx', '14');
    shadow.setAttribute('fill', isSelected ? '#1e40af' : '#cbd5e1');
    g.appendChild(shadow);

    const card = document.createElementNS(svgNS, 'rect');
    card.setAttribute('x', spot.x);
    card.setAttribute('y', spot.y);
    card.setAttribute('width', spot.w);
    card.setAttribute('height', spot.h);
    card.setAttribute('rx', '14');
    card.setAttribute('fill', isSelected ? '#eff6ff' : '#ffffff');
    card.setAttribute('stroke', isSelected ? '#2563eb' : '#94a3b8');
    card.setAttribute('stroke-width', isSelected ? '3' : '2');
    g.appendChild(card);

    const titleText = document.createElementNS(svgNS, 'text');
    titleText.setAttribute('x', spot.x + spot.w / 2);
    titleText.setAttribute('y', spot.y + 18);
    titleText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    titleText.setAttribute('font-size', '13');
    titleText.setAttribute('font-weight', '700');
    titleText.setAttribute('fill', isSelected ? '#1e40af' : '#334155');
    titleText.setAttribute('text-anchor', 'middle');
    titleText.setAttribute('dominant-baseline', 'central');
    titleText.textContent = spot.label;
    g.appendChild(titleText);

    spot.groups.forEach((grp, idx) => {
      const trayH = spot.groups.length === 4 ? 38 : 54;
      const tray = document.createElementNS(svgNS, 'rect');
      tray.setAttribute('x', spot.x + 8);
      tray.setAttribute('y', grp.y);
      tray.setAttribute('width', spot.w - 16);
      tray.setAttribute('height', trayH);
      tray.setAttribute('rx', '8');
      tray.setAttribute('fill', isSelected ? '#dbeafe' : '#f1f5f9');
      tray.setAttribute('stroke', isSelected ? '#93c5fd' : '#cbd5e1');
      tray.setAttribute('stroke-width', '1.5');
      g.appendChild(tray);

      const stickerW = 12;
      const stickerH = 16;
      const gap = 3;
      const totalW = grp.count * stickerW + (grp.count - 1) * gap;
      const startX = spot.x + (spot.w - totalW) / 2;
      const startY = grp.y + (trayH - stickerH) / 2;

      for (let i = 0; i < grp.count; i++) {
        const sx = startX + i * (stickerW + gap);
        const stShadow = document.createElementNS(svgNS, 'rect');
        stShadow.setAttribute('x', sx);
        stShadow.setAttribute('y', startY + 2);
        stShadow.setAttribute('width', stickerW);
        stShadow.setAttribute('height', stickerH);
        stShadow.setAttribute('rx', '3');
        stShadow.setAttribute('fill', '#1e3a8a');
        g.appendChild(stShadow);

        const st = document.createElementNS(svgNS, 'rect');
        st.setAttribute('x', sx);
        st.setAttribute('y', startY);
        st.setAttribute('width', stickerW);
        st.setAttribute('height', stickerH);
        st.setAttribute('rx', '3');
        st.setAttribute('fill', '#2563eb');
        st.setAttribute('stroke', '#ffffff');
        st.setAttribute('stroke-width', '1');
        g.appendChild(st);
      }
    });

    g.addEventListener('click', () => {
      helpers.playSound('click');
      state.selectedHotspot = spot.id;
      onInteract(Object.assign({}, state));
      draw();
    });

    svg.appendChild(g);
  });
}

draw();
containerEl.appendChild(svg);
},
      validate: function(state) {
if (!state || !state.selectedHotspot) {
  return {
    isCorrect: false,
    title: 'Selecione um arranjo',
    message: 'Toque em um dos três arranjos na tela para indicar como repartir as 12 figurinhas.'
  };
}
if (state.selectedHotspot === 'spot-2') {
  return {
    isCorrect: true,
    title: 'Divisão perfeita',
    message: 'Como o número de baixo é 3, precisamos de exatamente 3 grupos idênticos. Ao dividir 12 figurinhas em 3 montes de mesmo tamanho, cada monte fica com 4 figurinhas. Portanto, 1/3 de 12 equivale a 4.'
  };
}
if (state.selectedHotspot === 'spot-1') {
  return {
    isCorrect: false,
    title: 'Observe o tamanho dos grupos',
    message: 'Em uma fração, todas as partes precisam ter rigorosamente o mesmo tamanho. Conte as figurinhas em cada monte e veja se todos ficaram com a mesma quantidade.'
  };
}
if (state.selectedHotspot === 'spot-3') {
  return {
    isCorrect: false,
    title: 'Atenção ao número de montes',
    message: 'Para encontrar 1/3, queremos 3 montes iguais. O arranjo selecionado formou 4 montes. Qual dos arranjos cria exatamente 3 grupos?'
  };
}
return {
  isCorrect: false,
  title: 'Verifique a organização',
  message: 'Lembre-se: o número de baixo da fração indica em quantos grupos iguais o total de 12 figurinhas deve ser repartido.'
};
}
    },
    {
      stepId: "step-2-juntando-os-montes",
      stepType: "hotspot_click",
      title: "Pegando as partes desejadas",
      pedagogicalIntent: "Descobrir que o numerador atua como um coletor de partes: após repartir o total, pegamos a quantidade indicada de montes para achar o valor da fração.",
      hook: "Já sabemos que cada um dos 3 montes tem 4 figurinhas. Mas o nosso objetivo é encontrar 2/3 do pacote.",
      instruction: "Se 1/3 é apenas 1 monte de 4 figurinhas, toque no par de montes para juntar 2/3 das figurinhas.",
      fillBlankTarget: "",
      initialState: {"selectedHotspots": [], "selectedCount": 0},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
if (!Array.isArray(state.selectedHotspots)) {
  state.selectedHotspots = [];
}

const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 250');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '500px';
svg.style.display = 'block';
svg.style.margin = '0 auto';
svg.style.overflow = 'visible';

const montes = [
  { id: 'monte-a', x: 14, y: 20, w: 106, h: 175, label: '1/3' },
  { id: 'monte-b', x: 137, y: 20, w: 106, h: 175, label: '1/3' },
  { id: 'monte-c', x: 260, y: 20, w: 106, h: 175, label: '1/3' }
];

function draw() {
  svg.innerHTML = '';

  montes.forEach((m, index) => {
    const isSelected = state.selectedHotspots.includes(m.id);
    const g = document.createElementNS(svgNS, 'g');
    g.setAttribute('class', 'hotspot-zone' + (isSelected ? ' selected' : ''));
    g.setAttribute('data-hotspot-id', m.id);
    g.style.cursor = 'pointer';

    const shadow = document.createElementNS(svgNS, 'rect');
    shadow.setAttribute('x', m.x);
    shadow.setAttribute('y', m.y + 5);
    shadow.setAttribute('width', m.w);
    shadow.setAttribute('height', m.h);
    shadow.setAttribute('rx', '16');
    shadow.setAttribute('fill', isSelected ? '#1e40af' : '#cbd5e1');
    g.appendChild(shadow);

    const card = document.createElementNS(svgNS, 'rect');
    card.setAttribute('x', m.x);
    card.setAttribute('y', m.y);
    card.setAttribute('width', m.w);
    card.setAttribute('height', m.h);
    card.setAttribute('rx', '16');
    card.setAttribute('fill', isSelected ? '#eff6ff' : '#ffffff');
    card.setAttribute('stroke', isSelected ? '#2563eb' : '#94a3b8');
    card.setAttribute('stroke-width', isSelected ? '3' : '2');
    g.appendChild(card);

    const badge = document.createElementNS(svgNS, 'rect');
    badge.setAttribute('x', m.x + 28);
    badge.setAttribute('y', m.y + 12);
    badge.setAttribute('width', 50);
    badge.setAttribute('height', 24);
    badge.setAttribute('rx', '12');
    badge.setAttribute('fill', isSelected ? '#2563eb' : '#f1f5f9');
    g.appendChild(badge);

    const badgeText = document.createElementNS(svgNS, 'text');
    badgeText.setAttribute('x', m.x + m.w / 2);
    badgeText.setAttribute('y', m.y + 24);
    badgeText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    badgeText.setAttribute('font-size', '14');
    badgeText.setAttribute('font-weight', '700');
    badgeText.setAttribute('fill', isSelected ? '#ffffff' : '#475569');
    badgeText.setAttribute('text-anchor', 'middle');
    badgeText.setAttribute('dominant-baseline', 'central');
    badgeText.textContent = m.label;
    g.appendChild(badgeText);

    const positions = [
      { dx: 20, dy: 48 },
      { dx: 58, dy: 48 },
      { dx: 20, dy: 104 },
      { dx: 58, dy: 104 }
    ];

    positions.forEach(pos => {
      const sx = m.x + pos.dx;
      const sy = m.y + pos.dy;

      const stShadow = document.createElementNS(svgNS, 'rect');
      stShadow.setAttribute('x', sx);
      stShadow.setAttribute('y', sy + 3);
      stShadow.setAttribute('width', 28);
      stShadow.setAttribute('height', 38);
      stShadow.setAttribute('rx', '5');
      stShadow.setAttribute('fill', isSelected ? '#1e3a8a' : '#64748b');
      g.appendChild(stShadow);

      const st = document.createElementNS(svgNS, 'rect');
      st.setAttribute('x', sx);
      st.setAttribute('y', sy);
      st.setAttribute('width', 28);
      st.setAttribute('height', 38);
      st.setAttribute('rx', '5');
      st.setAttribute('fill', isSelected ? '#2563eb' : '#94a3b8');
      st.setAttribute('stroke', '#ffffff');
      st.setAttribute('stroke-width', '1.5');
      g.appendChild(st);

      const star = document.createElementNS(svgNS, 'circle');
      star.setAttribute('cx', sx + 14);
      star.setAttribute('cy', sy + 19);
      star.setAttribute('r', '5');
      star.setAttribute('fill', isSelected ? '#93c5fd' : '#e2e8f0');
      g.appendChild(star);
    });

    const countLabel = document.createElementNS(svgNS, 'text');
    countLabel.setAttribute('x', m.x + m.w / 2);
    countLabel.setAttribute('y', m.y + 158);
    countLabel.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    countLabel.setAttribute('font-size', '14');
    countLabel.setAttribute('font-weight', '700');
    countLabel.setAttribute('fill', isSelected ? '#1e40af' : '#64748b');
    countLabel.setAttribute('text-anchor', 'middle');
    countLabel.setAttribute('dominant-baseline', 'central');
    countLabel.textContent = '4 figurinhas';
    g.appendChild(countLabel);

    g.addEventListener('click', () => {
      helpers.playSound('click');
      const idx = state.selectedHotspots.indexOf(m.id);
      if (idx >= 0) {
        state.selectedHotspots.splice(idx, 1);
      } else {
        state.selectedHotspots.push(m.id);
      }
      state.selectedCount = state.selectedHotspots.length;
      state.selectedHotspot = state.selectedHotspots[0] || null;
      onInteract(Object.assign({}, state));
      draw();
    });

    svg.appendChild(g);
  });

  const summaryBg = document.createElementNS(svgNS, 'rect');
  summaryBg.setAttribute('x', '65');
  summaryBg.setAttribute('y', '210');
  summaryBg.setAttribute('width', '250');
  summaryBg.setAttribute('height', '34');
  summaryBg.setAttribute('rx', '10');
  summaryBg.setAttribute('fill', '#f8fafc');
  summaryBg.setAttribute('stroke', '#cbd5e1');
  summaryBg.setAttribute('stroke-width', '1.5');
  svg.appendChild(summaryBg);

  const totalStickers = (state.selectedCount || 0) * 4;
  const summaryTxt = document.createElementNS(svgNS, 'text');
  summaryTxt.setAttribute('x', '190');
  summaryTxt.setAttribute('y', '227');
  summaryTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  summaryTxt.setAttribute('font-size', '15');
  summaryTxt.setAttribute('font-weight', '700');
  summaryTxt.setAttribute('fill', '#0f172a');
  summaryTxt.setAttribute('text-anchor', 'middle');
  summaryTxt.setAttribute('dominant-baseline', 'central');
  summaryTxt.textContent = 'Selecionado: ' + (state.selectedCount || 0) + '/3 (' + totalStickers + ' figurinhas)';
  svg.appendChild(summaryTxt);
}

draw();
containerEl.appendChild(svg);
},
      validate: function(state) {
const count = state && typeof state.selectedCount === 'number' ? state.selectedCount : (Array.isArray(state.selectedHotspots) ? state.selectedHotspots.length : 0);
if (count === 0) {
  return {
    isCorrect: false,
    title: 'Selecione os montes',
    message: 'Toque nos cartões de montes para reunir a fração desejada do pacote.'
  };
}
if (count === 2) {
  return {
    isCorrect: true,
    title: 'Contagem exata',
    message: 'Cada monte tem 4 figurinhas. Quando você junta 2 montes, você reúne 4 mais 4, totalizando 8 figurinhas. Logo, 2/3 de 12 figurinhas são exatamente 8 figurinhas.'
  };
}
if (count === 1) {
  return {
    isCorrect: false,
    title: 'Falta um monte',
    message: 'Apenas um monte representa 1/3 do pacote. O número superior da fração pede 2 dessas partes. Quantos montes você deve juntar?'
  };
}
if (count === 3) {
  return {
    isCorrect: false,
    title: 'Pacote completo',
    message: 'Pegar os 3 montes significa levar o pacote inteiro, ou seja, 3/3. Nós queremos separar apenas 2 dessas 3 partes.'
  };
}
return {
  isCorrect: false,
  title: 'Verifique a seleção',
  message: 'Para encontrar 2/3, precisamos reunir exatamente 2 dos 3 montes disponíveis na tela.'
};
}
    },
    {
      stepId: "step-3-o-papel-de-cada-numero",
      stepType: "multiple_choice",
      title: "A dupla de comandos",
      pedagogicalIntent: "Desconstruir a ideia de que frações são números misteriosos, consolidando a função de cada termo: o número de baixo divide em partes iguais, e o número de cima multiplica o valor de cada parte.",
      hook: "Percebeu como o cálculo aconteceu em duas etapas simples e diretas?",
      instruction: "Pense no que fizemos com o pacote de 12 figurinhas para calcular 2/3 e selecione a regra que resume perfeitamente esse caminho.",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 140');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '480px';
svg.style.display = 'block';
svg.style.margin = '0 auto 14px auto';

svg.innerHTML = `
  <defs>
    <marker id="arrow-step3" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>
  <!-- Bloco 12 -->
  <rect x="14" y="44" width="72" height="60" rx="14" fill="#0f172a" />
  <rect x="14" y="38" width="72" height="60" rx="14" fill="#1e293b" stroke="#334155" stroke-width="2" />
  <text x="50" y="68" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">12</text>
  <text x="50" y="116" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#475569" text-anchor="middle" dominant-baseline="central">Total</text>

  <!-- Seta 1: Divisão -->
  <line x1="94" y1="68" x2="144" y2="68" stroke="#2563eb" stroke-width="3" marker-end="url(#arrow-step3)" />
  <rect x="98" y="26" width="42" height="26" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5" />
  <text x="119" y="39" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#1e40af" text-anchor="middle" dominant-baseline="central">÷ 3</text>

  <!-- Bloco 4 -->
  <rect x="154" y="44" width="72" height="60" rx="14" fill="#94a3b8" />
  <rect x="154" y="38" width="72" height="60" rx="14" fill="#f8fafc" stroke="#64748b" stroke-width="2" />
  <text x="190" y="68" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">4</text>
  <text x="190" y="116" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#475569" text-anchor="middle" dominant-baseline="central">1 parte</text>

  <!-- Seta 2: Multiplicação -->
  <line x1="234" y1="68" x2="284" y2="68" stroke="#2563eb" stroke-width="3" marker-end="url(#arrow-step3)" />
  <rect x="238" y="26" width="42" height="26" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5" />
  <text x="259" y="39" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#1e40af" text-anchor="middle" dominant-baseline="central">× 2</text>

  <!-- Bloco 8 -->
  <rect x="294" y="44" width="72" height="60" rx="14" fill="#1e40af" />
  <rect x="294" y="38" width="72" height="60" rx="14" fill="#2563eb" stroke="#93c5fd" stroke-width="2" />
  <text x="330" y="68" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">8</text>
  <text x="330" y="116" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#1e40af" text-anchor="middle" dominant-baseline="central">2 partes</text>
`;
containerEl.appendChild(svg);

const options = [
  {
    id: 'opt-1',
    text: 'Dividimos pelo número de baixo (3) e multiplicamos o resultado pelo de cima (2).'
  },
  {
    id: 'opt-2',
    text: 'Somamos os dois números da fração (2 + 3) e subtraímos do total de figurinhas.'
  },
  {
    id: 'opt-3',
    text: 'Multiplicamos 12 por 3 e depois dividimos tudo por 2.'
  },
  {
    id: 'opt-4',
    text: 'Apenas diminuímos 2 figurinhas de cada um dos 3 grupos.'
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
    title: 'Raciocínio certeiro',
    message: 'Primeiro dividimos 12 pelo de baixo para descobrir o tamanho de 1 parte (12 ÷ 3 = 4). Depois multiplicamos pelo de cima para juntar a quantidade de partes que queríamos (4 × 2 = 8).'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Cuidado com a inversão',
    message: 'Lembre-se da ordem em que arrumamos as figurinhas: primeiro repartimos o pacote em 3 montes menores, ou seja, dividimos por 3 antes de multiplicar pelas partes escolhidas.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Pense nas ações realizadas',
    message: 'Nós não somamos 2 com 3. Nós usamos o 3 para fatiar o grupo em pedaços e o 2 para escolher quantos pedaços pegaríamos.'
  };
}
return {
  isCorrect: false,
  title: 'Revise o caminho',
  message: 'Lembre-se: o número de baixo repartiu as 12 figurinhas, e o número de cima definiu quantos montes nós juntamos.'
};
}
    },
    {
      stepId: "step-4-sintese-visual",
      stepType: "conceptual_screen",
      title: "A máquina de dois passos",
      pedagogicalIntent: "Fixar a síntese visual do método dos dois passos por meio de uma representação gráfica memorável que ancora o papel do numerador e do denominador.",
      hook: "Calcular uma fração de qualquer quantidade segue sempre essa mesma coreografia mental.",
      instruction: "Observe como os dois números da fração trabalham em equipe para transformar o total inicial no resultado desejado.",
      fillBlankTarget: "",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '500px';
svg.style.display = 'block';
svg.style.margin = '0 auto 14px auto';

svg.innerHTML = `
  <!-- Sombra de base da Máquina Editorial Flat -->
  <rect x="18" y="24" width="344" height="216" rx="24" fill="#0f172a" />
  <!-- Chassi Principal -->
  <rect x="18" y="16" width="344" height="216" rx="24" fill="#1e293b" stroke="#334155" stroke-width="2.5" />
  <!-- Painel Frontal Interno -->
  <rect x="30" y="28" width="320" height="192" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2" />

  <!-- LEDs de Status no Topo -->
  <circle cx="50" cy="46" r="5" fill="#10b981" />
  <circle cx="66" cy="46" r="5" fill="#f59e0b" />
  <circle cx="82" cy="46" r="5" fill="#2563eb" />
  <text x="200" y="46" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#475569" text-anchor="middle" dominant-baseline="central">OPERADOR DE FRAÇÃO: 2/3 DE 12</text>

  <!-- Entrada: Total 12 -->
  <rect x="42" y="74" width="68" height="102" rx="12" fill="#cbd5e1" />
  <rect x="42" y="70" width="68" height="102" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2" />
  <text x="76" y="92" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle" dominant-baseline="central">TOTAL</text>
  <text x="76" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">12</text>
  <rect x="54" y="146" width="44" height="14" rx="4" fill="#eff6ff" />
  <text x="76" y="153" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">INÍCIO</text>

  <!-- Módulo 1: Denominador Divide -->
  <rect x="122" y="74" width="112" height="46" rx="10" fill="#1e40af" />
  <rect x="122" y="70" width="112" height="46" rx="10" fill="#2563eb" />
  <text x="178" y="86" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">1º PASSO: ÷ 3</text>
  <text x="178" y="103" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#dbeafe" text-anchor="middle" dominant-baseline="central">4 por monte</text>

  <!-- Módulo 2: Numerador Multiplica -->
  <rect x="122" y="130" width="112" height="46" rx="10" fill="#b45309" />
  <rect x="122" y="126" width="112" height="46" rx="10" fill="#f59e0b" />
  <text x="178" y="142" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">2º PASSO: × 2</text>
  <text x="178" y="159" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#fef3c7" text-anchor="middle" dominant-baseline="central">Junta 2 montes</text>

  <!-- Saída: Visor Digital Resultado 8 -->
  <rect x="246" y="74" width="92" height="102" rx="12" fill="#0f172a" />
  <rect x="246" y="70" width="92" height="102" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5" />
  <text x="292" y="92" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#1e40af" text-anchor="middle" dominant-baseline="central">RESULTADO</text>
  <text x="292" y="124" font-family="system-ui, -apple-system, sans-serif" font-size="32" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">8</text>
  <rect x="258" y="146" width="68" height="16" rx="5" fill="#2563eb" />
  <text x="292" y="154" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">FIGURINHAS</text>

  <!-- Barra Inferior de Resumo -->
  <rect x="42" y="188" width="296" height="22" rx="6" fill="#e2e8f0" />
  <text x="190" y="199" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#1e293b" text-anchor="middle" dominant-baseline="central">(12 ÷ 3) × 2 = 4 × 2 = 8</text>
`;
containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.textContent = 'Regra dos dois passos: o número de baixo (denominador) divide o total em partes iguais, e o número de cima (numerador) multiplica o valor de uma parte.';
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
      stepId: "step-5-desafio-pratico-final",
      stepType: "fill_in_the_blank",
      title: "Hora da troca",
      pedagogicalIntent: "Aplicar de forma autônoma o algoritmo mental recém-construído (dividir pelo de baixo e multiplicar pelo de cima) em uma nova quantidade do mesmo contexto, comprovando o domínio da habilidade.",
      hook: "Seu amigo tem um pacote maior com 20 figurinhas e concordou em trocar 3/4 delas com você.",
      instruction: "Quantas figurinhas você vai receber ao pegar 3/4 desse pacote com 20 figurinhas? Digite apenas o número final obtido.",
      fillBlankTarget: "15",
      initialState: {"input_value": "", "error_count": 0},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 210');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '480px';
svg.style.display = 'block';
svg.style.margin = '0 auto 14px auto';

let stickersSvg = '';
const cols = 5;
const rows = 4;
const startX = 65;
const startY = 26;
const gapX = 54;
const gapY = 32;

for (let r = 0; r < rows; r++) {
  for (let c = 0; c < cols; c++) {
    const x = startX + c * gapX;
    const y = startY + r * gapY;
    stickersSvg += `<rect x="${x}" y="${y + 2}" width="32" height="22" rx="5" fill="#1e3a8a" />`;
    stickersSvg += `<rect x="${x}" y="${y}" width="32" height="22" rx="5" fill="#2563eb" stroke="#ffffff" stroke-width="1.5" />`;
    stickersSvg += `<circle cx="${x + 16}" cy="${y + 11}" r="4" fill="#93c5fd" />`;
  }
}

svg.innerHTML = `
  <rect x="24" y="14" width="332" height="186" rx="18" fill="#cbd5e1" />
  <rect x="24" y="10" width="332" height="186" rx="18" fill="#ffffff" stroke="#94a3b8" stroke-width="2" />
  ${stickersSvg}
  <rect x="50" y="158" width="280" height="28" rx="8" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.5" />
  <text x="190" y="172" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#1e40af" text-anchor="middle" dominant-baseline="central">Quanto é 3/4 de 20 figurinhas?</text>
`;
containerEl.appendChild(svg);

const inputWrap = document.createElement('div');
inputWrap.style.display = 'flex';
inputWrap.style.justifyContent = 'center';
inputWrap.style.alignItems = 'center';
inputWrap.style.marginTop = '8px';

const input = document.createElement('input');
input.type = 'text';
input.inputMode = 'numeric';
input.placeholder = 'Digite a quantidade...';
input.value = state.input_value || '';
input.style.width = '220px';
input.style.minHeight = '50px';
input.style.padding = '8px 16px';
input.style.fontSize = '20px';
input.style.fontWeight = '700';
input.style.textAlign = 'center';
input.style.color = '#0f172a';
input.style.backgroundColor = '#ffffff';
input.style.border = '2px solid #cbd5e1';
input.style.borderRadius = '12px';
input.style.outline = 'none';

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
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    document.getElementById('btnCheckAnswer')?.click();
  }
});

inputWrap.appendChild(input);
containerEl.appendChild(inputWrap);
},
      validate: function(state) {
const rawVal = (state.input_value || state.input || '').trim().toLowerCase();
const normalizedVal = rawVal.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

if (!normalizedVal) {
  return {
    isCorrect: false,
    title: 'Digite um valor',
    message: 'Insira o número de figurinhas correspondente a 3/4 de 20 no campo acima.'
  };
}

if (normalizedVal === '15') {
  return {
    isCorrect: true,
    title: 'Cálculo perfeito',
    message: 'Você dividiu 20 por 4 para descobrir que cada parte tem 5 figurinhas (20 ÷ 4 = 5). Em seguida, juntou 3 dessas partes (5 × 3 = 15). Você conquistou 15 figurinhas.'
  };
}

state.error_count = (state.error_count || 0) + 1;

if (state.error_count >= 3) {
  return {
    isCorrect: false,
    advance: true,
    title: 'Resposta Correta',
    message: 'A resposta correta é: 15. Primeiro dividimos as 20 figurinhas pelo denominador 4 para encontrar o valor de cada parte (20 ÷ 4 = 5). Depois multiplicamos pelo numerador 3 para reunir as três partes (5 × 3 = 15).'
  };
}

if (normalizedVal === '5') {
  return {
    isCorrect: false,
    title: 'Você encontrou o tamanho de um grupo',
    message: 'Dividir 20 por 4 resulta em 5, o que equivale a 1/4 do pacote. Como o amigo prometeu 3/4, quantas figurinhas dão 3 grupos de 5?'
  };
}

if (normalizedVal === '10') {
  return {
    isCorrect: false,
    title: 'Essa seria a metade',
    message: '10 figurinhas correspondem à metade do pacote (2/4). Lembre-se de calcular 3 montes com 5 figurinhas cada.'
  };
}

return {
  isCorrect: false,
  title: 'Use os dois passos',
  message: 'Primeiro divida 20 pelo número de baixo (4) para achar o valor de cada monte. Depois multiplique esse valor pelo número de cima (3).'
};
}
    }
  ]
};
