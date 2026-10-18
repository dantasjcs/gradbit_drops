/**
 * Módulo de Lição Interativa: A Receita Perfeita: Adeus Ambiguidade
 * Curso: algoritmos-o-roteiro-da-solucao
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "algoritmos-o-roteiro-da-solucao",
  lessonId: "receita-sem-duvidas",
  title: "A Receita Perfeita: Adeus Ambiguidade",
  description: "Perceber como instruções vagas levam a erros e como a clareza descritiva garante o mesmo resultado a cada execução.",
  steps: [
    {
      stepId: "step-1-instrucao-aberta",
      stepType: "multiple_choice",
      title: "O enigma da medida vaga",
      hook: "Se três pessoas lerem exatamente a frase 'coloque um pouco de água', o que você espera que aconteça na bancada?",
      instruction: "Observe os recipientes resultantes da mesma instrução e identifique a causa fundamental da diferença entre eles.",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.marginBottom = '12px';

svg.innerHTML = `
  <line x1="20" y1="210" x2="360" y2="210" stroke="#cbd5e1" stroke-width="2" />
  
  <!-- Pessoa 1 e Copo 1 (50 ml) -->
  <g transform="translate(70, 0)">
    <circle cx="0" cy="26" r="10" fill="#64748b" />
    <path d="M-14 48 C-14 38 14 38 14 48 Z" fill="#64748b" />
    <text x="0" y="64" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#334155" text-anchor="middle">#1</text>
    <rect x="-28" y="190" width="56" height="18" rx="3" fill="#38bdf8" opacity="0.85" />
    <path d="M-30 85 L-30 204 A6 6 0 0 0 -24 210 L24 210 A6 6 0 0 0 30 204 L30 85" fill="none" stroke="#334155" stroke-width="2.5" stroke-linecap="round" />
    <line x1="20" y1="185" x2="30" y2="185" stroke="#94a3b8" stroke-width="1.5" />
    <line x1="20" y1="145" x2="30" y2="145" stroke="#94a3b8" stroke-width="1.5" />
    <line x1="20" y1="105" x2="30" y2="105" stroke="#94a3b8" stroke-width="1.5" />
    <text x="0" y="228" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#0f172a" text-anchor="middle">50 ml</text>
  </g>

  <!-- Pessoa 2 e Copo 2 (220 ml) -->
  <g transform="translate(190, 0)">
    <circle cx="0" cy="26" r="10" fill="#2563eb" />
    <path d="M-14 48 C-14 38 14 38 14 48 Z" fill="#2563eb" />
    <text x="0" y="64" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#334155" text-anchor="middle">#2</text>
    <rect x="-28" y="152" width="56" height="56" rx="3" fill="#38bdf8" opacity="0.85" />
    <path d="M-30 85 L-30 204 A6 6 0 0 0 -24 210 L24 210 A6 6 0 0 0 30 204 L30 85" fill="none" stroke="#334155" stroke-width="2.5" stroke-linecap="round" />
    <line x1="20" y1="185" x2="30" y2="185" stroke="#94a3b8" stroke-width="1.5" />
    <line x1="20" y1="145" x2="30" y2="145" stroke="#94a3b8" stroke-width="1.5" />
    <line x1="20" y1="105" x2="30" y2="105" stroke="#94a3b8" stroke-width="1.5" />
    <text x="0" y="228" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#0f172a" text-anchor="middle">220 ml</text>
  </g>

  <!-- Pessoa 3 e Copo 3 (450 ml) -->
  <g transform="translate(310, 0)">
    <circle cx="0" cy="26" r="10" fill="#0f172a" />
    <path d="M-14 48 C-14 38 14 38 14 48 Z" fill="#0f172a" />
    <text x="0" y="64" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#334155" text-anchor="middle">#3</text>
    <rect x="-28" y="96" width="56" height="112" rx="3" fill="#38bdf8" opacity="0.85" />
    <path d="M-30 85 L-30 204 A6 6 0 0 0 -24 210 L24 210 A6 6 0 0 0 30 204 L30 85" fill="none" stroke="#334155" stroke-width="2.5" stroke-linecap="round" />
    <line x1="20" y1="185" x2="30" y2="185" stroke="#94a3b8" stroke-width="1.5" />
    <line x1="20" y1="145" x2="30" y2="145" stroke="#94a3b8" stroke-width="1.5" />
    <line x1="20" y1="105" x2="30" y2="105" stroke="#94a3b8" stroke-width="1.5" />
    <text x="0" y="228" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#0f172a" text-anchor="middle">450 ml</text>
  </g>
`;
containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.style.marginBottom = '14px';
quoteEl.innerHTML = '<strong>Comando executado:</strong> "Adicione um pouco de água"';
containerEl.appendChild(quoteEl);

const options = [
  { id: 'opt-1', text: 'A instrução é subjetiva e depende do julgamento individual de quem a executa.' },
  { id: 'opt-2', text: 'Os copos tinham capacidades físicas diferentes e deformaram a quantidade de água.' },
  { id: 'opt-3', text: 'As pessoas esqueceram de misturar o líquido após a medição.' }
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
    title: 'Reflita sobre as palavras',
    message: 'Pense no significado prático da expressão "um pouco". Ela aponta uma medida exata ou deixa espaço para palpites?'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: true,
    title: 'Interpretação vs Precisão',
    message: 'Termos como "um pouco", "rápido" ou "alguns" não carregam um valor fixo. Quando uma instrução permite que cada executor decida o significado, o resultado final deixa de ser previsível.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Observe os recipientes',
    message: 'Repare que as marcações e dimensões dos três copos são idênticas. O que variou foi a decisão de parar de despejar a água tomada por cada pessoa.'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Foco na ação realizada',
    message: 'A tarefa consistia unicamente em adicionar o líquido. O problema central ocorreu antes de qualquer outra ação: na quantidade inserida no copo.'
  };
}
return {
  isCorrect: false,
  title: 'Reflita sobre as palavras',
  message: 'Pense no significado prático da expressão "um pouco". Ela aponta uma medida exata ou deixa espaço para palpites?'
};
}
    },
    {
      stepId: "step-2-calibrando-precisao",
      stepType: "svg_interactive",
      title: "Definindo a medida exata",
      hook: "Uma máquina dosadora não possui intuição humana. Ela precisa de um valor numérico exato para operar sem falhas.",
      instruction: "Arraste o seletor da dosadora para ajustar o volume exatamente até a linha de corte indicada de 150 ml, eliminando qualquer margem de dúvida.",
      initialState: {"slider_value": 40},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

const valInit = typeof state.slider_value === 'number' ? state.slider_value : 40;

const beakerTopY = 30;
const beakerBottomY = 230;
const beakerH = 200;
const sliderX1 = 210;
const sliderX2 = 350;
const sliderW = sliderX2 - sliderX1;
const sliderY = 175;

function valToBeakerY(v) {
  return beakerBottomY - (v / 250) * beakerH;
}
function valToSliderX(v) {
  return sliderX1 + (v / 250) * sliderW;
}

const targetY = valToBeakerY(150);
const initFillY = valToBeakerY(valInit);
const initFillH = beakerBottomY - initFillY;
const initKnobX = valToSliderX(valInit);

let ticksHtml = '';
for (let v = 0; v <= 250; v += 50) {
  const ty = valToBeakerY(v);
  ticksHtml += `<line x1="55" y1="${ty}" x2="65" y2="${ty}" stroke="#64748b" stroke-width="2" />`;
  ticksHtml += `<text x="48" y="${ty}" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#475569" text-anchor="end" dominant-baseline="central">${v}</text>`;
}

svg.innerHTML = `
  <!-- Proveta Graduada -->
  <rect id="liquid-col" x="67" y="${initFillY}" width="76" height="${initFillH}" rx="2" fill="#0284c7" opacity="0.88" />
  <path d="M65 25 L65 224 A6 6 0 0 0 71 230 L139 230 A6 6 0 0 0 145 224 L145 25" fill="none" stroke="#334155" stroke-width="3" stroke-linecap="round" />
  ${ticksHtml}
  
  <!-- Linha Alvo 150 ml -->
  <line x1="60" y1="${targetY}" x2="175" y2="${targetY}" stroke="#475569" stroke-width="2" stroke-dasharray="4,4" />
  <rect x="152" y="${targetY - 13}" width="46" height="24" rx="5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5" />
  <text x="175" y="${targetY - 1}" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#334155" text-anchor="middle" dominant-baseline="central">150</text>

  <!-- Painel Digital e Slider -->
  <rect x="205" y="52" width="150" height="68" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <text id="readout-txt" x="280" y="88" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">${valInit} ml</text>

  <!-- Trilho do Slider -->
  <line x1="${sliderX1}" y1="${sliderY}" x2="${sliderX2}" y2="${sliderY}" stroke="#cbd5e1" stroke-width="6" stroke-linecap="round" />
  <line id="slider-active-track" x1="${sliderX1}" y1="${sliderY}" x2="${initKnobX}" y2="${sliderY}" stroke="#2563eb" stroke-width="6" stroke-linecap="round" />
  
  <text x="${sliderX1}" y="${sliderY + 28}" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#64748b" text-anchor="middle">0</text>
  <text x="${sliderX2}" y="${sliderY + 28}" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#64748b" text-anchor="middle">250</text>

  <!-- Alça Arrastável -->
  <g id="slider-knob" transform="translate(${initKnobX}, ${sliderY})" style="cursor: grab;">
    <circle r="28" fill="transparent" />
    <circle r="23" fill="#2563eb" opacity="0.18" />
    <circle r="18" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
  </g>
`;
containerEl.appendChild(svg);

const liquidCol = svg.querySelector('#liquid-col');
const readoutTxt = svg.querySelector('#readout-txt');
const activeTrack = svg.querySelector('#slider-active-track');
const knob = svg.querySelector('#slider-knob');

let isDragging = false;
let lastTickVal = valInit;

function updateValueFromClientX(clientX) {
  const pt = svg.createSVGPoint();
  pt.x = clientX;
  pt.y = 0;
  const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
  let rawVal = ((svgP.x - sliderX1) / sliderW) * 250;
  rawVal = Math.max(0, Math.min(250, rawVal));
  let steppedVal = Math.round(rawVal);
  if (Math.abs(rawVal - 150) <= 3.5) {
    steppedVal = 150;
  }
  if (steppedVal !== state.slider_value) {
    if (steppedVal === 150 && lastTickVal !== 150) {
      helpers.playSound('snap');
    } else if (Math.abs(steppedVal - lastTickVal) >= 8) {
      helpers.playSound('tick');
    }
    lastTickVal = steppedVal;
    state.slider_value = steppedVal;
    const fy = valToBeakerY(steppedVal);
    const fh = beakerBottomY - fy;
    const kx = valToSliderX(steppedVal);
    liquidCol.setAttribute('y', fy);
    liquidCol.setAttribute('height', fh);
    readoutTxt.textContent = steppedVal + ' ml';
    activeTrack.setAttribute('x2', kx);
    knob.setAttribute('transform', `translate(${kx}, ${sliderY})`);
    onInteract(Object.assign({}, state, { slider_value: steppedVal }));
  }
}

svg.addEventListener('pointerdown', (e) => {
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
  if (svgP.x >= sliderX1 - 30 && svgP.x <= sliderX2 + 30 && Math.abs(svgP.y - sliderY) <= 45) {
    isDragging = true;
    knob.style.cursor = 'grabbing';
    svg.setPointerCapture(e.pointerId);
    helpers.playSound('grab');
    updateValueFromClientX(e.clientX);
  }
});

svg.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  updateValueFromClientX(e.clientX);
});

svg.addEventListener('pointerup', (e) => {
  if (!isDragging) return;
  isDragging = false;
  knob.style.cursor = 'grab';
  helpers.playSound('release');
});
},
      validate: function(state) {
const val = typeof state.slider_value === 'number' ? state.slider_value : 40;
if (val >= 145 && val <= 155) {
  return {
    isCorrect: true,
    title: 'Reprodutibilidade garantida',
    message: 'Ao substituir "um pouco" pelo parâmetro exato de 150 ml, qualquer operador ou computador chegará ao mesmo nível todas as vezes, sem hesitação.'
  };
}
if (val < 145) {
  return {
    isCorrect: false,
    title: 'Volume insuficiente',
    message: 'O nível do líquido ainda não atingiu a marcação horizontal de referência. Observe o mostrador numérico e alinhe o valor à meta estipulada.'
  };
}
if (val > 155) {
  return {
    isCorrect: false,
    title: 'Volume em excesso',
    message: 'O líquido ultrapassou a linha de corte. Ajuste o controle para que a dosagem coincida com a quantidade solicitada.'
  };
}
return {
  isCorrect: false,
  title: 'Ajuste fino',
  message: 'Utilize o controle deslizante para alinhar o volume do líquido com o traço de 150 ml indicado na escala.'
};
}
    },
    {
      stepId: "step-3-o-que-e-um-algoritmo",
      stepType: "conceptual_screen",
      title: "A essência de um algoritmo",
      hook: "Um algoritmo é simplesmente uma receita à prova de dúvidas: uma sequência finita de ações claras, ordenadas e sem ambiguidades.",
      instruction: "Examine a diferença estrutural entre um comando vago e um comando algorítmico na ilustração. Depois, clique em Continuar.",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 250');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.marginBottom = '14px';

svg.innerHTML = `
  <defs>
    <marker id="arrow-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
    </marker>
    <marker id="arrow-gray" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8" />
    </marker>
  </defs>

  <!-- Divisória Central -->
  <line x1="190" y1="15" x2="190" y2="235" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5,5" />

  <!-- Lado Esquerdo: Instrução Vaga -->
  <text x="95" y="25" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#64748b" text-anchor="middle">Vago</text>
  
  <rect x="45" y="45" width="100" height="36" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <text x="95" y="63" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#475569" text-anchor="middle" dominant-baseline="central">"Tente aí"</text>

  <line x1="70" y1="81" x2="38" y2="145" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,4" marker-end="url(#arrow-gray)" />
  <line x1="95" y1="81" x2="95" y2="145" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,4" marker-end="url(#arrow-gray)" />
  <line x1="120" y1="81" x2="152" y2="145" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,4" marker-end="url(#arrow-gray)" />

  <circle cx="35" cy="175" r="20" fill="#ef4444" opacity="0.15" />
  <circle cx="35" cy="175" r="16" fill="#f8fafc" stroke="#ef4444" stroke-width="2" />
  <text x="35" y="175" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#ef4444" text-anchor="middle" dominant-baseline="central">?</text>

  <circle cx="95" cy="175" r="20" fill="#f59e0b" opacity="0.15" />
  <circle cx="95" cy="175" r="16" fill="#f8fafc" stroke="#f59e0b" stroke-width="2" />
  <text x="95" y="175" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#f59e0b" text-anchor="middle" dominant-baseline="central">?</text>

  <circle cx="155" cy="175" r="20" fill="#8b5cf6" opacity="0.15" />
  <circle cx="155" cy="175" r="16" fill="#f8fafc" stroke="#8b5cf6" stroke-width="2" />
  <text x="155" y="175" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#8b5cf6" text-anchor="middle" dominant-baseline="central">?</text>

  <!-- Lado Direito: Algoritmo -->
  <text x="285" y="25" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#1e293b" text-anchor="middle">Algoritmo</text>

  <rect x="225" y="42" width="120" height="32" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="2" />
  <text x="285" y="58" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#1d4ed8" text-anchor="middle" dominant-baseline="central">1. 200 ml</text>

  <line x1="285" y1="74" x2="285" y2="92" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrow-blue)" />

  <rect x="225" y="98" width="120" height="32" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="2" />
  <text x="285" y="114" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#1d4ed8" text-anchor="middle" dominant-baseline="central">2. 80 °C</text>

  <line x1="285" y1="130" x2="285" y2="148" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrow-blue)" />

  <rect x="225" y="154" width="120" height="32" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="2" />
  <text x="285" y="170" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#1d4ed8" text-anchor="middle" dominant-baseline="central">3. 3 min</text>

  <line x1="285" y1="186" x2="285" y2="202" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrow-blue)" />

  <rect x="220" y="206" width="130" height="30" rx="7" fill="#2563eb" />
  <text x="285" y="221" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">Exato</text>
`;
containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.innerHTML = 'Enquanto o comando vago <strong>"Aqueça até ficar bom"</strong> gera desfechos imprevisíveis (muito frio, ideal por acaso ou queimado), a <strong>instrução algorítmica</strong> encadeia passos objetivos (Medir 200 ml → Aquecer a 80 °C → Aguardar 3 minutos) para garantir um <strong>resultado consistente e idêntico</strong>.';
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
      stepId: "step-4-eliminando-a-duvida",
      stepType: "drag_match",
      title: "Substituindo o vago pelo preciso",
      hook: "Transformar suposições em instruções inequívocas é a primeira habilidade de quem cria soluções computacionais.",
      instruction: "Arraste cada instrução vaga até a sua respectiva versão precisa ou toque no card e depois no espaço correspondente para emparelhar.",
      initialState: {"matches": {}, "poolItems": ["card-1", "card-2", "card-3", "card-4"], "selectedItem": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';

const cardsData = {
  'card-1': 'Misture bem',
  'card-2': 'Cozinhe até dourar',
  'card-3': 'Coloque bastante queijo',
  'card-4': 'Espere esfriar'
};

const targetsData = [
  { id: 'slot-1', label: 'Bater por 60 segundos com batedor manual' },
  { id: 'slot-2', label: 'Assar a 180 °C por 20 minutos' },
  { id: 'slot-3', label: 'Pesar e adicionar 150 gramas de queijo ralado' },
  { id: 'slot-4', label: 'Aguardar o líquido atingir a temperatura de 25 °C' }
];

if (!state.matches) state.matches = {};
if (!state.poolItems) state.poolItems = ['card-1', 'card-2', 'card-3', 'card-4'];

const board = document.createElement('div');
board.className = 'match-board';

const pool = document.createElement('div');
pool.className = 'match-pool';

const slotsGrid = document.createElement('div');
slotsGrid.className = 'match-slots-grid';

function assignCardToSlot(cardId, slotId) {
  Object.keys(state.matches).forEach(s => {
    if (state.matches[s] === cardId) {
      delete state.matches[s];
    }
  });
  state.matches[slotId] = cardId;
  const used = Object.values(state.matches);
  state.poolItems = Object.keys(cardsData).filter(id => !used.includes(id));
  state.selectedItem = null;
  helpers.playSound('snap');
  onInteract(Object.assign({}, state));
  renderBoard();
}

function removeCardFromSlot(slotId) {
  if (state.matches[slotId]) {
    delete state.matches[slotId];
    const used = Object.values(state.matches);
    state.poolItems = Object.keys(cardsData).filter(id => !used.includes(id));
    state.selectedItem = null;
    helpers.playSound('release');
    onInteract(Object.assign({}, state));
    renderBoard();
  }
}

function attachCardDrag(cardEl, cardId) {
  cardEl.style.touchAction = 'none';
  let startX = 0, startY = 0, moved = false;
  cardEl.addEventListener('pointerdown', (e) => {
    startX = e.clientX;
    startY = e.clientY;
    moved = false;
    cardEl.setPointerCapture(e.pointerId);
  });
  cardEl.addEventListener('pointermove', (e) => {
    if (!cardEl.hasPointerCapture(e.pointerId)) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      moved = true;
      cardEl.classList.add('dragging');
      cardEl.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      cardEl.style.zIndex = '1000';

      const slotEls = slotsGrid.querySelectorAll('.match-slot');
      slotEls.forEach(sEl => {
        const r = sEl.getBoundingClientRect();
        if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
          sEl.classList.add('drag-over');
        } else {
          sEl.classList.remove('drag-over');
        }
      });
    }
  });
  cardEl.addEventListener('pointerup', (e) => {
    if (!cardEl.hasPointerCapture(e.pointerId)) return;
    cardEl.releasePointerCapture(e.pointerId);
    cardEl.classList.remove('dragging');
    const slotEls = slotsGrid.querySelectorAll('.match-slot');
    slotEls.forEach(sEl => sEl.classList.remove('drag-over'));
    if (moved) {
      cardEl.style.transform = '';
      cardEl.style.zIndex = '';
      let droppedSlotId = null;
      slotEls.forEach(sEl => {
        const r = sEl.getBoundingClientRect();
        if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
          droppedSlotId = sEl.getAttribute('data-slot-id');
        }
      });
      if (droppedSlotId) {
        assignCardToSlot(cardId, droppedSlotId);
      }
    }
  });
}

function renderBoard() {
  pool.innerHTML = '';
  slotsGrid.innerHTML = '';

  state.poolItems.forEach(cardId => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'match-card' + (state.selectedItem === cardId ? ' selected' : '');
    btn.textContent = cardsData[cardId];
    btn.addEventListener('click', () => {
      helpers.playSound('grab');
      state.selectedItem = state.selectedItem === cardId ? null : cardId;
      onInteract(Object.assign({}, state));
      renderBoard();
    });
    attachCardDrag(btn, cardId);
    pool.appendChild(btn);
  });

  targetsData.forEach(target => {
    const row = document.createElement('div');
    row.className = 'match-pair-row';

    const label = document.createElement('div');
    label.className = 'match-target-label';
    label.textContent = target.label;

    const slot = document.createElement('div');
    slot.className = 'match-slot';
    slot.setAttribute('data-slot-id', target.id);

    const matchedCardId = state.matches[target.id];
    if (matchedCardId) {
      const placedBtn = document.createElement('button');
      placedBtn.type = 'button';
      placedBtn.className = 'match-card';
      placedBtn.textContent = cardsData[matchedCardId];
      placedBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (state.selectedItem && state.selectedItem !== matchedCardId) {
          assignCardToSlot(state.selectedItem, target.id);
        } else {
          removeCardFromSlot(target.id);
        }
      });
      slot.appendChild(placedBtn);
    } else {
      slot.textContent = 'Toque ou arraste aqui';
      slot.style.color = '#64748b';
      slot.style.fontSize = '14px';
    }

    slot.addEventListener('click', () => {
      if (state.selectedItem) {
        assignCardToSlot(state.selectedItem, target.id);
      } else if (state.matches[target.id]) {
        removeCardFromSlot(target.id);
      }
    });

    row.appendChild(label);
    row.appendChild(slot);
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
const count = Object.keys(m).length;
if (count < 4) {
  return {
    isCorrect: false,
    title: 'Associe as medidas',
    message: 'Analise qual grandeza mensurável (gramas, segundos, graus Celsius) substitui de forma exata a incerteza de cada termo cotidiano.'
  };
}
const isCorrect = m['slot-1'] === 'card-1' && m['slot-2'] === 'card-2' && m['slot-3'] === 'card-3' && m['slot-4'] === 'card-4';
if (isCorrect) {
  return {
    isCorrect: true,
    title: 'Mapeamento sem ambiguidades',
    message: 'Cada expressão subjetiva foi convertida em uma grandeza mensurável: tempo, temperatura ou massa. Agora qualquer entidade que execute essas instruções obterá o mesmo desfecho.'
  };
}
if (m['slot-2'] === 'card-4' || m['slot-4'] === 'card-2') {
  return {
    isCorrect: false,
    title: 'Grandeza correspondente',
    message: 'Verifique a propriedade física que cada instrução original tentava descrever. Uma ação relacionada à cor ou ponto de forno exige tempo e controle térmico definidos.'
  };
}
if (m['slot-1'] === 'card-3' || m['slot-3'] === 'card-1') {
  return {
    isCorrect: false,
    title: 'Ação vs Ingrediente',
    message: 'Diferencie instruções que governam uma quantidade de material daquelas que ditam a duração de um movimento contínuo.'
  };
}
return {
  isCorrect: false,
  title: 'Associe as medidas',
  message: 'Analise qual grandeza mensurável (gramas, segundos, graus Celsius) substitui de forma exata a incerteza de cada termo cotidiano.'
};
}
    },
    {
      stepId: "step-5-o-termo-ambiguo",
      stepType: "fill_in_the_blank",
      title: "O parâmetro do temporizador",
      hook: "Uma receita tradicional recomenda: 'Deixe a massa descansar por meia hora antes de abrir'.",
      instruction: "Para programar um temporizador digital que só aceita entradas numéricas em minutos, digite o número exato de minutos correspondente a essa instrução.",
      initialState: {"input_value": ""},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.marginBottom = '16px';

const displayVal = (state.input_value && state.input_value.trim() !== '') ? state.input_value.trim() : '--';

svg.innerHTML = `
  <!-- Visor do Temporizador Digital -->
  <rect x="25" y="45" width="185" height="125" rx="12" fill="#0f172a" stroke="#334155" stroke-width="3" />
  <rect x="42" y="65" width="151" height="68" rx="8" fill="#1e293b" stroke="#475569" stroke-width="2" />
  <text id="timer-digits" x="117" y="100" font-family="system-ui, -apple-system, sans-serif" font-size="32" font-weight="700" fill="#38bdf8" text-anchor="middle" dominant-baseline="central">${displayVal}</text>
  <text x="117" y="152" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#94a3b8" text-anchor="middle" dominant-baseline="central">MINUTOS</text>

  <!-- Relógio Analógico Esquemático (Meia Hora) -->
  <g transform="translate(295, 108)">
    <circle r="58" fill="#f8fafc" stroke="#94a3b8" stroke-width="3" />
    <!-- Setor de meia volta pintado -->
    <path d="M 0 0 L 0 -55 A 55 55 0 0 1 0 55 Z" fill="#2563eb" opacity="0.18" />
    <line x1="0" y1="-58" x2="0" y2="-48" stroke="#334155" stroke-width="2.5" />
    <line x1="58" y1="0" x2="48" y2="0" stroke="#334155" stroke-width="2.5" />
    <line x1="0" y1="58" x2="0" y2="48" stroke="#334155" stroke-width="2.5" />
    <line x1="-58" y1="0" x2="-48" y2="0" stroke="#334155" stroke-width="2.5" />
    <line x1="0" y1="0" x2="0" y2="-40" stroke="#64748b" stroke-width="3" stroke-linecap="round" />
    <line x1="0" y1="0" x2="0" y2="42" stroke="#2563eb" stroke-width="4" stroke-linecap="round" />
    <circle r="5" fill="#0f172a" />
    <text x="0" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#334155" text-anchor="middle">1/2 hora</text>
  </g>
`;
containerEl.appendChild(svg);

const inputWrap = document.createElement('div');
inputWrap.className = 'statement-quote';
inputWrap.style.display = 'flex';
inputWrap.style.flexDirection = 'column';
inputWrap.style.alignItems = 'center';
inputWrap.style.gap = '10px';

const labelEl = document.createElement('label');
labelEl.textContent = 'Entrada requerida em minutos inteiros:';
labelEl.style.fontWeight = '600';
labelEl.style.color = '#1e293b';

const inputRow = document.createElement('div');
inputRow.style.display = 'flex';
inputRow.style.alignItems = 'center';
inputRow.style.gap = '10px';

const inputEl = document.createElement('input');
inputEl.type = 'text';
inputEl.inputMode = 'numeric';
inputEl.placeholder = 'Digite os minutos';
inputEl.value = state.input_value || '';
inputEl.style.minHeight = '48px';
inputEl.style.width = '160px';
inputEl.style.padding = '8px 14px';
inputEl.style.fontSize = '20px';
inputEl.style.fontWeight = '700';
inputEl.style.textAlign = 'center';
inputEl.style.border = '2px solid #cbd5e1';
inputEl.style.borderRadius = '10px';
inputEl.style.outline = 'none';
inputEl.style.color = '#0f172a';

const unitSpan = document.createElement('span');
unitSpan.textContent = 'minutos';
unitSpan.style.fontSize = '18px';
unitSpan.style.fontWeight = '700';
unitSpan.style.color = '#334155';

const digitsText = svg.querySelector('#timer-digits');

inputEl.addEventListener('input', (e) => {
  const val = e.target.value;
  state.input_value = val;
  digitsText.textContent = val.trim() !== '' ? val.trim() : '--';
  onInteract(Object.assign({}, state, { input_value: val }));
});

inputRow.appendChild(inputEl);
inputRow.appendChild(unitSpan);
inputWrap.appendChild(labelEl);
inputWrap.appendChild(inputRow);
containerEl.appendChild(inputWrap);
},
      validate: function(state) {
const raw = (state && typeof state.input_value === 'string') ? state.input_value : '';
const normalized = raw.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(',', '.');
if (normalized === '30' || normalized === '30 min' || normalized === '30 minutos') {
  return {
    isCorrect: true,
    title: 'Conversão inequívoca',
    message: 'A expressão cotidiana "meia hora" torna-se o número 30 no sistema. Ao atribuir um valor numérico exato, removemos qualquer margem para dúvida ou interpretações erradas pelo temporizador.'
  };
}
if (normalized === '0.5' || normalized === '1/2') {
  return {
    isCorrect: false,
    title: 'Atenção à unidade solicitada',
    message: 'O valor de meia hora em fração ou número decimal refere-se à unidade de horas. O temporizador exige o número computado diretamente em minutos.'
  };
}
if (normalized === '60') {
  return {
    isCorrect: false,
    title: 'Fração de tempo',
    message: 'O valor de 60 minutos corresponde a uma hora inteira. Quanto representa exatamente a metade desse intervalo?'
  };
}
return {
  isCorrect: false,
  title: 'Pense no relógio',
  message: 'Quantos minutos compõem a metade exata de uma hora de sessenta minutos?'
};
}
    }
  ]
};
