/**
 * Módulo de Lição Interativa: O Mistério do Pisca-Pisca
 * Curso: comparando-serie-e-paralelo
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "comparando-serie-e-paralelo",
  lessonId: "o-misterio-do-pisca-pisca",
  title: "O Mistério do Pisca-Pisca",
  description: "Descubra por que uma única lâmpada queimada fazia uma árvore de Natal inteira apagar no passado e veja a solução engenhosa criada para resolver esse problema.",
  steps: [
    {
      stepId: "step-1-puxando-a-lampada",
      stepType: "svg_interactive",
      title: "A corrente interrompida",
      pedagogicalIntent: "Vivenciar empiricamente que em um cordão de lâmpadas conectado em sequência, a quebra de um elo interrompe completamente o fluxo de energia para todas as outras.",
      hook: "Uma árvore cheia de luzes e, de repente, tudo fica escuro porque uma única lâmpadinha se soltou.",
      instruction: "Arraste a lâmpada do meio para fora de seu soquete e observe o que acontece com o brilho de toda a fileira.",
      fillBlankTarget: "",
      initialState: {"bulb2Y": 128, "lampada2_desencaixada": false, "todas_apagadas": false, "clickedBattery": false},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 480 240');
  svg.style.width = '100%';
  svg.style.display = 'block';
  svg.style.touchAction = 'none';
  svg.style.userSelect = 'none';

  function el(tag, attrs, parent) {
    const node = document.createElementNS(svgNS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function(k) { node.setAttribute(k, attrs[k]); });
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  const defs = el('defs', null, svg);
  const arrowMarker = el('marker', { id: 'flow-arrow-s1', viewBox: '0 0 10 10', refX: '6', refY: '5', markerWidth: '5', markerHeight: '5', orient: 'auto-start-reverse' }, defs);
  el('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: '#2563eb' }, arrowMarker);

  // Base sutil clara
  el('rect', { x: '6', y: '6', width: '468', height: '228', rx: '16', fill: '#f8fafc', stroke: '#e2e8f0', 'stroke-width': '1.5' }, svg);

  // Trilho de fios condutores em série
  const wireGroup = el('g', null, svg);
  const wireTop1 = el('path', { d: 'M 66 96 L 66 144 L 154 144', fill: 'none', stroke: '#2563eb', 'stroke-width': '4', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, wireGroup);
  const wireMid12 = el('line', { x1: '190', y1: '144', x2: '262', y2: '144', stroke: '#2563eb', 'stroke-width': '4', 'stroke-linecap': 'round' }, wireGroup);
  const wireMid23 = el('line', { x1: '298', y1: '144', x2: '370', y2: '144', stroke: '#2563eb', 'stroke-width': '4', 'stroke-linecap': 'round' }, wireGroup);
  const wireReturn = el('path', { d: 'M 406 144 L 444 144 L 444 202 L 42 202 L 42 96', fill: 'none', stroke: '#2563eb', 'stroke-width': '4', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, wireGroup);

  // Setas sutis de fluxo de corrente
  const flowArrows = el('g', null, svg);
  el('line', { x1: '96', y1: '144', x2: '122', y2: '144', stroke: '#2563eb', 'stroke-width': '2.5', 'marker-end': 'url(#flow-arrow-s1)' }, flowArrows);
  el('line', { x1: '214', y1: '144', x2: '238', y2: '144', stroke: '#2563eb', 'stroke-width': '2.5', 'marker-end': 'url(#flow-arrow-s1)' }, flowArrows);
  el('line', { x1: '322', y1: '144', x2: '346', y2: '144', stroke: '#2563eb', 'stroke-width': '2.5', 'marker-end': 'url(#flow-arrow-s1)' }, flowArrows);
  el('line', { x1: '275', y1: '202', x2: '245', y2: '202', stroke: '#2563eb', 'stroke-width': '2.5', 'marker-end': 'url(#flow-arrow-s1)' }, flowArrows);

  // Bateria 9V editorial flat à esquerda
  const batteryG = el('g', { style: 'cursor: pointer;' }, svg);
  el('rect', { x: '26', y: '104', width: '56', height: '74', rx: '10', fill: '#0f172a' }, batteryG);
  el('rect', { x: '26', y: '98', width: '56', height: '74', rx: '10', fill: '#1e293b' }, batteryG);
  el('rect', { x: '26', y: '98', width: '56', height: '18', rx: '8', fill: '#f59e0b' }, batteryG);
  el('rect', { x: '36', y: '88', width: '12', height: '10', rx: '3', fill: '#94a3b8' }, batteryG);
  el('rect', { x: '60', y: '88', width: '12', height: '10', rx: '3', fill: '#cbd5e1' }, batteryG);
  const txtMinus = el('text', { x: '42', y: '109', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#0f172a', 'font-size': '14', 'font-weight': '800', 'font-family': 'system-ui, sans-serif' }, batteryG);
  txtMinus.textContent = '-';
  const txtPlus = el('text', { x: '66', y: '109', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#0f172a', 'font-size': '14', 'font-weight': '800', 'font-family': 'system-ui, sans-serif' }, batteryG);
  txtPlus.textContent = '+';
  const txt9v = el('text', { x: '54', y: '146', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#ffffff', 'font-size': '18', 'font-weight': '800', 'font-family': 'system-ui, sans-serif' }, batteryG);
  txt9v.textContent = '9V';

  batteryG.addEventListener('click', function() {
    helpers.playSound('click');
    state.clickedBattery = true;
    onInteract(Object.assign({}, state));
  });

  // Função para desenhar soquete verde fixo
  function drawSocket(cx, num) {
    const g = el('g', null, svg);
    // Cavidade e contatos metálicos internos
    el('rect', { x: cx - 18, y: '132', width: '36', height: '38', rx: '7', fill: '#14532d' }, g);
    el('rect', { x: cx - 18, y: '128', width: '36', height: '38', rx: '7', fill: '#15803d' }, g);
    el('rect', { x: cx - 12, y: '128', width: '24', height: '8', rx: '2', fill: '#0f172a' }, g);
    // Terminais de contato do soquete
    el('circle', { cx: cx - 7, cy: '134', r: '3', fill: '#cbd5e1' }, g);
    el('circle', { cx: cx + 7, cy: '134', r: '3', fill: '#cbd5e1' }, g);
    const label = el('text', { x: cx, y: '150', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#ffffff', 'font-size': '16', 'font-weight': '800', 'font-family': 'system-ui, sans-serif' }, g);
    label.textContent = String(num);
    return g;
  }

  // Função para desenhar bulbo de lâmpada centrado em (0, 0) na base do conector
  function createBulbGroup(parent, isDraggable) {
    const g = el('g', null, parent);
    const halo = el('circle', { cx: '0', cy: '-34', r: '34', fill: '#fde047', opacity: '0.35' }, g);
    const rays = el('g', { stroke: '#f59e0b', 'stroke-width': '2.5', 'stroke-linecap': 'round' }, g);
    el('line', { x1: '0', y1: '-66', x2: '0', y2: '-74' }, rays);
    el('line', { x1: '-26', y1: '-54', x2: '-33', y2: '-60' }, rays);
    el('line', { x1: '26', y1: '-54', x2: '33', y2: '-60' }, rays);
    el('line', { x1: '-32', y1: '-32', x2: '-40', y2: '-32' }, rays);
    el('line', { x1: '32', y1: '-32', x2: '40', y2: '-32' }, rays);

    // Pinos metálicos da base da lâmpada
    el('rect', { x: '-9', y: '-6', width: '4', height: '14', rx: '1.5', fill: '#94a3b8' }, g);
    el('rect', { x: '5', y: '-6', width: '4', height: '14', rx: '1.5', fill: '#94a3b8' }, g);
    // Base plástica da lâmpada
    el('rect', { x: '-11', y: '-14', width: '22', height: '12', rx: '3', fill: '#334155' }, g);
    // Bulbo de vidro
    const glass = el('path', { d: 'M -11 -14 C -24 -22, -24 -54, 0 -58 C 24 -54, 24 -22, 11 -14 Z', fill: '#fef08a', stroke: '#ca8a04', 'stroke-width': '2' }, g);
    // Hastes internas
    el('line', { x1: '-6', y1: '-14', x2: '-6', y2: '-36', stroke: '#64748b', 'stroke-width': '1.8' }, g);
    el('line', { x1: '6', y1: '-14', x2: '6', y2: '-36', stroke: '#64748b', 'stroke-width': '1.8' }, g);
    // Filamento
    const filament = el('path', { d: 'M -6 -36 Q -3 -44, 0 -36 Q 3 -44, 6 -36', fill: 'none', stroke: '#ea580c', 'stroke-width': '2.4', 'stroke-linecap': 'round' }, g);
    // Reflexo sutil no vidro
    el('path', { d: 'M -10 -45 C -14 -40, -15 -32, -13 -25', fill: 'none', stroke: '#ffffff', 'stroke-width': '2.5', 'stroke-linecap': 'round', opacity: '0.75' }, g);

    if (isDraggable) {
      // Indicador tátil de alça vertical (azul padrão neutro)
      const handleG = el('g', null, g);
      el('circle', { cx: '0', cy: '-34', r: '44', fill: 'transparent' }, handleG);
      el('rect', { x: '-16', y: '-10', width: '32', height: '14', rx: '7', fill: '#2563eb', stroke: '#ffffff', 'stroke-width': '2' }, handleG);
      el('path', { d: 'M -5 -3 L 0 -7 L 5 -3', fill: 'none', stroke: '#ffffff', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, handleG);
      g.style.cursor = 'grab';
    }

    return { g: g, halo: halo, rays: rays, glass: glass, filament: filament };
  }

  // Guia tracejada vertical acima do soquete 2
  el('line', { x1: '280', y1: '40', x2: '280', y2: '126', stroke: '#cbd5e1', 'stroke-width': '2', 'stroke-dasharray': '4,4' }, svg);

  // Lâmpada 1 (fixa em x=172)
  const bulb1 = createBulbGroup(svg, false);
  bulb1.g.setAttribute('transform', 'translate(172, 128)');

  // Lâmpada 2 (móvel em x=280)
  const bulb2 = createBulbGroup(svg, true);

  // Lâmpada 3 (fixa em x=388)
  const bulb3 = createBulbGroup(svg, false);
  bulb3.g.setAttribute('transform', 'translate(388, 128)');

  // Soquetes desenhados por cima dos pinos para efeito de encaixe real
  drawSocket(172, 1);
  drawSocket(280, 2);
  drawSocket(388, 3);

  const allBulbs = [bulb1, bulb2, bulb3];
  const allWires = [wireTop1, wireMid12, wireMid23, wireReturn];

  function updateCircuitVisuals(yPos) {
    const isUnplugged = yPos <= 108;
    const isLit = !isUnplugged;

    allBulbs.forEach(function(b) {
      b.halo.setAttribute('opacity', isLit ? '0.35' : '0');
      b.rays.setAttribute('opacity', isLit ? '1' : '0');
      b.glass.setAttribute('fill', isLit ? '#fef08a' : '#e2e8f0');
      b.glass.setAttribute('stroke', isLit ? '#ca8a04' : '#94a3b8');
      b.filament.setAttribute('stroke', isLit ? '#ea580c' : '#64748b');
    });

    allWires.forEach(function(w) {
      w.setAttribute('stroke', isLit ? '#2563eb' : '#94a3b8');
    });
    flowArrows.setAttribute('opacity', isLit ? '1' : '0');
  }

  const initialY = typeof state.bulb2Y === 'number' ? state.bulb2Y : 128;
  bulb2.g.setAttribute('transform', 'translate(280,' + initialY + ')');
  updateCircuitVisuals(initialY);

  let lastUnplugged = initialY <= 108;

  helpers.makeDraggable(bulb2.g, {
    svg: svg,
    bounds: { minX: 280, maxX: 280, minY: 76, maxY: 128 },
    getPos: function() {
      return { x: 280, y: typeof state.bulb2Y === 'number' ? state.bulb2Y : 128 };
    },
    setPos: function(x, y) {
      bulb2.g.setAttribute('transform', 'translate(280,' + y + ')');
    },
    onMove: function(pos) {
      state.bulb2Y = pos.y;
      const nowUnplugged = pos.y <= 108;
      if (nowUnplugged !== lastUnplugged) {
        helpers.playSound('tick');
        lastUnplugged = nowUnplugged;
      }
      state.lampada2_desencaixada = nowUnplugged;
      state.todas_apagadas = nowUnplugged;
      updateCircuitVisuals(pos.y);
      onInteract(Object.assign({}, state));
    },
    onEnd: function(pos) {
      const targetY = pos.y <= 104 ? 78 : 128;
      state.bulb2Y = targetY;
      const nowUnplugged = targetY <= 108;
      state.lampada2_desencaixada = nowUnplugged;
      state.todas_apagadas = nowUnplugged;
      lastUnplugged = nowUnplugged;
      bulb2.g.setAttribute('transform', 'translate(280,' + targetY + ')');
      updateCircuitVisuals(targetY);
      helpers.playSound(nowUnplugged ? 'snap' : 'release');
      onInteract(Object.assign({}, state));
    }
  });

  containerEl.appendChild(svg);
},
      validate: function(state) {
  if (state && state.lampada2_desencaixada === true && state.todas_apagadas === true) {
    return {
      isCorrect: true,
      title: 'Circuito interrompido!',
      message: 'Você percebeu o efeito imediato: bastou retirar a lâmpada do meio para que todo o cordão perdesse o brilho ao mesmo tempo.'
    };
  }
  if (state && state.clickedBattery && !state.lampada2_desencaixada) {
    return {
      isCorrect: false,
      title: 'Procure a peça solta',
      message: 'A fonte de energia ainda funciona. Tente puxar a lâmpada do meio para cima para ver o que acontece com o restante do cordão.'
    };
  }
  return {
    isCorrect: false,
    title: 'Teste a fileira de lâmpadas',
    message: 'Arraste a lâmpada 2 para cima, puxando-a para fora do soquete verde, e observe a reação das outras duas.'
  };
}
    },
    {
      stepId: "step-2-o-caminho-unico",
      stepType: "multiple_choice",
      title: "Por que todas apagaram?",
      pedagogicalIntent: "Deduzir que a corrente elétrica exige um trajeto ininterrupto e contínuo, compreendendo o conceito fundamental de circuito em série sem necessidade de fórmulas.",
      hook: "Apenas a lâmpada do meio foi retirada, mas nem a primeira nem a última continuaram brilhando.",
      instruction: "Selecione a explicação que descreve com clareza a causa desse apagão geral.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 480 200\" width=\"100%\"><rect x=\"6\" y=\"6\" width=\"468\" height=\"188\" rx=\"16\" fill=\"#f8fafc\" stroke=\"#e2e8f0\" stroke-width=\"1.5\"/><defs><marker id=\"arr-chain\" viewBox=\"0 0 10 10\" refX=\"6\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><g fill=\"none\" stroke-width=\"7\" stroke-linecap=\"round\"><rect x=\"62\" y=\"84\" width=\"48\" height=\"24\" rx=\"12\" stroke=\"#334155\"/><rect x=\"98\" y=\"84\" width=\"48\" height=\"24\" rx=\"12\" stroke=\"#64748b\"/><rect x=\"134\" y=\"84\" width=\"48\" height=\"24\" rx=\"12\" stroke=\"#334155\"/><path d=\"M 206 108 L 182 108 A 12 12 0 0 1 182 84 L 210 84\" stroke=\"#ef4444\"/><path d=\"M 274 84 L 298 84 A 12 12 0 0 1 298 108 L 270 108\" stroke=\"#ef4444\"/><rect x=\"298\" y=\"84\" width=\"48\" height=\"24\" rx=\"12\" stroke=\"#334155\"/><rect x=\"334\" y=\"84\" width=\"48\" height=\"24\" rx=\"12\" stroke=\"#64748b\"/><rect x=\"370\" y=\"84\" width=\"48\" height=\"24\" rx=\"12\" stroke=\"#334155\"/></g><path d=\"M 62 96 C 36 96, 36 160, 240 160 C 444 160, 444 96, 418 96\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"4\" stroke-dasharray=\"8,6\"/><line x1=\"130\" y1=\"56\" x2=\"186\" y2=\"56\" stroke=\"#2563eb\" stroke-width=\"3\" marker-end=\"url(#arr-chain)\"/><line x1=\"228\" y1=\"82\" x2=\"252\" y2=\"110\" stroke=\"#ef4444\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"252\" y1=\"82\" x2=\"228\" y2=\"110\" stroke=\"#ef4444\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><text x=\"240\" y=\"42\" text-anchor=\"middle\" fill=\"#b91c1c\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, sans-serif\">Passagem interrompida</text></svg>", "options": [{"id": "opt-1", "text": "Existe apenas um caminho possível para a eletricidade, e abrir qualquer ponto desse caminho bloqueia toda a passagem."}, {"id": "opt-2", "text": "A última lâmpada rouba a corrente das outras duas quando uma falha ocorre."}, {"id": "opt-3", "text": "A eletricidade consome toda a sua força na primeira lâmpada e fica sem energia para as outras."}, {"id": "opt-4", "text": "O soquete vazio descarrega a bateria de uma vez em forma de faísca invisível."}]},
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("multiple_choice", {"svg": "<svg viewBox=\"0 0 480 200\" width=\"100%\"><rect x=\"6\" y=\"6\" width=\"468\" height=\"188\" rx=\"16\" fill=\"#f8fafc\" stroke=\"#e2e8f0\" stroke-width=\"1.5\"/><defs><marker id=\"arr-chain\" viewBox=\"0 0 10 10\" refX=\"6\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><g fill=\"none\" stroke-width=\"7\" stroke-linecap=\"round\"><rect x=\"62\" y=\"84\" width=\"48\" height=\"24\" rx=\"12\" stroke=\"#334155\"/><rect x=\"98\" y=\"84\" width=\"48\" height=\"24\" rx=\"12\" stroke=\"#64748b\"/><rect x=\"134\" y=\"84\" width=\"48\" height=\"24\" rx=\"12\" stroke=\"#334155\"/><path d=\"M 206 108 L 182 108 A 12 12 0 0 1 182 84 L 210 84\" stroke=\"#ef4444\"/><path d=\"M 274 84 L 298 84 A 12 12 0 0 1 298 108 L 270 108\" stroke=\"#ef4444\"/><rect x=\"298\" y=\"84\" width=\"48\" height=\"24\" rx=\"12\" stroke=\"#334155\"/><rect x=\"334\" y=\"84\" width=\"48\" height=\"24\" rx=\"12\" stroke=\"#64748b\"/><rect x=\"370\" y=\"84\" width=\"48\" height=\"24\" rx=\"12\" stroke=\"#334155\"/></g><path d=\"M 62 96 C 36 96, 36 160, 240 160 C 444 160, 444 96, 418 96\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"4\" stroke-dasharray=\"8,6\"/><line x1=\"130\" y1=\"56\" x2=\"186\" y2=\"56\" stroke=\"#2563eb\" stroke-width=\"3\" marker-end=\"url(#arr-chain)\"/><line x1=\"228\" y1=\"82\" x2=\"252\" y2=\"110\" stroke=\"#ef4444\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"252\" y1=\"82\" x2=\"228\" y2=\"110\" stroke=\"#ef4444\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><text x=\"240\" y=\"42\" text-anchor=\"middle\" fill=\"#b91c1c\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, sans-serif\">Passagem interrompida</text></svg>", "options": [{"id": "opt-1", "text": "Existe apenas um caminho possível para a eletricidade, e abrir qualquer ponto desse caminho bloqueia toda a passagem."}, {"id": "opt-2", "text": "A última lâmpada rouba a corrente das outras duas quando uma falha ocorre."}, {"id": "opt-3", "text": "A eletricidade consome toda a sua força na primeira lâmpada e fica sem energia para as outras."}, {"id": "opt-4", "text": "O soquete vazio descarrega a bateria de uma vez em forma de faísca invisível."}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedOption) {
    return {
      isCorrect: false,
      title: 'Selecione uma explicação',
      message: 'Escolha uma das alternativas acima para verificar seu raciocínio.'
    };
  }
  if (state.selectedOption === 'opt-1') {
    return {
      isCorrect: true,
      title: 'Raciocínio certeiro!',
      message: 'Exato! Em uma ligação em série existe uma única rota contínua. Se qualquer elo se abre, o fluxo elétrico para em todo o circuito.'
    };
  }
  if (state.selectedOption === 'opt-3') {
    return {
      isCorrect: false,
      title: 'Pense no fluxo contínuo',
      message: 'Se a energia acabasse na primeira, as seguintes nunca acenderiam nem no início. O que acontece com a água num cano único se você fecha uma torneira no meio dele?'
    };
  }
  if (state.selectedOption === 'opt-2') {
    return {
      isCorrect: false,
      title: 'Observe a sequência',
      message: 'A eletricidade não escolhe uma lâmpada favorita para puxar mais carga; ela só consegue se mover se o trajeto inteiro estiver fechado do começo ao fim.'
    };
  }
  return {
    isCorrect: false,
    title: 'Reavalie o que acontece no ar',
    message: 'Com o soquete vazio há apenas ar entre os terminais, e o ar comum dificulta a passagem de corrente. Por que o fluxo inteiro pararia diante de uma abertura?'
  };
}
    },
    {
      stepId: "step-3-criando-um-desvio",
      stepType: "svg_interactive",
      title: "A rota alternativa",
      pedagogicalIntent: "Descobrir ativamente que adicionar uma via alternativa (ponte condutora) permite manter o restante do circuito funcionando mesmo se o filamento principal quebrar.",
      hook: "Engenheiros pensaram: se uma lâmpada queimar, a corrente precisa de um atalho para não deixar todo mundo no escuro.",
      instruction: "Feche a chave do fio de desvio sob a lâmpada queimada e observe a corrente contornar a falha.",
      fillBlankTarget: "",
      initialState: {"chave_desvio_fechada": false, "triedBulb2": false},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 480 240');
  svg.style.width = '100%';
  svg.style.display = 'block';
  svg.style.touchAction = 'none';
  svg.style.userSelect = 'none';

  function el(tag, attrs, parent) {
    const node = document.createElementNS(svgNS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function(k) { node.setAttribute(k, attrs[k]); });
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  const defs = el('defs', null, svg);
  const arrowMarker = el('marker', { id: 'flow-arrow-s3', viewBox: '0 0 10 10', refX: '6', refY: '5', markerWidth: '5', markerHeight: '5', orient: 'auto-start-reverse' }, defs);
  el('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: '#2563eb' }, arrowMarker);

  // Base clara
  el('rect', { x: '6', y: '6', width: '468', height: '228', rx: '16', fill: '#f8fafc', stroke: '#e2e8f0', 'stroke-width': '1.5' }, svg);

  // Fios principais do circuito
  const wireStart = el('path', { d: 'M 64 90 L 64 134 L 146 134', fill: 'none', stroke: '#94a3b8', 'stroke-width': '4', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
  const wire1toBranch = el('line', { x1: '182', y1: '134', x2: '220', y2: '134', stroke: '#94a3b8', 'stroke-width': '4', 'stroke-linecap': 'round' }, svg);
  // Trecho morto passando pela lâmpada 2 queimada
  el('line', { x1: '220', y1: '134', x2: '256', y2: '134', stroke: '#cbd5e1', 'stroke-width': '3.5' }, svg);
  el('line', { x1: '292', y1: '134', x2: '328', y2: '134', stroke: '#cbd5e1', 'stroke-width': '3.5' }, svg);
  const wireBranchTo3 = el('line', { x1: '328', y1: '134', x2: '366', y2: '134', stroke: '#94a3b8', 'stroke-width': '4', 'stroke-linecap': 'round' }, svg);
  const wireReturn = el('path', { d: 'M 402 134 L 444 134 L 444 214 L 40 214 L 40 90', fill: 'none', stroke: '#94a3b8', 'stroke-width': '4', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);

  // Ramo de desvio paralelo sob o soquete 2
  const bypassLeft = el('path', { d: 'M 220 134 L 220 184 L 244 184', fill: 'none', stroke: '#94a3b8', 'stroke-width': '4', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
  const bypassRight = el('path', { d: 'M 304 184 L 328 184 L 328 134', fill: 'none', stroke: '#94a3b8', 'stroke-width': '4', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);

  // Nós de junção do desvio
  const nodeL = el('circle', { cx: '220', cy: '134', r: '4.5', fill: '#64748b' }, svg);
  const nodeR = el('circle', { cx: '328', cy: '134', r: '4.5', fill: '#64748b' }, svg);

  // Setas indicando o contorno da corrente quando a chave fecha
  const flowArrows = el('g', { opacity: '0' }, svg);
  el('line', { x1: '92', y1: '134', x2: '118', y2: '134', stroke: '#2563eb', 'stroke-width': '2.5', 'marker-end': 'url(#flow-arrow-s3)' }, flowArrows);
  el('line', { x1: '220', y1: '148', x2: '220', y2: '166', stroke: '#2563eb', 'stroke-width': '2.5', 'marker-end': 'url(#flow-arrow-s3)' }, flowArrows);
  el('line', { x1: '328', y1: '170', x2: '328', y2: '152', stroke: '#2563eb', 'stroke-width': '2.5', 'marker-end': 'url(#flow-arrow-s3)' }, flowArrows);
  el('line', { x1: '278', y1: '214', x2: '248', y2: '214', stroke: '#2563eb', 'stroke-width': '2.5', 'marker-end': 'url(#flow-arrow-s3)' }, flowArrows);

  // Bateria 9V
  const batG = el('g', null, svg);
  el('rect', { x: '24', y: '98', width: '54', height: '72', rx: '10', fill: '#0f172a' }, batG);
  el('rect', { x: '24', y: '92', width: '54', height: '72', rx: '10', fill: '#1e293b' }, batG);
  el('rect', { x: '24', y: '92', width: '54', height: '18', rx: '8', fill: '#f59e0b' }, batG);
  el('rect', { x: '34', y: '82', width: '12', height: '10', rx: '3', fill: '#94a3b8' }, batG);
  el('rect', { x: '58', y: '82', width: '12', height: '10', rx: '3', fill: '#cbd5e1' }, batG);
  const t9 = el('text', { x: '51', y: '138', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#ffffff', 'font-size': '17', 'font-weight': '800', 'font-family': 'system-ui, sans-serif' }, batG);
  t9.textContent = '9V';

  function createBulb(cx, isBroken) {
    const g = el('g', { transform: 'translate(' + cx + ', 116)' }, svg);
    const halo = el('circle', { cx: '0', cy: '-34', r: '34', fill: '#fde047', opacity: '0' }, g);
    const rays = el('g', { stroke: '#f59e0b', 'stroke-width': '2.5', 'stroke-linecap': 'round', opacity: '0' }, g);
    el('line', { x1: '0', y1: '-66', x2: '0', y2: '-74' }, rays);
    el('line', { x1: '-25', y1: '-54', x2: '-32', y2: '-60' }, rays);
    el('line', { x1: '25', y1: '-54', x2: '32', y2: '-60' }, rays);
    el('line', { x1: '-31', y1: '-32', x2: '-39', y2: '-32' }, rays);
    el('line', { x1: '31', y1: '-32', x2: '39', y2: '-32' }, rays);

    el('rect', { x: '-11', y: '-14', width: '22', height: '12', rx: '3', fill: '#334155' }, g);
    const glass = el('path', { d: 'M -11 -14 C -24 -22, -24 -54, 0 -58 C 24 -54, 24 -22, 11 -14 Z', fill: '#e2e8f0', stroke: '#94a3b8', 'stroke-width': '2' }, g);
    el('line', { x1: '-6', y1: '-14', x2: '-6', y2: '-36', stroke: '#64748b', 'stroke-width': '1.8' }, g);
    el('line', { x1: '6', y1: '-14', x2: '6', y2: '-36', stroke: '#64748b', 'stroke-width': '1.8' }, g);

    let filament = null;
    if (isBroken) {
      // Filamento cinza partido com vão central bem nítido
      el('path', { d: 'M -6 -36 L -3 -41', fill: 'none', stroke: '#475569', 'stroke-width': '2.2', 'stroke-linecap': 'round' }, g);
      el('path', { d: 'M 6 -36 L 3 -39', fill: 'none', stroke: '#475569', 'stroke-width': '2.2', 'stroke-linecap': 'round' }, g);
      // Pequeno x discreto indicando ruptura
      el('circle', { cx: '0', cy: '-42', r: '3', fill: '#ef4444', opacity: '0.75' }, g);
      // Área clicável para capturar tentativa no filamento partido
      el('circle', { cx: '0', cy: '-34', r: '30', fill: 'transparent', style: 'cursor: pointer;' }, g);
    } else {
      filament = el('path', { d: 'M -6 -36 Q -3 -44, 0 -36 Q 3 -44, 6 -36', fill: 'none', stroke: '#64748b', 'stroke-width': '2.4', 'stroke-linecap': 'round' }, g);
    }
    el('path', { d: 'M -10 -45 C -14 -40, -15 -32, -13 -25', fill: 'none', stroke: '#ffffff', 'stroke-width': '2.2', 'stroke-linecap': 'round', opacity: '0.7' }, g);
    return { g: g, halo: halo, rays: rays, glass: glass, filament: filament };
  }

  function drawSocket(cx, num) {
    const g = el('g', null, svg);
    el('rect', { x: cx - 18, y: '120', width: '36', height: '36', rx: '7', fill: '#14532d' }, g);
    el('rect', { x: cx - 18, y: '116', width: '36', height: '36', rx: '7', fill: '#15803d' }, g);
    const label = el('text', { x: cx, y: '134', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#ffffff', 'font-size': '16', 'font-weight': '800', 'font-family': 'system-ui, sans-serif' }, g);
    label.textContent = String(num);
  }

  const bulb1 = createBulb(164, false);
  const bulb2 = createBulb(274, true);
  const bulb3 = createBulb(384, false);

  drawSocket(164, 1);
  drawSocket(274, 2);
  drawSocket(384, 3);

  bulb2.g.addEventListener('click', function() {
    helpers.playSound('click');
    state.triedBulb2 = true;
    onInteract(Object.assign({}, state));
  });

  // Chave metálica de desvio interativa (pivot em 244,184 -> alvo em 304,184)
  const switchG = el('g', { style: 'cursor: pointer;' }, svg);
  // Touch target generoso (> 80x56px)
  el('rect', { x: '230', y: '158', width: '90', height: '56', rx: '12', fill: 'transparent' }, switchG);

  // Bornes de contato
  el('circle', { cx: '244', cy: '184', r: '6', fill: '#334155', stroke: '#ffffff', 'stroke-width': '2' }, switchG);
  const targetPost = el('circle', { cx: '304', cy: '184', r: '6', fill: '#334155', stroke: '#ffffff', 'stroke-width': '2' }, switchG);

  // Alavanca articulada
  const leverGroup = el('g', { transform: 'translate(244, 184) rotate(32)' }, switchG);
  const leverBar = el('line', { x1: '0', y1: '0', x2: '60', y2: '0', stroke: '#1e293b', 'stroke-width': '5', 'stroke-linecap': 'round' }, leverGroup);
  // Alça tátil azul neutra (sem mudar para verde)
  el('circle', { cx: '46', cy: '0', r: '16', fill: '#2563eb', opacity: '0.18' }, leverGroup);
  el('circle', { cx: '46', cy: '0', r: '10', fill: '#2563eb', stroke: '#ffffff', 'stroke-width': '2.5' }, leverGroup);

  const activeWires = [wireStart, wire1toBranch, wireBranchTo3, wireReturn, bypassLeft, bypassRight];

  function updateVisuals(isClosed) {
    leverGroup.setAttribute('transform', isClosed ? 'translate(244, 184) rotate(0)' : 'translate(244, 184) rotate(32)');
    leverBar.setAttribute('stroke', isClosed ? '#2563eb' : '#1e293b');
    targetPost.setAttribute('fill', isClosed ? '#2563eb' : '#334155');
    nodeL.setAttribute('fill', isClosed ? '#2563eb' : '#64748b');
    nodeR.setAttribute('fill', isClosed ? '#2563eb' : '#64748b');

    activeWires.forEach(function(w) {
      w.setAttribute('stroke', isClosed ? '#2563eb' : '#94a3b8');
    });
    flowArrows.setAttribute('opacity', isClosed ? '1' : '0');

    [bulb1, bulb3].forEach(function(b) {
      b.halo.setAttribute('opacity', isClosed ? '0.35' : '0');
      b.rays.setAttribute('opacity', isClosed ? '1' : '0');
      b.glass.setAttribute('fill', isClosed ? '#fef08a' : '#e2e8f0');
      b.glass.setAttribute('stroke', isClosed ? '#ca8a04' : '#94a3b8');
      if (b.filament) b.filament.setAttribute('stroke', isClosed ? '#ea580c' : '#64748b');
    });
  }

  updateVisuals(Boolean(state.chave_desvio_fechada));

  switchG.addEventListener('click', function() {
    const nextClosed = !state.chave_desvio_fechada;
    state.chave_desvio_fechada = nextClosed;
    helpers.playSound(nextClosed ? 'snap' : 'release');
    updateVisuals(nextClosed);
    onInteract(Object.assign({}, state));
  });

  containerEl.appendChild(svg);
},
      validate: function(state) {
  if (state && state.chave_desvio_fechada === true) {
    return {
      isCorrect: true,
      title: 'Corrente redirecionada!',
      message: 'Brilhante! Ao oferecer um desvio paralelo sob a lâmpada queimada, a corrente contorna a falha e reacende as outras duas.'
    };
  }
  if (state && state.triedBulb2) {
    return {
      isCorrect: false,
      title: 'O filamento já se rompeu',
      message: 'Uma lâmpada queimada não pode ser consertada por dentro. Use o caminho paralelo logo abaixo dela para que a corrente siga adiante.'
    };
  }
  return {
    isCorrect: false,
    title: 'Feche o desvio',
    message: 'Toque na chave metálica aberta logo abaixo do soquete 2 para fechar a rota alternativa.'
  };
}
    },
    {
      stepId: "step-4-o-segredo-do-shunt",
      stepType: "before_after_slider",
      title: "Por dentro da lâmpadinha",
      pedagogicalIntent: "Comparar a anatomia de uma lâmpada antiga comum com a de uma lâmpada moderna equipada com o mecanismo interno de desvio automático.",
      hook: "Os fabricantes não colocaram fios externos na árvore; eles esconderam o atalho dentro do próprio vidro.",
      instruction: "Arraste o cursor horizontal para comparar a lâmpada antiga sem proteção com a lâmpada moderna dotada de desvio interno.",
      fillBlankTarget: "",
      declarativeConfig: {"beforeLabel": "Sem desvio interno", "afterLabel": "Com ponte de desvio", "beforeContent": "<svg viewBox=\"0 0 480 260\" width=\"100%\" height=\"100%\"><rect width=\"480\" height=\"260\" fill=\"#f8fafc\"/><rect x=\"206\" y=\"188\" width=\"68\" height=\"48\" rx=\"10\" fill=\"#15803d\"/><rect x=\"216\" y=\"176\" width=\"48\" height=\"16\" rx=\"4\" fill=\"#334155\"/><path d=\"M 216 176 C 176 154, 176 58, 240 48 C 304 58, 304 154, 264 176 Z\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"3\"/><path d=\"M 204 82 C 196 100, 196 124, 206 144\" fill=\"none\" stroke=\"#e2e8f0\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"224\" y1=\"186\" x2=\"224\" y2=\"98\" stroke=\"#64748b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"256\" y1=\"186\" x2=\"256\" y2=\"98\" stroke=\"#64748b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><path d=\"M 224 98 L 233 88\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M 256 98 L 247 90\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"104\" y=\"132\" text-anchor=\"middle\" fill=\"#475569\" font-size=\"15\" font-weight=\"700\" font-family=\"system-ui, sans-serif\">Filamento</text><text x=\"104\" y=\"152\" text-anchor=\"middle\" fill=\"#b91c1c\" font-size=\"15\" font-weight=\"700\" font-family=\"system-ui, sans-serif\">rompido</text><text x=\"376\" y=\"132\" text-anchor=\"middle\" fill=\"#475569\" font-size=\"15\" font-weight=\"700\" font-family=\"system-ui, sans-serif\">Apenas ar</text><text x=\"376\" y=\"152\" text-anchor=\"middle\" fill=\"#64748b\" font-size=\"15\" font-weight=\"700\" font-family=\"system-ui, sans-serif\">entre hastes</text><text x=\"240\" y=\"214\" text-anchor=\"middle\" fill=\"#ffffff\" font-size=\"14\" font-weight=\"700\" font-family=\"system-ui, sans-serif\">Corta fluxo</text></svg>", "afterContent": "<svg viewBox=\"0 0 480 260\" width=\"100%\" height=\"100%\"><rect width=\"480\" height=\"260\" fill=\"#f8fafc\"/><rect x=\"206\" y=\"188\" width=\"68\" height=\"48\" rx=\"10\" fill=\"#15803d\"/><rect x=\"216\" y=\"176\" width=\"48\" height=\"16\" rx=\"4\" fill=\"#334155\"/><path d=\"M 216 176 C 176 154, 176 58, 240 48 C 304 58, 304 154, 264 176 Z\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"3\"/><path d=\"M 204 82 C 196 100, 196 124, 206 144\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"224\" y1=\"186\" x2=\"224\" y2=\"98\" stroke=\"#2563eb\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"256\" y1=\"186\" x2=\"256\" y2=\"98\" stroke=\"#2563eb\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><path d=\"M 224 98 L 233 88\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M 256 98 L 247 90\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"3\" stroke-linecap=\"round\"/><rect x=\"219\" y=\"138\" width=\"42\" height=\"12\" rx=\"6\" fill=\"#2563eb\" stroke=\"#1e40af\" stroke-width=\"2\"/><line x1=\"228\" y1=\"144\" x2=\"252\" y2=\"144\" stroke=\"#ffffff\" stroke-width=\"2\" stroke-dasharray=\"3,3\"/><line x1=\"270\" y1=\"144\" x2=\"318\" y2=\"144\" stroke=\"#2563eb\" stroke-width=\"2\" stroke-dasharray=\"4,3\"/><text x=\"104\" y=\"132\" text-anchor=\"middle\" fill=\"#475569\" font-size=\"15\" font-weight=\"700\" font-family=\"system-ui, sans-serif\">Filamento</text><text x=\"104\" y=\"152\" text-anchor=\"middle\" fill=\"#64748b\" font-size=\"15\" font-weight=\"700\" font-family=\"system-ui, sans-serif\">rompido</text><text x=\"376\" y=\"132\" text-anchor=\"middle\" fill=\"#1d4ed8\" font-size=\"15\" font-weight=\"700\" font-family=\"system-ui, sans-serif\">Ponte de</text><text x=\"376\" y=\"152\" text-anchor=\"middle\" fill=\"#1d4ed8\" font-size=\"15\" font-weight=\"700\" font-family=\"system-ui, sans-serif\">derivação</text><text x=\"240\" y=\"214\" text-anchor=\"middle\" fill=\"#ffffff\" font-size=\"14\" font-weight=\"700\" font-family=\"system-ui, sans-serif\">Fluxo segue</text></svg>"},
      initialState: {"sliderPosition": 50, "minSeen": 50, "maxSeen": 50},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("before_after_slider", {"beforeLabel": "Sem desvio interno", "afterLabel": "Com ponte de desvio", "beforeContent": "<svg viewBox=\"0 0 480 260\" width=\"100%\" height=\"100%\"><rect width=\"480\" height=\"260\" fill=\"#f8fafc\"/><rect x=\"206\" y=\"188\" width=\"68\" height=\"48\" rx=\"10\" fill=\"#15803d\"/><rect x=\"216\" y=\"176\" width=\"48\" height=\"16\" rx=\"4\" fill=\"#334155\"/><path d=\"M 216 176 C 176 154, 176 58, 240 48 C 304 58, 304 154, 264 176 Z\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"3\"/><path d=\"M 204 82 C 196 100, 196 124, 206 144\" fill=\"none\" stroke=\"#e2e8f0\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"224\" y1=\"186\" x2=\"224\" y2=\"98\" stroke=\"#64748b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"256\" y1=\"186\" x2=\"256\" y2=\"98\" stroke=\"#64748b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><path d=\"M 224 98 L 233 88\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M 256 98 L 247 90\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"104\" y=\"132\" text-anchor=\"middle\" fill=\"#475569\" font-size=\"15\" font-weight=\"700\" font-family=\"system-ui, sans-serif\">Filamento</text><text x=\"104\" y=\"152\" text-anchor=\"middle\" fill=\"#b91c1c\" font-size=\"15\" font-weight=\"700\" font-family=\"system-ui, sans-serif\">rompido</text><text x=\"376\" y=\"132\" text-anchor=\"middle\" fill=\"#475569\" font-size=\"15\" font-weight=\"700\" font-family=\"system-ui, sans-serif\">Apenas ar</text><text x=\"376\" y=\"152\" text-anchor=\"middle\" fill=\"#64748b\" font-size=\"15\" font-weight=\"700\" font-family=\"system-ui, sans-serif\">entre hastes</text><text x=\"240\" y=\"214\" text-anchor=\"middle\" fill=\"#ffffff\" font-size=\"14\" font-weight=\"700\" font-family=\"system-ui, sans-serif\">Corta fluxo</text></svg>", "afterContent": "<svg viewBox=\"0 0 480 260\" width=\"100%\" height=\"100%\"><rect width=\"480\" height=\"260\" fill=\"#f8fafc\"/><rect x=\"206\" y=\"188\" width=\"68\" height=\"48\" rx=\"10\" fill=\"#15803d\"/><rect x=\"216\" y=\"176\" width=\"48\" height=\"16\" rx=\"4\" fill=\"#334155\"/><path d=\"M 216 176 C 176 154, 176 58, 240 48 C 304 58, 304 154, 264 176 Z\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"3\"/><path d=\"M 204 82 C 196 100, 196 124, 206 144\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"224\" y1=\"186\" x2=\"224\" y2=\"98\" stroke=\"#2563eb\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"256\" y1=\"186\" x2=\"256\" y2=\"98\" stroke=\"#2563eb\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><path d=\"M 224 98 L 233 88\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M 256 98 L 247 90\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"3\" stroke-linecap=\"round\"/><rect x=\"219\" y=\"138\" width=\"42\" height=\"12\" rx=\"6\" fill=\"#2563eb\" stroke=\"#1e40af\" stroke-width=\"2\"/><line x1=\"228\" y1=\"144\" x2=\"252\" y2=\"144\" stroke=\"#ffffff\" stroke-width=\"2\" stroke-dasharray=\"3,3\"/><line x1=\"270\" y1=\"144\" x2=\"318\" y2=\"144\" stroke=\"#2563eb\" stroke-width=\"2\" stroke-dasharray=\"4,3\"/><text x=\"104\" y=\"132\" text-anchor=\"middle\" fill=\"#475569\" font-size=\"15\" font-weight=\"700\" font-family=\"system-ui, sans-serif\">Filamento</text><text x=\"104\" y=\"152\" text-anchor=\"middle\" fill=\"#64748b\" font-size=\"15\" font-weight=\"700\" font-family=\"system-ui, sans-serif\">rompido</text><text x=\"376\" y=\"132\" text-anchor=\"middle\" fill=\"#1d4ed8\" font-size=\"15\" font-weight=\"700\" font-family=\"system-ui, sans-serif\">Ponte de</text><text x=\"376\" y=\"152\" text-anchor=\"middle\" fill=\"#1d4ed8\" font-size=\"15\" font-weight=\"700\" font-family=\"system-ui, sans-serif\">derivação</text><text x=\"240\" y=\"214\" text-anchor=\"middle\" fill=\"#ffffff\" font-size=\"14\" font-weight=\"700\" font-family=\"system-ui, sans-serif\">Fluxo segue</text></svg>"}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (state && ((state.minSeen <= 25 && state.maxSeen >= 75) || state.sliderPosition < 25 || state.sliderPosition > 75)) {
    return {
      isCorrect: true,
      title: 'Segredo revelado!',
      message: 'As lâmpadas modernas trazem uma pequena ponte interna que se torna condutora quando o filamento principal queima, mantendo o restante do cordão aceso.'
    };
  }
  return {
    isCorrect: false,
    title: 'Explore os dois lados',
    message: 'Arraste o divisor horizontal para a esquerda e para a direita para comparar a estrutura interna das duas lâmpadas.'
  };
}
    },
    {
      stepId: "step-5-caca-a-lampada-queimada",
      stepType: "hotspot_click",
      title: "O teste do detetive",
      pedagogicalIntent: "Aplicar a lógica de verificação em cadeia para localizar o ponto exato de defeito em um cordão tradicional sem desvio automático.",
      hook: "Em um cordão antigo de 50 lâmpadas apagadas, descobrir qual lâmpada queimou parecia achar uma agulha no palheiro.",
      instruction: "Toque na lâmpada que apresenta o filamento visivelmente rompido para substituí-la e reacender o conjunto.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 480 220\" width=\"100%\"><rect x=\"6\" y=\"6\" width=\"468\" height=\"208\" rx=\"16\" fill=\"#f8fafc\" stroke=\"#e2e8f0\" stroke-width=\"1.5\"/><path d=\"M 20 142 Q 136 156, 240 142 Q 344 128, 460 142\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"6\" stroke-linecap=\"round\"/><g transform=\"translate(84, 128)\"><rect x=\"-15\" y=\"0\" width=\"30\" height=\"24\" rx=\"5\" fill=\"#15803d\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"10\" rx=\"3\" fill=\"#334155\"/><path d=\"M -11 -10 C -26 -20, -26 -62, 0 -68 C 26 -62, 26 -20, 11 -10 Z\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.2\"/><line x1=\"-6\" y1=\"-10\" x2=\"-6\" y2=\"-40\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"6\" y1=\"-10\" x2=\"6\" y2=\"-40\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M -6 -40 Q -3 -49, 0 -40 Q 3 -49, 6 -40\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2.4\" stroke-linecap=\"round\"/></g><g transform=\"translate(188, 128)\"><rect x=\"-15\" y=\"0\" width=\"30\" height=\"24\" rx=\"5\" fill=\"#15803d\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"10\" rx=\"3\" fill=\"#334155\"/><path d=\"M -11 -10 C -26 -20, -26 -62, 0 -68 C 26 -62, 26 -20, 11 -10 Z\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.2\"/><line x1=\"-6\" y1=\"-10\" x2=\"-6\" y2=\"-40\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"6\" y1=\"-10\" x2=\"6\" y2=\"-40\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M -6 -40 Q -3 -49, 0 -40 Q 3 -49, 6 -40\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2.4\" stroke-linecap=\"round\"/></g><g transform=\"translate(292, 128)\"><rect x=\"-15\" y=\"0\" width=\"30\" height=\"24\" rx=\"5\" fill=\"#15803d\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"10\" rx=\"3\" fill=\"#334155\"/><path d=\"M -11 -10 C -26 -20, -26 -62, 0 -68 C 26 -62, 26 -20, 11 -10 Z\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.2\"/><ellipse cx=\"4\" cy=\"-50\" rx=\"11\" ry=\"8\" fill=\"#334155\" opacity=\"0.28\"/><line x1=\"-6\" y1=\"-10\" x2=\"-6\" y2=\"-40\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"6\" y1=\"-10\" x2=\"6\" y2=\"-40\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M -6 -40 L -2.5 -46\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M 6 -40 L 2.5 -43\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2.4\" stroke-linecap=\"round\"/></g><g transform=\"translate(396, 128)\"><rect x=\"-15\" y=\"0\" width=\"30\" height=\"24\" rx=\"5\" fill=\"#15803d\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"10\" rx=\"3\" fill=\"#334155\"/><path d=\"M -11 -10 C -26 -20, -26 -62, 0 -68 C 26 -62, 26 -20, 11 -10 Z\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.2\"/><line x1=\"-6\" y1=\"-10\" x2=\"-6\" y2=\"-40\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"6\" y1=\"-10\" x2=\"6\" y2=\"-40\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M -6 -40 Q -3 -49, 0 -40 Q 3 -49, 6 -40\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2.4\" stroke-linecap=\"round\"/></g></svg>", "hotspots": [{"id": "lampada-1", "cx": 84, "cy": 182, "label": "1"}, {"id": "lampada-2", "cx": 188, "cy": 182, "label": "2"}, {"id": "lampada-3", "cx": 292, "cy": 182, "label": "3"}, {"id": "lampada-4", "cx": 396, "cy": 182, "label": "4"}]},
      initialState: {"selectedHotspot": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("hotspot_click", {"svg": "<svg viewBox=\"0 0 480 220\" width=\"100%\"><rect x=\"6\" y=\"6\" width=\"468\" height=\"208\" rx=\"16\" fill=\"#f8fafc\" stroke=\"#e2e8f0\" stroke-width=\"1.5\"/><path d=\"M 20 142 Q 136 156, 240 142 Q 344 128, 460 142\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"6\" stroke-linecap=\"round\"/><g transform=\"translate(84, 128)\"><rect x=\"-15\" y=\"0\" width=\"30\" height=\"24\" rx=\"5\" fill=\"#15803d\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"10\" rx=\"3\" fill=\"#334155\"/><path d=\"M -11 -10 C -26 -20, -26 -62, 0 -68 C 26 -62, 26 -20, 11 -10 Z\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.2\"/><line x1=\"-6\" y1=\"-10\" x2=\"-6\" y2=\"-40\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"6\" y1=\"-10\" x2=\"6\" y2=\"-40\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M -6 -40 Q -3 -49, 0 -40 Q 3 -49, 6 -40\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2.4\" stroke-linecap=\"round\"/></g><g transform=\"translate(188, 128)\"><rect x=\"-15\" y=\"0\" width=\"30\" height=\"24\" rx=\"5\" fill=\"#15803d\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"10\" rx=\"3\" fill=\"#334155\"/><path d=\"M -11 -10 C -26 -20, -26 -62, 0 -68 C 26 -62, 26 -20, 11 -10 Z\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.2\"/><line x1=\"-6\" y1=\"-10\" x2=\"-6\" y2=\"-40\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"6\" y1=\"-10\" x2=\"6\" y2=\"-40\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M -6 -40 Q -3 -49, 0 -40 Q 3 -49, 6 -40\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2.4\" stroke-linecap=\"round\"/></g><g transform=\"translate(292, 128)\"><rect x=\"-15\" y=\"0\" width=\"30\" height=\"24\" rx=\"5\" fill=\"#15803d\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"10\" rx=\"3\" fill=\"#334155\"/><path d=\"M -11 -10 C -26 -20, -26 -62, 0 -68 C 26 -62, 26 -20, 11 -10 Z\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.2\"/><ellipse cx=\"4\" cy=\"-50\" rx=\"11\" ry=\"8\" fill=\"#334155\" opacity=\"0.28\"/><line x1=\"-6\" y1=\"-10\" x2=\"-6\" y2=\"-40\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"6\" y1=\"-10\" x2=\"6\" y2=\"-40\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M -6 -40 L -2.5 -46\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M 6 -40 L 2.5 -43\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2.4\" stroke-linecap=\"round\"/></g><g transform=\"translate(396, 128)\"><rect x=\"-15\" y=\"0\" width=\"30\" height=\"24\" rx=\"5\" fill=\"#15803d\"/><rect x=\"-11\" y=\"-10\" width=\"22\" height=\"10\" rx=\"3\" fill=\"#334155\"/><path d=\"M -11 -10 C -26 -20, -26 -62, 0 -68 C 26 -62, 26 -20, 11 -10 Z\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.2\"/><line x1=\"-6\" y1=\"-10\" x2=\"-6\" y2=\"-40\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"6\" y1=\"-10\" x2=\"6\" y2=\"-40\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M -6 -40 Q -3 -49, 0 -40 Q 3 -49, 6 -40\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2.4\" stroke-linecap=\"round\"/></g></svg>", "hotspots": [{"id": "lampada-1", "cx": 84, "cy": 182, "label": "1"}, {"id": "lampada-2", "cx": 188, "cy": 182, "label": "2"}, {"id": "lampada-3", "cx": 292, "cy": 182, "label": "3"}, {"id": "lampada-4", "cx": 396, "cy": 182, "label": "4"}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedHotspot) {
    return {
      isCorrect: false,
      title: 'Escolha uma lâmpada',
      message: 'Inspecione o interior de cada bulbo e toque no número correspondente à lâmpada com defeito.'
    };
  }
  if (state.selectedHotspot === 'lampada-3') {
    return {
      isCorrect: true,
      title: 'Defeito encontrado!',
      message: 'Olho de detetive! A lâmpada 3 tem o filamento rompido e a marca escurecida no vidro. Substituí-la fecha o circuito e reacende todo o pisca-pisca.'
    };
  }
  if (state.selectedHotspot === 'lampada-1') {
    return {
      isCorrect: false,
      title: 'Verifique com atenção',
      message: 'A lâmpada 1 está apagada, mas observe o fio dentro do vidro: ele ainda está inteiro. O defeito está em outro ponto da linha.'
    };
  }
  if (state.selectedHotspot === 'lampada-4') {
    return {
      isCorrect: false,
      title: 'Filamento intacto',
      message: 'Essa lâmpada só está apagada porque a corrente não chega até ela. Olhe para as lâmpadas anteriores para encontrar o fio partido.'
    };
  }
  return {
    isCorrect: false,
    title: 'Inspecione cada vidro',
    message: 'Na lâmpada 2 o filamento ainda forma uma ponte contínua entre as duas hastes. Qual bulbo mostra uma quebra no fio e uma mancha escura?'
  };
}
    },
    {
      stepId: "step-6-sintese-dos-dois-mundos",
      stepType: "drag_match",
      title: "Conectando as descobertas",
      pedagogicalIntent: "Consolidar a distinção entre a montagem em série simples, o sistema com atalho de segurança e a independência de rotas na iluminação doméstica.",
      hook: "Agora você domina a diferença entre uma corrente que depende de cada elo e circuitos com rotas independentes.",
      instruction: "Arraste cada tipo de circuito até a consequência correspondente quando uma lâmpada queima.",
      fillBlankTarget: "",
      declarativeConfig: {"pairs": [{"id": "p1", "label": "Todas as lâmpadas se apagam juntas"}, {"id": "p2", "label": "As outras continuam acesas por atalho interno"}, {"id": "p3", "label": "Apenas a danificada apaga, sem afetar o circuito"}], "cards": [{"id": "c1", "text": "Série simples clássica"}, {"id": "c2", "text": "Série moderna com shunt"}, {"id": "c3", "text": "Circuito em paralelo"}]},
      initialState: {"matches": {}},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("drag_match", {"pairs": [{"id": "p1", "label": "Todas as lâmpadas se apagam juntas"}, {"id": "p2", "label": "As outras continuam acesas por atalho interno"}, {"id": "p3", "label": "Apenas a danificada apaga, sem afetar o circuito"}], "cards": [{"id": "c1", "text": "Série simples clássica"}, {"id": "c2", "text": "Série moderna com shunt"}, {"id": "c3", "text": "Circuito em paralelo"}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  const m = (state && state.matches) ? state.matches : {};
  if (!m.p1 || !m.p2 || !m.p3) {
    return { isCorrect: false, title: 'Conexões Incompletas', message: 'Associe cada tipo de circuito à sua respectiva consequência antes de verificar.' };
  }
  if (m.p1 === 'c2' && m.p2 === 'c1') {
    return { isCorrect: false, title: 'Lembre-se da evolução', message: 'No modelo antigo mais simples, não havia nenhum atalho. Pense em qual deles provocava o apagão de todas as lâmpadas de uma só vez.' };
  }
  if (m.p1 === 'c1' && m.p2 === 'c2' && m.p3 === 'c3') {
    return { isCorrect: true, title: 'Síntese Perfeita!', message: 'Você conectou com exatidão as propriedades de cada arquitetura: da interrupção total na série pura à autonomia do paralelo e à solução engenhosa do shunt.' };
  }
  return { isCorrect: false, title: 'Analise o Caminho da Corrente', message: 'Observe se a queima de uma lâmpada interrompe a única trilha existente ou se há caminhos alternativos para a corrente elétrica.' };
}
    }
  ]
};
