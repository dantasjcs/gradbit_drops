/**
 * Módulo de Lição Interativa: Quando Uma Apaga
 * Curso: circuito-em-serie
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "circuito-em-serie",
  lessonId: "quando-uma-apaga",
  title: "Quando Uma Apaga",
  description: "Descubra o que acontece com todo o circuito em fila indiana quando retiramos uma das lâmpadas do caminho.",
  steps: [
    {
      stepId: "step-1-desconectar-primeira-lampada",
      stepType: "svg_interactive",
      title: "Tirando uma peça da fila",
      pedagogicalIntent: "Vivenciar que romper o contato em qualquer ponto de um trilho único faz a corrente cessar completamente em todos os pontos.",
      hook: "Em um circuito de caminho único, o que será que acontece com a vizinha se tirarmos uma lâmpada do lugar?",
      instruction: "Clique na lâmpada da esquerda e puxe-a para cima para desencaixá-la do bocal.",
      fillBlankTarget: "",
      initialState: {"lamp_1_y": 150},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 380 260');
  svg.style.width = '100%';
  svg.style.touchAction = 'none';
  svg.style.overflow = 'visible';

  const createEl = (tag, attrs) => {
    const el = document.createElementNS(svgNS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    return el;
  };

  const wireTop = createEl('path', {
    d: 'M 55 95 L 55 30 Q 55 20 65 20 L 325 20 Q 335 20 335 30 L 335 200 L 305 200',
    fill: 'none',
    stroke: '#2563eb',
    'stroke-width': '4',
    'stroke-linecap': 'round'
  });
  svg.appendChild(wireTop);

  const wireLeft = createEl('path', {
    d: 'M 55 170 L 55 200 L 145 200',
    fill: 'none',
    stroke: '#2563eb',
    'stroke-width': '4',
    'stroke-linecap': 'round'
  });
  svg.appendChild(wireLeft);

  const wireMid = createEl('line', {
    x1: '175', y1: '200', x2: '275', y2: '200',
    stroke: '#2563eb', 'stroke-width': '4', 'stroke-linecap': 'round'
  });
  svg.appendChild(wireMid);

  const batG = createEl('g', {});
  batG.appendChild(createEl('rect', { x: '47', y: '87', width: '16', height: '10', rx: '3', fill: '#94a3b8' }));
  batG.appendChild(createEl('rect', { x: '35', y: '95', width: '40', height: '75', rx: '6', fill: '#1e293b' }));
  batG.appendChild(createEl('rect', { x: '35', y: '95', width: '40', height: '24', rx: '6', fill: '#f59e0b' }));
  const batText = createEl('text', {
    x: '55', y: '142', fill: '#f8fafc', 'font-size': '14', 'font-weight': '700',
    'font-family': 'system-ui, -apple-system, sans-serif', 'text-anchor': 'middle', 'dominant-baseline': 'central'
  });
  batText.textContent = '1,5V';
  batG.appendChild(batText);
  svg.appendChild(batG);

  const drawSocket = (cx) => {
    const g = createEl('g', {});
    g.appendChild(createEl('rect', { x: cx - 18, y: '186', width: '36', height: '26', rx: '5', fill: '#0f172a' }));
    g.appendChild(createEl('rect', { x: cx - 14, y: '182', width: '28', height: '8', rx: '2', fill: '#334155' }));
    g.appendChild(createEl('circle', { cx: cx - 15, cy: '200', r: '4', fill: '#94a3b8' }));
    g.appendChild(createEl('circle', { cx: cx + 15, cy: '200', r: '4', fill: '#94a3b8' }));
    return g;
  };
  svg.appendChild(drawSocket(160));
  svg.appendChild(drawSocket(290));

  const buildLamp = (cx, isDraggable) => {
    const g = createEl('g', {});
    const glow = createEl('circle', { cx: '0', cy: '0', r: '38', fill: '#fde047', opacity: '0.45' });
    const baseMetal = createEl('rect', { x: '-10', y: '16', width: '20', height: '16', rx: '3', fill: '#94a3b8', stroke: '#475569', 'stroke-width': '1.5' });
    const thread1 = createEl('line', { x1: '-10', y1: '21', x2: '10', y2: '21', stroke: '#475569', 'stroke-width': '1.5' });
    const thread2 = createEl('line', { x1: '-10', y1: '26', x2: '10', y2: '26', stroke: '#475569', 'stroke-width': '1.5' });
    const tip = createEl('path', { d: 'M -6 32 L 6 32 L 3 36 L -3 36 Z', fill: '#1e293b' });
    const bulb = createEl('circle', { cx: '0', cy: '0', r: '20', fill: '#fef08a', stroke: '#eab308', 'stroke-width': '2' });
    const filament = createEl('path', { d: 'M -6 16 L -6 2 L 0 -5 L 6 2 L 6 16', fill: 'none', stroke: '#ca8a04', 'stroke-width': '2', 'stroke-linejoin': 'round' });

    g.appendChild(glow);
    g.appendChild(baseMetal);
    g.appendChild(thread1);
    g.appendChild(thread2);
    g.appendChild(tip);
    g.appendChild(bulb);
    g.appendChild(filament);

    if (isDraggable) {
      const guideLine = createEl('line', {
        x1: cx, y1: '55', x2: cx, y2: '150',
        stroke: '#cbd5e1', 'stroke-width': '2', 'stroke-dasharray': '4,4'
      });
      svg.appendChild(guideLine);

      const touchTarget = createEl('circle', { cx: '0', cy: '0', r: '34', fill: 'transparent' });
      const badgeHalo = createEl('circle', { cx: '0', cy: '-26', r: '14', fill: '#2563eb', opacity: '0.18' });
      const badge = createEl('circle', { cx: '0', cy: '-26', r: '10', fill: '#2563eb', stroke: '#ffffff', 'stroke-width': '2' });
      const arrowUp = createEl('path', { d: 'M -4 -24 L 0 -29 L 4 -24 M 0 -29 L 0 -21', fill: 'none', stroke: '#ffffff', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
      g.appendChild(badgeHalo);
      g.appendChild(badge);
      g.appendChild(arrowUp);
      g.appendChild(touchTarget);
      g.style.cursor = 'grab';
    }
    return { g, glow, bulb, filament };
  };

  const lamp1 = buildLamp(160, true);
  const lamp2 = buildLamp(290, false);
  lamp2.g.setAttribute('transform', 'translate(290, 150)');
  svg.appendChild(lamp2.g);
  svg.appendChild(lamp1.g);

  const statusLabel = createEl('text', {
    x: '225', y: '242', fill: '#334155', 'font-size': '16', 'font-weight': '700',
    'font-family': 'system-ui, -apple-system, sans-serif', 'text-anchor': 'middle'
  });
  svg.appendChild(statusLabel);

  const updateVisuals = (yPos) => {
    lamp1.g.setAttribute('transform', 'translate(160, ' + yPos + ')');
    const isConnected = yPos >= 142;
    const applyState = (lampObj, lit) => {
      lampObj.glow.setAttribute('opacity', lit ? '0.45' : '0');
      lampObj.bulb.setAttribute('fill', lit ? '#fef08a' : '#f1f5f9');
      lampObj.bulb.setAttribute('stroke', lit ? '#eab308' : '#94a3b8');
      lampObj.filament.setAttribute('stroke', lit ? '#ca8a04' : '#64748b');
    };
    applyState(lamp1, isConnected);
    applyState(lamp2, isConnected);
    statusLabel.textContent = isConnected ? 'Circuito fechado: lâmpadas acesas' : 'Circuito aberto: lâmpadas apagadas';
  };

  const initialY = typeof state.lamp_1_y === 'number' ? state.lamp_1_y : 150;
  state.lamp_1_y = initialY;
  updateVisuals(initialY);

  helpers.makeSVGSlider(lamp1.g, {
    axis: 'y',
    minPos: 65,
    maxPos: 150,
    minValue: 65,
    maxValue: 150,
    step: 1,
    initialValue: initialY,
    autoTransform: false,
    onChange: (val, pos) => {
      state.lamp_1_y = Math.round(pos);
      updateVisuals(state.lamp_1_y);
      onInteract(Object.assign({}, state));
    }
  });

  containerEl.appendChild(svg);
},
      validate: function(state) {
  const y = state && typeof state.lamp_1_y === 'number' ? state.lamp_1_y : 150;
  if (y <= 80) {
    return {
      isCorrect: true,
      title: 'Caminho Interrompido',
      message: 'Ao desencaixar a primeira lâmpada do bocal, o caminho único por onde a corrente elétrica circulava foi aberto e a segunda lâmpada também se apagou.'
    };
  }
  if (y < 145) {
    return {
      isCorrect: false,
      title: 'Ainda encostada',
      message: 'Observe se as partes de metal da lâmpada ainda estão próximas ou encostadas no bocal. Puxe a lâmpada totalmente para cima até afastar completamente o contato.'
    };
  }
  return {
    isCorrect: false,
    title: 'Lâmpada no Bocal',
    message: 'Toque na lâmpada da esquerda e arraste-a para cima para retirá-la do bocal e observar o que acontece com o circuito.'
  };
}
    },
    {
      stepId: "step-2-por-que-apagou",
      stepType: "multiple_choice",
      title: "O mistério da vizinha apagada",
      pedagogicalIntent: "Desconstruir a ideia errônea de que a eletricidade 'sai da pilha e para na lâmpada retirada', consolidando a noção de que o fluxo depende da volta completa simultânea.",
      hook: "A lâmpada da direita estava perfeita e bem conectada. Por que ela também apagou na mesma hora?",
      instruction: "Escolha a explicação que melhor descreve o que ocorreu no circuito.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 500 240\" width=\"100%\"><rect width=\"500\" height=\"240\" rx=\"16\" fill=\"#0f172a\"/><rect x=\"40\" y=\"80\" width=\"40\" height=\"80\" rx=\"6\" fill=\"#334155\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"50\" y=\"70\" width=\"20\" height=\"10\" rx=\"2\" fill=\"#94a3b8\"/><text x=\"60\" y=\"125\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"700\">PILHA</text><path d=\"M 60 70 L 60 40 L 200 40 L 200 130\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M 60 160 L 60 200 L 370 200 L 370 170\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M 200 170 L 200 200 L 250 200 L 370 200\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><ellipse cx=\"200\" cy=\"150\" rx=\"22\" ry=\"10\" fill=\"#475569\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"200\" y=\"185\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"12\">Bocal 1 (Vazio)</text><g transform=\"translate(200, 75)\"><circle cx=\"0\" cy=\"0\" r=\"18\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M -6 6 L -3 -6 L 3 -6 L 6 6\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\" -8\" y=\"18\" width=\"16\" height=\"8\" rx=\"2\" fill=\"#cbd5e1\"/><text x=\"0\" y=\"-26\" text-anchor=\"middle\" fill=\"#38bdf8\" font-size=\"12\" font-weight=\"600\">Removida</text></g><ellipse cx=\"370\" cy=\"150\" rx=\"22\" ry=\"10\" fill=\"#475569\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"370\" cy=\"120\" r=\"18\" fill=\"#1e293b\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M 364 126 L 367 114 L 373 114 L 376 126\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"362\" y=\"138\" width=\"16\" height=\"12\" rx=\"2\" fill=\"#64748b\"/><text x=\"370\" y=\"92\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"12\">Apagada</text></svg>", "options": [{"id": "opt-1", "text": "Porque a pilha descarregou totalmente no exato momento em que você puxou a lâmpada."}, {"id": "opt-2", "text": "Porque as cargas só circulam quando existe um caminho contínuo fechado do início ao fim."}, {"id": "opt-3", "text": "Porque a eletricidade só viaja até o primeiro bocal e fica presa lá dentro."}]},
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("multiple_choice", {"svg": "<svg viewBox=\"0 0 500 240\" width=\"100%\"><rect width=\"500\" height=\"240\" rx=\"16\" fill=\"#0f172a\"/><rect x=\"40\" y=\"80\" width=\"40\" height=\"80\" rx=\"6\" fill=\"#334155\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"50\" y=\"70\" width=\"20\" height=\"10\" rx=\"2\" fill=\"#94a3b8\"/><text x=\"60\" y=\"125\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"700\">PILHA</text><path d=\"M 60 70 L 60 40 L 200 40 L 200 130\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M 60 160 L 60 200 L 370 200 L 370 170\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M 200 170 L 200 200 L 250 200 L 370 200\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><ellipse cx=\"200\" cy=\"150\" rx=\"22\" ry=\"10\" fill=\"#475569\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"200\" y=\"185\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"12\">Bocal 1 (Vazio)</text><g transform=\"translate(200, 75)\"><circle cx=\"0\" cy=\"0\" r=\"18\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M -6 6 L -3 -6 L 3 -6 L 6 6\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\" -8\" y=\"18\" width=\"16\" height=\"8\" rx=\"2\" fill=\"#cbd5e1\"/><text x=\"0\" y=\"-26\" text-anchor=\"middle\" fill=\"#38bdf8\" font-size=\"12\" font-weight=\"600\">Removida</text></g><ellipse cx=\"370\" cy=\"150\" rx=\"22\" ry=\"10\" fill=\"#475569\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"370\" cy=\"120\" r=\"18\" fill=\"#1e293b\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M 364 126 L 367 114 L 373 114 L 376 126\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"362\" y=\"138\" width=\"16\" height=\"12\" rx=\"2\" fill=\"#64748b\"/><text x=\"370\" y=\"92\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"12\">Apagada</text></svg>", "options": [{"id": "opt-1", "text": "Porque a pilha descarregou totalmente no exato momento em que você puxou a lâmpada."}, {"id": "opt-2", "text": "Porque as cargas só circulam quando existe um caminho contínuo fechado do início ao fim."}, {"id": "opt-3", "text": "Porque a eletricidade só viaja até o primeiro bocal e fica presa lá dentro."}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedOption) {
    return { isCorrect: false, title: 'Selecione uma opção', message: 'Escolha a explicação que melhor descreve o que ocorreu no circuito.' };
  }
  if (state.selectedOption === 'opt-2') {
    return { isCorrect: true, title: 'Circuito Fechado', message: 'Exatamente! Sem um caminho ininterrupto ligando os dois polos da pilha, as cargas elétricas não conseguem fluir em nenhuma parte do circuito.' };
  }
  if (state.selectedOption === 'opt-1') {
    return { isCorrect: false, title: 'Verifique a fonte', message: 'A pilha continua cheia de energia química guardada. Se você recolocar a lâmpada de volta no lugar, o que você acha que vai acontecer?' };
  }
  return { isCorrect: false, title: 'Pense no ciclo', message: 'Lembre-se de que a eletricidade só se desloca quando há um caminho livre para ir de um polo da pilha até o outro polo.' };
}
    },
    {
      stepId: "step-3-testando-tres-lampadas",
      stepType: "svg_interactive",
      title: "Fila com três lâmpadas",
      pedagogicalIntent: "Comprovar indutivamente que a posição da lâmpada desconectada (início, meio ou fim da fila) não altera o resultado final.",
      hook: "E se a fila tiver três lâmpadas e você tirar justamente a lâmpada do meio?",
      instruction: "Clique e puxe a lâmpada central (B) para fora do bocal e observe o efeito nas lâmpadas A e C.",
      fillBlankTarget: "",
      initialState: {"lamp_b_y": 150},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 380 260');
  svg.style.width = '100%';
  svg.style.touchAction = 'none';
  svg.style.overflow = 'visible';

  const createEl = (tag, attrs) => {
    const el = document.createElementNS(svgNS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    return el;
  };

  const wireTop = createEl('path', {
    d: 'M 45 95 L 45 28 Q 45 18 55 18 L 345 18 Q 355 18 355 28 L 355 200 L 332 200',
    fill: 'none', stroke: '#2563eb', 'stroke-width': '4', 'stroke-linecap': 'round'
  });
  svg.appendChild(wireTop);

  const wireLeft = createEl('path', {
    d: 'M 45 170 L 45 200 L 113 200',
    fill: 'none', stroke: '#2563eb', 'stroke-width': '4', 'stroke-linecap': 'round'
  });
  svg.appendChild(wireLeft);

  const wireAB = createEl('line', {
    x1: '143', y1: '200', x2: '207', y2: '200',
    stroke: '#2563eb', 'stroke-width': '4', 'stroke-linecap': 'round'
  });
  svg.appendChild(wireAB);

  const wireBC = createEl('line', {
    x1: '237', y1: '200', x2: '301', y2: '200',
    stroke: '#2563eb', 'stroke-width': '4', 'stroke-linecap': 'round'
  });
  svg.appendChild(wireBC);

  const batG = createEl('g', {});
  batG.appendChild(createEl('rect', { x: '37', y: '87', width: '16', height: '10', rx: '3', fill: '#94a3b8' }));
  batG.appendChild(createEl('rect', { x: '26', y: '95', width: '38', height: '75', rx: '6', fill: '#1e293b' }));
  batG.appendChild(createEl('rect', { x: '26', y: '95', width: '38', height: '24', rx: '6', fill: '#f59e0b' }));
  const batText = createEl('text', {
    x: '45', y: '142', fill: '#f8fafc', 'font-size': '14', 'font-weight': '700',
    'font-family': 'system-ui, -apple-system, sans-serif', 'text-anchor': 'middle', 'dominant-baseline': 'central'
  });
  batText.textContent = '3V';
  batG.appendChild(batText);
  svg.appendChild(batG);

  const drawSocket = (cx, labelStr) => {
    const g = createEl('g', {});
    g.appendChild(createEl('rect', { x: cx - 16, y: '186', width: '32', height: '26', rx: '5', fill: '#0f172a' }));
    g.appendChild(createEl('rect', { x: cx - 12, y: '182', width: '24', height: '8', rx: '2', fill: '#334155' }));
    g.appendChild(createEl('circle', { cx: cx - 13, cy: '200', r: '3.5', fill: '#94a3b8' }));
    g.appendChild(createEl('circle', { cx: cx + 13, cy: '200', r: '3.5', fill: '#94a3b8' }));
    const lbl = createEl('text', {
      x: cx, y: '232', fill: '#1e293b', 'font-size': '18', 'font-weight': '700',
      'font-family': 'system-ui, -apple-system, sans-serif', 'text-anchor': 'middle', 'dominant-baseline': 'central'
    });
    lbl.textContent = labelStr;
    g.appendChild(lbl);
    return g;
  };

  svg.appendChild(drawSocket(128, 'A'));
  svg.appendChild(drawSocket(222, 'B'));
  svg.appendChild(drawSocket(316, 'C'));

  const buildLamp = (cx, isDraggable) => {
    const g = createEl('g', {});
    const glow = createEl('circle', { cx: '0', cy: '0', r: '32', fill: '#fde047', opacity: '0.45' });
    const baseMetal = createEl('rect', { x: '-9', y: '15', width: '18', height: '16', rx: '3', fill: '#94a3b8', stroke: '#475569', 'stroke-width': '1.5' });
    const thread1 = createEl('line', { x1: '-9', y1: '20', x2: '9', y2: '20', stroke: '#475569', 'stroke-width': '1.5' });
    const thread2 = createEl('line', { x1: '-9', y1: '25', x2: '9', y2: '25', stroke: '#475569', 'stroke-width': '1.5' });
    const tip = createEl('path', { d: 'M -5 31 L 5 31 L 3 35 L -3 35 Z', fill: '#1e293b' });
    const bulb = createEl('circle', { cx: '0', cy: '0', r: '18', fill: '#fef08a', stroke: '#eab308', 'stroke-width': '2' });
    const filament = createEl('path', { d: 'M -5 15 L -5 2 L 0 -4 L 5 2 L 5 15', fill: 'none', stroke: '#ca8a04', 'stroke-width': '2', 'stroke-linejoin': 'round' });

    g.appendChild(glow);
    g.appendChild(baseMetal);
    g.appendChild(thread1);
    g.appendChild(thread2);
    g.appendChild(tip);
    g.appendChild(bulb);
    g.appendChild(filament);

    if (isDraggable) {
      const guideLine = createEl('line', {
        x1: cx, y1: '55', x2: cx, y2: '150',
        stroke: '#cbd5e1', 'stroke-width': '2', 'stroke-dasharray': '4,4'
      });
      svg.appendChild(guideLine);

      const touchTarget = createEl('circle', { cx: '0', cy: '0', r: '34', fill: 'transparent' });
      const badgeHalo = createEl('circle', { cx: '0', cy: '-24', r: '14', fill: '#2563eb', opacity: '0.18' });
      const badge = createEl('circle', { cx: '0', cy: '-24', r: '10', fill: '#2563eb', stroke: '#ffffff', 'stroke-width': '2' });
      const arrowUp = createEl('path', { d: 'M -4 -22 L 0 -27 L 4 -22 M 0 -27 L 0 -19', fill: 'none', stroke: '#ffffff', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
      g.appendChild(badgeHalo);
      g.appendChild(badge);
      g.appendChild(arrowUp);
      g.appendChild(touchTarget);
      g.style.cursor = 'grab';
    }
    return { g, glow, bulb, filament };
  };

  const lampA = buildLamp(128, false);
  lampA.g.setAttribute('transform', 'translate(128, 150)');
  const lampB = buildLamp(222, true);
  const lampC = buildLamp(316, false);
  lampC.g.setAttribute('transform', 'translate(316, 150)');

  svg.appendChild(lampA.g);
  svg.appendChild(lampC.g);
  svg.appendChild(lampB.g);

  const updateVisuals = (yPos) => {
    lampB.g.setAttribute('transform', 'translate(222, ' + yPos + ')');
    const isConnected = yPos >= 142;
    const applyState = (lampObj, lit) => {
      lampObj.glow.setAttribute('opacity', lit ? '0.45' : '0');
      lampObj.bulb.setAttribute('fill', lit ? '#fef08a' : '#f1f5f9');
      lampObj.bulb.setAttribute('stroke', lit ? '#eab308' : '#94a3b8');
      lampObj.filament.setAttribute('stroke', lit ? '#ca8a04' : '#64748b');
    };
    applyState(lampA, isConnected);
    applyState(lampB, isConnected);
    applyState(lampC, isConnected);
  };

  const initialY = typeof state.lamp_b_y === 'number' ? state.lamp_b_y : 150;
  state.lamp_b_y = initialY;
  updateVisuals(initialY);

  helpers.makeSVGSlider(lampB.g, {
    axis: 'y',
    minPos: 65,
    maxPos: 150,
    minValue: 65,
    maxValue: 150,
    step: 1,
    initialValue: initialY,
    autoTransform: false,
    onChange: (val, pos) => {
      state.lamp_b_y = Math.round(pos);
      updateVisuals(state.lamp_b_y);
      onInteract(Object.assign({}, state));
    }
  });

  containerEl.appendChild(svg);
},
      validate: function(state) {
  const y = state && typeof state.lamp_b_y === 'number' ? state.lamp_b_y : 150;
  if (y <= 80) {
    return {
      isCorrect: true,
      title: 'Interrupção em Qualquer Ponto',
      message: 'Mesmo estando no meio da fila, retirar a lâmpada B interrompe a passagem de corrente elétrica tanto para a lâmpada A quanto para a lâmpada C.'
    };
  }
  return {
    isCorrect: false,
    title: 'Mantenha fora do bocal',
    message: 'Deixe a lâmpada B totalmente afastada do suporte para manter o circuito aberto e verificar o que ocorre com as lâmpadas A e C.'
  };
}
    },
    {
      stepId: "step-4-sintese-o-trilho-unico",
      stepType: "conceptual_screen",
      title: "A regra de ouro da fila indiana",
      pedagogicalIntent: "Formalizar conceitualmente a regra de ouro do circuito em série: dependência mútua absoluta devido ao caminho exclusivo.",
      hook: "Em um circuito em série, todas as lâmpadas compartilham o mesmo e único trajeto.",
      instruction: "Uma lâmpada apagada ou retirada age exatamente como um interruptor aberto no meio da pista.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 500 280\" width=\"100%\"><rect width=\"500\" height=\"280\" rx=\"16\" fill=\"#0f172a\"/><rect x=\"30\" y=\"20\" width=\"440\" height=\"100\" rx=\"12\" fill=\"#1e293b\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"50\" y=\"45\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"700\">Analogia: Linha de Trem Sem Desvio</text><line x1=\"50\" y1=\"80\" x2=\"210\" y2=\"80\" stroke=\"#94a3b8\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"270\" y1=\"80\" x2=\"450\" y2=\"80\" stroke=\"#94a3b8\" stroke-width=\"6\" stroke-linecap=\"round\"/><rect x=\"70\" y=\"65\" width=\"45\" height=\"22\" rx=\"4\" fill=\"#f59e0b\"/><text x=\"92\" y=\"80\" text-anchor=\"middle\" fill=\"#0f172a\" font-size=\"11\" font-weight=\"800\">TREM</text><line x1=\"210\" y1=\"70\" x2=\"270\" y2=\"90\" stroke=\"#ef4444\" stroke-width=\"3\" stroke-dasharray=\"4 3\"/><text x=\"240\" y=\"65\" text-anchor=\"middle\" fill=\"#f87171\" font-size=\"11\" font-weight=\"700\">Vão Aberto</text><text x=\"360\" y=\"85\" text-anchor=\"middle\" fill=\"#64748b\" font-size=\"11\">Trens impedidos de circular</text><rect x=\"30\" y=\"140\" width=\"440\" height=\"120\" rx=\"12\" fill=\"#1e293b\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"50\" y=\"165\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"700\">Circuito em Série com Lâmpada Retirada</text><rect x=\"50\" y=\"185\" width=\"24\" height=\"45\" rx=\"3\" fill=\"#334155\" stroke=\"#64748b\" stroke-width=\"1.5\"/><path d=\"M 62 185 L 62 175 L 200 175\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"3\" stroke-dasharray=\"5 4\"/><path d=\"M 260 175 L 430 175 L 430 240 L 62 240 L 62 230\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"3\" stroke-dasharray=\"5 4\"/><circle cx=\"200\" cy=\"175\" r=\"5\" fill=\"#ef4444\"/><circle cx=\"260\" cy=\"175\" r=\"5\" fill=\"#ef4444\"/><text x=\"230\" y=\"168\" text-anchor=\"middle\" fill=\"#ef4444\" font-size=\"11\" font-weight=\"700\">Corte no Fio</text><text x=\"240\" y=\"215\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"12\" font-weight=\"600\">Corrente = 0 em todos os pontos do trajeto</text></svg>", "quote": "Em uma ligação em fila única (série), qualquer interrupção ao longo do percurso quebra o ciclo e bloqueia o movimento de cargas no circuito inteiro."},
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("conceptual_screen", {"svg": "<svg viewBox=\"0 0 500 280\" width=\"100%\"><rect width=\"500\" height=\"280\" rx=\"16\" fill=\"#0f172a\"/><rect x=\"30\" y=\"20\" width=\"440\" height=\"100\" rx=\"12\" fill=\"#1e293b\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"50\" y=\"45\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"700\">Analogia: Linha de Trem Sem Desvio</text><line x1=\"50\" y1=\"80\" x2=\"210\" y2=\"80\" stroke=\"#94a3b8\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"270\" y1=\"80\" x2=\"450\" y2=\"80\" stroke=\"#94a3b8\" stroke-width=\"6\" stroke-linecap=\"round\"/><rect x=\"70\" y=\"65\" width=\"45\" height=\"22\" rx=\"4\" fill=\"#f59e0b\"/><text x=\"92\" y=\"80\" text-anchor=\"middle\" fill=\"#0f172a\" font-size=\"11\" font-weight=\"800\">TREM</text><line x1=\"210\" y1=\"70\" x2=\"270\" y2=\"90\" stroke=\"#ef4444\" stroke-width=\"3\" stroke-dasharray=\"4 3\"/><text x=\"240\" y=\"65\" text-anchor=\"middle\" fill=\"#f87171\" font-size=\"11\" font-weight=\"700\">Vão Aberto</text><text x=\"360\" y=\"85\" text-anchor=\"middle\" fill=\"#64748b\" font-size=\"11\">Trens impedidos de circular</text><rect x=\"30\" y=\"140\" width=\"440\" height=\"120\" rx=\"12\" fill=\"#1e293b\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"50\" y=\"165\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"700\">Circuito em Série com Lâmpada Retirada</text><rect x=\"50\" y=\"185\" width=\"24\" height=\"45\" rx=\"3\" fill=\"#334155\" stroke=\"#64748b\" stroke-width=\"1.5\"/><path d=\"M 62 185 L 62 175 L 200 175\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"3\" stroke-dasharray=\"5 4\"/><path d=\"M 260 175 L 430 175 L 430 240 L 62 240 L 62 230\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"3\" stroke-dasharray=\"5 4\"/><circle cx=\"200\" cy=\"175\" r=\"5\" fill=\"#ef4444\"/><circle cx=\"260\" cy=\"175\" r=\"5\" fill=\"#ef4444\"/><text x=\"230\" y=\"168\" text-anchor=\"middle\" fill=\"#ef4444\" font-size=\"11\" font-weight=\"700\">Corte no Fio</text><text x=\"240\" y=\"215\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"12\" font-weight=\"600\">Corrente = 0 em todos os pontos do trajeto</text></svg>", "quote": "Em uma ligação em fila única (série), qualquer interrupção ao longo do percurso quebra o ciclo e bloqueia o movimento de cargas no circuito inteiro."}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  return { isCorrect: true, title: 'Princípio Compreendido', message: 'Muito bem! Em um circuito em série, qualquer ponto aberto interrompe o trânsito de cargas no circuito inteiro.' };
}
    },
    {
      stepId: "step-5-o-enigma-do-pisca-pisca",
      stepType: "hotspot_click",
      title: "O mistério do pisca-pisca",
      pedagogicalIntent: "Transferir o conceito abstrato da quebra de circuito para um caso clássico da vida real (as luzinhas antigas de árvore de Natal).",
      hook: "Uma corda com cinco luzinhas de Natal em série parou de funcionar do nada. Todas estão apagadas!",
      instruction: "Inspecione as lâmpadas e clique na lâmpada cujo filamento interno está queimado e rompido.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 520 260\" width=\"100%\"><rect width=\"520\" height=\"260\" rx=\"16\" fill=\"#0b1329\"/><path d=\"M 20 160 L 500 160\" stroke=\"#166534\" stroke-width=\"6\" stroke-linecap=\"round\"/><rect x=\"18\" y=\"148\" width=\"16\" height=\"24\" rx=\"3\" fill=\"#334155\" stroke=\"#64748b\" stroke-width=\"2\"/><g id=\"lamp-1-art\"><rect x=\"68\" y=\"148\" width=\"24\" height=\"16\" rx=\"3\" fill=\"#15803d\" stroke=\"#166534\" stroke-width=\"2\"/><circle cx=\"80\" cy=\"110\" r=\"20\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M 74 122 L 77 104 L 83 104 L 86 122\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"80\" y=\"75\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"13\" font-weight=\"700\">1</text></g><g id=\"lamp-2-art\"><rect x=\"158\" y=\"148\" width=\"24\" height=\"16\" rx=\"3\" fill=\"#15803d\" stroke=\"#166534\" stroke-width=\"2\"/><circle cx=\"170\" cy=\"110\" r=\"20\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M 164 122 L 167 104 L 173 104 L 176 122\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"170\" y=\"75\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"13\" font-weight=\"700\">2</text></g><g id=\"lamp-3-art\"><rect x=\"248\" y=\"148\" width=\"24\" height=\"16\" rx=\"3\" fill=\"#15803d\" stroke=\"#166534\" stroke-width=\"2\"/><circle cx=\"260\" cy=\"110\" r=\"20\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M 254 122 L 257 104 L 263 104 L 266 122\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"260\" y=\"75\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"13\" font-weight=\"700\">3</text></g><g id=\"lamp-4-art\"><rect x=\"338\" y=\"148\" width=\"24\" height=\"16\" rx=\"3\" fill=\"#15803d\" stroke=\"#166534\" stroke-width=\"2\"/><circle cx=\"350\" cy=\"110\" r=\"20\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M 344 122 L 347 104\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M 353 104 L 356 122\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"347\" y1=\"100\" x2=\"353\" y2=\"108\" stroke=\"#ef4444\" stroke-width=\"1.5\"/><text x=\"350\" y=\"75\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"13\" font-weight=\"700\">4</text></g><g id=\"lamp-5-art\"><rect x=\"428\" y=\"148\" width=\"24\" height=\"16\" rx=\"3\" fill=\"#15803d\" stroke=\"#166534\" stroke-width=\"2\"/><circle cx=\"440\" cy=\"110\" r=\"20\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M 434 122 L 437 104 L 443 104 L 446 122\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"440\" y=\"75\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"13\" font-weight=\"700\">5</text></g><text x=\"260\" y=\"215\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"12\">Toque na lâmpada defeituosa para identificar o culpado</text></svg>", "hotspots": [{"id": "lamp-1", "cx": 80, "cy": 110, "label": "1"}, {"id": "lamp-2", "cx": 170, "cy": 110, "label": "2"}, {"id": "lamp-3", "cx": 260, "cy": 110, "label": "3"}, {"id": "lamp-4", "cx": 350, "cy": 110, "label": "4"}, {"id": "lamp-5", "cx": 440, "cy": 110, "label": "5"}]},
      initialState: {"selectedHotspot": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("hotspot_click", {"svg": "<svg viewBox=\"0 0 520 260\" width=\"100%\"><rect width=\"520\" height=\"260\" rx=\"16\" fill=\"#0b1329\"/><path d=\"M 20 160 L 500 160\" stroke=\"#166534\" stroke-width=\"6\" stroke-linecap=\"round\"/><rect x=\"18\" y=\"148\" width=\"16\" height=\"24\" rx=\"3\" fill=\"#334155\" stroke=\"#64748b\" stroke-width=\"2\"/><g id=\"lamp-1-art\"><rect x=\"68\" y=\"148\" width=\"24\" height=\"16\" rx=\"3\" fill=\"#15803d\" stroke=\"#166534\" stroke-width=\"2\"/><circle cx=\"80\" cy=\"110\" r=\"20\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M 74 122 L 77 104 L 83 104 L 86 122\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"80\" y=\"75\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"13\" font-weight=\"700\">1</text></g><g id=\"lamp-2-art\"><rect x=\"158\" y=\"148\" width=\"24\" height=\"16\" rx=\"3\" fill=\"#15803d\" stroke=\"#166534\" stroke-width=\"2\"/><circle cx=\"170\" cy=\"110\" r=\"20\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M 164 122 L 167 104 L 173 104 L 176 122\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"170\" y=\"75\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"13\" font-weight=\"700\">2</text></g><g id=\"lamp-3-art\"><rect x=\"248\" y=\"148\" width=\"24\" height=\"16\" rx=\"3\" fill=\"#15803d\" stroke=\"#166534\" stroke-width=\"2\"/><circle cx=\"260\" cy=\"110\" r=\"20\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M 254 122 L 257 104 L 263 104 L 266 122\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"260\" y=\"75\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"13\" font-weight=\"700\">3</text></g><g id=\"lamp-4-art\"><rect x=\"338\" y=\"148\" width=\"24\" height=\"16\" rx=\"3\" fill=\"#15803d\" stroke=\"#166534\" stroke-width=\"2\"/><circle cx=\"350\" cy=\"110\" r=\"20\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M 344 122 L 347 104\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M 353 104 L 356 122\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"347\" y1=\"100\" x2=\"353\" y2=\"108\" stroke=\"#ef4444\" stroke-width=\"1.5\"/><text x=\"350\" y=\"75\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"13\" font-weight=\"700\">4</text></g><g id=\"lamp-5-art\"><rect x=\"428\" y=\"148\" width=\"24\" height=\"16\" rx=\"3\" fill=\"#15803d\" stroke=\"#166534\" stroke-width=\"2\"/><circle cx=\"440\" cy=\"110\" r=\"20\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M 434 122 L 437 104 L 443 104 L 446 122\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"440\" y=\"75\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"13\" font-weight=\"700\">5</text></g><text x=\"260\" y=\"215\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"12\">Toque na lâmpada defeituosa para identificar o culpado</text></svg>", "hotspots": [{"id": "lamp-1", "cx": 80, "cy": 110, "label": "1"}, {"id": "lamp-2", "cx": 170, "cy": 110, "label": "2"}, {"id": "lamp-3", "cx": 260, "cy": 110, "label": "3"}, {"id": "lamp-4", "cx": 350, "cy": 110, "label": "4"}, {"id": "lamp-5", "cx": 440, "cy": 110, "label": "5"}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedHotspot) {
    return { isCorrect: false, title: 'Inspecione o circuito', message: 'Clique sobre a lâmpada que você acredita estar com o filamento rompido.' };
  }
  if (state.selectedHotspot === 'lamp-4') {
    return { isCorrect: true, title: 'Filamento Rompido Encontrado!', message: 'Perfeito! A lâmpada 4 tem uma quebra visível no filamento interno. Como todas estão em série no mesmo fio, essa quebra abre o circuito e apaga a fila inteira.' };
  }
  if (state.selectedHotspot === 'lamp-1') {
    return { isCorrect: false, title: 'Olhe bem de perto', message: 'Observe o filamento metálico curvado dentro de cada vidrinho. Na lâmpada 1 ele ainda está inteiro.' };
  }
  if (state.selectedHotspot === 'lamp-5') {
    return { isCorrect: false, title: 'Filamento intacto', message: 'O araminho dessa lâmpada está perfeito. Procure a lâmpada que tem uma quebra no meio do filamento.' };
  }
  return { isCorrect: false, title: 'Filamento intacto', message: 'Nesta lâmpada o pequeno arco metálico interno continua inteiro. Procure com atenção aquela que tem um corte visível no meio.' };
}
    },
    {
      stepId: "step-6-conclusao-reflexiva",
      stepType: "multiple_choice",
      title: "Conectando as ideias",
      pedagogicalIntent: "Generalizar a propriedade de interrupção total em circuitos em série para qualquer número de componentes.",
      hook: "Se uma sala de aula tivesse todas as suas 10 lâmpadas ligadas em série em um único fio, o que aconteceria se uma delas queimasse durante a aula?",
      instruction: "Selecione a consequência correta dessa ligação.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 500 240\" width=\"100%\"><rect width=\"500\" height=\"240\" rx=\"16\" fill=\"#090d16\"/><text x=\"250\" y=\"35\" text-anchor=\"middle\" fill=\"#e2e8f0\" font-size=\"14\" font-weight=\"700\">Teto da Sala: 10 Luminárias em Série</text><path d=\"M 40 80 L 460 80 L 460 150 L 40 150\" fill=\"none\" stroke=\"#334155\" stroke-width=\"3\" stroke-dasharray=\"6 4\"/><circle cx=\"80\" cy=\"80\" r=\"14\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"160\" cy=\"80\" r=\"14\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"240\" cy=\"80\" r=\"14\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"320\" cy=\"80\" r=\"14\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"400\" cy=\"80\" r=\"14\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"80\" cy=\"150\" r=\"14\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"160\" cy=\"150\" r=\"14\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><g transform=\"translate(240, 150)\"><circle cx=\"0\" cy=\"0\" r=\"15\" fill=\"#450a0a\" stroke=\"#ef4444\" stroke-width=\"2\"/><line x1=\"-6\" y1=\"-6\" x2=\"6\" y2=\"6\" stroke=\"#ef4444\" stroke-width=\"2.5\"/><line x1=\"6\" y1=\"-6\" x2=\"-6\" y2=\"6\" stroke=\"#ef4444\" stroke-width=\"2.5\"/><text x=\"0\" y=\"28\" text-anchor=\"middle\" fill=\"#ef4444\" font-size=\"11\" font-weight=\"700\">Queimou</text></g><circle cx=\"320\" cy=\"150\" r=\"14\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"400\" cy=\"150\" r=\"14\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"250\" y=\"215\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"12\">Se essa única lâmpada queimar, o que acontece com as outras?</text></svg>", "options": [{"id": "opt-1", "text": "Apenas as lâmpadas que vêm depois da lâmpada queimada ficariam no escuro."}, {"id": "opt-2", "text": "Todas as 10 lâmpadas da sala apagariam instantaneamente."}, {"id": "opt-3", "text": "As outras 9 lâmpadas continuariam acesas e brilhariam ainda mais forte."}]},
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("multiple_choice", {"svg": "<svg viewBox=\"0 0 500 240\" width=\"100%\"><rect width=\"500\" height=\"240\" rx=\"16\" fill=\"#090d16\"/><text x=\"250\" y=\"35\" text-anchor=\"middle\" fill=\"#e2e8f0\" font-size=\"14\" font-weight=\"700\">Teto da Sala: 10 Luminárias em Série</text><path d=\"M 40 80 L 460 80 L 460 150 L 40 150\" fill=\"none\" stroke=\"#334155\" stroke-width=\"3\" stroke-dasharray=\"6 4\"/><circle cx=\"80\" cy=\"80\" r=\"14\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"160\" cy=\"80\" r=\"14\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"240\" cy=\"80\" r=\"14\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"320\" cy=\"80\" r=\"14\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"400\" cy=\"80\" r=\"14\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"80\" cy=\"150\" r=\"14\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"160\" cy=\"150\" r=\"14\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><g transform=\"translate(240, 150)\"><circle cx=\"0\" cy=\"0\" r=\"15\" fill=\"#450a0a\" stroke=\"#ef4444\" stroke-width=\"2\"/><line x1=\"-6\" y1=\"-6\" x2=\"6\" y2=\"6\" stroke=\"#ef4444\" stroke-width=\"2.5\"/><line x1=\"6\" y1=\"-6\" x2=\"-6\" y2=\"6\" stroke=\"#ef4444\" stroke-width=\"2.5\"/><text x=\"0\" y=\"28\" text-anchor=\"middle\" fill=\"#ef4444\" font-size=\"11\" font-weight=\"700\">Queimou</text></g><circle cx=\"320\" cy=\"150\" r=\"14\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"400\" cy=\"150\" r=\"14\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"250\" y=\"215\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"12\">Se essa única lâmpada queimar, o que acontece com as outras?</text></svg>", "options": [{"id": "opt-1", "text": "Apenas as lâmpadas que vêm depois da lâmpada queimada ficariam no escuro."}, {"id": "opt-2", "text": "Todas as 10 lâmpadas da sala apagariam instantaneamente."}, {"id": "opt-3", "text": "As outras 9 lâmpadas continuariam acesas e brilhariam ainda mais forte."}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedOption) {
    return { isCorrect: false, title: 'Selecione uma resposta', message: 'Avalie o que acontece com as demais lâmpadas quando uma delas queima em uma ligação em série.' };
  }
  if (state.selectedOption === 'opt-2') {
    return { isCorrect: true, title: 'Conexão em Série Compreendida!', message: 'Muito bem! Em um circuito em fila única, romper qualquer ponto interrompe o fluxo para todas as lâmpadas, já que todas dependem do mesmo trajeto contínuo.' };
  }
  if (state.selectedOption === 'opt-1') {
    return { isCorrect: false, title: 'Pense no circuito completo', message: 'Lembre-se de que as cargas elétricas precisam conseguir voltar para o outro lado da fonte. Se o caminho se quebra no meio, ninguém consegue se mover em nenhuma parte do trajeto.' };
  }
  return { isCorrect: false, title: 'Onde está o caminho?', message: 'Para brilhar, a lâmpada precisa que a corrente passe por ela. Se o fio está aberto, a corrente cai imediatamente para zero em todo o fio.' };
}
    }
  ]
};
