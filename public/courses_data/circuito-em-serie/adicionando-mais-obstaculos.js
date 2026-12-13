/**
 * Módulo de Lição Interativa: Mais Lâmpadas na Fila: O Efeito da Fila Longa
 * Curso: circuito-em-serie
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "circuito-em-serie",
  lessonId: "adicionando-mais-obstaculos",
  title: "Mais Lâmpadas na Fila: O Efeito da Fila Longa",
  description: "Descubra o que acontece com o brilho de todo o circuito quando adicionamos uma terceira é uma quarta lâmpada no mesmo caminho compartilhado.",
  steps: [
    {
      stepId: "step-1-encaixando-terceira-lampada",
      stepType: "svg_interactive",
      title: "A terceira lâmpada no caminho",
      pedagogicalIntent: "Perceber tatilmente que ao inserir uma terceira lâmpada no circuito em série, todas as três lâmpadas passam a brilhar visivelmente menos e com intensidade idêntica entre si.",
      hook: "Você já viu duas lâmpadas dividindo a força da pilha. O que será que acontece se colocarmos mais uma na mesma fila?",
      instruction: "Arraste a lâmpada solta até o espaço aberto no fio para completar o circuito com 3 lâmpadas.",
      fillBlankTarget: "",
      initialState: {"bulbX": 260, "bulbY": 225, "isConnected": false},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 380 260');
  svg.style.width = '100%';
  svg.style.height = 'auto';
  svg.style.touchAction = 'none';

  const targetX = 210;
  const targetY = 175;

  const wireGroup = document.createElementNS(svgNS, 'g');
  const wireTop = document.createElementNS(svgNS, 'path');
  wireTop.setAttribute('d', 'M 55 75 L 55 45 L 330 45 L 330 175 L 240 175');
  wireTop.setAttribute('fill', 'none');
  wireTop.setAttribute('stroke', '#334155');
  wireTop.setAttribute('stroke-width', '4');
  wireTop.setAttribute('stroke-linecap', 'round');
  wireTop.setAttribute('stroke-linejoin', 'round');
  wireGroup.appendChild(wireTop);

  const wireBottomLeft = document.createElementNS(svgNS, 'path');
  wireBottomLeft.setAttribute('d', 'M 180 175 L 55 175 L 55 155');
  wireBottomLeft.setAttribute('fill', 'none');
  wireBottomLeft.setAttribute('stroke', '#334155');
  wireBottomLeft.setAttribute('stroke-width', '4');
  wireBottomLeft.setAttribute('stroke-linecap', 'round');
  wireBottomLeft.setAttribute('stroke-linejoin', 'round');
  wireGroup.appendChild(wireBottomLeft);

  const bridgeWire = document.createElementNS(svgNS, 'line');
  bridgeWire.setAttribute('x1', '180');
  bridgeWire.setAttribute('y1', '175');
  bridgeWire.setAttribute('x2', '240');
  bridgeWire.setAttribute('y2', '175');
  bridgeWire.setAttribute('stroke', '#334155');
  bridgeWire.setAttribute('stroke-width', '4');
  bridgeWire.setAttribute('stroke-dasharray', '5,5');
  bridgeWire.setAttribute('opacity', '0.45');
  wireGroup.appendChild(bridgeWire);
  svg.appendChild(wireGroup);

  const createTerminal = (cx, cy) => {
    const t = document.createElementNS(svgNS, 'circle');
    t.setAttribute('cx', String(cx));
    t.setAttribute('cy', String(cy));
    t.setAttribute('r', '6');
    t.setAttribute('fill', '#f8fafc');
    t.setAttribute('stroke', '#475569');
    t.setAttribute('stroke-width', '2.5');
    return t;
  };
  svg.appendChild(createTerminal(180, 175));
  svg.appendChild(createTerminal(240, 175));

  const batG = document.createElementNS(svgNS, 'g');
  const batShadow = document.createElementNS(svgNS, 'rect');
  batShadow.setAttribute('x', '37');
  batShadow.setAttribute('y', '82');
  batShadow.setAttribute('width', '36');
  batShadow.setAttribute('height', '76');
  batShadow.setAttribute('rx', '6');
  batShadow.setAttribute('fill', '#0f172a');
  batG.appendChild(batShadow);

  const batCap = document.createElementNS(svgNS, 'rect');
  batCap.setAttribute('x', '48');
  batCap.setAttribute('y', '71');
  batCap.setAttribute('width', '14');
  batCap.setAttribute('height', '8');
  batCap.setAttribute('rx', '2');
  batCap.setAttribute('fill', '#94a3b8');
  batG.appendChild(batCap);

  const batBody = document.createElementNS(svgNS, 'rect');
  batBody.setAttribute('x', '37');
  batBody.setAttribute('y', '77');
  batBody.setAttribute('width', '36');
  batBody.setAttribute('height', '76');
  batBody.setAttribute('rx', '6');
  batBody.setAttribute('fill', '#1e293b');
  batG.appendChild(batBody);

  const batTopBand = document.createElementNS(svgNS, 'rect');
  batTopBand.setAttribute('x', '37');
  batTopBand.setAttribute('y', '77');
  batTopBand.setAttribute('width', '36');
  batTopBand.setAttribute('height', '24');
  batTopBand.setAttribute('rx', '6');
  batTopBand.setAttribute('fill', '#f59e0b');
  batG.appendChild(batTopBand);

  const batText = document.createElementNS(svgNS, 'text');
  batText.setAttribute('x', '55');
  batText.setAttribute('y', '122');
  batText.setAttribute('fill', '#f8fafc');
  batText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  batText.setAttribute('font-size', '16');
  batText.setAttribute('font-weight', '700');
  batText.setAttribute('text-anchor', 'middle');
  batText.setAttribute('dominant-baseline', 'central');
  batText.textContent = '9V';
  batG.appendChild(batText);
  svg.appendChild(batG);

  const chargesG = document.createElementNS(svgNS, 'g');
  const chargePositions = [
    { x: 100, y: 45 }, { x: 205, y: 45 }, { x: 310, y: 45 },
    { x: 330, y: 110 }, { x: 285, y: 175 }, { x: 120, y: 175 }
  ];
  const chargeDots = chargePositions.map(p => {
    const c = document.createElementNS(svgNS, 'circle');
    c.setAttribute('cx', String(p.x));
    c.setAttribute('cy', String(p.y));
    c.setAttribute('r', '4');
    c.setAttribute('fill', '#38bdf8');
    c.setAttribute('opacity', '0');
    chargesG.appendChild(c);
    return c;
  });
  svg.appendChild(chargesG);

  const createBulbNode = (isDraggable) => {
    const g = document.createElementNS(svgNS, 'g');
    const halo = document.createElementNS(svgNS, 'circle');
    halo.setAttribute('cx', '0');
    halo.setAttribute('cy', '-6');
    halo.setAttribute('r', '26');
    halo.setAttribute('fill', '#facc15');
    halo.setAttribute('opacity', '0');
    g.appendChild(halo);

    if (isDraggable) {
      const touch = document.createElementNS(svgNS, 'circle');
      touch.setAttribute('cx', '0');
      touch.setAttribute('cy', '-4');
      touch.setAttribute('r', '30');
      touch.setAttribute('fill', 'transparent');
      g.appendChild(touch);

      const ring = document.createElementNS(svgNS, 'circle');
      ring.setAttribute('cx', '0');
      ring.setAttribute('cy', '-6');
      ring.setAttribute('r', '22');
      ring.setAttribute('fill', '#2563eb');
      ring.setAttribute('opacity', '0.16');
      g.appendChild(ring);
    }

    const base = document.createElementNS(svgNS, 'rect');
    base.setAttribute('x', '-8');
    base.setAttribute('y', '4');
    base.setAttribute('width', '16');
    base.setAttribute('height', '11');
    base.setAttribute('rx', '3');
    base.setAttribute('fill', '#64748b');
    base.setAttribute('stroke', '#334155');
    base.setAttribute('stroke-width', '2');
    g.appendChild(base);

    const glass = document.createElementNS(svgNS, 'circle');
    glass.setAttribute('cx', '0');
    glass.setAttribute('cy', '-6');
    glass.setAttribute('r', '14');
    glass.setAttribute('fill', '#fef9c3');
    glass.setAttribute('stroke', isDraggable ? '#2563eb' : '#475569');
    glass.setAttribute('stroke-width', '2.5');
    g.appendChild(glass);

    const filament = document.createElementNS(svgNS, 'path');
    filament.setAttribute('d', 'M -5 4 L -3 -6 L 0 -3 L 3 -6 L 5 4');
    filament.setAttribute('fill', 'none');
    filament.setAttribute('stroke', '#ca8a04');
    filament.setAttribute('stroke-width', '2');
    filament.setAttribute('stroke-linejoin', 'round');
    g.appendChild(filament);

    return { g, halo, glass };
  };

  const bulb1 = createBulbNode(false);
  bulb1.g.setAttribute('transform', 'translate(145, 45)');
  svg.appendChild(bulb1.g);

  const bulb2 = createBulbNode(false);
  bulb2.g.setAttribute('transform', 'translate(255, 45)');
  svg.appendChild(bulb2.g);

  const bulb3 = createBulbNode(true);
  bulb3.g.style.cursor = 'grab';
  svg.appendChild(bulb3.g);

  const updateCircuitVisuals = (x, y) => {
    bulb3.g.setAttribute('transform', 'translate(' + x + ',' + y + ')');
    const dist = Math.hypot(x - targetX, y - targetY);
    const connected = dist <= 22;
    state.isConnected = connected;

    const haloOpacity = connected ? '0.35' : '0';
    const glassFill = connected ? '#fef08a' : '#f8fafc';
    [bulb1, bulb2, bulb3].forEach(b => {
      b.halo.setAttribute('opacity', haloOpacity);
      b.glass.setAttribute('fill', glassFill);
    });

    bridgeWire.setAttribute('stroke-dasharray', connected ? 'none' : '5,5');
    bridgeWire.setAttribute('opacity', connected ? '1' : '0.45');
    chargeDots.forEach(c => c.setAttribute('opacity', connected ? '0.9' : '0'));
  };

  const startX = typeof state.bulbX === 'number' ? state.bulbX : 260;
  const startY = typeof state.bulbY === 'number' ? state.bulbY : 225;
  updateCircuitVisuals(startX, startY);

  helpers.makeDraggable(bulb3.g, {
    svg: svg,
    bounds: { minX: 100, maxX: 340, minY: 85, maxY: 235 },
    getPos: () => ({
      x: typeof state.bulbX === 'number' ? state.bulbX : 260,
      y: typeof state.bulbY === 'number' ? state.bulbY : 225
    }),
    setPos: (x, y) => {
      updateCircuitVisuals(x, y);
    },
    onMove: (pos) => {
      state.bulbX = Math.round(pos.x);
      state.bulbY = Math.round(pos.y);
      updateCircuitVisuals(state.bulbX, state.bulbY);
      onInteract(Object.assign({}, state));
    },
    onEnd: (pos) => {
      const dist = Math.hypot(pos.x - targetX, pos.y - targetY);
      if (dist <= 28) {
        helpers.playSound('snap');
        state.bulbX = targetX;
        state.bulbY = targetY;
      } else {
        helpers.playSound('release');
        state.bulbX = Math.round(pos.x);
        state.bulbY = Math.round(pos.y);
      }
      updateCircuitVisuals(state.bulbX, state.bulbY);
      onInteract(Object.assign({}, state));
    }
  });

  containerEl.appendChild(svg);
},
      validate: function(state) {
  if (state && state.isConnected) {
    return {
      isCorrect: true,
      title: 'Circuito fechado com 3 lâmpadas',
      message: 'Com a terceira lâmpada encaixada na mesma fila, o caminho volta a se fechar, mas o brilho de todas fica mais suave porque há mais obstáculos na fila.'
    };
  }
  return {
    isCorrect: false,
    title: 'Caminho incompleto',
    message: 'Lembre-se de que a energia precisa de um caminho contínuo sem cortes. Encaixe a lâmpada exatamente entre os dois pontos do fio.'
  };
}
    },
    {
      stepId: "step-2-analise-do-brilho-compartilhado",
      stepType: "multiple_choice",
      title: "Quem ficou mais fraca?",
      pedagogicalIntent: "Desconstruir a ideia errônea de que a primeira lâmpada consome mais e deixa menos para as seguintes, consolidando que em fila indiana todas sofrem a mesma redução.",
      hook: "Quando a terceira lâmpada entrou na fila, as duas primeiras já estavam acesas. Quem sentiu mais o peso dessa mudança?",
      instruction: "Selecione a afirmação que descreve corretamente o brilho das três lâmpadas agora.",
      fillBlankTarget: "",
      declarativeConfig: {"options": [{"id": "opt-1", "text": "A terceira lâmpada puxou toda a força da pilha, deixando as duas primeiras mais fracas que ela."}, {"id": "opt-2", "text": "A primeira lâmpada continuou brilhando forte, e apenas a terceira ficou quase apagada."}, {"id": "opt-3", "text": "Todas as três lâmpadas ficaram com o mesmo brilho fraco, dividindo o empurrão da pilha igualmente."}]},
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("multiple_choice", {"options": [{"id": "opt-1", "text": "A terceira lâmpada puxou toda a força da pilha, deixando as duas primeiras mais fracas que ela."}, {"id": "opt-2", "text": "A primeira lâmpada continuou brilhando forte, e apenas a terceira ficou quase apagada."}, {"id": "opt-3", "text": "Todas as três lâmpadas ficaram com o mesmo brilho fraco, dividindo o empurrão da pilha igualmente."}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedOption) {
    return { isCorrect: false, title: 'Faça sua escolha', message: 'Selecione uma das opções para responder à questão.' };
  }
  if (state.selectedOption === 'opt-3') {
    return { isCorrect: true, title: 'Brilho dividido igualmente!', message: 'Exatamente! Como as três lâmpadas são idênticas e estão no mesmo caminho contínuo, a mesma corrente atravessa todas elas e o empurrão da pilha se divide em três partes iguais.' };
  }
  if (state.selectedOption === 'opt-2') {
    return { isCorrect: false, title: 'Pense no caminho como um trilho', message: 'Se a primeira lâmpada recebesse mais fluxo que as outras, para onde iria essa energia que não passou pelas seguintes? Lembre-se: em fila indiana, o que passa por uma tem que passar por todas.' };
  }
  if (state.selectedOption === 'opt-1') {
    return { isCorrect: false, title: 'Olhe para os halos de luz', message: 'Nenhuma lâmpada manda mais do que as outras quando são todas iguaizinhas. Repare que nenhuma delas tem privilégio no circuito.' };
  }
  return { isCorrect: false, title: 'Tente novamente', message: 'Analise o comportamento de lâmpadas idênticas conectadas ao longo do mesmo fio.' };
}
    },
    {
      stepId: "step-3-inserindo-quarta-lampada",
      stepType: "svg_interactive",
      title: "Apertando a fila: quatro lâmpadas",
      pedagogicalIntent: "Constatar empiricamente que a inclusão de uma quarta lâmpada reduz o brilho a um nível tênue (quase imperceptível), confirmando a relação inversa entre número de obstáculos em série e a corrente resultante.",
      hook: "E se levarmos essa fila ao limite? O que acontece ao espremer uma quarta lâmpada no mesmo circuito?",
      instruction: "Arraste a quarta lâmpada da bancada até o trecho livre à direita do circuito para conectá-la.",
      fillBlankTarget: "",
      initialState: {"bulbX": 195, "bulbY": 225, "isConnected": false},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 380 260');
  svg.style.width = '100%';
  svg.style.height = 'auto';
  svg.style.touchAction = 'none';

  const targetX = 330;
  const targetY = 125;

  const wireGroup = document.createElementNS(svgNS, 'g');
  const wireTop = document.createElementNS(svgNS, 'path');
  wireTop.setAttribute('d', 'M 50 75 L 50 45 L 330 45 L 330 98');
  wireTop.setAttribute('fill', 'none');
  wireTop.setAttribute('stroke', '#334155');
  wireTop.setAttribute('stroke-width', '4');
  wireTop.setAttribute('stroke-linecap', 'round');
  wireTop.setAttribute('stroke-linejoin', 'round');
  wireGroup.appendChild(wireTop);

  const wireBottom = document.createElementNS(svgNS, 'path');
  wireBottom.setAttribute('d', 'M 330 152 L 330 180 L 50 180 L 50 155');
  wireBottom.setAttribute('fill', 'none');
  wireBottom.setAttribute('stroke', '#334155');
  wireBottom.setAttribute('stroke-width', '4');
  wireBottom.setAttribute('stroke-linecap', 'round');
  wireBottom.setAttribute('stroke-linejoin', 'round');
  wireGroup.appendChild(wireBottom);

  const bridgeWire = document.createElementNS(svgNS, 'line');
  bridgeWire.setAttribute('x1', '330');
  bridgeWire.setAttribute('y1', '98');
  bridgeWire.setAttribute('x2', '330');
  bridgeWire.setAttribute('y2', '152');
  bridgeWire.setAttribute('stroke', '#334155');
  bridgeWire.setAttribute('stroke-width', '4');
  bridgeWire.setAttribute('stroke-dasharray', '5,5');
  bridgeWire.setAttribute('opacity', '0.45');
  wireGroup.appendChild(bridgeWire);
  svg.appendChild(wireGroup);

  const createTerminal = (cx, cy) => {
    const t = document.createElementNS(svgNS, 'circle');
    t.setAttribute('cx', String(cx));
    t.setAttribute('cy', String(cy));
    t.setAttribute('r', '6');
    t.setAttribute('fill', '#f8fafc');
    t.setAttribute('stroke', '#475569');
    t.setAttribute('stroke-width', '2.5');
    return t;
  };
  svg.appendChild(createTerminal(330, 98));
  svg.appendChild(createTerminal(330, 152));

  const batG = document.createElementNS(svgNS, 'g');
  const batShadow = document.createElementNS(svgNS, 'rect');
  batShadow.setAttribute('x', '32');
  batShadow.setAttribute('y', '82');
  batShadow.setAttribute('width', '36');
  batShadow.setAttribute('height', '76');
  batShadow.setAttribute('rx', '6');
  batShadow.setAttribute('fill', '#0f172a');
  batG.appendChild(batShadow);

  const batCap = document.createElementNS(svgNS, 'rect');
  batCap.setAttribute('x', '43');
  batCap.setAttribute('y', '71');
  batCap.setAttribute('width', '14');
  batCap.setAttribute('height', '8');
  batCap.setAttribute('rx', '2');
  batCap.setAttribute('fill', '#94a3b8');
  batG.appendChild(batCap);

  const batBody = document.createElementNS(svgNS, 'rect');
  batBody.setAttribute('x', '32');
  batBody.setAttribute('y', '77');
  batBody.setAttribute('width', '36');
  batBody.setAttribute('height', '76');
  batBody.setAttribute('rx', '6');
  batBody.setAttribute('fill', '#1e293b');
  batG.appendChild(batBody);

  const batTopBand = document.createElementNS(svgNS, 'rect');
  batTopBand.setAttribute('x', '32');
  batTopBand.setAttribute('y', '77');
  batTopBand.setAttribute('width', '36');
  batTopBand.setAttribute('height', '24');
  batTopBand.setAttribute('rx', '6');
  batTopBand.setAttribute('fill', '#f59e0b');
  batG.appendChild(batTopBand);

  const batText = document.createElementNS(svgNS, 'text');
  batText.setAttribute('x', '50');
  batText.setAttribute('y', '122');
  batText.setAttribute('fill', '#f8fafc');
  batText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  batText.setAttribute('font-size', '16');
  batText.setAttribute('font-weight', '700');
  batText.setAttribute('text-anchor', 'middle');
  batText.setAttribute('dominant-baseline', 'central');
  batText.textContent = '9V';
  batG.appendChild(batText);
  svg.appendChild(batG);

  const chargesG = document.createElementNS(svgNS, 'g');
  const chargePositions = [
    { x: 85, y: 45 }, { x: 170, y: 45 }, { x: 255, y: 45 },
    { x: 330, y: 72 }, { x: 260, y: 180 }, { x: 120, y: 180 }
  ];
  const chargeDots = chargePositions.map(p => {
    const c = document.createElementNS(svgNS, 'circle');
    c.setAttribute('cx', String(p.x));
    c.setAttribute('cy', String(p.y));
    c.setAttribute('r', '3.5');
    c.setAttribute('fill', '#38bdf8');
    c.setAttribute('opacity', '0');
    chargesG.appendChild(c);
    return c;
  });
  svg.appendChild(chargesG);

  const createBulbNode = (isDraggable) => {
    const g = document.createElementNS(svgNS, 'g');
    const halo = document.createElementNS(svgNS, 'circle');
    halo.setAttribute('cx', '0');
    halo.setAttribute('cy', '-6');
    halo.setAttribute('r', '18');
    halo.setAttribute('fill', '#facc15');
    halo.setAttribute('opacity', '0');
    g.appendChild(halo);

    if (isDraggable) {
      const touch = document.createElementNS(svgNS, 'circle');
      touch.setAttribute('cx', '0');
      touch.setAttribute('cy', '-4');
      touch.setAttribute('r', '30');
      touch.setAttribute('fill', 'transparent');
      g.appendChild(touch);

      const ring = document.createElementNS(svgNS, 'circle');
      ring.setAttribute('cx', '0');
      ring.setAttribute('cy', '-6');
      ring.setAttribute('r', '22');
      ring.setAttribute('fill', '#2563eb');
      ring.setAttribute('opacity', '0.16');
      g.appendChild(ring);
    }

    const base = document.createElementNS(svgNS, 'rect');
    base.setAttribute('x', '-8');
    base.setAttribute('y', '4');
    base.setAttribute('width', '16');
    base.setAttribute('height', '11');
    base.setAttribute('rx', '3');
    base.setAttribute('fill', '#64748b');
    base.setAttribute('stroke', '#334155');
    base.setAttribute('stroke-width', '2');
    g.appendChild(base);

    const glass = document.createElementNS(svgNS, 'circle');
    glass.setAttribute('cx', '0');
    glass.setAttribute('cy', '-6');
    glass.setAttribute('r', '14');
    glass.setAttribute('fill', '#fef9c3');
    glass.setAttribute('stroke', isDraggable ? '#2563eb' : '#475569');
    glass.setAttribute('stroke-width', '2.5');
    g.appendChild(glass);

    const filament = document.createElementNS(svgNS, 'path');
    filament.setAttribute('d', 'M -5 4 L -3 -6 L 0 -3 L 3 -6 L 5 4');
    filament.setAttribute('fill', 'none');
    filament.setAttribute('stroke', '#ca8a04');
    filament.setAttribute('stroke-width', '2');
    filament.setAttribute('stroke-linejoin', 'round');
    g.appendChild(filament);

    return { g, halo, glass };
  };

  const bulb1 = createBulbNode(false);
  bulb1.g.setAttribute('transform', 'translate(130, 45)');
  svg.appendChild(bulb1.g);

  const bulb2 = createBulbNode(false);
  bulb2.g.setAttribute('transform', 'translate(215, 45)');
  svg.appendChild(bulb2.g);

  const bulb3 = createBulbNode(false);
  bulb3.g.setAttribute('transform', 'translate(295, 45)');
  svg.appendChild(bulb3.g);

  const bulb4 = createBulbNode(true);
  bulb4.g.style.cursor = 'grab';
  svg.appendChild(bulb4.g);

  const updateCircuitVisuals = (x, y) => {
    bulb4.g.setAttribute('transform', 'translate(' + x + ',' + y + ')');
    const dist = Math.hypot(x - targetX, y - targetY);
    const connected = dist <= 22;
    state.isConnected = connected;

    const haloOpacity = connected ? '0.2' : '0';
    const glassFill = connected ? '#fef9c3' : '#f8fafc';
    [bulb1, bulb2, bulb3, bulb4].forEach(b => {
      b.halo.setAttribute('r', '18');
      b.halo.setAttribute('opacity', haloOpacity);
      b.glass.setAttribute('fill', glassFill);
    });

    bridgeWire.setAttribute('stroke-dasharray', connected ? 'none' : '5,5');
    bridgeWire.setAttribute('opacity', connected ? '1' : '0.45');
    chargeDots.forEach(c => c.setAttribute('opacity', connected ? '0.75' : '0'));
  };

  const startX = typeof state.bulbX === 'number' ? state.bulbX : 195;
  const startY = typeof state.bulbY === 'number' ? state.bulbY : 225;
  updateCircuitVisuals(startX, startY);

  helpers.makeDraggable(bulb4.g, {
    svg: svg,
    bounds: { minX: 95, maxX: 350, minY: 75, maxY: 235 },
    getPos: () => ({
      x: typeof state.bulbX === 'number' ? state.bulbX : 195,
      y: typeof state.bulbY === 'number' ? state.bulbY : 225
    }),
    setPos: (x, y) => {
      updateCircuitVisuals(x, y);
    },
    onMove: (pos) => {
      state.bulbX = Math.round(pos.x);
      state.bulbY = Math.round(pos.y);
      updateCircuitVisuals(state.bulbX, state.bulbY);
      onInteract(Object.assign({}, state));
    },
    onEnd: (pos) => {
      const dist = Math.hypot(pos.x - targetX, pos.y - targetY);
      if (dist <= 28) {
        helpers.playSound('snap');
        state.bulbX = targetX;
        state.bulbY = targetY;
      } else {
        helpers.playSound('release');
        state.bulbX = Math.round(pos.x);
        state.bulbY = Math.round(pos.y);
      }
      updateCircuitVisuals(state.bulbX, state.bulbY);
      onInteract(Object.assign({}, state));
    }
  });

  containerEl.appendChild(svg);
},
      validate: function(state) {
  if (state && state.isConnected) {
    return {
      isCorrect: true,
      title: 'Quatro lâmpadas na fila',
      message: 'Excelente! Ao colocar a quarta lâmpada em série, a dificuldade total para a passagem da corrente aumenta ainda mais, deixando o brilho das quatro lâmpadas bem tênue.'
    };
  }
  return {
    isCorrect: false,
    title: 'Ainda fora do trilho',
    message: 'A quarta lâmpada precisa entrar na mesma fila das outras para que a corrente circule. Encaixe-a no suporte aberto à direita.'
  };
}
    },
    {
      stepId: "step-4-comparativo-da-fila-crescente",
      stepType: "before_after_slider",
      title: "Comparando o brilho da fila",
      pedagogicalIntent: "Reconhecer visualmente o padrão sistemático de decaimento do brilho de cada lâmpada à medida que a quantidade de lâmpadas aumenta de 1 até 4 com a mesma pilha.",
      hook: "Uma lâmpada brilha com força total. Quatro lâmpadas mal conseguem clarear. Como essa mudança acontece a cada passo?",
      instruction: "Deslize o controle para comparar o circuito com apenas 1 lâmpada e o circuito com 4 lâmpadas ligadas à mesma pilha.",
      fillBlankTarget: "",
      declarativeConfig: {"beforeLabel": "1 Lâmpada (100% da Pilha)", "afterLabel": "4 Lâmpadas (25% cada)", "beforeContent": "<svg viewBox=\"0 0 500 240\" width=\"100%\" height=\"100%\"><rect width=\"500\" height=\"240\" fill=\"#0f172a\"/><rect x=\"40\" y=\"85\" width=\"50\" height=\"70\" rx=\"6\" fill=\"#334155\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"90\" y=\"105\" width=\"10\" height=\"30\" rx=\"3\" fill=\"#e2e8f0\"/><text x=\"65\" y=\"127\" fill=\"#f8fafc\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">9V</text><path d=\"M 95 120 L 250 120 M 40 120 L 20 120 L 20 200 L 480 200 L 480 120 L 290 120\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"270\" cy=\"120\" r=\"45\" fill=\"#fef08a\" opacity=\"0.75\"/><circle cx=\"270\" cy=\"120\" r=\"24\" fill=\"#fef9c3\" stroke=\"#eab308\" stroke-width=\"3\"/><path d=\"M 262 125 L 267 112 L 273 112 L 278 125\" fill=\"none\" stroke=\"#ca8a04\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"270\" y=\"45\" fill=\"#fde047\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">Brilho Máximo Intenso</text></svg>", "afterContent": "<svg viewBox=\"0 0 500 240\" width=\"100%\" height=\"100%\"><rect width=\"500\" height=\"240\" fill=\"#0f172a\"/><rect x=\"40\" y=\"85\" width=\"50\" height=\"70\" rx=\"6\" fill=\"#334155\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"90\" y=\"105\" width=\"10\" height=\"30\" rx=\"3\" fill=\"#e2e8f0\"/><text x=\"65\" y=\"127\" fill=\"#f8fafc\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">9V</text><path d=\"M 95 120 L 150 120 M 180 120 L 230 120 M 260 120 L 310 120 M 340 120 L 390 120 M 420 120 L 480 120 L 480 200 L 20 200 L 20 120 L 40 120\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"165\" cy=\"120\" r=\"14\" fill=\"#fef08a\" opacity=\"0.2\"/><circle cx=\"165\" cy=\"120\" r=\"15\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"245\" cy=\"120\" r=\"14\" fill=\"#fef08a\" opacity=\"0.2\"/><circle cx=\"245\" cy=\"120\" r=\"15\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"325\" cy=\"120\" r=\"14\" fill=\"#fef08a\" opacity=\"0.2\"/><circle cx=\"325\" cy=\"120\" r=\"15\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"405\" cy=\"120\" r=\"14\" fill=\"#fef08a\" opacity=\"0.2\"/><circle cx=\"405\" cy=\"120\" r=\"15\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"285\" y=\"45\" fill=\"#94a3b8\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">4 Lâmpadas Tênues</text></svg>"},
      initialState: {"sliderPosition": 50, "moved": false},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("before_after_slider", {"beforeLabel": "1 Lâmpada (100% da Pilha)", "afterLabel": "4 Lâmpadas (25% cada)", "beforeContent": "<svg viewBox=\"0 0 500 240\" width=\"100%\" height=\"100%\"><rect width=\"500\" height=\"240\" fill=\"#0f172a\"/><rect x=\"40\" y=\"85\" width=\"50\" height=\"70\" rx=\"6\" fill=\"#334155\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"90\" y=\"105\" width=\"10\" height=\"30\" rx=\"3\" fill=\"#e2e8f0\"/><text x=\"65\" y=\"127\" fill=\"#f8fafc\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">9V</text><path d=\"M 95 120 L 250 120 M 40 120 L 20 120 L 20 200 L 480 200 L 480 120 L 290 120\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"270\" cy=\"120\" r=\"45\" fill=\"#fef08a\" opacity=\"0.75\"/><circle cx=\"270\" cy=\"120\" r=\"24\" fill=\"#fef9c3\" stroke=\"#eab308\" stroke-width=\"3\"/><path d=\"M 262 125 L 267 112 L 273 112 L 278 125\" fill=\"none\" stroke=\"#ca8a04\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"270\" y=\"45\" fill=\"#fde047\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">Brilho Máximo Intenso</text></svg>", "afterContent": "<svg viewBox=\"0 0 500 240\" width=\"100%\" height=\"100%\"><rect width=\"500\" height=\"240\" fill=\"#0f172a\"/><rect x=\"40\" y=\"85\" width=\"50\" height=\"70\" rx=\"6\" fill=\"#334155\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"90\" y=\"105\" width=\"10\" height=\"30\" rx=\"3\" fill=\"#e2e8f0\"/><text x=\"65\" y=\"127\" fill=\"#f8fafc\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">9V</text><path d=\"M 95 120 L 150 120 M 180 120 L 230 120 M 260 120 L 310 120 M 340 120 L 390 120 M 420 120 L 480 120 L 480 200 L 20 200 L 20 120 L 40 120\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"165\" cy=\"120\" r=\"14\" fill=\"#fef08a\" opacity=\"0.2\"/><circle cx=\"165\" cy=\"120\" r=\"15\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"245\" cy=\"120\" r=\"14\" fill=\"#fef08a\" opacity=\"0.2\"/><circle cx=\"245\" cy=\"120\" r=\"15\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"325\" cy=\"120\" r=\"14\" fill=\"#fef08a\" opacity=\"0.2\"/><circle cx=\"325\" cy=\"120\" r=\"15\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"405\" cy=\"120\" r=\"14\" fill=\"#fef08a\" opacity=\"0.2\"/><circle cx=\"405\" cy=\"120\" r=\"15\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"285\" y=\"45\" fill=\"#94a3b8\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">4 Lâmpadas Tênues</text></svg>"}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (state && (state.moved || (state.sliderPosition !== undefined && Math.abs(state.sliderPosition - 50) > 8))) {
    return {
      isCorrect: true,
      title: 'Excelente observação!',
      message: 'Com 4 lâmpadas enfileiradas, o caminho fica muito mais difícil para a corrente passar. O empurrão da pilha se divide em quatro partes iguais, tornando o brilho de cada uma bastante fraco.'
    };
  }
  return {
    isCorrect: false,
    title: 'Mova a barra',
    message: 'Arraste a linha divisória para a esquerda e para a direita para contrastar o brilho de 1 lâmpada com o de 4 lâmpadas.'
  };
}
    },
    {
      stepId: "step-5-ordenando-pelo-brilho",
      stepType: "drag_order",
      title: "Organizando a intensidade",
      pedagogicalIntent: "Formalizar a ordem de intensidade luminosa em função da quantidade de obstáculos em série, consolidando a regra de proporcionalidade inversa observada indutivamente.",
      hook: "Imagine quatro circuitos idênticos, cada um alimentado por uma pilha igualzinha de 9 V, mas com números diferentes de lâmpadas na fila.",
      instruction: "Ordene as configurações a seguir, começando pelo circuito onde as lâmpadas brilham mais forte até o circuito onde elas brilham mais fraco.",
      fillBlankTarget: "",
      declarativeConfig: {"items": [{"id": "card-1", "text": "Circuito com 1 lâmpada na pilha"}, {"id": "card-2", "text": "Circuito com 2 lâmpadas no mesmo fio"}, {"id": "card-3", "text": "Circuito com 3 lâmpadas no mesmo fio"}, {"id": "card-4", "text": "Circuito com 4 lâmpadas no mesmo fio"}]},
      initialState: {"order": ["card-3", "card-1", "card-4", "card-2"]},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("drag_order", {"items": [{"id": "card-1", "text": "Circuito com 1 lâmpada na pilha"}, {"id": "card-2", "text": "Circuito com 2 lâmpadas no mesmo fio"}, {"id": "card-3", "text": "Circuito com 3 lâmpadas no mesmo fio"}, {"id": "card-4", "text": "Circuito com 4 lâmpadas no mesmo fio"}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  var ord = (state && state.order) ? state.order : [];
  var expected = ['card-1', 'card-2', 'card-3', 'card-4'];
  var reverse = ['card-4', 'card-3', 'card-2', 'card-1'];
  if (ord.length === 4 && ord.every(function(v, i) { return v === expected[i]; })) {
    return {
      isCorrect: true,
      title: 'Ordem perfeita!',
      message: 'Quanto mais lâmpadas colocamos na fila indiana, maior a resistência total do circuito e mais fraco fica o brilho individual de cada lâmpada.'
    };
  }
  if (ord.length === 4 && ord.every(function(v, i) { return v === reverse[i]; })) {
    return {
      isCorrect: false,
      title: 'Atenção ao sentido da ordem',
      message: 'Você organizou do circuito mais fraco para o mais forte. Reorganize começando pelo circuito onde as lâmpadas têm a luz mais viva.'
    };
  }
  if (ord.length > 0 && ord[0] !== 'card-1') {
    return {
      isCorrect: false,
      title: 'Quem recebe todo o empurrão?',
      message: 'Pense em qual circuito a pilha não precisa dividir a sua força com nenhuma outra lâmpada.'
    };
  }
  return {
    isCorrect: false,
    title: 'Analise a fila',
    message: 'Coloque em ordem decrescente de brilho: comece pelo circuito com menos obstáculos no caminho.'
  };
}
    },
    {
      stepId: "step-6-sintese-do-efeito-acumulado",
      stepType: "conceptual_screen",
      title: "O segredo da fila indiana",
      pedagogicalIntent: "Sintetizar o princípio fundamental da fila indiana: o número de lâmpadas no mesmo caminho dita a resistência total e o rateio da tensão, preparando o aluno para o próximo passo sobre corrente e resistência.",
      hook: "Adicionar obstáculos em um único trilho cria dois efeitos inseparáveis: divide o empurrão da pilha e reduz o trânsito de todo o circuito.",
      instruction: "Veja como a mesma pilha precisa trabalhar muito mais para empurrar a corrente conforme a fila de lâmpadas cresce no mesmo fio.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 500 280\" width=\"100%\" height=\"100%\"><rect width=\"500\" height=\"280\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#e2e8f0\" stroke-width=\"1.5\"/><text x=\"250\" y=\"30\" fill=\"#0f172a\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">Divisão do Empurrão da Pilha por Lâmpada</text><g transform=\"translate(40, 55)\"><rect x=\"0\" y=\"0\" width=\"80\" height=\"130\" rx=\"8\" fill=\"#fef9c3\" stroke=\"#eab308\" stroke-width=\"2\"/><rect x=\"10\" y=\"10\" width=\"60\" height=\"110\" rx=\"4\" fill=\"#eab308\"/><text x=\"40\" y=\"65\" fill=\"#ffffff\" font-size=\"16\" font-weight=\"800\" text-anchor=\"middle\">100%</text><text x=\"40\" y=\"150\" fill=\"#0f172a\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">1 Lâmpada</text><text x=\"40\" y=\"166\" fill=\"#64748b\" font-size=\"11\" text-anchor=\"middle\">Todo o empurrão</text></g><g transform=\"translate(150, 55)\"><rect x=\"0\" y=\"0\" width=\"80\" height=\"130\" rx=\"8\" fill=\"#fef9c3\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"10\" y=\"65\" width=\"60\" height=\"55\" rx=\"4\" fill=\"#facc15\"/><text x=\"40\" y=\"96\" fill=\"#ffffff\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">50%</text><text x=\"40\" y=\"150\" fill=\"#0f172a\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">2 Lâmpadas</text><text x=\"40\" y=\"166\" fill=\"#64748b\" font-size=\"11\" text-anchor=\"middle\">Metade cada</text></g><g transform=\"translate(260, 55)\"><rect x=\"0\" y=\"0\" width=\"80\" height=\"130\" rx=\"8\" fill=\"#fef9c3\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"10\" y=\"83\" width=\"60\" height=\"37\" rx=\"4\" fill=\"#fbbf24\"/><text x=\"40\" y=\"105\" fill=\"#ffffff\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">33%</text><text x=\"40\" y=\"150\" fill=\"#0f172a\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">3 Lâmpadas</text><text x=\"40\" y=\"166\" fill=\"#64748b\" font-size=\"11\" text-anchor=\"middle\">Um terço cada</text></g><g transform=\"translate(370, 55)\"><rect x=\"0\" y=\"0\" width=\"80\" height=\"130\" rx=\"8\" fill=\"#fef9c3\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"10\" y=\"92\" width=\"60\" height=\"28\" rx=\"4\" fill=\"#f59e0b\"/><text x=\"40\" y=\"111\" fill=\"#ffffff\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\">25%</text><text x=\"40\" y=\"150\" fill=\"#0f172a\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">4 Lâmpadas</text><text x=\"40\" y=\"166\" fill=\"#64748b\" font-size=\"11\" text-anchor=\"middle\">Um quarto cada</text></g><g transform=\"translate(40, 240)\"><path d=\"M 0 10 L 400 10\" stroke=\"#94a3b8\" stroke-width=\"3\" stroke-dasharray=\"6 6\"/><polygon points=\"410,10 395,4 395,16\" fill=\"#94a3b8\"/><text x=\"200\" y=\"26\" fill=\"#64748b\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\">Mais lâmpadas na fila = Mais obstáculo = Menos corrente passando</text></g></svg>", "quote": "Em uma fila única, cada nova lâmpada adicionada aumenta o obstáculo total para a corrente e divide ainda mais o empurrão da mesma pilha."},
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("conceptual_screen", {"svg": "<svg viewBox=\"0 0 500 280\" width=\"100%\" height=\"100%\"><rect width=\"500\" height=\"280\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#e2e8f0\" stroke-width=\"1.5\"/><text x=\"250\" y=\"30\" fill=\"#0f172a\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">Divisão do Empurrão da Pilha por Lâmpada</text><g transform=\"translate(40, 55)\"><rect x=\"0\" y=\"0\" width=\"80\" height=\"130\" rx=\"8\" fill=\"#fef9c3\" stroke=\"#eab308\" stroke-width=\"2\"/><rect x=\"10\" y=\"10\" width=\"60\" height=\"110\" rx=\"4\" fill=\"#eab308\"/><text x=\"40\" y=\"65\" fill=\"#ffffff\" font-size=\"16\" font-weight=\"800\" text-anchor=\"middle\">100%</text><text x=\"40\" y=\"150\" fill=\"#0f172a\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">1 Lâmpada</text><text x=\"40\" y=\"166\" fill=\"#64748b\" font-size=\"11\" text-anchor=\"middle\">Todo o empurrão</text></g><g transform=\"translate(150, 55)\"><rect x=\"0\" y=\"0\" width=\"80\" height=\"130\" rx=\"8\" fill=\"#fef9c3\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"10\" y=\"65\" width=\"60\" height=\"55\" rx=\"4\" fill=\"#facc15\"/><text x=\"40\" y=\"96\" fill=\"#ffffff\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">50%</text><text x=\"40\" y=\"150\" fill=\"#0f172a\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">2 Lâmpadas</text><text x=\"40\" y=\"166\" fill=\"#64748b\" font-size=\"11\" text-anchor=\"middle\">Metade cada</text></g><g transform=\"translate(260, 55)\"><rect x=\"0\" y=\"0\" width=\"80\" height=\"130\" rx=\"8\" fill=\"#fef9c3\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"10\" y=\"83\" width=\"60\" height=\"37\" rx=\"4\" fill=\"#fbbf24\"/><text x=\"40\" y=\"105\" fill=\"#ffffff\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">33%</text><text x=\"40\" y=\"150\" fill=\"#0f172a\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">3 Lâmpadas</text><text x=\"40\" y=\"166\" fill=\"#64748b\" font-size=\"11\" text-anchor=\"middle\">Um terço cada</text></g><g transform=\"translate(370, 55)\"><rect x=\"0\" y=\"0\" width=\"80\" height=\"130\" rx=\"8\" fill=\"#fef9c3\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"10\" y=\"92\" width=\"60\" height=\"28\" rx=\"4\" fill=\"#f59e0b\"/><text x=\"40\" y=\"111\" fill=\"#ffffff\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\">25%</text><text x=\"40\" y=\"150\" fill=\"#0f172a\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">4 Lâmpadas</text><text x=\"40\" y=\"166\" fill=\"#64748b\" font-size=\"11\" text-anchor=\"middle\">Um quarto cada</text></g><g transform=\"translate(40, 240)\"><path d=\"M 0 10 L 400 10\" stroke=\"#94a3b8\" stroke-width=\"3\" stroke-dasharray=\"6 6\"/><polygon points=\"410,10 395,4 395,16\" fill=\"#94a3b8\"/><text x=\"200\" y=\"26\" fill=\"#64748b\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\">Mais lâmpadas na fila = Mais obstáculo = Menos corrente passando</text></g></svg>", "quote": "Em uma fila única, cada nova lâmpada adicionada aumenta o obstáculo total para a corrente e divide ainda mais o empurrão da mesma pilha."}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  return {
    isCorrect: true,
    title: 'Conceito consolidado!',
    message: 'Você descobriu o princípio essencial dos circuitos em série: a fila única divide o empurrão e freia a corrente por igual.'
  };
}
    }
  ]
};
