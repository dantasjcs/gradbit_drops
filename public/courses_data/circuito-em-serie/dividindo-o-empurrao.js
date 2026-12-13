/**
 * Módulo de Lição Interativa: Dividindo o Empurrão
 * Curso: circuito-em-serie
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "circuito-em-serie",
  lessonId: "dividindo-o-empurrao",
  title: "Dividindo o Empurrão",
  description: "Descubra como o brilho muda quando duas lâmpadas dividem a força da mesma pilha em um único caminho.",
  steps: [
    {
      stepId: "step-1-uma-lampada-sozinha",
      stepType: "svg_interactive",
      title: "O Brilho Solitário",
      pedagogicalIntent: "Estabelecer a linha de base observando o brilho forte de uma única lâmpada recebendo todo o impulso da pilha.",
      hook: "Uma lâmpada conectada sozinha a uma pilha brilha com força total.",
      instruction: "Arraste o terminal solto do fio até o topo da lâmpada para fechar o circuito e acendê-la.",
      fillBlankTarget: "",
      initialState: {"wireX": 210, "wireY": 45, "isConnected": false},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 380 250');
  svg.style.width = '100%';
  svg.style.touchAction = 'none';
  svg.style.userSelect = 'none';

  const targetX = 270;
  const targetY = 78;

  function createEl(tag, attrs, parent) {
    const el = document.createElementNS(svgNS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(el);
    return el;
  }

  // Fio inferior fixo (polo negativo da pilha até base da lâmpada)
  createEl('path', {
    d: 'M 75 182 L 75 215 Q 75 225 85 225 L 260 225 Q 270 225 270 215 L 270 175',
    fill: 'none',
    stroke: '#334155',
    'stroke-width': '4.5',
    'stroke-linecap': 'round'
  }, svg);

  // Pilha cilíndrica editorial à esquerda
  const batG = createEl('g', {}, svg);
  createEl('rect', { x: '47', y: '86', width: '56', height: '100', rx: '8', fill: '#0f172a', opacity: '0.15' }, batG);
  createEl('rect', { x: '63', y: '72', width: '24', height: '12', rx: '3', fill: '#94a3b8', stroke: '#475569', 'stroke-width': '2' }, batG);
  createEl('rect', { x: '47', y: '82', width: '56', height: '98', rx: '8', fill: '#1e293b', stroke: '#0f172a', 'stroke-width': '2.5' }, batG);
  createEl('rect', { x: '47', y: '82', width: '56', height: '32', rx: '6', fill: '#2563eb' }, batG);
  createEl('text', { x: '75', y: '98', fill: '#ffffff', 'font-family': 'system-ui, sans-serif', 'font-size': '20', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' }, batG).textContent = '+';
  createEl('text', { x: '75', y: '140', fill: '#eff6ff', 'font-family': 'system-ui, sans-serif', 'font-size': '18', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' }, batG).textContent = '3 V';
  createEl('text', { x: '75', y: '166', fill: '#94a3b8', 'font-family': 'system-ui, sans-serif', 'font-size': '20', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' }, batG).textContent = '−';

  // Halo luminoso da lâmpada (visível quando conectada)
  const glowHalo = createEl('circle', {
    cx: '270', cy: '128', r: '54',
    fill: '#fde047',
    opacity: state.isConnected ? '0.45' : '0',
    style: 'transition: opacity 0.2s ease;'
  }, svg);

  // Lâmpada no centro-direita
  const bulbG = createEl('g', {}, svg);
  // Base rosqueada metálica
  createEl('rect', { x: '254', y: '154', width: '32', height: '22', rx: '4', fill: '#94a3b8', stroke: '#475569', 'stroke-width': '2' }, bulbG);
  createEl('line', { x1: '254', y1: '161', x2: '286', y2: '161', stroke: '#475569', 'stroke-width': '2' }, bulbG);
  createEl('line', { x1: '254', y1: '168', x2: '286', y2: '168', stroke: '#475569', 'stroke-width': '2' }, bulbG);

  // Bulbo de vidro
  const bulbGlass = createEl('circle', {
    cx: '270', cy: '125', r: '34',
    fill: state.isConnected ? '#fef08a' : '#f8fafc',
    stroke: state.isConnected ? '#eab308' : '#94a3b8',
    'stroke-width': '2.5',
    style: 'transition: fill 0.2s ease, stroke 0.2s ease;'
  }, bulbG);

  // Filamento interno
  const filament = createEl('path', {
    d: 'M 258 154 L 258 128 L 264 118 L 270 128 L 276 118 L 282 128 L 282 154',
    fill: 'none',
    stroke: state.isConnected ? '#f59e0b' : '#94a3b8',
    'stroke-width': state.isConnected ? '3' : '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round'
  }, bulbG);

  // Contato metálico superior da lâmpada (alvo)
  const targetRing = createEl('circle', {
    cx: String(targetX), cy: String(targetY), r: '14',
    fill: 'none', stroke: '#cbd5e1', 'stroke-width': '2', 'stroke-dasharray': '4,3'
  }, svg);

  createEl('circle', {
    cx: String(targetX), cy: String(targetY), r: '8',
    fill: '#64748b', stroke: '#1e293b', 'stroke-width': '2'
  }, svg);

  // Fio superior dinâmico saindo do polo positivo (75, 72) até a ponta móvel
  const dynamicWire = createEl('path', {
    fill: 'none',
    stroke: '#334155',
    'stroke-width': '4.5',
    'stroke-linecap': 'round'
  }, svg);

  // Alça arrastável do terminal do fio
  const handleG = createEl('g', { style: 'cursor: grab;' }, svg);
  createEl('circle', { cx: '0', cy: '0', r: '28', fill: 'transparent' }, handleG);
  createEl('circle', { cx: '0', cy: '0', r: '21', fill: '#f59e0b', opacity: '0.2' }, handleG);
  const handleCircle = createEl('circle', {
    cx: '0', cy: '0', r: '14',
    fill: '#f59e0b', stroke: '#ffffff', 'stroke-width': '2.5'
  }, handleG);
  createEl('circle', { cx: '0', cy: '0', r: '4', fill: '#ffffff' }, handleG);

  function updateScene(x, y) {
    const dist = Math.hypot(x - targetX, y - targetY);
    const connected = dist <= 18;
    const drawX = connected ? targetX : x;
    const drawY = connected ? targetY : y;

    handleG.setAttribute('transform', 'translate(' + drawX + ',' + drawY + ')');
    const midX = (75 + drawX) / 2;
    const ctrlY = Math.min(22, Math.min(72, drawY) - 24);
    dynamicWire.setAttribute('d', 'M 75 72 Q ' + midX + ' ' + ctrlY + ' ' + drawX + ' ' + drawY);

    glowHalo.setAttribute('opacity', connected ? '0.45' : '0');
    bulbGlass.setAttribute('fill', connected ? '#fef08a' : '#f8fafc');
    bulbGlass.setAttribute('stroke', connected ? '#eab308' : '#94a3b8');
    filament.setAttribute('stroke', connected ? '#d97706' : '#94a3b8');
    filament.setAttribute('stroke-width', connected ? '3.2' : '2');

    state.wireX = Math.round(drawX);
    state.wireY = Math.round(drawY);
    state.isConnected = connected;
  }

  updateScene(state.wireX !== undefined ? state.wireX : 210, state.wireY !== undefined ? state.wireY : 45);

  helpers.makeDraggable(handleG, {
    svg: svg,
    bounds: { minX: 110, maxX: 340, minY: 25, maxY: 190 },
    getPos: () => ({ x: state.wireX || 210, y: state.wireY || 45 }),
    setPos: (x, y) => {
      const wasConnected = state.isConnected;
      updateScene(x, y);
      if (!wasConnected && state.isConnected) {
        helpers.playSound('snap');
      }
    },
    onMove: () => {
      onInteract(Object.assign({}, state));
    },
    onEnd: () => {
      if (state.isConnected) {
        helpers.playSound('snap');
      } else {
        helpers.playSound('release');
      }
      onInteract(Object.assign({}, state));
    }
  });

  containerEl.appendChild(svg);
},
      validate: function(state) {
  const x = state && state.wireX !== undefined ? state.wireX : 210;
  const y = state && state.wireY !== undefined ? state.wireY : 45;
  const dist = Math.hypot(x - 270, y - 78);
  if (state && (state.isConnected || dist <= 20)) {
    return {
      isCorrect: true,
      title: 'Circuito fechado',
      message: 'Com uma única lâmpada no caminho fechado, ela recebe sozinha todo o empurrão de 3 V da pilha e brilha intensamente.'
    };
  }
  return {
    isCorrect: false,
    title: 'Caminho incompleto',
    message: 'Para a corrente circular livremente, a ponta do fio precisa tocar exatamente no contato de metal no topo da lâmpada.'
  };
}
    },
    {
      stepId: "step-2-comparando-lado-a-lado",
      stepType: "before_after_slider",
      title: "Uma Contra Duas",
      pedagogicalIntent: "Constatar visualmente o contraste imediato entre o brilho de uma lâmpada isolada e o brilho reduzido de duas lâmpadas em fila.",
      hook: "O que acontece com a claridade quando colocamos uma segunda lâmpada na mesma fila?",
      instruction: "Deslize o comparador para a direita para revelar o circuito com duas lâmpadas na mesma trilha.",
      fillBlankTarget: "",
      declarativeConfig: {"beforeLabel": "1 Lâmpada (1,5V)", "afterLabel": "2 Lâmpadas em Série (1,5V)", "beforeContent": "<svg viewBox=\"0 0 500 320\" width=\"100%\" height=\"100%\"><rect width=\"500\" height=\"320\" fill=\"#0f172a\" rx=\"12\"/><rect x=\"60\" y=\"120\" width=\"70\" height=\"80\" rx=\"8\" fill=\"#334155\" stroke=\"#64748b\" stroke-width=\"3\"/><rect x=\"85\" y=\"105\" width=\"20\" height=\"15\" rx=\"3\" fill=\"#f59e0b\"/><text x=\"95\" y=\"165\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"16\" font-weight=\"bold\">1,5V</text><path d=\"M 95 105 L 95 60 L 350 60 L 350 120\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M 95 200 L 95 260 L 350 260 L 350 200\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"350\" cy=\"160\" r=\"55\" fill=\"#fbbf24\" opacity=\"0.25\"/><circle cx=\"350\" cy=\"160\" r=\"35\" fill=\"#fde047\" opacity=\"0.6\"/><circle cx=\"350\" cy=\"160\" r=\"22\" fill=\"#ffffff\" stroke=\"#f59e0b\" stroke-width=\"3\"/><path d=\"M 342 165 Q 350 145 358 165\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"3\"/><text x=\"350\" y=\"235\" text-anchor=\"middle\" fill=\"#fde047\" font-size=\"15\" font-weight=\"bold\">Brilho Forte (1,5V)</text></svg>", "afterContent": "<svg viewBox=\"0 0 500 320\" width=\"100%\" height=\"100%\"><rect width=\"500\" height=\"320\" fill=\"#0f172a\" rx=\"12\"/><rect x=\"40\" y=\"120\" width=\"70\" height=\"80\" rx=\"8\" fill=\"#334155\" stroke=\"#64748b\" stroke-width=\"3\"/><rect x=\"65\" y=\"105\" width=\"20\" height=\"15\" rx=\"3\" fill=\"#f59e0b\"/><text x=\"75\" y=\"165\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"16\" font-weight=\"bold\">1,5V</text><path d=\"M 75 105 L 75 60 L 250 60 L 250 125\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M 250 195 L 250 260 L 400 260 L 400 195\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M 400 125 L 400 60 L 250 60\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-dasharray=\"6 6\"/><path d=\"M 75 200 L 75 260 L 250 260\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"250\" cy=\"160\" r=\"26\" fill=\"#fbbf24\" opacity=\"0.25\"/><circle cx=\"250\" cy=\"160\" r=\"18\" fill=\"#ffffff\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><path d=\"M 244 164 Q 250 148 256 164\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"250\" y=\"215\" text-anchor=\"middle\" fill=\"#fbbf24\" font-size=\"13\" font-weight=\"bold\">0,75V</text><circle cx=\"400\" cy=\"160\" r=\"26\" fill=\"#fbbf24\" opacity=\"0.25\"/><circle cx=\"400\" cy=\"160\" r=\"18\" fill=\"#ffffff\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><path d=\"M 394 164 Q 400 148 406 164\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"400\" y=\"215\" text-anchor=\"middle\" fill=\"#fbbf24\" font-size=\"13\" font-weight=\"bold\">0,75V</text><text x=\"325\" y=\"295\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"14\">Brilho Suave: o empurrão foi dividido</text></svg>"},
      initialState: {"sliderPosition": 50},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("before_after_slider", {"beforeLabel": "1 Lâmpada (1,5V)", "afterLabel": "2 Lâmpadas em Série (1,5V)", "beforeContent": "<svg viewBox=\"0 0 500 320\" width=\"100%\" height=\"100%\"><rect width=\"500\" height=\"320\" fill=\"#0f172a\" rx=\"12\"/><rect x=\"60\" y=\"120\" width=\"70\" height=\"80\" rx=\"8\" fill=\"#334155\" stroke=\"#64748b\" stroke-width=\"3\"/><rect x=\"85\" y=\"105\" width=\"20\" height=\"15\" rx=\"3\" fill=\"#f59e0b\"/><text x=\"95\" y=\"165\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"16\" font-weight=\"bold\">1,5V</text><path d=\"M 95 105 L 95 60 L 350 60 L 350 120\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M 95 200 L 95 260 L 350 260 L 350 200\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"350\" cy=\"160\" r=\"55\" fill=\"#fbbf24\" opacity=\"0.25\"/><circle cx=\"350\" cy=\"160\" r=\"35\" fill=\"#fde047\" opacity=\"0.6\"/><circle cx=\"350\" cy=\"160\" r=\"22\" fill=\"#ffffff\" stroke=\"#f59e0b\" stroke-width=\"3\"/><path d=\"M 342 165 Q 350 145 358 165\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"3\"/><text x=\"350\" y=\"235\" text-anchor=\"middle\" fill=\"#fde047\" font-size=\"15\" font-weight=\"bold\">Brilho Forte (1,5V)</text></svg>", "afterContent": "<svg viewBox=\"0 0 500 320\" width=\"100%\" height=\"100%\"><rect width=\"500\" height=\"320\" fill=\"#0f172a\" rx=\"12\"/><rect x=\"40\" y=\"120\" width=\"70\" height=\"80\" rx=\"8\" fill=\"#334155\" stroke=\"#64748b\" stroke-width=\"3\"/><rect x=\"65\" y=\"105\" width=\"20\" height=\"15\" rx=\"3\" fill=\"#f59e0b\"/><text x=\"75\" y=\"165\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"16\" font-weight=\"bold\">1,5V</text><path d=\"M 75 105 L 75 60 L 250 60 L 250 125\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M 250 195 L 250 260 L 400 260 L 400 195\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M 400 125 L 400 60 L 250 60\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-dasharray=\"6 6\"/><path d=\"M 75 200 L 75 260 L 250 260\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"250\" cy=\"160\" r=\"26\" fill=\"#fbbf24\" opacity=\"0.25\"/><circle cx=\"250\" cy=\"160\" r=\"18\" fill=\"#ffffff\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><path d=\"M 244 164 Q 250 148 256 164\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"250\" y=\"215\" text-anchor=\"middle\" fill=\"#fbbf24\" font-size=\"13\" font-weight=\"bold\">0,75V</text><circle cx=\"400\" cy=\"160\" r=\"26\" fill=\"#fbbf24\" opacity=\"0.25\"/><circle cx=\"400\" cy=\"160\" r=\"18\" fill=\"#ffffff\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><path d=\"M 394 164 Q 400 148 406 164\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"400\" y=\"215\" text-anchor=\"middle\" fill=\"#fbbf24\" font-size=\"13\" font-weight=\"bold\">0,75V</text><text x=\"325\" y=\"295\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"14\">Brilho Suave: o empurrão foi dividido</text></svg>"}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  var pos = (state && typeof state.sliderPosition === 'number') ? state.sliderPosition : 50;
  if (pos >= 85) {
    return {
      isCorrect: true,
      title: "Comparação Concluída",
      message: "Perceba como a mesma pilha agora divide seu empurrão entre dois obstáculos seguidos, fazendo cada lâmpada brilhar com intensidade bem menor."
    };
  }
  return {
    isCorrect: false,
    title: "Olhe a cena inteira",
    message: "Puxe o controle até o fim para comparar o brilho de cada lâmpada nas duas situações."
  };
}
    },
    {
      stepId: "step-3-reflexao-divisao-empurrao",
      stepType: "multiple_choice",
      title: "Por Que o Brilho Caiu?",
      pedagogicalIntent: "Compreender que a mesma pilha precisa repartir sua força impulsora entre as duas lâmpadas no mesmo trajeto.",
      hook: "A mesma pilha agora alimenta duas lâmpadas idênticas no mesmo trilho.",
      instruction: "Selecione a explicação que descreve por que as duas lâmpadas brilham menos.",
      fillBlankTarget: "",
      declarativeConfig: {"options": [{"id": "opt-1", "text": "O empurrão fixo da pilha agora é dividido igualmente entre as duas lâmpadas."}, {"id": "opt-2", "text": "A primeira lâmpada absorve quase toda a luz e deixa sobrar muito pouco para a segunda."}, {"id": "opt-3", "text": "A pilha perdeu sua carga instantaneamente no momento em que a segunda lâmpada entrou."}]},
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("multiple_choice", {"options": [{"id": "opt-1", "text": "O empurrão fixo da pilha agora é dividido igualmente entre as duas lâmpadas."}, {"id": "opt-2", "text": "A primeira lâmpada absorve quase toda a luz e deixa sobrar muito pouco para a segunda."}, {"id": "opt-3", "text": "A pilha perdeu sua carga instantaneamente no momento em que a segunda lâmpada entrou."}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedOption) {
    return {
      isCorrect: false,
      title: "Faça sua escolha",
      message: "Selecione uma das alternativas para explicar por que o brilho diminuiu."
    };
  }
  if (state.selectedOption === 'opt-1') {
    return {
      isCorrect: true,
      title: "Empurrão Dividido",
      message: "Exatamente! A pilha mantém o mesmo empurrão total de 1,5V, mas como as duas lâmpadas estão em fila no mesmo caminho, cada uma fica apenas com metade dessa força."
    };
  }
  if (state.selectedOption === 'opt-2') {
    return {
      isCorrect: false,
      title: "Olhe para as duas lâmpadas",
      message: "Repare que as duas lâmpadas brilham exatamente com a mesma intensidade. Como ambas estão no mesmo fio, nenhuma fica mais forte que a outra."
    };
  }
  return {
    isCorrect: false,
    title: "A pilha continua intacta",
    message: "Se você tirar a segunda lâmpada e fechar o circuito de novo com uma só, ela volta a brilhar intensamente. A pilha não descarregou na hora."
  };
}
    },
    {
      stepId: "step-4-medindo-o-empurrao",
      stepType: "svg_interactive",
      title: "Testando as Fatias de Força",
      pedagogicalIntent: "Quantificar intuitivamente que duas metades do empurrão somam o valor total oferecido pela pilha.",
      hook: "Uma pilha de 3 volts empurra o circuito com duas lâmpadas idênticas em fila.",
      instruction: "Arraste o medidor de empurrão para a lâmpada da direita para conferir quanto da força da pilha ela recebe.",
      fillBlankTarget: "",
      initialState: {"probeX": 205, "probeY": 50, "measuredTarget": "none"},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 380 260');
  svg.style.width = '100%';
  svg.style.touchAction = 'none';
  svg.style.userSelect = 'none';

  const leftBulbPos = { x: 185, y: 155 };
  const rightBulbPos = { x: 295, y: 155 };
  const batPos = { x: 58, y: 145 };

  function createEl(tag, attrs, parent) {
    const el = document.createElementNS(svgNS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(el);
    return el;
  }

  // Fio contínuo do circuito em série
  createEl('path', {
    d: 'M 58 95 L 58 80 Q 58 70 68 70 L 335 70 Q 345 70 345 80 L 345 215 Q 345 225 335 225 L 68 225 Q 58 225 58 215 L 58 195',
    fill: 'none', stroke: '#334155', 'stroke-width': '4', 'stroke-linecap': 'round'
  }, svg);

  // Fio passando pelas duas lâmpadas na linha central (y = 155)
  createEl('line', { x1: '130', y1: '70', x2: '130', y2: '155', stroke: '#334155', 'stroke-width': '4' }, svg);
  createEl('line', { x1: '130', y1: '155', x2: '345', y2: '155', stroke: '#334155', 'stroke-width': '4' }, svg);
  // Apagar trecho superior direito para que a série passe por dentro das lâmpadas
  createEl('rect', { x: '126', y: '64', width: '225', height: '14', fill: 'transparent' }, svg);

  // Limpar o circuito para um retângulo simples passando pelas lâmpadas em y=155
  svg.innerHTML = '';

  // Trilha do circuito em série
  createEl('path', {
    d: 'M 58 100 L 58 85 Q 58 75 68 75 L 135 75 Q 145 75 145 85 L 145 155 L 335 155 Q 345 155 345 165 L 345 218 Q 345 228 335 228 L 68 228 Q 58 228 58 218 L 58 195',
    fill: 'none', stroke: '#334155', 'stroke-width': '4', 'stroke-linecap': 'round'
  }, svg);

  // Pilha 3V na esquerda
  const batG = createEl('g', {}, svg);
  createEl('rect', { x: '48', y: '92', width: '20', height: '10', rx: '3', fill: '#94a3b8', stroke: '#475569', 'stroke-width': '2' }, batG);
  createEl('rect', { x: '34', y: '100', width: '48', height: '95', rx: '7', fill: '#1e293b', stroke: '#0f172a', 'stroke-width': '2.5' }, batG);
  createEl('rect', { x: '34', y: '100', width: '48', height: '30', rx: '5', fill: '#2563eb' }, batG);
  createEl('text', { x: '58', y: '115', fill: '#ffffff', 'font-family': 'system-ui, sans-serif', 'font-size': '18', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' }, batG).textContent = '+';
  createEl('text', { x: '58', y: '152', fill: '#eff6ff', 'font-family': 'system-ui, sans-serif', 'font-size': '18', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' }, batG).textContent = '3 V';
  createEl('text', { x: '58', y: '180', fill: '#94a3b8', 'font-family': 'system-ui, sans-serif', 'font-size': '18', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' }, batG).textContent = '−';

  // Função para desenhar lâmpada acesa de modo suave
  function drawSeriesBulb(cx, cy) {
    const g = createEl('g', {}, svg);
    createEl('circle', { cx: String(cx), cy: String(cy - 18), r: '34', fill: '#fde047', opacity: '0.28' }, g);
    createEl('rect', { x: String(cx - 13), y: String(cy - 2), width: '26', height: '18', rx: '4', fill: '#94a3b8', stroke: '#475569', 'stroke-width': '2' }, g);
    createEl('circle', { cx: String(cx), cy: String(cy - 20), r: '23', fill: '#fef08a', stroke: '#eab308', 'stroke-width': '2.5' }, g);
    createEl('path', {
      d: 'M ' + (cx - 8) + ' ' + (cy - 2) + ' L ' + (cx - 8) + ' ' + (cy - 18) + ' L ' + (cx - 3) + ' ' + (cy - 26) + ' L ' + (cx + 3) + ' ' + (cy - 18) + ' L ' + (cx + 8) + ' ' + (cy - 26) + ' L ' + (cx + 8) + ' ' + (cy - 2),
      fill: 'none', stroke: '#d97706', 'stroke-width': '2.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
    }, g);
    // Terminais laterais de medição
    createEl('circle', { cx: String(cx - 22), cy: String(cy + 4), r: '4.5', fill: '#64748b' }, g);
    createEl('circle', { cx: String(cx + 22), cy: String(cy + 4), r: '4.5', fill: '#64748b' }, g);
  }

  drawSeriesBulb(leftBulbPos.x, leftBulbPos.y);
  drawSeriesBulb(rightBulbPos.x, rightBulbPos.y);

  // Etiqueta fixa na lâmpada da esquerda: '1,5 V'
  const tagG = createEl('g', {}, svg);
  createEl('rect', { x: '147', y: '180', width: '76', height: '28', rx: '8', fill: '#eff6ff', stroke: '#93c5fd', 'stroke-width': '1.8' }, tagG);
  createEl('text', { x: '185', y: '194', fill: '#1e40af', 'font-family': 'system-ui, sans-serif', 'font-size': '18', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'central' }, tagG).textContent = '1,5 V';

  // Zona de encaixe sutil na lâmpada da direita
  createEl('circle', {
    cx: String(rightBulbPos.x), cy: String(rightBulbPos.y - 10), r: '32',
    fill: 'none', stroke: '#94a3b8', 'stroke-width': '1.8', 'stroke-dasharray': '5,5'
  }, svg);

  // Medidor Digital no topo direito com cabo maleável até a pinça
  const meterG = createEl('g', {}, svg);
  createEl('rect', { x: '236', y: '14', width: '126', height: '54', rx: '12', fill: '#0f172a', opacity: '0.12' }, meterG);
  createEl('rect', { x: '236', y: '10', width: '126', height: '54', rx: '12', fill: '#1e293b', stroke: '#0f172a', 'stroke-width': '2' }, meterG);
  createEl('rect', { x: '246', y: '18', width: '106', height: '38', rx: '8', fill: '#eff6ff', stroke: '#cbd5e1', 'stroke-width': '1.5' }, meterG);
  const meterDisplay = createEl('text', {
    x: '299', y: '37',
    fill: '#2563eb', 'font-family': 'system-ui, sans-serif', 'font-size': '22', 'font-weight': '700',
    'text-anchor': 'middle', 'dominant-baseline': 'central'
  }, meterG);

  // Cabo maleável ligando o medidor à pinça móvel
  const probeCable = createEl('path', {
    fill: 'none', stroke: '#2563eb', 'stroke-width': '3.5', 'stroke-dasharray': 'none', 'stroke-linecap': 'round'
  }, svg);

  // Pinça de teste arrastável
  const probeG = createEl('g', { style: 'cursor: grab;' }, svg);
  createEl('circle', { cx: '0', cy: '0', r: '30', fill: 'transparent' }, probeG);
  // Garras da pinça
  createEl('path', { d: 'M -14 0 L -20 18 M 14 0 L 20 18', stroke: '#ef4444', 'stroke-width': '4', 'stroke-linecap': 'round' }, probeG);
  createEl('circle', { cx: '0', cy: '0', r: '22', fill: '#2563eb', opacity: '0.16' }, probeG);
  createEl('circle', { cx: '0', cy: '0', r: '15', fill: '#2563eb', stroke: '#ffffff', 'stroke-width': '2.5' }, probeG);
  createEl('circle', { cx: '0', cy: '0', r: '5', fill: '#ffffff' }, probeG);

  function updateProbe(x, y) {
    const distRight = Math.hypot(x - rightBulbPos.x, y - (rightBulbPos.y - 10));
    const distLeft = Math.hypot(x - leftBulbPos.x, y - (leftBulbPos.y - 10));
    const distBat = Math.hypot(x - batPos.x, y - batPos.y);

    let target = 'none';
    let drawX = x;
    let drawY = y;
    let reading = '0,0 V';

    if (distRight <= 32) {
      target = 'right_bulb';
      drawX = rightBulbPos.x;
      drawY = rightBulbPos.y - 10;
      reading = '1,5 V';
    } else if (distLeft <= 30) {
      target = 'left_bulb';
      drawX = leftBulbPos.x;
      drawY = leftBulbPos.y - 10;
      reading = '1,5 V';
    } else if (distBat <= 35) {
      target = 'battery';
      drawX = batPos.x + 25;
      drawY = batPos.y;
      reading = '3,0 V';
    }

    probeG.setAttribute('transform', 'translate(' + drawX + ',' + drawY + ')');
    const ctrlX = (236 + drawX) / 2;
    const ctrlY = Math.min(drawY, 37) - 18;
    probeCable.setAttribute('d', 'M 236 37 Q ' + ctrlX + ' ' + ctrlY + ' ' + drawX + ' ' + drawY);
    meterDisplay.textContent = reading;

    state.probeX = Math.round(drawX);
    state.probeY = Math.round(drawY);
    state.measuredTarget = target;
  }

  updateProbe(state.probeX !== undefined ? state.probeX : 205, state.probeY !== undefined ? state.probeY : 50);

  helpers.makeDraggable(probeG, {
    svg: svg,
    bounds: { minX: 45, maxX: 345, minY: 30, maxY: 210 },
    getPos: () => ({ x: state.probeX || 205, y: state.probeY || 50 }),
    setPos: (x, y) => {
      const prevTarget = state.measuredTarget;
      updateProbe(x, y);
      if (prevTarget !== state.measuredTarget && state.measuredTarget !== 'none') {
        helpers.playSound('snap');
      }
    },
    onMove: () => {
      onInteract(Object.assign({}, state));
    },
    onEnd: () => {
      if (state.measuredTarget !== 'none') {
        helpers.playSound('snap');
      } else {
        helpers.playSound('release');
      }
      onInteract(Object.assign({}, state));
    }
  });

  containerEl.appendChild(svg);
},
      validate: function(state) {
  if (!state) {
    return { isCorrect: false, title: 'Posicione o medidor', message: 'Arraste a pinça azul do medidor até a lâmpada da direita.' };
  }
  if (state.measuredTarget === 'right_bulb') {
    return {
      isCorrect: true,
      title: 'Empurrão dividido igualmente',
      message: 'Exato! Os 3 V da pilha se dividiram igualmente em duas fatias de 1,5 V para cada lâmpada idêntica em série.'
    };
  }
  if (state.measuredTarget === 'battery') {
    return {
      isCorrect: false,
      title: 'Meça a lâmpada',
      message: 'Na pilha medimos o empurrão total de 3,0 V. Queremos descobrir quanto dessa força ficou especificamente na segunda lâmpada. Encaixe a pinça nela.'
    };
  }
  if (state.measuredTarget === 'left_bulb') {
    return {
      isCorrect: false,
      title: 'Teste a lâmpada da direita',
      message: 'Já sabemos que a lâmpada da esquerda recebe 1,5 V. Mova a pinça para a lâmpada da direita para comparar.'
    };
  }
  return {
    isCorrect: false,
    title: 'Encaixe a pinça',
    message: 'Arraste a pinça azul exatamente sobre a lâmpada da direita até que o medidor faça a leitura.'
  };
}
    },
    {
      stepId: "step-5-relacionando-circuitos",
      stepType: "drag_match",
      title: "Montando as Relações",
      pedagogicalIntent: "Sistematizar a relação de causa e efeito entre a quantidade de lâmpadas no mesmo caminho, o empurrão recebido e o brilho final.",
      hook: "Cada configuração de circuito produz uma divisão diferente de força e luz.",
      instruction: "Ligue cada montagem ao efeito correspondente no brilho e no empurrão.",
      fillBlankTarget: "",
      declarativeConfig: {"pairs": [{"id": "pair-1", "label": "1 lâmpada na pilha de 3V"}, {"id": "pair-2", "label": "2 lâmpadas iguais em fila na pilha de 3V"}, {"id": "pair-3", "label": "Empurrão total da pilha"}], "cards": [{"id": "card-1", "text": "Recebe 3V inteiros e brilha com intensidade máxima"}, {"id": "card-2", "text": "Cada uma recebe 1,5V e ambas brilham suavemente"}, {"id": "card-3", "text": "Equivale à soma do empurrão gasto em cada lâmpada"}]},
      initialState: {"matches": {}},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("drag_match", {"pairs": [{"id": "pair-1", "label": "1 lâmpada na pilha de 3V"}, {"id": "pair-2", "label": "2 lâmpadas iguais em fila na pilha de 3V"}, {"id": "pair-3", "label": "Empurrão total da pilha"}], "cards": [{"id": "card-1", "text": "Recebe 3V inteiros e brilha com intensidade máxima"}, {"id": "card-2", "text": "Cada uma recebe 1,5V e ambas brilham suavemente"}, {"id": "card-3", "text": "Equivale à soma do empurrão gasto em cada lâmpada"}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  var m = (state && state.matches) ? state.matches : {};
  if (m['pair-1'] === 'card-1' && m['pair-2'] === 'card-2' && m['pair-3'] === 'card-3') {
    return {
      isCorrect: true,
      title: "Conexões Exatas!",
      message: "Excelente raciocínio! Em uma fila única, o empurrão total fornecido pela pilha sempre se divide entre os aparelhos conectados."
    };
  }
  return {
    isCorrect: false,
    title: "Pense na partilha",
    message: "A pilha tem uma quantidade limitada de empurrão. Se há duas lâmpadas em fila, elas não podem receber 3V cada uma ao mesmo tempo."
  };
}
    },
    {
      stepId: "step-6-o-desafio-da-terceira-lampada",
      stepType: "multiple_choice",
      title: "E com Três Lâmpadas?",
      pedagogicalIntent: "Generalizar indutivamente a regra da divisão do empurrão prevendo o resultado ao colocar três lâmpadas na mesma fila.",
      hook: "Se duas lâmpadas na mesma fila já dividiram o empurrão ao meio, o que acontecerá se você colocar uma terceira?",
      instruction: "Imagine adicionar uma terceira lâmpada idêntica no mesmo circuito com a mesma pilha de 3V. Qual será o resultado?",
      fillBlankTarget: "",
      declarativeConfig: {"options": [{"id": "opt-1", "text": "Todas as três vão brilhar ainda mais fracas, pois agora cada uma receberá apenas 1V de empurrão."}, {"id": "opt-2", "text": "O brilho das três aumentará porque a corrente ganha mais caminhos para correr."}, {"id": "opt-3", "text": "As duas primeiras vão continuar iguais e apenas a terceira ficará apagada."}]},
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("multiple_choice", {"options": [{"id": "opt-1", "text": "Todas as três vão brilhar ainda mais fracas, pois agora cada uma receberá apenas 1V de empurrão."}, {"id": "opt-2", "text": "O brilho das três aumentará porque a corrente ganha mais caminhos para correr."}, {"id": "opt-3", "text": "As duas primeiras vão continuar iguais e apenas a terceira ficará apagada."}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedOption) {
    return {
      isCorrect: false,
      title: "Faça sua previsão",
      message: "Escolha o que deve acontecer ao adicionar uma terceira lâmpada na mesma fila."
    };
  }
  if (state.selectedOption === 'opt-1') {
    return {
      isCorrect: true,
      title: "Previsão Perfeita!",
      message: "Muito bem! Dividindo o empurrão total de 3V por 3 lâmpadas iguais no mesmo caminho, cada uma recebe apenas 1V, brilhando de forma bem fraquinha."
    };
  }
  if (state.selectedOption === 'opt-2') {
    return {
      isCorrect: false,
      title: "Mais obstáculos na mesma trilha",
      message: "Lembre-se: não criamos novos caminhos; apenas colocamos mais lâmpadas na mesma fila única, tornando a passagem mais difícil."
    };
  }
  return {
    isCorrect: false,
    title: "O caminho é o mesmo para todas",
    message: "Como todas estão na mesma fila e no mesmo fio, a corrente passa por todas da mesma forma. Nenhuma tem prioridade sobre as outras."
  };
}
    }
  ]
};
