/**
 * Módulo de Lição Interativa: A Busca pelo Mesmo Tamanho
 * Curso: adicao-e-subtracao-de-fracoes
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "adicao-e-subtracao-de-fracoes",
  lessonId: "a-busca-pela-grade-comum",
  title: "A Busca pelo Mesmo Tamanho",
  description: "Descubra como refatiar pedaços de tamanhos diferentes usando grades visuais para que todos fiquem idênticos antes de somar.",
  steps: [
    {
      stepId: "step-1-o-conflito-das-fatias",
      stepType: "multiple_choice",
      title: "Dois pedaços, tamanhos diferentes",
      pedagogicalIntent: "Reconhecer visualmente que não faz sentido somar metades com terços diretamente porque a contagem perde o padrão de tamanho.",
      hook: "Imagine duas barras de chocolate idênticas: uma está dividida em 2 partes iguais e a outra em 3 partes iguais.",
      instruction: "Se juntarmos 1 pedaço da primeira barra com 1 pedaço da segunda, por que não podemos simplesmente dizer que temos 2 pedaços de um tipo só?",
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
  <defs>
    <clipPath id="clip-bar1">
      <rect x="20" y="50" width="150" height="80" rx="10" />
    </clipPath>
    <clipPath id="clip-bar2">
      <rect x="210" y="50" width="150" height="80" rx="10" />
    </clipPath>
  </defs>

  <!-- Sombra e Barra 1 (1/2) -->
  <rect x="20" y="55" width="150" height="80" rx="10" fill="#0f172a" opacity="0.12" />
  <g clip-path="url(#clip-bar1)">
    <rect x="20" y="50" width="150" height="80" fill="#f8fafc" />
    <rect x="20" y="50" width="75" height="80" fill="#2563eb" />
    <line x1="95" y1="50" x2="95" y2="130" stroke="#1e293b" stroke-width="2.5" />
  </g>
  <rect x="20" y="50" width="150" height="80" rx="10" fill="none" stroke="#1e293b" stroke-width="2.5" />
  <text x="95" y="162" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#1e293b" text-anchor="middle">1 de 2 partes</text>

  <!-- Sombra e Barra 2 (1/3) -->
  <rect x="210" y="55" width="150" height="80" rx="10" fill="#0f172a" opacity="0.12" />
  <g clip-path="url(#clip-bar2)">
    <rect x="210" y="50" width="150" height="80" fill="#f8fafc" />
    <rect x="210" y="50" width="50" height="80" fill="#f59e0b" />
    <line x1="260" y1="50" x2="260" y2="130" stroke="#1e293b" stroke-width="2.5" />
    <line x1="310" y1="50" x2="310" y2="130" stroke="#1e293b" stroke-width="2.5" />
  </g>
  <rect x="210" y="50" width="150" height="80" rx="10" fill="none" stroke="#1e293b" stroke-width="2.5" />
  <text x="285" y="162" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#1e293b" text-anchor="middle">1 de 3 partes</text>
`;
containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Porque cada pedaço tem uma largura diferente, então contá-los como se fossem iguais engana a quantidade real' },
  { id: 'opt-2', text: 'Porque é impossível juntar chocolates que vieram de barras separadas' },
  { id: 'opt-3', text: 'Porque sempre devemos somar os números de baixo primeiro' }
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
    message: 'Contar só funciona quando as coisas que contamos possuem a mesma medida. Uma metade é visivelmente maior que um terço, então precisamos de um padrão compartilhado.'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Pense no formato real',
    message: 'Antes de pensar em qualquer regra matemática, olhe para as barras: os dois pedaços destacados têm a mesma quantidade de chocolate?'
  };
}
return {
  isCorrect: false,
  title: 'Compare o tamanho dos pedaços',
  message: 'Observe a largura da fatia azul e da fatia amarela. Se dissermos apenas que temos duas fatias, estaremos escondendo que uma é bem mais larga que a outra.'
};
}
    },
    {
      stepId: "step-2-cruzando-os-cortes",
      stepType: "svg_interactive",
      title: "O poder de refatiar",
      pedagogicalIntent: "Compreender indutivamente que cortar a barra de metades em 3 partes e a barra de terços em 2 partes gera pedacinhos exatamente iguais em ambas.",
      hook: "E se cortássemos a fatia da metade no ritmo dos terços, e as fatias do terço no ritmo da metade?",
      instruction: "Arraste a linha de corte horizontal sobre a barra para subdividir as fatias verticais até que surja uma grade de pequenos retângulos iguais.",
      fillBlankTarget: "",
      initialState: {"cutProgress": 0, "horizontalCutsApplied": false, "totalCells": 2},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

const startX = 65;
const endX = 305;
const barY = 55;
const barW = 240;
const barH = 135;
const cutY1 = barY + barH / 3;
const cutY2 = barY + (2 * barH) / 3;
const handleY = barY + barH / 2;

const progress = typeof state.cutProgress === 'number' ? state.cutProgress : 0;
const currentX = startX + (progress / 100) * barW;

svg.innerHTML = `
  <defs>
    <clipPath id="clip-main-bar">
      <rect x="${startX}" y="${barY}" width="${barW}" height="${barH}" rx="10" />
    </clipPath>
  </defs>

  <!-- Sombra da barra -->
  <rect x="${startX}" y="${barY + 6}" width="${barW}" height="${barH}" rx="10" fill="#0f172a" opacity="0.12" />

  <!-- Interior da barra -->
  <g clip-path="url(#clip-main-bar)">
    <rect x="${startX}" y="${barY}" width="${barW}" height="${barH}" fill="#f8fafc" />
    <rect x="${startX}" y="${barY}" width="${barW / 2}" height="${barH}" fill="#93c5fd" />
    <line x1="${startX + barW / 2}" y1="${barY}" x2="${startX + barW / 2}" y2="${barY + barH}" stroke="#1e293b" stroke-width="2.5" />

    <!-- Guias tracejadas de referência -->
    <line x1="${startX}" y1="${cutY1}" x2="${endX}" y2="${cutY1}" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5,5" />
    <line x1="${startX}" y1="${cutY2}" x2="${endX}" y2="${cutY2}" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5,5" />

    <!-- Cortes horizontais aplicados pelo arrasto -->
    <line id="cut-line-1" x1="${startX}" y1="${cutY1}" x2="${currentX}" y2="${cutY1}" stroke="#334155" stroke-width="3" />
    <line id="cut-line-2" x1="${startX}" y1="${cutY2}" x2="${currentX}" y2="${cutY2}" stroke="#334155" stroke-width="3" />
  </g>

  <!-- Contorno da barra -->
  <rect x="${startX}" y="${barY}" width="${barW}" height="${barH}" rx="10" fill="none" stroke="#1e293b" stroke-width="2.5" />

  <!-- Haste vertical do cortador -->
  <line id="cutter-bar" x1="${currentX}" y1="${barY - 12}" x2="${currentX}" y2="${barY + barH + 12}" stroke="#2563eb" stroke-width="3" stroke-dasharray="4,3" />

  <!-- Alça interativa de arrasto -->
  <g id="drag-handle" style="cursor: grab;">
    <circle id="handle-touch" cx="${currentX}" cy="${handleY}" r="28" fill="transparent" />
    <circle id="handle-halo" cx="${currentX}" cy="${handleY}" r="24" fill="#2563eb" opacity="0.18" />
    <circle id="handle-vis" cx="${currentX}" cy="${handleY}" r="18" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
    <path id="handle-arrows" d="M ${currentX - 5} ${handleY} L ${currentX + 5} ${handleY} M ${currentX + 2} ${handleY - 4} L ${currentX + 6} ${handleY} L ${currentX + 2} ${handleY + 4}" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none" />
  </g>

  <!-- Contador de partes na base -->
  <text id="parts-label" x="190" y="230" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#1e293b" text-anchor="middle">${state.totalCells === 6 ? '6 partes iguais' : 'Arraste o corte para a direita'}</text>
`;

containerEl.appendChild(svg);

const handleGroup = svg.querySelector('#drag-handle');
const cutLine1 = svg.querySelector('#cut-line-1');
const cutLine2 = svg.querySelector('#cut-line-2');
const cutterBar = svg.querySelector('#cutter-bar');
const handleTouch = svg.querySelector('#handle-touch');
const handleHalo = svg.querySelector('#handle-halo');
const handleVis = svg.querySelector('#handle-vis');
const handleArrows = svg.querySelector('#handle-arrows');
const partsLabel = svg.querySelector('#parts-label');

let isDragging = false;
let lastTickX = currentX;

function updateVisuals(newX) {
  cutLine1.setAttribute('x2', newX);
  cutLine2.setAttribute('x2', newX);
  cutterBar.setAttribute('x1', newX);
  cutterBar.setAttribute('x2', newX);
  handleTouch.setAttribute('cx', newX);
  handleHalo.setAttribute('cx', newX);
  handleVis.setAttribute('cx', newX);
  handleArrows.setAttribute('d', `M ${newX - 5} ${handleY} L ${newX + 5} ${handleY} M ${newX + 2} ${handleY - 4} L ${newX + 6} ${handleY} L ${newX + 2} ${handleY + 4}`);

  const pct = Math.round(((newX - startX) / barW) * 100);
  const done = pct >= 94;
  partsLabel.textContent = done ? '6 partes iguais' : 'Arraste o corte para a direita';
}

function getSvgX(e) {
  const rect = svg.getBoundingClientRect();
  const scaleX = 380 / rect.width;
  return (e.clientX - rect.left) * scaleX;
}

svg.addEventListener('pointerdown', (e) => {
  const ptX = getSvgX(e);
  const currentHandleX = parseFloat(handleVis.getAttribute('cx'));
  if (Math.abs(ptX - currentHandleX) <= 45 || (ptX >= startX && ptX <= endX)) {
    isDragging = true;
    handleGroup.style.cursor = 'grabbing';
    svg.setPointerCapture(e.pointerId);
    helpers.playSound('grab');

    let clampedX = Math.max(startX, Math.min(endX, ptX));
    if (endX - clampedX <= 16) clampedX = endX;
    updateVisuals(clampedX);
  }
});

svg.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  const ptX = getSvgX(e);
  let clampedX = Math.max(startX, Math.min(endX, ptX));

  if (endX - clampedX <= 16) {
    if (lastTickX !== endX) {
      helpers.playSound('snap');
      lastTickX = endX;
    }
    clampedX = endX;
  } else if (Math.abs(clampedX - lastTickX) >= 18) {
    helpers.playSound('tick');
    lastTickX = clampedX;
  }

  updateVisuals(clampedX);
  const pct = Math.round(((clampedX - startX) / barW) * 100);
  const applied = pct >= 94;
  state.cutProgress = applied ? 100 : pct;
  state.horizontalCutsApplied = applied;
  state.totalCells = applied ? 6 : 2;
  onInteract(Object.assign({}, state));
});

function endDrag(e) {
  if (!isDragging) return;
  isDragging = false;
  handleGroup.style.cursor = 'grab';
  try { svg.releasePointerCapture(e.pointerId); } catch (err) {}
  helpers.playSound('release');

  const currentHandleX = parseFloat(handleVis.getAttribute('cx'));
  const pct = Math.round(((currentHandleX - startX) / barW) * 100);
  const applied = pct >= 94;
  state.cutProgress = applied ? 100 : pct;
  state.horizontalCutsApplied = applied;
  state.totalCells = applied ? 6 : 2;
  onInteract(Object.assign({}, state));
}

svg.addEventListener('pointerup', endDrag);
svg.addEventListener('pointercancel', endDrag);
},
      validate: function(state) {
if (state && state.horizontalCutsApplied === true && state.totalCells === 6) {
  return {
    isCorrect: true,
    title: 'Grade perfeita encontrada',
    message: 'Ao aplicar 3 faixas horizontais nas 2 colunas verticais, a barra inteira foi fatiada em 6 pedacinhos idênticos. A metade inicial agora equivale exatamente a 3 desses 6 pedacinhos.'
  };
}
if (state && state.cutProgress > 0 && state.cutProgress < 94) {
  return {
    isCorrect: false,
    title: 'Continue fatiando',
    message: 'Para conversar com a barra de terços, precisamos que a divisão horizontal corte a barra inteira em 3 faixas de mesma altura.'
  };
}
return {
  isCorrect: false,
  title: 'Ajuste a grade',
  message: 'Arraste o manípulo azul até o fim da barra para que as linhas horizontais formem 6 retângulos iguais.'
};
}
    },
    {
      stepId: "step-3-contando-os-novos-pedacos",
      stepType: "multiple_choice",
      title: "Mesma quantidade, novo nome",
      pedagogicalIntent: "Dedução da equivalência visual: a metade virou 3 sextos e o terço virou 2 sextos.",
      hook: "Agora que a barra foi dividida nessa grade de 6 pedaços iguais, veja o que aconteceu com as quantidades originais.",
      instruction: "Quantos desses novos pedacinhos equivalem à nossa metade e quantos equivalem ao nosso terço?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 230');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 16px auto';

svg.innerHTML = `
  <defs>
    <clipPath id="clip-b1">
      <rect x="20" y="40" width="150" height="108" rx="10" />
    </clipPath>
    <clipPath id="clip-b2">
      <rect x="210" y="40" width="150" height="108" rx="10" />
    </clipPath>
  </defs>

  <!-- Barra 1 (Antiga metade = 3/6) -->
  <rect x="20" y="45" width="150" height="108" rx="10" fill="#0f172a" opacity="0.12" />
  <g clip-path="url(#clip-b1)">
    <rect x="20" y="40" width="150" height="108" fill="#f8fafc" />
    <rect x="20" y="40" width="75" height="108" fill="#2563eb" />
    <line x1="95" y1="40" x2="95" y2="148" stroke="#1e293b" stroke-width="2.2" />
    <line x1="20" y1="76" x2="170" y2="76" stroke="#1e293b" stroke-width="2.2" />
    <line x1="20" y1="112" x2="170" y2="112" stroke="#1e293b" stroke-width="2.2" />
  </g>
  <rect x="20" y="40" width="150" height="108" rx="10" fill="none" stroke="#1e293b" stroke-width="2.5" />
  <text x="95" y="178" font-family="system-ui, -apple-system, sans-serif" font-size="17" font-weight="700" fill="#1e293b" text-anchor="middle">Barra 1</text>
  <text x="95" y="200" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="600" fill="#64748b" text-anchor="middle">(antiga metade)</text>

  <!-- Barra 2 (Antigo terço = 2/6) -->
  <rect x="210" y="45" width="150" height="108" rx="10" fill="#0f172a" opacity="0.12" />
  <g clip-path="url(#clip-b2)">
    <rect x="210" y="40" width="150" height="108" fill="#f8fafc" />
    <rect x="210" y="40" width="150" height="36" fill="#f59e0b" />
    <line x1="285" y1="40" x2="285" y2="148" stroke="#1e293b" stroke-width="2.2" />
    <line x1="210" y1="76" x2="360" y2="76" stroke="#1e293b" stroke-width="2.2" />
    <line x1="210" y1="112" x2="360" y2="112" stroke="#1e293b" stroke-width="2.2" />
  </g>
  <rect x="210" y="40" width="150" height="108" rx="10" fill="none" stroke="#1e293b" stroke-width="2.5" />
  <text x="285" y="178" font-family="system-ui, -apple-system, sans-serif" font-size="17" font-weight="700" fill="#1e293b" text-anchor="middle">Barra 2</text>
  <text x="285" y="200" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="600" fill="#64748b" text-anchor="middle">(antigo terço)</text>
`;
containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'A metade virou 3 de 6 pedaços, e o terço virou 2 de 6 pedaços' },
  { id: 'opt-2', text: 'A metade virou 2 de 6 pedaços, e o terço virou 3 de 6 pedaços' },
  { id: 'opt-3', text: 'As duas passaram a ter 1 pedaço de 6 cada uma' }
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
    title: 'Contagem exata',
    message: 'A quantidade de chocolate não mudou em nada, apenas cortamos fatias menores. Como todos os quadradinhos agora são idênticos em tamanho, finalmente falamos a mesma língua.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Conte com calma',
    message: 'Na primeira barra, quantos dos 6 quadradinhos estão preenchidos de azul? E na segunda barra, quantos amarelos?'
  };
}
return {
  isCorrect: false,
  title: 'Observe a grade',
  message: 'Conte individualmente os retângulos coloridos em cada uma das barras de 6 partes.'
};
}
    },
    {
      stepId: "step-4-sintese-da-grade-comum",
      stepType: "conceptual_screen",
      title: "O segredo da grade comum",
      pedagogicalIntent: "Formalizar conceitualmente o princípio da grade comum: multiplicar as divisões para encontrar um tamanho compartilhado que serve para ambas as frações.",
      hook: "Quando fatiamos uma barra na vertical e a outra na horizontal, criamos um tamanho de pedaço que cabe perfeitamente em ambas.",
      instruction: "Observe como o cruzamento das divisões transforma frações incompatíveis em pedacinhos de mesmo tamanho.",
      fillBlankTarget: "",
      initialState: {"viewed": true},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 16px auto';

svg.innerHTML = `
  <defs>
    <clipPath id="clip-top-left">
      <rect x="30" y="20" width="130" height="75" rx="8" />
    </clipPath>
    <clipPath id="clip-top-right">
      <rect x="220" y="20" width="130" height="75" rx="8" />
    </clipPath>
    <clipPath id="clip-bottom-res">
      <rect x="80" y="135" width="220" height="96" rx="12" />
    </clipPath>
  </defs>

  <!-- Moldura Editorial Superior Esquerda: 2 Colunas -->
  <rect x="30" y="24" width="130" height="75" rx="8" fill="#0f172a" opacity="0.1" />
  <g clip-path="url(#clip-top-left)">
    <rect x="30" y="20" width="130" height="75" fill="#f8fafc" />
    <rect x="30" y="20" width="65" height="75" fill="#93c5fd" />
    <line x1="95" y1="20" x2="95" y2="95" stroke="#1e293b" stroke-width="2.2" />
  </g>
  <rect x="30" y="20" width="130" height="75" rx="8" fill="none" stroke="#1e293b" stroke-width="2.2" />

  <!-- Símbolo de Cruzamento Central -->
  <circle cx="190" cy="57" r="16" fill="#eff6ff" stroke="#bfdbfe" stroke-width="2" />
  <path d="M 183 57 L 197 57 M 190 50 L 190 64" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round" />

  <!-- Moldura Editorial Superior Direita: 3 Linhas -->
  <rect x="220" y="24" width="130" height="75" rx="8" fill="#0f172a" opacity="0.1" />
  <g clip-path="url(#clip-top-right)">
    <rect x="220" y="20" width="130" height="75" fill="#f8fafc" />
    <rect x="220" y="20" width="130" height="25" fill="#fde68a" />
    <line x1="220" y1="45" x2="350" y2="45" stroke="#1e293b" stroke-width="2.2" />
    <line x1="220" y1="70" x2="350" y2="70" stroke="#1e293b" stroke-width="2.2" />
  </g>
  <rect x="220" y="20" width="130" height="75" rx="8" fill="none" stroke="#1e293b" stroke-width="2.2" />

  <!-- Setas de Convergência -->
  <path d="M 95 102 C 95 118, 165 112, 175 128" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="4,4" />
  <path d="M 285 102 C 285 118, 215 112, 205 128" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="4,4" />

  <!-- Painel Principal da Grade Comum 2x3 = 6 -->
  <rect x="80" y="141" width="220" height="96" rx="12" fill="#0f172a" opacity="0.14" />
  <g clip-path="url(#clip-bottom-res)">
    <rect x="80" y="135" width="220" height="96" fill="#f8fafc" />
    <!-- Destaque das partes na malha comum -->
    <rect x="80" y="135" width="110" height="96" fill="#2563eb" opacity="0.85" />
    <rect x="190" y="135" width="110" height="64" fill="#f59e0b" opacity="0.9" />
    <!-- Linhas da grade 2x3 -->
    <line x1="190" y1="135" x2="190" y2="231" stroke="#1e293b" stroke-width="2.5" />
    <line x1="80" y1="167" x2="300" y2="167" stroke="#1e293b" stroke-width="2.5" />
    <line x1="80" y1="199" x2="300" y2="199" stroke="#1e293b" stroke-width="2.5" />
  </g>
  <rect x="80" y="135" width="220" height="96" rx="12" fill="none" stroke="#1e293b" stroke-width="3" />

  <text x="190" y="252" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#1e293b" text-anchor="middle">2 colunas × 3 faixas = 6 partes iguais</text>
`;
containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.textContent = '2 fatias verticais combinadas com 3 faixas horizontais geram uma grade comum de 6 partes idênticas.';
containerEl.appendChild(quoteEl);
},
      validate: function(state) {
return {
  isCorrect: true,
  title: 'Conceito dominado',
  message: 'A grade comum é a ponte que torna frações diferentes comparáveis e prontas para serem somadas.'
};
}
    },
    {
      stepId: "step-5-novo-desafio-quartos-e-tercos",
      stepType: "fill_in_the_blank",
      title: "Construindo outra grade",
      pedagogicalIntent: "Aplicar o princípio da grade comum a um novo par de frações (1/4 e 1/3) identificando quantos pedacinhos iguais a malha deve ter.",
      hook: "Agora temos uma barra com 4 partes verticais e outra barra com 3 partes horizontais.",
      instruction: "Se cruzarmos os 4 cortes verticais com os 3 cortes horizontais, em quantos pedacinhos iguais as barras ficarão divididas?",
      fillBlankTarget: "12",
      initialState: {"input_value": "", "error_count": 0},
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
  <defs>
    <clipPath id="clip-grid-4x3">
      <rect x="50" y="35" width="280" height="135" rx="10" />
    </clipPath>
  </defs>

  <!-- Sombra -->
  <rect x="50" y="41" width="280" height="135" rx="10" fill="#0f172a" opacity="0.12" />

  <!-- Barra 4 colunas x 3 linhas -->
  <g clip-path="url(#clip-grid-4x3)">
    <rect x="50" y="35" width="280" height="135" fill="#f8fafc" />
    <rect x="50" y="35" width="70" height="135" fill="#eff6ff" />

    <!-- 3 cortes verticais (4 colunas de 70px) -->
    <line x1="120" y1="35" x2="120" y2="170" stroke="#2563eb" stroke-width="2.5" />
    <line x1="190" y1="35" x2="190" y2="170" stroke="#2563eb" stroke-width="2.5" />
    <line x1="260" y1="35" x2="260" y2="170" stroke="#2563eb" stroke-width="2.5" />

    <!-- 2 cortes horizontais (3 faixas de 45px) -->
    <line x1="50" y1="80" x2="330" y2="80" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="6,4" />
    <line x1="50" y1="125" x2="330" y2="125" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="6,4" />
  </g>

  <rect x="50" y="35" width="280" height="135" rx="10" fill="none" stroke="#1e293b" stroke-width="2.5" />

  <!-- Rótulos de dimensão -->
  <text x="190" y="22" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#2563eb" text-anchor="middle">4 colunas</text>
  <text x="190" y="198" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#d97706" text-anchor="middle">3 faixas horizontais</text>
`;
containerEl.appendChild(svg);

const inputWrapper = document.createElement('div');
inputWrapper.style.display = 'flex';
inputWrapper.style.justifyContent = 'center';
inputWrapper.style.alignItems = 'center';
inputWrapper.style.margin = '12px auto';

const inputEl = document.createElement('input');
inputEl.type = 'number';
inputEl.inputMode = 'numeric';
inputEl.placeholder = 'Total de pedacinhos';
inputEl.value = state.input_value || '';
inputEl.style.width = '220px';
inputEl.style.minHeight = '52px';
inputEl.style.padding = '8px 16px';
inputEl.style.fontSize = '20px';
inputEl.style.fontWeight = '700';
inputEl.style.textAlign = 'center';
inputEl.style.border = '2px solid #cbd5e1';
inputEl.style.borderRadius = '12px';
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

inputWrapper.appendChild(inputEl);
containerEl.appendChild(inputWrapper);
},
      validate: function(state) {
const rawVal = String((state && (state.input_value || state.input)) || '').trim().toLowerCase();
const normalizedVal = rawVal.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

if (!normalizedVal) {
  return {
    isCorrect: false,
    title: 'Digite um valor',
    message: 'Insira a quantidade total de pedacinhos formados na grade.'
  };
}

if (normalizedVal === '12' || normalizedVal === 'doze') {
  return {
    isCorrect: true,
    title: 'Grade de doze pedaços',
    message: '4 colunas cruzadas com 3 linhas criam exatamente 12 quadradinhos iguais. Essa é a grade perfeita para comparar quartos e terços.'
  };
}

state.error_count = (state.error_count || 0) + 1;

if (state.error_count >= 3) {
  return {
    isCorrect: false,
    advance: true,
    title: 'Resposta Correta',
    message: 'A resposta correta é: 12. Ao cruzar 4 colunas verticais com 3 faixas horizontais, formamos 4 × 3 = 12 pedacinhos idênticos na grade.'
  };
}

if (normalizedVal === '7' || normalizedVal === 'sete') {
  return {
    isCorrect: false,
    title: 'Pense nas fileiras',
    message: 'Temos 3 fileiras horizontais e cada uma delas foi dividida em 4 pedacinhos. Quantos pedacinhos temos no total?'
  };
}

return {
  isCorrect: false,
  title: 'Conte as divisões da malha',
  message: 'Observe quantas colunas e quantas faixas horizontais se cruzam para encontrar o total de pedacinhos na grade.'
};
}
    },
    {
      stepId: "step-6-somando-na-grade-comum",
      stepType: "multiple_choice",
      title: "A hora da soma",
      pedagogicalIntent: "Concluir a soma com segurança uma vez que os pedaços foram convertidos para a mesma grade de 12 avos.",
      hook: "Na grade de 12 pedacinhos, 1 quarto da barra virou 3 pedacinhos, e 1 terço da barra virou 4 pedacinhos.",
      instruction: "Agora que todos os pedaços são exatamente do mesmo tamanho (doze avos), qual é o resultado de juntar 1 quarto com 1 terço?",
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
  <defs>
    <clipPath id="clip-sum-12">
      <rect x="50" y="35" width="280" height="114" rx="10" />
    </clipPath>
  </defs>

  <!-- Sombra -->
  <rect x="50" y="41" width="280" height="114" rx="10" fill="#0f172a" opacity="0.12" />

  <g clip-path="url(#clip-sum-12)">
    <!-- Fundo neutro -->
    <rect x="50" y="35" width="280" height="114" fill="#f8fafc" />

    <!-- 3 pedacinhos azuis (antigo 1/4 = coluna 1 inteira) -->
    <rect x="50" y="35" width="70" height="114" fill="#2563eb" />

    <!-- 4 pedacinhos amarelos (antigo 1/3): coluna 2 inteira (3) + 1 na coluna 3 -->
    <rect x="120" y="35" width="70" height="114" fill="#f59e0b" />
    <rect x="190" y="35" width="70" height="38" fill="#f59e0b" />

    <!-- Linhas da grade 4x3 -->
    <line x1="120" y1="35" x2="120" y2="149" stroke="#1e293b" stroke-width="2.2" />
    <line x1="190" y1="35" x2="190" y2="149" stroke="#1e293b" stroke-width="2.2" />
    <line x1="260" y1="35" x2="260" y2="149" stroke="#1e293b" stroke-width="2.2" />
    <line x1="50" y1="73" x2="330" y2="73" stroke="#1e293b" stroke-width="2.2" />
    <line x1="50" y1="111" x2="330" y2="111" stroke="#1e293b" stroke-width="2.2" />
  </g>

  <rect x="50" y="35" width="280" height="114" rx="10" fill="none" stroke="#1e293b" stroke-width="2.5" />

  <text x="190" y="182" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#1e293b" text-anchor="middle">3 azuis + 4 amarelos (grade de 12)</text>
`;
containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: '7 pedaços de tamanho 12 (isto é, 7 sobre 12)' },
  { id: 'opt-2', text: '2 pedaços de tamanho 7 (isto é, 2 sobre 7)' },
  { id: 'opt-3', text: '7 pedaços de tamanho 24 (isto é, 7 sobre 24)' }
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
    title: 'Soma perfeita',
    message: 'Como os pedacinhos são do mesmo tamanho, você simplesmente juntou 3 com 4 para ter 7 pedacinhos. E o tamanho de referência continua sendo 12, exatamente como aprendemos na primeira lição.'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'O tamanho do pedaço mudou?',
    message: 'Lembre-se da primeira lição: quando você junta fatias de mesmo tamanho, cada fatia não encolhe pela metade. A barra inteira continua sendo feita de 12 partes iguais.'
  };
}
return {
  isCorrect: false,
  title: 'Olhe para a barra na tela',
  message: 'Quantos quadradinhos coloridos você vê ao todo na barra? E quantos quadradinhos formam a barra inteira?'
};
}
    },
    {
      stepId: "step-7-sintese-final-do-metodo",
      stepType: "drag_order",
      title: "O caminho da grade comum",
      pedagogicalIntent: "Encadear de forma ordenada a estratégia completa de resolução: fatiar na mesma grade, contar os novos pedaços e somar.",
      hook: "Você descobriu como resolver o dilema dos pedaços diferentes sem precisar decorar fórmulas mágicas.",
      instruction: "Ordene as etapas que precisamos seguir sempre que quisermos somar pedaços de tamanhos diferentes.",
      fillBlankTarget: "",
      initialState: {"order": ["passo-contar", "passo-grade", "passo-somar", "passo-refatiar"]},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 110');
svg.style.width = '100%';
svg.style.maxWidth = '420px';
svg.style.display = 'block';
svg.style.margin = '0 auto 16px auto';

svg.innerHTML = `
  <!-- Ícone 1: Pedaços diferentes -->
  <rect x="25" y="25" width="80" height="54" rx="6" fill="#f8fafc" stroke="#1e293b" stroke-width="2" />
  <rect x="25" y="25" width="40" height="54" rx="4" fill="#93c5fd" />
  <line x1="65" y1="25" x2="65" y2="79" stroke="#1e293b" stroke-width="2" />

  <!-- Seta 1 -->
  <path d="M 118 52 L 138 52 M 133 47 L 139 52 L 133 57" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none" />

  <!-- Ícone 2: Grade cruzada -->
  <rect x="150" y="25" width="80" height="54" rx="6" fill="#f8fafc" stroke="#1e293b" stroke-width="2" />
  <rect x="150" y="25" width="40" height="54" fill="#93c5fd" />
  <line x1="190" y1="25" x2="190" y2="79" stroke="#1e293b" stroke-width="2" />
  <line x1="150" y1="43" x2="230" y2="43" stroke="#1e293b" stroke-width="1.8" />
  <line x1="150" y1="61" x2="230" y2="61" stroke="#1e293b" stroke-width="1.8" />

  <!-- Seta 2 -->
  <path d="M 242 52 L 262 52 M 257 47 L 263 52 L 257 57" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none" />

  <!-- Ícone 3: Soma na grade -->
  <rect x="275" y="25" width="80" height="54" rx="6" fill="#f8fafc" stroke="#1e293b" stroke-width="2" />
  <rect x="275" y="25" width="40" height="54" fill="#2563eb" />
  <rect x="315" y="25" width="40" height="36" fill="#f59e0b" />
  <line x1="315" y1="25" x2="315" y2="79" stroke="#1e293b" stroke-width="2" />
  <line x1="275" y1="43" x2="355" y2="43" stroke="#1e293b" stroke-width="1.8" />
  <line x1="275" y1="61" x2="355" y2="61" stroke="#1e293b" stroke-width="1.8" />
`;
containerEl.appendChild(svg);

const itemsData = {
  'passo-grade': 'Encontrar uma grade comum cruzando as divisões das duas barras',
  'passo-refatiar': 'Refatiar as barras para que todos os pedacinhos fiquem do mesmo tamanho',
  'passo-contar': 'Contar quantos pedacinhos da nova grade representam cada fração',
  'passo-somar': 'Somar os pedacinhos iguais mantendo o tamanho da grade comum'
};

if (!Array.isArray(state.order) || state.order.length !== 4) {
  state.order = ['passo-contar', 'passo-grade', 'passo-somar', 'passo-refatiar'];
}

const listEl = document.createElement('div');
listEl.className = 'order-list';
containerEl.appendChild(listEl);

function renderOrderItems() {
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
    text.textContent = itemsData[itemId] || itemId;

    left.appendChild(badge);
    left.appendChild(text);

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
        renderOrderItems();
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
        renderOrderItems();
      }
    });

    controls.appendChild(btnUp);
    controls.appendChild(btnDown);

    row.appendChild(left);
    row.appendChild(controls);
    listEl.appendChild(row);
  });
}

renderOrderItems();
},
      validate: function(state) {
const expected = ['passo-grade', 'passo-refatiar', 'passo-contar', 'passo-somar'];
const current = (state && Array.isArray(state.order)) ? state.order : [];

const isExact = current.length === expected.length && expected.every((val, i) => current[i] === val);

if (isExact) {
  return {
    isCorrect: true,
    title: 'Estratégia consolidada',
    message: 'Primeiro encontramos a grade que serve para ambos, refatiamos as frações nessa nova medida, contamos quantos pedacinhos cada uma tem e só então somamos com segurança.'
  };
}

const sumIdx = current.indexOf('passo-somar');
const refatiarIdx = current.indexOf('passo-refatiar');
if (sumIdx < refatiarIdx || sumIdx !== 3) {
  return {
    isCorrect: false,
    title: 'Atenção à ordem das coisas',
    message: 'Podemos juntar pedaços enquanto eles ainda tiverem larguras diferentes? O que precisa acontecer antes da soma final?'
  };
}

return {
  isCorrect: false,
  title: 'Pense no processo',
  message: 'Observe qual etapa cria o padrão visual, qual transforma as fatias, qual identifica as novas quantidades e qual conclui a operação.'
};
}
    }
  ]
};
