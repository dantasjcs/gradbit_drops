/**
 * Módulo de Lição Interativa: O Endereço das Frações na Reta
 * Curso: equivalencia-e-comparacao
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "equivalencia-e-comparacao",
  lessonId: "fracoes-na-reta-numerica",
  title: "O Endereço das Frações na Reta",
  description: "Descubra como levar as fatias de pizza para uma fita métrica e encontre a posição exata de cada fração entre o 0 e o 1.",
  steps: [
    {
      stepId: "step-1-esticando-a-fita",
      stepType: "conceptual_screen",
      title: "Além da fatia de pizza",
      pedagogicalIntent: "Promover a transição intuitiva do modelo circular de área para o modelo linear de comprimento, percebendo que uma unidade inteira pode ser esticada como uma linha do zero até um.",
      hook: "Até agora, pensamos em frações cortando pizzas e chocolates. Mas e se esticássemos essa mesma quantidade em uma fita métrica?",
      instruction: "Observe como uma tira inteira vai do ponto de partida 0 até a marca de chegada 1 metro.",
      fillBlankTarget: "",
      initialState: {"viewed": true},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto';

svg.innerHTML = `
  <defs>
    <marker id="arrow-right" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>

  <!-- Linhas verticais tracejadas de alinhamento -->
  <line x1="60" y1="50" x2="60" y2="165" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5,5" />
  <line x1="320" y1="50" x2="320" y2="165" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5,5" />

  <!-- Sombra 2.5D da barra inteira -->
  <rect x="60" y="48" width="260" height="42" rx="8" fill="#1e40af" />
  <!-- Barra inteira estilo Editorial Flat -->
  <rect x="60" y="44" width="260" height="42" rx="8" fill="#2563eb" stroke="#ffffff" stroke-width="2" />
  <!-- Detalhe de brilho superior -->
  <rect x="68" y="50" width="244" height="6" rx="3" fill="#93c5fd" opacity="0.4" />
  <text x="190" y="65" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">1 inteiro</text>

  <!-- Seta de medição intermediária -->
  <line x1="68" y1="114" x2="312" y2="114" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrow-right)" />

  <!-- Reta numérica principal -->
  <line x1="35" y1="160" x2="345" y2="160" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round" />
  <line x1="60" y1="160" x2="320" y2="160" stroke="#0f172a" stroke-width="5" stroke-linecap="round" />

  <!-- Marcação 0 -->
  <line x1="60" y1="144" x2="60" y2="176" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />
  <circle cx="60" cy="160" r="6" fill="#f59e0b" stroke="#ffffff" stroke-width="2" />
  <text x="60" y="204" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">0</text>

  <!-- Marcação 1 -->
  <line x1="320" y1="144" x2="320" y2="176" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />
  <circle cx="320" cy="160" r="6" fill="#2563eb" stroke="#ffffff" stroke-width="2" />
  <text x="320" y="204" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">1</text>
`;

containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.textContent = 'Na reta numérica, 1 unidade inteira é o espaço contínuo que vai exatamente do ponto 0 até a marca do 1.';
containerEl.appendChild(quote);
},
      validate: function(state) {
return { isCorrect: true, title: 'A reta é uma trilha contínua', message: 'Assim como 1 chocolate inteiro representa uma unidade completa, o espaço que vai do 0 até o 1 na reta representa o nosso trajeto inteiro.' };
}
    },
    {
      stepId: "step-2-o-ponto-medio",
      stepType: "svg_interactive",
      title: "Parada na metade do caminho",
      pedagogicalIntent: "Construir a noção de que 1/2 na reta é o ponto exato que divide a distância entre 0 e 1 em duas partes de mesmo comprimento.",
      hook: "Se você der exatamente metade de um passo de 1 metro, onde seus pés vão parar?",
      instruction: "Arraste o pino deslizante sobre a reta até posicioná-lo no ponto exato que representa 1/2.",
      fillBlankTarget: "",
      initialState: {"pinX": 96},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

const startX = 60;
const endX = 320;
const lineY = 145;
let currentX = typeof state.pinX === 'number' ? state.pinX : 96;

svg.innerHTML = `
  <!-- Trilho estendido neutro -->
  <line x1="35" y1="${lineY}" x2="345" y2="${lineY}" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round" />
  
  <!-- Segmento de 0 a 1 -->
  <line x1="${startX}" y1="${lineY}" x2="${endX}" y2="${lineY}" stroke="#334155" stroke-width="5" stroke-linecap="round" />
  
  <!-- Trecho percorrido desde o 0 -->
  <line id="active-segment" x1="${startX}" y1="${lineY}" x2="${currentX}" y2="${lineY}" stroke="#2563eb" stroke-width="6" stroke-linecap="round" />

  <!-- Marcações de extremidade -->
  <line x1="${startX}" y1="${lineY - 16}" x2="${startX}" y2="${lineY + 16}" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />
  <text x="${startX}" y="${lineY + 42}" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">0</text>

  <line x1="${endX}" y1="${lineY - 16}" x2="${endX}" y2="${lineY + 16}" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />
  <text x="${endX}" y="${lineY + 42}" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">1</text>

  <!-- Grupo do pino arrastável -->
  <g id="pin-group" style="cursor: grab;">
    <!-- Linha haste vertical -->
    <line id="pin-stem" x1="${currentX}" y1="${lineY - 40}" x2="${currentX}" y2="${lineY}" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round" />
    <!-- Ponto na reta -->
    <circle id="pin-dot" cx="${currentX}" cy="${lineY}" r="6" fill="#2563eb" stroke="#ffffff" stroke-width="2" />
    <!-- Halo da alça -->
    <circle id="pin-halo" cx="${currentX}" cy="${lineY - 46}" r="24" fill="#2563eb" opacity="0.18" />
    <!-- Alça principal -->
    <circle id="pin-head" cx="${currentX}" cy="${lineY - 46}" r="18" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
    <circle id="pin-inner" cx="${currentX}" cy="${lineY - 46}" r="5" fill="#ffffff" />
    <!-- Touch target generoso 56px -->
    <circle id="pin-touch" cx="${currentX}" cy="${lineY - 25}" r="32" fill="transparent" />
  </g>
`;

containerEl.appendChild(svg);

const activeSegment = svg.querySelector('#active-segment');
const pinStem = svg.querySelector('#pin-stem');
const pinDot = svg.querySelector('#pin-dot');
const pinHalo = svg.querySelector('#pin-halo');
const pinHead = svg.querySelector('#pin-head');
const pinInner = svg.querySelector('#pin-inner');
const pinTouch = svg.querySelector('#pin-touch');
const pinGroup = svg.querySelector('#pin-group');

function updateVisuals(x) {
  activeSegment.setAttribute('x2', x);
  pinStem.setAttribute('x1', x);
  pinStem.setAttribute('x2', x);
  pinDot.setAttribute('cx', x);
  pinHalo.setAttribute('cx', x);
  pinHead.setAttribute('cx', x);
  pinInner.setAttribute('cx', x);
  pinTouch.setAttribute('cx', x);
}

let isDragging = false;
let lastTickX = currentX;

function getSvgX(evt) {
  const rect = svg.getBoundingClientRect();
  const scaleX = 380 / rect.width;
  return (evt.clientX - rect.left) * scaleX;
}

pinGroup.addEventListener('pointerdown', (e) => {
  isDragging = true;
  pinGroup.setPointerCapture(e.pointerId);
  pinGroup.style.cursor = 'grabbing';
  helpers.playSound('grab');
});

pinGroup.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  let rawX = getSvgX(e);
  let clampedX = Math.max(startX, Math.min(endX, rawX));

  // Snap suave na metade (190) sem mudar de cor
  if (Math.abs(clampedX - 190) <= 6) {
    if (Math.abs(currentX - 190) > 6) {
      helpers.playSound('snap');
    }
    clampedX = 190;
  } else if (Math.abs(clampedX - lastTickX) >= 15) {
    helpers.playSound('tick');
    lastTickX = clampedX;
  }

  currentX = Math.round(clampedX);
  updateVisuals(currentX);
  state.pinX = currentX;
  onInteract(Object.assign({}, state, { pinX: currentX }));
});

function endDrag(e) {
  if (!isDragging) return;
  isDragging = false;
  pinGroup.style.cursor = 'grab';
  helpers.playSound('release');
  onInteract(Object.assign({}, state, { pinX: currentX }));
}

pinGroup.addEventListener('pointerup', endDrag);
pinGroup.addEventListener('pointercancel', endDrag);
},
      validate: function(state) {
const pinX = typeof state.pinX === 'number' ? state.pinX : 96;
const targetX = 190;
if (Math.abs(pinX - targetX) <= 14) {
  return {
    isCorrect: true,
    title: 'Equilíbrio perfeito',
    message: 'O ponto de 1/2 divide a distância de 0 a 1 em dois trechos de comprimentos rigorosamente iguais.'
  };
}
if (pinX < targetX - 14) {
  return {
    isCorrect: false,
    title: 'Trecho muito curto',
    message: 'O trecho da esquerda ficou menor do que o trecho que resta até o 1. O ponto de metade precisa dividir o espaço em duas partes idênticas.'
  };
}
return {
  isCorrect: false,
  title: 'Passou da metade',
  message: 'O trecho percorrido desde o 0 ficou maior do que a distância restante até o 1. Onde fica o ponto de equilíbrio perfeito?'
};
}
    },
    {
      stepId: "step-3-quantos-saltos",
      stepType: "multiple_choice",
      title: "Contando os passos",
      pedagogicalIntent: "Compreender que o denominador determina em quantos intervalos iguais o espaço entre 0 e 1 deve ser repartido.",
      hook: "Uma pulga quer pular do 0 até o 1 dando saltos de tamanho 1/4 da fita inteira.",
      instruction: "Para que cada salto tenha o tamanho de 1/4, em quantos trechos iguais o espaço entre 0 e 1 precisa ser dividido?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 200');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 12px auto';

svg.innerHTML = `
  <defs>
    <marker id="jump-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>

  <!-- Arcos de salto tracejados (4 saltos de 65px entre x=60 e x=320) -->
  <path d="M 64 126 Q 92.5 72 121 124" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="5,4" marker-end="url(#jump-arrow)" />
  <path d="M 129 126 Q 157.5 72 186 124" fill="none" stroke="#93c5fd" stroke-width="2.5" stroke-dasharray="5,4" />
  <path d="M 194 126 Q 222.5 72 251 124" fill="none" stroke="#93c5fd" stroke-width="2.5" stroke-dasharray="5,4" />
  <path d="M 259 126 Q 287.5 72 316 124" fill="none" stroke="#93c5fd" stroke-width="2.5" stroke-dasharray="5,4" />

  <!-- Rótulo 1/4 no primeiro salto -->
  <rect x="74" y="52" width="38" height="26" rx="6" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.5" />
  <text x="93" y="65" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">1/4</text>

  <!-- Ilustração Editorial Flat de pequeno gafanhoto/pulga em x=60 -->
  <g transform="translate(44, 96)">
    <!-- Pernas traseiras de salto -->
    <path d="M 10 22 L 4 10 L 12 22" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
    <!-- Corpo arredondado -->
    <ellipse cx="16" cy="20" rx="9" ry="6" fill="#1e293b" />
    <!-- Cabeça -->
    <circle cx="24" cy="16" r="5" fill="#0f172a" />
    <!-- Olho -->
    <circle cx="26" cy="15" r="1.5" fill="#f8fafc" />
    <!-- Antena -->
    <path d="M 26 12 Q 30 6 33 8" fill="none" stroke="#0f172a" stroke-width="1.5" stroke-linecap="round" />
  </g>

  <!-- Reta numérica -->
  <line x1="35" y1="135" x2="345" y2="135" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round" />
  <line x1="60" y1="135" x2="320" y2="135" stroke="#334155" stroke-width="5" stroke-linecap="round" />

  <!-- Marcas divisórias -->
  <line x1="60" y1="121" x2="60" y2="149" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />
  <line x1="125" y1="125" x2="125" y2="145" stroke="#64748b" stroke-width="3" stroke-linecap="round" />
  <line x1="190" y1="125" x2="190" y2="145" stroke="#64748b" stroke-width="3" stroke-linecap="round" />
  <line x1="255" y1="125" x2="255" y2="145" stroke="#64748b" stroke-width="3" stroke-linecap="round" />
  <line x1="320" y1="121" x2="320" y2="149" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />

  <!-- Rótulos 0 e 1 -->
  <text x="60" y="174" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">0</text>
  <text x="320" y="174" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">1</text>
`;

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Em 2 trechos iguais' },
  { id: 'opt-2', text: 'Em 3 trechos iguais' },
  { id: 'opt-3', text: 'Em 4 trechos iguais' },
  { id: 'opt-4', text: 'Em 5 trechos iguais' }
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
  return { isCorrect: false, title: 'Selecione uma opção', message: 'Escolha uma das alternativas acima para verificar seu raciocínio.' };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: true,
    title: 'Leitura precisa do denominador',
    message: 'O número de baixo (4) indica que o caminho de 0 a 1 foi partido em 4 distâncias iguais. Cada salto percorre exatamente 1 desses 4 pedaços.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Atenção aos espaços',
    message: 'Se dividíssemos em 3 trechos, cada passo teria o comprimento de 1/3 do caminho. Que número está na parte de baixo da nossa fração?'
  };
}
if (state.selectedOption === 'opt-4') {
  return {
    isCorrect: false,
    title: 'Cuidado com os traços',
    message: 'É fácil confundir o número de traços divisórios com o número de vãos. Pense nos trechos de caminhada reais necessários para cobrir todo o percurso.'
  };
}
return {
  isCorrect: false,
  title: 'Pense no denominador',
  message: 'Lembre-se da função do número de baixo de uma fração: ele indica em quantas partes iguais dividimos a unidade completa.'
};
}
    },
    {
      stepId: "step-4-marcando-tres-quartos",
      stepType: "hotspot_click",
      title: "O endereço de 3/4",
      pedagogicalIntent: "Fixar a relação combinada entre numerador (quantidade de passos dados) e denominador (tamanho de cada passo) sobre a reta graduada.",
      hook: "Com a pista dividida em 4 partes iguais, cada marcação representa um novo passo a partir da largada.",
      instruction: "Toque na marcação que corresponde exatamente à posição da fração 3/4.",
      fillBlankTarget: "",
      initialState: {"selectedHotspot": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto';

const lineY = 120;
const spots = [
  { id: 'spot-1', x: 125 },
  { id: 'spot-2', x: 190 },
  { id: 'spot-3', x: 255 }
];

let spotsMarkup = '';
spots.forEach(sp => {
  const isSel = state.selectedHotspot === sp.id;
  const fill = isSel ? '#2563eb' : '#f8fafc';
  const stroke = isSel ? '#ffffff' : '#64748b';
  const haloOpacity = isSel ? '0.22' : '0';
  spotsMarkup += `
    <g class="hotspot-zone ${isSel ? 'selected' : ''}" data-hotspot-id="${sp.id}" style="cursor: pointer;">
      <line x1="${sp.x}" y1="${lineY - 18}" x2="${sp.x}" y2="${lineY + 18}" stroke="#334155" stroke-width="3" stroke-linecap="round" />
      <circle class="spot-halo" cx="${sp.x}" cy="${lineY}" r="22" fill="#2563eb" opacity="${haloOpacity}" />
      <circle class="spot-circle" cx="${sp.x}" cy="${lineY}" r="13" fill="${fill}" stroke="${stroke}" stroke-width="2.5" />
      <circle cx="${sp.x}" cy="${lineY}" r="28" fill="transparent" />
    </g>
  `;
});

svg.innerHTML = `
  <!-- Reta de fundo -->
  <line x1="30" y1="${lineY}" x2="350" y2="${lineY}" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round" />
  <line x1="60" y1="${lineY}" x2="320" y2="${lineY}" stroke="#334155" stroke-width="5" stroke-linecap="round" />

  <!-- Marcação 0 -->
  <line x1="60" y1="${lineY - 18}" x2="60" y2="${lineY + 18}" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />
  <text x="60" y="${lineY + 44}" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">0</text>

  <!-- Marcação 1 -->
  <line x1="320" y1="${lineY - 18}" x2="320" y2="${lineY + 18}" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />
  <text x="320" y="${lineY + 44}" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">1</text>

  <!-- Hotspots clicáveis -->
  ${spotsMarkup}
`;

containerEl.appendChild(svg);

const hotspotEls = svg.querySelectorAll('.hotspot-zone');
hotspotEls.forEach(el => {
  el.addEventListener('click', () => {
    const spotId = el.getAttribute('data-hotspot-id');
    state.selectedHotspot = spotId;
    helpers.playSound('click');
    onInteract(Object.assign({}, state, { selectedHotspot: spotId }));

    hotspotEls.forEach(item => {
      const id = item.getAttribute('data-hotspot-id');
      const active = id === spotId;
      item.classList.toggle('selected', active);
      const circle = item.querySelector('.spot-circle');
      const halo = item.querySelector('.spot-halo');
      if (circle) {
        circle.setAttribute('fill', active ? '#2563eb' : '#f8fafc');
        circle.setAttribute('stroke', active ? '#ffffff' : '#64748b');
      }
      if (halo) {
        halo.setAttribute('opacity', active ? '0.22' : '0');
      }
    });
  });
});
},
      validate: function(state) {
if (!state || !state.selectedHotspot) {
  return {
    isCorrect: false,
    title: 'Toque em um ponto',
    message: 'Selecione uma das marcações circulares na reta para indicar onde fica a fração 3/4.'
  };
}
if (state.selectedHotspot === 'spot-3') {
  return {
    isCorrect: true,
    title: 'Localização exata',
    message: 'Cada intervalo vale 1/4. Ao avançar 3 trechos a partir do zero (1/4, 2/4, 3/4), chegamos exatamente a esse ponto da reta.'
  };
}
if (state.selectedHotspot === 'spot-1') {
  return {
    isCorrect: false,
    title: 'Primeiro passo',
    message: 'Esse ponto está a apenas 1 passo de distância do zero, representando 1/4. Onde estarão 3 passos completos?'
  };
}
if (state.selectedHotspot === 'spot-2') {
  return {
    isCorrect: false,
    title: 'Metade do percurso',
    message: 'Esse ponto representa 2 passos de 1/4 (ou seja, a metade exata do caminho). Precisamos de mais um passo para atingir 3/4.'
  };
}
return {
  isCorrect: false,
  title: 'Conte os passos a partir do zero',
  message: 'Comece no zero e conte quantos quartos inteiros você precisa percorrer para encontrar a fração solicitada.'
};
}
    },
    {
      stepId: "step-5-mesmo-ponto-nomes-diferentes",
      stepType: "multiple_choice",
      title: "Vizinhos ou o mesmo lugar?",
      pedagogicalIntent: "Conectar o conhecimento prévio de frações equivalentes à localização na reta, consolidando que frações equivalentes ocupam rigorosamente o mesmo ponto no espaço.",
      hook: "Na Lição 1, vimos que 1/2 e 2/4 representam a mesma quantidade de chocolate. O que acontece com essas duas frações na reta?",
      instruction: "Análise a posição de 1/2 e de 2/4 e selecione a afirmação correta sobre elas na reta numérica.",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 12px auto';

svg.innerHTML = `
  <!-- Linha vertical de alinhamento entre 1/2 e 2/4 -->
  <line x1="190" y1="30" x2="190" y2="215" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="5,5" />

  <!-- Régua Superior (dividida em 2 partes) -->
  <line x1="40" y1="70" x2="340" y2="70" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round" />
  <line x1="60" y1="70" x2="320" y2="70" stroke="#334155" stroke-width="4.5" stroke-linecap="round" />
  <line x1="60" y1="56" x2="60" y2="84" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round" />
  <line x1="190" y1="56" x2="190" y2="84" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round" />
  <line x1="320" y1="56" x2="320" y2="84" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round" />

  <circle cx="190" cy="70" r="7" fill="#2563eb" stroke="#ffffff" stroke-width="2" />
  <rect x="166" y="18" width="48" height="28" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5" />
  <text x="190" y="32" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">1/2</text>
  <text x="60" y="102" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">0</text>
  <text x="320" y="102" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">1</text>

  <!-- Régua Inferior (dividida em 4 partes) -->
  <line x1="40" y1="165" x2="340" y2="165" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round" />
  <line x1="60" y1="165" x2="320" y2="165" stroke="#334155" stroke-width="4.5" stroke-linecap="round" />
  <line x1="60" y1="151" x2="60" y2="179" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round" />
  <line x1="125" y1="154" x2="125" y2="176" stroke="#64748b" stroke-width="2.5" stroke-linecap="round" />
  <line x1="190" y1="151" x2="190" y2="179" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round" />
  <line x1="255" y1="154" x2="255" y2="176" stroke="#64748b" stroke-width="2.5" stroke-linecap="round" />
  <line x1="320" y1="151" x2="320" y2="179" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round" />

  <circle cx="190" cy="165" r="7" fill="#2563eb" stroke="#ffffff" stroke-width="2" />
  <text x="125" y="198" font-family="system-ui, -apple-system, sans-serif" font-size="17" font-weight="700" fill="#64748b" text-anchor="middle" dominant-baseline="central">1/4</text>
  <rect x="166" y="186" width="48" height="28" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5" />
  <text x="190" y="200" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">2/4</text>
  <text x="255" y="198" font-family="system-ui, -apple-system, sans-serif" font-size="17" font-weight="700" fill="#64748b" text-anchor="middle" dominant-baseline="central">3/4</text>
  <text x="60" y="198" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">0</text>
  <text x="320" y="198" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">1</text>
`;

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: '2/4 fica mais à direita porque os números 2 e 4 são maiores' },
  { id: 'opt-2', text: 'Elas moram exatamente no mesmo ponto da reta' },
  { id: 'opt-3', text: '1/2 fica mais próximo do 1 porque cada fatia individual é maior' }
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
  return { isCorrect: false, title: 'Selecione uma opção', message: 'Escolha uma das alternativas acima para verificar seu raciocínio.' };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: true,
    title: 'Frações equivalentes dividem o mesmo ponto',
    message: 'Como 1/2 e 2/4 representam o mesmo comprimento a partir do zero, elas ocupam rigorosamente o mesmo endereço na reta.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Números maiores não significam maior distância',
    message: 'Embora 2 e 4 sejam números maiores, o denominador 4 faz com que cada passo seja menor. Dois passos menores cobrem a mesma distância que um passo grande.'
  };
}
return {
  isCorrect: false,
  title: 'Atenção ao total percorrido',
  message: 'Uma fatia de 1/2 é maior que uma de 1/4, mas estamos comparando 1 pedaço de 1/2 com 2 pedaços de 1/4. Observe a linha pontilhada alinhando as duas marcas.'
};
}
    },
    {
      stepId: "step-6-quem-vem-antes",
      stepType: "drag_order",
      title: "Organizando a caminhada",
      pedagogicalIntent: "Deduzir que na reta numérica os valores crescem da esquerda para a direita, permitindo comparar frações de mesmo denominador pela sua ordem espacial.",
      hook: "Quanto mais passos damos a partir do zero, mais longe chegamos na reta.",
      instruction: "Ordene as frações da menor para a maior distância em relação ao zero.",
      fillBlankTarget: "",
      initialState: {"order": ["frac-3-5", "frac-1-5", "frac-4-5", "frac-2-5"]},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 120');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 12px auto';

svg.innerHTML = `
  <defs>
    <marker id="dir-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <!-- Seta de crescimento -->
  <line x1="60" y1="30" x2="315" y2="30" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="5,4" marker-end="url(#dir-arrow)" />
  
  <!-- Reta com 5 intervalos iguais (250px / 5 = 50px) -->
  <line x1="40" y1="68" x2="340" y2="68" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round" />
  <line x1="60" y1="68" x2="310" y2="68" stroke="#334155" stroke-width="5" stroke-linecap="round" />

  <line x1="60" y1="54" x2="60" y2="82" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />
  <line x1="110" y1="58" x2="110" y2="78" stroke="#64748b" stroke-width="3" stroke-linecap="round" />
  <line x1="160" y1="58" x2="160" y2="78" stroke="#64748b" stroke-width="3" stroke-linecap="round" />
  <line x1="210" y1="58" x2="210" y2="78" stroke="#64748b" stroke-width="3" stroke-linecap="round" />
  <line x1="260" y1="58" x2="260" y2="78" stroke="#64748b" stroke-width="3" stroke-linecap="round" />
  <line x1="310" y1="54" x2="310" y2="82" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />

  <text x="60" y="102" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">0</text>
  <text x="310" y="102" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">1</text>
`;
containerEl.appendChild(svg);

const itemsMap = {
  'frac-1-5': 'Fração 1/5',
  'frac-2-5': 'Fração 2/5',
  'frac-3-5': 'Fração 3/5',
  'frac-4-5': 'Fração 4/5'
};

if (!Array.isArray(state.order) || state.order.length !== 4) {
  state.order = ['frac-3-5', 'frac-1-5', 'frac-4-5', 'frac-2-5'];
}

const listEl = document.createElement('div');
listEl.className = 'order-list';
containerEl.appendChild(listEl);

function renderOrderList() {
  listEl.innerHTML = '';
  state.order.forEach((itemId, idx) => {
    const row = document.createElement('div');
    row.className = 'order-item';
    row.setAttribute('data-item-id', itemId);

    const left = document.createElement('div');
    left.className = 'order-item-left';

    const badge = document.createElement('span');
    badge.className = 'order-badge-idx';
    badge.textContent = String(idx + 1);

    const text = document.createElement('span');
    text.className = 'order-item-text';
    text.textContent = itemsMap[itemId] || itemId;

    left.appendChild(badge);
    left.appendChild(text);

    const controls = document.createElement('div');
    controls.className = 'order-controls';

    const btnUp = document.createElement('button');
    btnUp.type = 'button';
    btnUp.className = 'btn-order-move';
    btnUp.textContent = '▲';
    btnUp.disabled = idx === 0;
    btnUp.addEventListener('click', () => {
      if (idx > 0) {
        const temp = state.order[idx - 1];
        state.order[idx - 1] = state.order[idx];
        state.order[idx] = temp;
        helpers.playSound('tick');
        onInteract(Object.assign({}, state, { order: state.order.slice() }));
        renderOrderList();
      }
    });

    const btnDown = document.createElement('button');
    btnDown.type = 'button';
    btnDown.className = 'btn-order-move';
    btnDown.textContent = '▼';
    btnDown.disabled = idx === state.order.length - 1;
    btnDown.addEventListener('click', () => {
      if (idx < state.order.length - 1) {
        const temp = state.order[idx + 1];
        state.order[idx + 1] = state.order[idx];
        state.order[idx] = temp;
        helpers.playSound('tick');
        onInteract(Object.assign({}, state, { order: state.order.slice() }));
        renderOrderList();
      }
    });

    controls.appendChild(btnUp);
    controls.appendChild(btnDown);
    row.appendChild(left);
    row.appendChild(controls);
    listEl.appendChild(row);
  });
}

renderOrderList();
},
      validate: function(state) {
const order = Array.isArray(state.order) ? state.order : [];
if (order.join(',') === 'frac-1-5,frac-2-5,frac-3-5,frac-4-5') {
  return {
    isCorrect: true,
    title: 'Ordem perfeita',
    message: 'Como todas as partes têm o mesmo tamanho (1/5), a ordem na reta depende apenas de quantos passos você deu: 1, 2, 3 e 4 passos.'
  };
}
if (order[0] === 'frac-4-5' && order[3] === 'frac-1-5') {
  return {
    isCorrect: false,
    title: 'Sentido invertido',
    message: 'Você organizou da mais distante para a mais próxima. A instrução pede a ordem crescente: partindo da menor distância perto do zero até a maior.'
  };
}
return {
  isCorrect: false,
  title: 'Pense nos passos a partir da largada',
  message: 'Quem deu menos passos de 1/5 está mais perto do zero. Organize os valores do menor número de passos para o maior.'
};
}
    },
    {
      stepId: "step-7-o-chegada-ao-inteiro",
      stepType: "fill_in_the_blank",
      title: "Completando o percurso",
      pedagogicalIntent: "Formalizar que quando o numerador alcança o valor do denominador, todo o percurso foi completado, atingindo o número 1 na reta.",
      hook: "Se uma régua foi dividida em 6 trechos iguais e você der os 6 passos completos, você chega exatamente à marca final.",
      instruction: "Digite o número inteiro que representa o endereço onde a fração 6/6 mora na reta.",
      fillBlankTarget: "1",
      initialState: {"input_value": "", "error_count": 0},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 210');
svg.setAttribute('width', '100%');
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 12px auto';

const startX = 50;
const stepW = 45; // 6 * 45 = 270 -> endX = 320
const lineY = 125;
let ticksMarkup = '';
for (let i = 1; i < 6; i++) {
  const x = startX + i * stepW;
  ticksMarkup += `<line x1="${x}" y1="${lineY - 12}" x2="${x}" y2="${lineY + 12}" stroke="#64748b" stroke-width="3" stroke-linecap="round" />`;
}

svg.innerHTML = `
  <!-- Reta numérica -->
  <line x1="25" y1="${lineY}" x2="355" y2="${lineY}" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round" />
  <line x1="${startX}" y1="${lineY}" x2="320" y2="${lineY}" stroke="#2563eb" stroke-width="5" stroke-linecap="round" />

  ${ticksMarkup}

  <!-- Marcação inicial 0 -->
  <line x1="${startX}" y1="${lineY - 16}" x2="${startX}" y2="${lineY + 16}" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />
  <text x="${startX}" y="${lineY + 42}" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">0</text>

  <!-- Marcação final 6/6 com bandeira -->
  <line x1="320" y1="52" x2="320" y2="${lineY + 16}" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />
  <!-- Flâmula azul estilo Editorial Flat -->
  <path d="M 320 52 L 358 64 L 320 76 Z" fill="#2563eb" />
  <circle cx="320" cy="${lineY}" r="7" fill="#f59e0b" stroke="#ffffff" stroke-width="2" />

  <!-- Badge 6/6 acima da bandeira -->
  <rect x="292" y="14" width="56" height="28" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="2" />
  <text x="320" y="28" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">6/6</text>

  <!-- Ponto de interrogação abaixo da chegada -->
  <rect x="298" y="${lineY + 24}" width="44" height="36" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,3" />
  <text x="320" y="${lineY + 42}" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700" fill="#64748b" text-anchor="middle" dominant-baseline="central">?</text>
`;
containerEl.appendChild(svg);

const inputWrap = document.createElement('div');
inputWrap.style.display = 'flex';
inputWrap.style.justifyContent = 'center';
inputWrap.style.marginTop = '12px';

const input = document.createElement('input');
input.type = 'text';
input.inputMode = 'numeric';
input.placeholder = 'Digite o número';
input.value = state.input_value || '';
input.style.width = '180px';
input.style.height = '52px';
input.style.fontSize = '22px';
input.style.fontWeight = '700';
input.style.textAlign = 'center';
input.style.border = '2px solid #cbd5e1';
input.style.borderRadius = '12px';
input.style.color = '#0f172a';
input.style.background = '#ffffff';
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
    title: 'Campo vazio',
    message: 'Digite o número inteiro que corresponde à posição 6/6 na reta numérica.'
  };
}

if (normalizedVal === '1' || normalizedVal === 'um') {
  return {
    isCorrect: true,
    title: 'Você completou o trajeto',
    message: 'Percorrer 6 partes de 1/6 significa completar todo o trajeto. Na reta numérica, 6/6 e o número inteiro 1 são exatamente o mesmo lugar.'
  };
}

state.error_count = (state.error_count || 0) + 1;

if (state.error_count >= 3) {
  return {
    isCorrect: false,
    advance: true,
    title: 'Resposta Correta',
    message: 'A resposta correta é: 1. Percorrer todas as 6 partes de uma unidade dividida em 6 trechos iguais leva exatamente ao número inteiro 1.'
  };
}

if (normalizedVal === '6' || normalizedVal === 'seis') {
  return {
    isCorrect: false,
    title: 'Cuidado com o tamanho do trajeto',
    message: 'Você deu 6 passos pequenos de um sexto, e não 6 metros inteiros. Quando juntamos todos os 6 pedacinhos da fita, quantos inteiros completamos?'
  };
}

if (normalizedVal === '0' || normalizedVal === 'zero') {
  return {
    isCorrect: false,
    title: 'Ponto de largada',
    message: 'O zero é onde a caminhada começa antes de qualquer passo. Ao dar todos os 6 passos, você chegou ao final de uma unidade inteira.'
  };
}

return {
  isCorrect: false,
  title: 'Pense no percurso total',
  message: 'Lembre-se de quanto mede o percurso completo quando você junta todas as 6 partes em que a unidade foi dividida.'
};
}
    }
  ]
};
