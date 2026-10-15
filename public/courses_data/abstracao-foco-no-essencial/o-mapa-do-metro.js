/**
 * Módulo de Lição Interativa: O Mapa do Metrô: Ignorar para Compreender
 * Curso: abstracao-foco-no-essencial
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "abstracao-foco-no-essencial",
  lessonId: "o-mapa-do-metro",
  title: "O Mapa do Metrô: Ignorar para Compreender",
  description: "Compreenda por que um diagrama esquemático sem curvas geográficas reais é muito mais eficiente para navegar nos trilhos do que um mapa com excesso de detalhes.",
  steps: [
    {
      stepId: "step-1-o-passageiro-com-pressa",
      stepType: "multiple_choice",
      title: "O passageiro com pressa",
      hook: "Imagine entrar em uma estação movimentada e ter apenas alguns segundos para saber onde descer.",
      instruction: "Qual das seguintes informações é indispensável para um passageiro saber quando desembarcar do trem?",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.setAttribute('width', '100%');
svg.setAttribute('height', 'auto');

svg.innerHTML = `
  <!-- Divisor central tracejado -->
  <line x1="190" y1="20" x2="190" y2="220" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5,5" />

  <!-- Lado Esquerdo: Foto Aérea / Satélite Complexo -->
  <g>
    <!-- Rio e Ruas Sinuosas -->
    <path d="M 15 45 Q 60 25, 95 85 T 175 135" fill="none" stroke="#cbd5e1" stroke-width="14" stroke-linecap="round" />
    <path d="M 25 190 Q 80 140, 110 175 T 170 70" fill="none" stroke="#94a3b8" stroke-width="6" stroke-linecap="round" />
    <path d="M 15 115 L 175 115" fill="none" stroke="#cbd5e1" stroke-width="4" />
    <path d="M 75 30 L 105 210" fill="none" stroke="#cbd5e1" stroke-width="4" />

    <!-- Telhados / Quadras -->
    <rect x="25" y="55" width="28" height="20" rx="3" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" transform="rotate(-12 39 65)" />
    <rect x="115" y="40" width="34" height="24" rx="3" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" transform="rotate(18 132 52)" />
    <rect x="30" y="130" width="32" height="22" rx="3" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" transform="rotate(8 46 141)" />
    <rect x="120" y="155" width="38" height="26" rx="3" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" transform="rotate(-8 139 168)" />

    <!-- Árvores -->
    <circle cx="65" cy="95" r="8" fill="#94a3b8" opacity="0.6" />
    <circle cx="150" cy="95" r="10" fill="#64748b" opacity="0.5" />
    <circle cx="85" cy="190" r="9" fill="#94a3b8" opacity="0.6" />
    <circle cx="45" cy="195" r="7" fill="#64748b" opacity="0.5" />

    <!-- Linha subterrânea camuflada -->
    <path d="M 20 155 Q 70 110, 100 125 T 170 95" fill="none" stroke="#64748b" stroke-width="2.5" stroke-dasharray="4,4" />
  </g>

  <!-- Lado Direito: Diagrama Esquemático Limpo -->
  <g>
    <line x1="225" y1="120" x2="345" y2="120" stroke="#2563eb" stroke-width="6" stroke-linecap="round" />
    
    <circle cx="225" cy="120" r="11" fill="#ffffff" stroke="#2563eb" stroke-width="4" />
    <circle cx="285" cy="120" r="11" fill="#ffffff" stroke="#2563eb" stroke-width="4" />
    <circle cx="345" cy="120" r="11" fill="#ffffff" stroke="#2563eb" stroke-width="4" />

    <text x="225" y="88" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">A</text>
    <text x="285" y="88" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">B</text>
    <text x="345" y="88" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">C</text>
  </g>
`;
containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'A ordem das estações e em qual conexão trocar de linha.' },
  { id: 'opt-2', text: 'A profundidade exata dos túneis e a vegetação na superfície.' },
  { id: 'opt-3', text: 'A curvatura milimétrica das avenidas por onde o trem passa por baixo.' }
];

const grid = document.createElement('div');
grid.className = 'options-grid';
options.forEach(opt => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'option-card' + (state.selectedOption === opt.id ? ' selected' : '');
  btn.innerHTML = '<span class="option-indicator"></span><span class="option-text">' + opt.text + '</span>';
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
    title: 'Foco certeiro',
    message: 'Debaixo da terra, saber quais estações vêm antes e depois é tudo o que direciona a viagem. As árvores e curvas da superfície não alteram a sequência dos trilhos.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Pense no objetivo',
    message: 'Saber a profundidade do túnel muda a decisão de qual porta usar ou em qual estação descer para chegar ao destino?'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Considere o movimento do trem',
    message: 'O passageiro precisa guiar o trem como se fosse um carro, ou o veículo segue trilhos fixos que tornam irrelevante o desenho da rua acima?'
  };
}
return {
  isCorrect: false,
  title: 'Reavalie a necessidade',
  message: 'Identifique apenas o que realmente decide o trajeto de quem está dentro do vagão.'
};
}
    },
    {
      stepId: "step-2-ajustando-a-lente",
      stepType: "svg_interactive",
      title: "Filtrando o excesso",
      hook: "Mais informação nem sempre significa maior facilidade para tomar decisões.",
      instruction: "Mova o seletor de foco até a visualização que permite contar as estações entre o início e o fim no menor tempo possível.",
      initialState: {"slider_value": 1},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.setAttribute('width', '100%');
svg.setAttribute('height', 'auto');
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

const currentVal = state.slider_value || 1;
const positions = { 1: 70, 2: 190, 3: 310 };

svg.innerHTML = `
  <!-- Camada 1: Prédios, Quadras e Rios Densos (Visível apenas no nível 1) -->
  <g id="layer-urban" style="transition: opacity 0.25s ease; opacity: ${currentVal === 1 ? '1' : '0'}; pointer-events: none;">
    <!-- Rio Largo -->
    <path d="M 15 25 Q 110 80, 175 130 T 365 165" fill="none" stroke="#cbd5e1" stroke-width="22" stroke-linecap="round" />
    <!-- Quadras e Edifícios -->
    <polygon points="30,40 85,35 90,75 35,85" fill="#94a3b8" opacity="0.65" />
    <polygon points="115,25 180,30 170,70 110,60" fill="#64748b" opacity="0.5" />
    <polygon points="205,25 275,40 265,85 195,75" fill="#94a3b8" opacity="0.65" />
    <polygon points="290,35 350,30 355,80 285,75" fill="#64748b" opacity="0.55" />
    <polygon points="25,115 95,120 85,165 20,155" fill="#64748b" opacity="0.55" />
    <polygon points="115,105 175,115 165,165 105,155" fill="#94a3b8" opacity="0.65" />
    <polygon points="200,110 270,100 280,155 210,160" fill="#64748b" opacity="0.5" />
    <polygon points="295,105 360,115 350,160 290,150" fill="#94a3b8" opacity="0.65" />
  </g>

  <!-- Camada 2: Malha de Ruas Sinuosas (Visível nos níveis 1 e 2) -->
  <g id="layer-streets" style="transition: opacity 0.25s ease; opacity: ${currentVal <= 2 ? '1' : '0'}; pointer-events: none;">
    <path d="M 15 65 Q 95 20, 185 95 T 365 55" fill="none" stroke="#94a3b8" stroke-width="5" stroke-linecap="round" />
    <path d="M 15 140 Q 115 175, 205 85 T 365 130" fill="none" stroke="#94a3b8" stroke-width="5" stroke-linecap="round" />
    <path d="M 75 15 Q 110 95, 65 170" fill="none" stroke="#cbd5e1" stroke-width="4" stroke-dasharray="6,4" />
    <path d="M 195 15 Q 160 95, 215 170" fill="none" stroke="#cbd5e1" stroke-width="4" stroke-dasharray="6,4" />
    <path d="M 295 15 Q 325 95, 285 170" fill="none" stroke="#cbd5e1" stroke-width="4" stroke-dasharray="6,4" />

    <!-- Linha do Metrô Sinuosa e Camuflada nos níveis 1 e 2 -->
    <path d="M 55 115 C 105 45, 130 150, 145 95 C 165 40, 210 145, 235 95 C 260 45, 295 135, 325 85" fill="none" stroke="#475569" stroke-width="4" />
    <circle cx="55" cy="115" r="6" fill="#f8fafc" stroke="#475569" stroke-width="2.5" />
    <circle cx="145" cy="95" r="6" fill="#f8fafc" stroke="#475569" stroke-width="2.5" />
    <circle cx="235" cy="95" r="6" fill="#f8fafc" stroke="#475569" stroke-width="2.5" />
    <circle cx="325" cy="85" r="6" fill="#f8fafc" stroke="#475569" stroke-width="2.5" />
  </g>

  <!-- Camada 3: Diagrama Esquemático Limpo (Visível apenas no nível 3) -->
  <g id="layer-schematic" style="transition: opacity 0.25s ease; opacity: ${currentVal === 3 ? '1' : '0'}; pointer-events: none;">
    <line x1="55" y1="95" x2="325" y2="95" stroke="#334155" stroke-width="6" stroke-linecap="round" />
    
    <circle cx="55" cy="95" r="11" fill="#ffffff" stroke="#2563eb" stroke-width="4" />
    <circle cx="145" cy="95" r="11" fill="#ffffff" stroke="#2563eb" stroke-width="4" />
    <circle cx="235" cy="95" r="11" fill="#ffffff" stroke="#2563eb" stroke-width="4" />
    <circle cx="325" cy="95" r="11" fill="#ffffff" stroke="#2563eb" stroke-width="4" />

    <text x="55" y="62" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">A</text>
    <text x="145" y="62" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">B</text>
    <text x="235" y="62" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">C</text>
    <text x="325" y="62" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">D</text>
  </g>

  <!-- Trilho do Slider na Base -->
  <g>
    <line x1="70" y1="210" x2="310" y2="210" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round" />
    
    <!-- Marcadores e Áreas de Toque de 48px para cada nível -->
    <g class="step-target" data-val="1" style="cursor: pointer;">
      <circle cx="70" cy="210" r="24" fill="transparent" />
      <circle cx="70" cy="210" r="6" fill="#94a3b8" />
      <text x="70" y="242" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#64748b" text-anchor="middle" dominant-baseline="central">1</text>
    </g>

    <g class="step-target" data-val="2" style="cursor: pointer;">
      <circle cx="190" cy="210" r="24" fill="transparent" />
      <circle cx="190" cy="210" r="6" fill="#94a3b8" />
      <text x="190" y="242" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#64748b" text-anchor="middle" dominant-baseline="central">2</text>
    </g>

    <g class="step-target" data-val="3" style="cursor: pointer;">
      <circle cx="310" cy="210" r="24" fill="transparent" />
      <circle cx="310" cy="210" r="6" fill="#94a3b8" />
      <text x="310" y="242" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#64748b" text-anchor="middle" dominant-baseline="central">3</text>
    </g>

    <!-- Alça Arrastável Padronizada -->
    <g id="slider-handle" transform="translate(${positions[currentVal]}, 210)" style="cursor: grab; transition: transform 0.15s ease;">
      <circle cx="0" cy="0" r="28" fill="transparent" />
      <circle cx="0" cy="0" r="24" fill="#2563eb" opacity="0.18" />
      <circle cx="0" cy="0" r="18" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
    </g>
  </g>
`;
containerEl.appendChild(svg);

const handle = svg.querySelector('#slider-handle');
const layerUrban = svg.querySelector('#layer-urban');
const layerStreets = svg.querySelector('#layer-streets');
const layerSchematic = svg.querySelector('#layer-schematic');

function updateLevel(newVal, playSnapSound) {
  const changed = state.slider_value !== newVal;
  state.slider_value = newVal;
  handle.setAttribute('transform', `translate(${positions[newVal]}, 210)`);
  layerUrban.style.opacity = newVal === 1 ? '1' : '0';
  layerStreets.style.opacity = newVal <= 2 ? '1' : '0';
  layerSchematic.style.opacity = newVal === 3 ? '1' : '0';
  if (changed && playSnapSound) {
    helpers.playSound('snap');
  }
  onInteract(Object.assign({}, state, { slider_value: newVal }));
}

svg.querySelectorAll('.step-target').forEach(el => {
  el.addEventListener('click', () => {
    const v = parseInt(el.getAttribute('data-val'), 10);
    helpers.playSound('click');
    updateLevel(v, false);
  });
});

let isDragging = false;

function getSvgX(e) {
  const rect = svg.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  return ((clientX - rect.left) / rect.width) * 380;
}

handle.addEventListener('pointerdown', (e) => {
  isDragging = true;
  handle.style.transition = 'none';
  handle.style.cursor = 'grabbing';
  handle.setPointerCapture(e.pointerId);
  helpers.playSound('grab');
});

handle.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  const x = Math.max(70, Math.min(310, getSvgX(e)));
  handle.setAttribute('transform', `translate(${x}, 210)`);

  let nearest = 1;
  if (Math.abs(x - 190) < Math.abs(x - 70)) nearest = 2;
  if (Math.abs(x - 310) < Math.abs(x - positions[nearest])) nearest = 3;

  if (nearest !== state.slider_value) {
    state.slider_value = nearest;
    layerUrban.style.opacity = nearest === 1 ? '1' : '0';
    layerStreets.style.opacity = nearest <= 2 ? '1' : '0';
    layerSchematic.style.opacity = nearest === 3 ? '1' : '0';
    helpers.playSound('tick');
    onInteract(Object.assign({}, state, { slider_value: nearest }));
  }
});

function endDrag() {
  if (!isDragging) return;
  isDragging = false;
  handle.style.transition = 'transform 0.15s ease';
  handle.style.cursor = 'grab';
  handle.setAttribute('transform', `translate(${positions[state.slider_value]}, 210)`);
  helpers.playSound('release');
}

handle.addEventListener('pointerup', endDrag);
handle.addEventListener('pointercancel', endDrag);
},
      validate: function(state) {
if (state.slider_value === 3) {
  return {
    isCorrect: true,
    title: 'Clareza visual obtida',
    message: 'Ao descartar os contornos geográficos que não ajudam na contagem das paradas, a estrutura da rota torna-se legível instantaneamente.'
  };
}
if (state.slider_value === 1) {
  return {
    isCorrect: false,
    title: 'Observe o esforço visual',
    message: 'Tente contar rapidamente as paradas no meio de tantas quadras e rios. Esse excesso de detalhes acelera ou atrasa a leitura?'
  };
}
if (state.slider_value === 2) {
  return {
    isCorrect: false,
    title: 'Ainda há ruído',
    message: 'As curvas remanescentes das ruas trazem alguma informação útil para quem apenas quer saber quantas estações faltam?'
  };
}
return {
  isCorrect: false,
  title: 'Explore os outros níveis',
  message: 'Arraste o controle para os extremos e compare qual nível remove o ruído sem perder as conexões.'
};
}
    },
    {
      stepId: "step-3-o-salto-de-harry-beck",
      stepType: "conceptual_screen",
      title: "A invenção do diagrama esquemático",
      hook: "Em 1931, um desenhista técnico de Londres chamado Harry Beck percebeu que a fidelidade geográfica atrapalhava os passageiros.",
      instruction: "Observe a comparação entre a geografia física e o diagrama de conexões antes de prosseguir.",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.setAttribute('width', '100%');
svg.setAttribute('height', 'auto');

svg.innerHTML = `
  <!-- Divisor vertical sutil -->
  <line x1="190" y1="15" x2="190" y2="225" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5,5" />

  <!-- Lado Esquerdo: Fidelidade Geográfica -->
  <g>
    <text x="95" y="28" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#475569" text-anchor="middle" dominant-baseline="central">Geografia</text>
    
    <!-- Linha serpenteante irregular com centro congestionado -->
    <path d="M 25 195 Q 45 140, 82 128 T 96 116 T 108 110 T 145 70 T 165 48" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round" />
    
    <!-- Estações aglomeradas no centro e dispersas nas pontas -->
    <circle cx="25" cy="195" r="6" fill="#f8fafc" stroke="#475569" stroke-width="2.5" />
    <circle cx="82" cy="128" r="6" fill="#f8fafc" stroke="#475569" stroke-width="2.5" />
    <circle cx="95" cy="118" r="6" fill="#f8fafc" stroke="#475569" stroke-width="2.5" />
    <circle cx="107" cy="109" r="6" fill="#f8fafc" stroke="#475569" stroke-width="2.5" />
    <circle cx="165" cy="48" r="6" fill="#f8fafc" stroke="#475569" stroke-width="2.5" />
  </g>

  <!-- Lado Direito: Topologia (Harry Beck) -->
  <g>
    <text x="285" y="28" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">Topologia</text>
    
    <!-- Linha com ângulos de 45 e 90 graus e espaçamento uniforme -->
    <path d="M 215 185 L 250 150 L 285 150 L 320 115 L 355 80" fill="none" stroke="#2563eb" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
    
    <!-- Estações perfeitamente espaçadas -->
    <circle cx="215" cy="185" r="8" fill="#ffffff" stroke="#2563eb" stroke-width="3" />
    <circle cx="250" cy="150" r="8" fill="#ffffff" stroke="#2563eb" stroke-width="3" />
    <circle cx="285" cy="150" r="8" fill="#ffffff" stroke="#2563eb" stroke-width="3" />
    <circle cx="320" cy="115" r="8" fill="#ffffff" stroke="#2563eb" stroke-width="3" />
    <circle cx="355" cy="80" r="8" fill="#ffffff" stroke="#2563eb" stroke-width="3" />
  </g>
`;
containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.textContent = 'Na fidelidade geográfica (esquerda), as distâncias reais aglomeram as estações centrais. Na topologia de Harry Beck (direita), linhas a 45° e 90° priorizam a ordem e as conexões.';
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
      stepId: "step-4-o-contexto-importa",
      stepType: "multiple_choice",
      title: "O contexto define o essencial",
      hook: "Nenhuma simplificação serve para todos os propósitos ao mesmo tempo.",
      instruction: "Imagine que agora você saiu do metrô e precisa caminhar a pé até um endereço específico na cidade. O mapa esquemático retilíneo ainda é o modelo ideal?",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.setAttribute('width', '100%');
svg.setAttribute('height', 'auto');

svg.innerHTML = `
  <!-- Bifurcação real de ruas irregulares e esquinas angulares -->
  <path d="M 155 230 L 175 140 L 65 45" fill="none" stroke="#cbd5e1" stroke-width="34" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M 175 140 L 295 85 L 345 25" fill="none" stroke="#cbd5e1" stroke-width="30" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M 175 140 L 245 195" fill="none" stroke="#cbd5e1" stroke-width="22" stroke-linecap="round" />

  <!-- Calçadas / Bordas das esquinas -->
  <path d="M 135 225 L 155 142 L 50 55" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="5,5" />
  <path d="M 192 125 L 285 72 L 330 20" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="5,5" />

  <!-- Pedestre estilizado diante da bifurcação -->
  <g transform="translate(115, 145)">
    <circle cx="0" cy="-28" r="11" fill="#334155" />
    <line x1="0" y1="-17" x2="0" y2="18" stroke="#334155" stroke-width="6" stroke-linecap="round" />
    <line x1="0" y1="18" x2="-12" y2="45" stroke="#334155" stroke-width="5" stroke-linecap="round" />
    <line x1="0" y1="18" x2="12" y2="45" stroke="#334155" stroke-width="5" stroke-linecap="round" />
    <line x1="0" y1="-6" x2="26" y2="-12" stroke="#334155" stroke-width="5" stroke-linecap="round" />
  </g>

  <!-- Folheto / Card ampliado do mapa reto de metrô nas mãos do pedestre -->
  <g transform="translate(215, 115)">
    <rect x="0" y="0" width="135" height="82" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5" />
    <line x1="22" y1="41" x2="113" y2="41" stroke="#2563eb" stroke-width="5" stroke-linecap="round" />
    <circle cx="25" cy="41" r="7" fill="#ffffff" stroke="#2563eb" stroke-width="3" />
    <circle cx="68" cy="41" r="7" fill="#ffffff" stroke="#2563eb" stroke-width="3" />
    <circle cx="110" cy="41" r="7" fill="#ffffff" stroke="#2563eb" stroke-width="3" />
  </g>

  <!-- Ponto de dúvida sobre a bifurcação -->
  <text x="175" y="75" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">?</text>
`;
containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Não, porque para andar a pé na superfície as distâncias reais e os nomes das ruas tornam-se indispensáveis.' },
  { id: 'opt-2', text: 'Sim, porque linhas retas sempre facilitam qualquer tipo de deslocamento humano.' },
  { id: 'opt-3', text: 'Sim, pois se funciona embaixo da terra, contém todas as informações da superfície.' }
];

const grid = document.createElement('div');
grid.className = 'options-grid';
options.forEach(opt => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'option-card' + (state.selectedOption === opt.id ? ' selected' : '');
  btn.innerHTML = '<span class="option-indicator"></span><span class="option-text">' + opt.text + '</span>';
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
    title: 'Conexão fundamental',
    message: 'O que consideramos detalhe irrelevante depende inteiramente do objetivo. Para o passageiro nos trilhos, a curva da rua é ruído; para o pedestre na calçada, ela é crucial.'
  };
}
if (state.selectedOption === 'opt-2' || state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Pense no pedestre',
    message: 'Se duas estações parecem próximas no diagrama reto, mas na superfície há um rio sem ponte entre elas, o diagrama esquemático foi suficiente para o caminhante?'
  };
}
return {
  isCorrect: false,
  title: 'Analise a finalidade',
  message: 'Pense no que cada tarefa exige: navegar em trilhos fechados requer a mesma informação que andar pelas esquinas de um bairro?'
};
}
    },
    {
      stepId: "step-5-o-pilar-da-abstracao",
      stepType: "fill_in_the_blank",
      title: "O pilar do pensamento computacional",
      hook: "Essa capacidade mental de filtrar detalhes desnecessários para focar apenas no que resolve o problema tem um nome fundamental.",
      instruction: "Complete a frase com o conceito que sintetiza esse processo de filtragem consciente:",
      initialState: {"inputText": ""},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.setAttribute('width', '100%');
svg.setAttribute('height', 'auto');

svg.innerHTML = `
  <defs>
    <marker id="arrow-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>

  <!-- Elementos de detalhe e ruído entrando no topo do funil -->
  <g opacity="0.85">
    <!-- Curva sinuosa -->
    <path d="M 95 25 Q 115 5, 135 28 T 165 22" fill="none" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round" />
    <!-- Pequeno prédio/quadra -->
    <rect x="180" y="14" width="24" height="20" rx="4" fill="#f8fafc" stroke="#64748b" stroke-width="2" transform="rotate(12 192 24)" />
    <!-- Árvore/folhagem -->
    <circle cx="235" cy="24" r="10" fill="#94a3b8" />
    <!-- Semáforo/textura -->
    <rect x="265" y="12" width="14" height="26" rx="4" fill="#64748b" />
    <circle cx="272" cy="19" r="3" fill="#f8fafc" />
    <circle cx="272" cy="31" r="3" fill="#f8fafc" />
  </g>

  <!-- Funil Conceitual no Centro -->
  <polygon points="75,52 305,52 220,138 220,168 160,168 160,138" fill="#f8fafc" stroke="#64748b" stroke-width="3" stroke-linejoin="round" />
  <line x1="115" y1="85" x2="265" y2="85" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5,5" />
  <line x1="145" y1="115" x2="235" y2="115" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5,5" />

  <!-- Seta indicando saída limpa -->
  <line x1="190" y1="172" x2="190" y2="196" stroke="#2563eb" stroke-width="3" marker-end="url(#arrow-blue)" />

  <!-- Modelo Essencial na Base: Três círculos conectados -->
  <g>
    <line x1="120" y1="216" x2="260" y2="216" stroke="#2563eb" stroke-width="5" stroke-linecap="round" />
    <circle cx="120" cy="216" r="9" fill="#ffffff" stroke="#2563eb" stroke-width="3.5" />
    <circle cx="190" cy="216" r="9" fill="#ffffff" stroke="#2563eb" stroke-width="3.5" />
    <circle cx="260" cy="216" r="9" fill="#ffffff" stroke="#2563eb" stroke-width="3.5" />
  </g>
`;
containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.style.marginBottom = '12px';
quoteEl.innerHTML = 'O processo de ignorar aspectos secundários de um problema para focar no que é essencial chama-se <strong>________</strong>.';
containerEl.appendChild(quoteEl);

const inputWrap = document.createElement('div');
inputWrap.style.display = 'flex';
inputWrap.style.justifyContent = 'center';
inputWrap.style.width = '100%';

const inputEl = document.createElement('input');
inputEl.type = 'text';
inputEl.placeholder = 'Digite o conceito...';
inputEl.value = state.inputText || '';
inputEl.autocomplete = 'off';
inputEl.setAttribute('aria-label', 'Conceito fundamental');
inputEl.style.width = '100%';
inputEl.style.maxWidth = '320px';
inputEl.style.minHeight = '48px';
inputEl.style.padding = '10px 16px';
inputEl.style.fontSize = '18px';
inputEl.style.fontWeight = '600';
inputEl.style.textAlign = 'center';
inputEl.style.borderRadius = '10px';
inputEl.style.border = '2px solid #94a3b8';
inputEl.style.backgroundColor = '#ffffff';
inputEl.style.color = '#1e293b';
inputEl.style.outline = 'none';
inputEl.style.transition = 'border-color 0.2s ease';

inputEl.addEventListener('focus', () => {
  inputEl.style.borderColor = '#2563eb';
});
inputEl.addEventListener('blur', () => {
  inputEl.style.borderColor = '#94a3b8';
});
inputEl.addEventListener('input', (e) => {
  state.inputText = e.target.value;
  onInteract(Object.assign({}, state, { inputText: e.target.value }));
});

inputWrap.appendChild(inputEl);
containerEl.appendChild(inputWrap);
},
      validate: function(state) {
const raw = (state.inputText || '').trim().toLowerCase();
const normalized = raw.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

if (raw === 'abstração' || raw === 'abstracao' || normalized === 'abstracao') {
  return {
    isCorrect: true,
    title: 'Conceito dominado',
    message: 'Abstração não é perder qualidade, mas sim escolher ativamente quais detalhes importam para resolver o desafio atual sem sobrecarga.'
  };
}
if (normalized === 'algoritmo' || normalized === 'decomposicao') {
  return {
    isCorrect: false,
    title: 'Outro pilar',
    message: 'Esse termo refere-se a passos ou divisão em partes menores. Qual é a palavra usada para o filtro mental que ignora detalhes irrelevantes?'
  };
}
if (normalized === 'simplificacao' || normalized === 'resumo' || normalized === 'filtragem' || normalized === 'filtro') {
  return {
    isCorrect: false,
    title: 'Quase lá no significado',
    message: 'Você descreveu perfeitamente a ideia cotidiana. Qual é o termo técnico formal desse pilar no pensamento computacional que começa com a letra A?'
  };
}
return {
  isCorrect: false,
  title: 'Reflita sobre o ato de abstrair',
  message: 'Lembre-se do termo que nomeia o ato de extrair o modelo essencial e deixar os detalhes secundários de lado.'
};
}
    }
  ]
};
